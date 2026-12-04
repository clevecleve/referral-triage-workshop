// `npm run agent`: start OpenCode with your ResetData settings from .env.
//
// OpenCode doesn't read .env by itself, so this loads it first and then
// starts OpenCode in this folder. Same command on every computer.

import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';

if (!existsSync('.env')) {
  console.error('No .env file found. Copy .env.example to .env and add your ResetData API key.');
  process.exit(1);
}

process.loadEnvFile('.env');

for (const name of ['RESETDATA_API_KEY', 'RESETDATA_BASE_URL']) {
  if (!process.env[name]) {
    console.error(`${name} is empty in .env. See .env.example.`);
    process.exit(1);
  }
}

// --standalone runs OpenCode with its own private server, so it sees the
// settings loaded above (instead of a background service started earlier).
// On Windows `opencode` is an npm shim (opencode.cmd), which Node's spawn can
// only launch through a shell, so pass the whole command line as one string.
const extraArgs = process.argv.slice(2);
const opencode =
  process.platform === 'win32'
    ? spawn(`opencode --standalone ${extraArgs.join(' ')}`.trim(), {
        stdio: 'inherit',
        env: process.env,
        shell: true,
      })
    : spawn('opencode', ['--standalone', ...extraArgs], {
        stdio: 'inherit',
        env: process.env,
      });

opencode.on('error', (err) => {
  if (err.code === 'ENOENT') {
    console.error('OpenCode is not installed, or not on your PATH. See the README for install steps.');
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

opencode.on('exit', (code) => process.exit(code ?? 0));
