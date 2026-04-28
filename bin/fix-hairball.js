#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const commandsComPkgPath = require.resolve('commands-com/package.json');
const commandsComBin = path.join(
  path.dirname(commandsComPkgPath),
  'bin',
  'commands-com.js',
);

const args = ['quality', '--until', 'A', ...process.argv.slice(2)];

const child = spawn(process.execPath, [commandsComBin, ...args], {
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
