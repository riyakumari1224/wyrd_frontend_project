import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Keeps root `data/` as the single source of truth across dev, preview, and static builds.
 */
function serveAndCopyDataPlugin() {
  const dataDir = path.resolve(process.cwd(), 'data');

  const serveDataMiddleware = (req, res, next) => {
    const cleanUrl = (req.url || '').split('?')[0];
    if (cleanUrl.startsWith('/data/')) {
      const rel = cleanUrl.slice('/data/'.length);
      const filePath = path.join(dataDir, rel);
      if (filePath.startsWith(dataDir) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        fs.createReadStream(filePath).pipe(res);
        return;
      }
    }
    next();
  };

  return {
    name: 'serve-and-copy-data',
    configureServer(server) {
      server.middlewares.use(serveDataMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveDataMiddleware);
    },
    closeBundle() {
      const outDataDir = path.resolve(process.cwd(), 'dist', 'data');
      if (fs.existsSync(dataDir)) {
        fs.mkdirSync(outDataDir, { recursive: true });
        for (const entry of fs.readdirSync(dataDir)) {
          const src = path.join(dataDir, entry);
          const dest = path.join(outDataDir, entry);
          if (fs.statSync(src).isFile()) {
            fs.copyFileSync(src, dest);
          }
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), serveAndCopyDataPlugin()],
});
