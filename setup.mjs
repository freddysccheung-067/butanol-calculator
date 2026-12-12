#!/usr/bin/env node
/**
 * One-command setup: install → build → preview.
 * Usage: node setup.mjs [--dev]
 *   --dev  run the dev server instead of building+previewing.
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { platform } from 'node:os';

const npmCmd = platform() === 'win32' ? 'npm.cmd' : 'npm';

const wantDev = process.argv.includes('--dev');

function run(cmd, args, label) {
  return new Promise((resolve, reject) => {
    console.log(`\n▶ ${label}`);
    const child = spawn(npmCmd, args, { stdio: 'inherit', shell: platform() === 'win32' });
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${label} failed with exit code ${code}`));
    });
    child.on('error', reject);
  });
}

async function main() {
  console.log('🧪 Butanol Calculator — Periodic Table setup');

  if (!existsSync('package.json')) {
    console.error('✗ Run this script from the repository root (package.json not found).');
    process.exit(1);
  }

  if (!existsSync('node_modules')) {
    await run(npmCmd, ['install'], 'Installing dependencies');
  } else {
    console.log('\n✔ node_modules exists — skipping install');
  }

  if (wantDev) {
    await run(npmCmd, ['run', 'dev'], 'Starting dev server');
  } else {
    await run(npmCmd, ['run', 'build'], 'Building production bundle');
    console.log('\n✔ Build complete → dist/');
    await run(npmCmd, ['run', 'preview'], 'Previewing production build');
  }
}

main().catch((err) => {
  console.error(`\n✗ ${err.message}`);
  process.exit(1);
});
