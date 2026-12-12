import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ElementRecord } from '../types/element';

interface OrbitalViewer3DProps {
  element: ElementRecord;
  darkMode?: boolean;
}

type OrbitalType = 's' | 'px' | 'py' | 'pz' | 'dz2' | 'dxy' | 'dx2y2' | 'fz3' | 'multi';

const ORBITAL_TYPES: { key: OrbitalType; label: string }[] = [
  { key: 's',     label: 's' },
  { key: 'px',    label: 'p_x' },
  { key: 'py',    label: 'p_y' },
  { key: 'pz',    label: 'p_z' },
  { key: 'dz2',   label: 'd_z²' },
  { key: 'dxy',   label: 'd_xy' },
  { key: 'dx2y2', label: 'd_x²-y²' },
  { key: 'fz3',   label: 'f_z³' },
  { key: 'multi', label: 'Multi-shell' },
];

function buildOrbitalGeometry(
  type: OrbitalType,
  resolution = 40,
): { pos: THREE.BufferGeometry; neg: THREE.BufferGeometry | null } {
  const size = 3.5;
  const step = (size * 2) / resolution;
  const posPoints: number[] = [];
  const negPoints: number[] = [];
  const threshold = 0.08;

  for (let ix = 0; ix < resolution; ix++) {
    for (let iy = 0; iy < resolution; iy++) {
      for (let iz = 0; iz < resolution; iz++) {
        const x = -size + ix * step;
        const y = -size + iy * step;
        const z = -size + iz * step;
        const r = Math.sqrt(x * x + y * y + z * z);
        if (r < 0.001) continue;

        if (type === 's') {
          const val = Math.exp(-r) * (1 - r / 2);
          if (Math.abs(val) > threshold) posPoints.push(x, y, z);
          continue;
        }

        let val = 0;
        if (type === 'px') val = (x / r) * Math.exp(-r / 2);
        else if (type === 'py') val = (y / r) * Math.exp(-r / 2);
        else if (type === 'pz') val = (z / r) * Math.exp(-r / 2);
        else if (type === 'dz2') val = ((3 * z * z - r * r) / (r * r)) * Math.exp(-r / 3);
        else if (type === 'dxy') val = ((x * y) / (r * r)) * Math.exp(-r / 3);
        else if (type === 'dx2y2') val = ((x * x - y * y) / (r * r)) * Math.exp(-r / 3);
        else if (type === 'fz3') val = (z * (5 * z * z - 3 * r * r)) / (r * r * r) * Math.exp(-r / 4);
        else if (type === 'multi') {
          const sv = Math.exp(-r) * 0.5;
          if (Math.abs(sv) > threshold * 0.5) posPoints.push(x, y, z);
          val = (z / r) * Math.exp(-r / 2);
        }

        if (Math.abs(val) > threshold) {
          if (val > 0) posPoints.push(x, y, z);
          else negPoints.push(x, y, z);
        }
      }
    }
  }

  const posGeo = new THREE.BufferGeometry();
  posGeo.setAttribute('position', new THREE.Float32BufferAttribute(posPoints, 3));

  let negGeo: THREE.BufferGeometry | null = null;
  if (negPoints.length > 0) {
    negGeo = new THREE.BufferGeometry();
    negGeo.setAttribute('position', new THREE.Float32BufferAttribute(negPoints, 3));
  }

  return { pos: posGeo, neg: negGeo };
}

export function OrbitalViewer3D({ element, darkMode = false }: OrbitalViewer3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    animId: number;
    orbitalGroup: THREE.Group;
  } | null>(null);

  const [orbitalType, setOrbitalType] = useState<OrbitalType>('px');
  const [webglFailed, setWebglFailed] = useState(false);
  const [pointSize, setPointSize] = useState(0.08);

  const block = element.block;
  const relevantTypes: OrbitalType[] =
    block === 's' ? ['s', 'multi'] :
    block === 'p' ? ['s', 'px', 'py', 'pz', 'multi'] :
    block === 'd' ? ['s', 'px', 'pz', 'dz2', 'dxy', 'dx2y2', 'multi'] :
    ['s', 'px', 'pz', 'dz2', 'fz3', 'multi'];

  const bgColor   = darkMode ? 0x0a0e14 : 0xf0ebe0;
  const posColor  = darkMode ? 0x4fa3e3 : 0x2471a3;
  const negColor  = darkMode ? 0xe05c52 : 0xc0392b;
  const axisColor = darkMode ? 0x334455 : 0xc8bfa8;

  const initScene = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(bgColor);
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
      camera.position.set(5, 3, 5);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 3;
      controls.maxDistance = 15;

      const axesMat = new THREE.LineBasicMaterial({ color: axisColor, transparent: true, opacity: 0.4 });
      const axisLen = 3.5;
      const axesDefs: [[number,number,number],[number,number,number]][] = [
        [[-axisLen,0,0],[axisLen,0,0]],
        [[0,-axisLen,0],[0,axisLen,0]],
        [[0,0,-axisLen],[0,0,axisLen]],
      ];
      for (const [a, b] of axesDefs) {
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...a), new THREE.Vector3(...b),
        ]);
        scene.add(new THREE.Line(geo, axesMat));
      }

      const nucGeo = new THREE.SphereGeometry(0.15, 12, 12);
      const nucMat = new THREE.MeshStandardMaterial({ color: 0xd4a84b, emissive: 0x7a5a1a, emissiveIntensity: 0.3 });
      scene.add(new THREE.Mesh(nucGeo, nucMat));

      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
      dirLight.position.set(5, 8, 5);
      scene.add(dirLight);

      const orbitalGroup = new THREE.Group();
      scene.add(orbitalGroup);

      let animId = 0;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      sceneRef.current = { renderer, scene, camera, controls, animId, orbitalGroup };
    } catch {
      setWebglFailed(true);
    }
  }, [bgColor, axisColor]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateOrbital = useCallback(() => {
    const ref = sceneRef.current;
    if (!ref) return;
    const { orbitalGroup } = ref;
    while (orbitalGroup.children.length) {
      const child = orbitalGroup.children[0];
      if (child instanceof THREE.Points) {
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      }
      orbitalGroup.remove(child);
    }
    const { pos, neg } = buildOrbitalGeometry(orbitalType);
    const posMat = new THREE.PointsMaterial({ color: posColor, size: pointSize, sizeAttenuation: true, transparent: true, opacity: 0.85 });
    orbitalGroup.add(new THREE.Points(pos, posMat));
    if (neg) {
      const negMat = new THREE.PointsMaterial({ color: negColor, size: pointSize, sizeAttenuation: true, transparent: true, opacity: 0.85 });
      orbitalGroup.add(new THREE.Points(neg, negMat));
    }
  }, [orbitalType, posColor, negColor, pointSize]);

  useEffect(() => {
    initScene();
    return () => {
      const ref = sceneRef.current;
      if (ref) { cancelAnimationFrame(ref.animId); ref.renderer.dispose(); ref.controls.dispose(); }
      sceneRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (sceneRef.current) updateOrbital(); }, [updateOrbital]);

  const resetCamera = () => {
    const ref = sceneRef.current;
    if (!ref) return;
    ref.camera.position.set(5, 3, 5);
    ref.controls.reset();
  };

  if (webglFailed) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 220, background: 'var(--bg-elevated)', borderRadius: 8, border: '1px solid var(--rule)', color: 'var(--ink-3)', fontSize: 12, fontFamily: 'var(--font-ui)', textAlign: 'center', padding: 16 }}>
        <div>
          <div style={{ fontSize: 24, marginBottom: 8 }}>⚛</div>
          3D orbital view requires WebGL<br />
          <span style={{ color: 'var(--ink-4)', fontSize: 11 }}>Not available in this environment</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {ORBITAL_TYPES.filter(o => relevantTypes.includes(o.key)).map(o => (
          <button key={o.key} onClick={() => setOrbitalType(o.key)} style={{ padding: '3px 8px', borderRadius: 4, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 11, background: orbitalType === o.key ? 'var(--accent-light)' : 'transparent', color: orbitalType === o.key ? 'var(--accent)' : 'var(--ink-3)', border: `1px solid ${orbitalType === o.key ? 'var(--accent)' : 'var(--rule)'}` }}>{o.label}</button>
        ))}
      </div>
      <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--rule)' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: 240, display: 'block' }} width={500} height={240} />
        <div style={{ position: 'absolute', bottom: 6, left: 8, fontSize: 10, color: 'var(--ink-4)', fontFamily: 'var(--font-ui)', opacity: 0.7 }}>Drag to rotate · Scroll to zoom</div>
        <button onClick={resetCamera} style={{ position: 'absolute', bottom: 6, right: 8, padding: '3px 7px', borderRadius: 4, fontSize: 10, fontFamily: 'var(--font-ui)', cursor: 'pointer', background: 'var(--bg-elevated)', border: '1px solid var(--rule)', color: 'var(--ink-3)' }}>Reset</button>
      </div>
      <div style={{ display: 'flex', gap: 12, fontSize: 10, fontFamily: 'var(--font-ui)', color: 'var(--ink-4)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: darkMode ? '#4fa3e3' : '#2471A3', display: 'inline-block' }} />Positive phase (ψ &gt; 0)</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: darkMode ? '#e05c52' : '#C0392B', display: 'inline-block' }} />Negative phase (ψ &lt; 0)</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, color: 'var(--ink-4)', fontFamily: 'var(--font-ui)' }}>
        <span>Dot size</span>
        <input type="range" min={0.03} max={0.2} step={0.01} value={pointSize} onChange={e => setPointSize(parseFloat(e.target.value))} style={{ flex: 1, accentColor: 'var(--accent)' }} />
      </div>
    </div>
  );
}
