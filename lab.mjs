// Builds once, then runs the three pairings side by side.
import { execFileSync, spawn } from 'node:child_process';
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--ssr', 'lab.ts', '--outDir', 'node_modules/.lab', '--logLevel', 'error'], { stdio: 'inherit' });
for (const pair of ['home', 'away', 'mirror']) spawn(process.execPath, ['node_modules/.lab/lab.js', pair, process.argv[2] ?? '200'], { stdio: 'inherit' });
