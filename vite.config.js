import { defineConfig } from 'vite';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const projectRoot=path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  server: {
    watch:{ignored:file=>{
      const relative=path.relative(projectRoot,file).replaceAll('\\','/');
      return relative.startsWith('.sites-runtime/')||relative.startsWith('.superpowers/');
    }},
    proxy:{'/api':{target:'http://127.0.0.1:8787',changeOrigin:true}}
  }
});
