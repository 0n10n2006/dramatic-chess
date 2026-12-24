// Builds one pinned commit of https://github.com/0n10n2006/3d-chess. To release, change `ref` and deploy again.
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const repo = '0n10n2006/3d-chess';
const ref = '2da9aa9659d34fde8390332dfc26e74a88f2e653';

const res = await fetch(`https://codeload.github.com/${repo}/tar.gz/${ref}`);
if (!res.ok) throw new Error(`Source download failed: ${res.status}`);
fs.mkdirSync('app', { recursive: true });
fs.writeFileSync('src.tgz', Buffer.from(await res.arrayBuffer()));
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });
run('tar -xzf src.tgz --strip-components=1 -C app');
fs.rmSync('src.tgz');
run('npm ci --include=dev --no-audit --no-fund', 'app');
run('npm run build', 'app');
run('npm prune --omit=dev --no-audit --no-fund', 'app');
