import fs from 'node:fs';
import path from 'node:path';
import { startServer } from './server.js';

const projectRoot = process.cwd();

function ensureDir(p) {
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
}

ensureDir(path.join(projectRoot, '.orchestrator'));
ensureDir(path.join(projectRoot, 'docs', 'spec'));
ensureDir(path.join(projectRoot, 'docs', 'plans'));

startServer(projectRoot);
