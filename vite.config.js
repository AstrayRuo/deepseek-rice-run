import { defineConfig } from 'vite';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const projectRoot=path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({mode})=>({
  build:mode==='play'?{outDir:'play',copyPublicDir:false}:undefined,
  plugins:mode==='play'?[{
    name:'local-score-label',
    transformIndexHtml(html){
      return html.replace('最好成绩会同步到线上排行榜','成绩和排行榜保存在这台电脑上');
    }
  }]:[],
  server: {
    watch:{ignored:file=>{
      const relative=path.relative(projectRoot,file).replaceAll('\\','/');
      return relative.startsWith('.sites-runtime/')||relative.startsWith('.superpowers/');
    }},
    proxy:{'/api':{target:'http://127.0.0.1:8787',changeOrigin:true}}
  }
}));
