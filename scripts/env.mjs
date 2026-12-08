// Reads .env so that its settings always win over anything already set in
// your shell, such as an old RESETDATA_API_KEY exported in ~/.zshrc.
// Used by `npm run agent` (scripts/agent.mjs) and the dev server (vite.config.js).

import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

// The settings in .env, or null if there's no .env file.
export function readDotEnv(path = '.env') {
  return existsSync(path) ? parseEnv(readFileSync(path, 'utf8')) : null;
}

// Copy the .env settings over `target` (e.g. process.env).
// Returns the shell's key if it was different (and is now ignored), otherwise null.
export function applyDotEnv(target, fileEnv) {
  const shellKey = target.RESETDATA_API_KEY;
  const ignoredKey = shellKey && fileEnv.RESETDATA_API_KEY && shellKey !== fileEnv.RESETDATA_API_KEY ? shellKey : null;
  Object.assign(target, fileEnv);
  return ignoredKey;
}

// Only the last 4 characters of a key, so it's safe to print.
export function keyHint(key) {
  return key ? `…${key.slice(-4)}` : '(empty)';
}
