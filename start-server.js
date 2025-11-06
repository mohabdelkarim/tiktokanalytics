const { spawn } = require('child_process');
const path = require('path');

// Start Vite dev server
const viteProcess = spawn('node', ['node_modules/.bin/vite'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

viteProcess.on('error', (error) => {
  console.error('Failed to start Vite server:', error);
});

viteProcess.on('exit', (code) => {
  console.log(`Vite server exited with code ${code}`);
});

console.log('Starting Vite development server...');
