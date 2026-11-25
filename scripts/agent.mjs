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
// On Windows, npm installs global CLIs as .cmd shims, which Node only
// spawns through a shell — so turn one on there (and only there).
const opencode = spawn('opencode', ['--standalone', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
  ...(process.platform === 'win32' ? { shell: true } : {}),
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
