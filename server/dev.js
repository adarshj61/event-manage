import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

const api = spawn(process.execPath, ['--watch', 'server/index.js'], {
  stdio: 'inherit',
  env: process.env,
});

const vite = spawn(npmCmd, ['run', 'dev'], {
  stdio: 'inherit',
  env: process.env,
  shell: isWin,
});

function stopAll(code = 0) {
  if (!api.killed) api.kill();
  if (!vite.killed) vite.kill();
  process.exit(code);
}

api.on('exit', (code) => {
  if (code && code !== 0) stopAll(code);
});

vite.on('exit', (code) => {
  stopAll(code ?? 0);
});

process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));
