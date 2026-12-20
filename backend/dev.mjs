import { createServer } from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHttpService } from './http.mjs';
import { createFileJournal } from './file-store.mjs';

export function createDevServer(journal,options={}) {
  return createServer(createApiHandler(journal,options));
}

export function createApiHandler(journal,options={}) {
  const handle=createHttpService(journal,options);
  return (req,res)=>{
    let size=0;
    const chunks=[];
    let sent=false;
    async function respond(body) {
      if(sent) return;
      sent=true;
      const response=await handle({method:req.method,path:req.url,headers:req.headers,body});
      if(res.destroyed) return;
      res.writeHead(response.statusCode,response.headers);
      res.end(response.body);
    }
    req.on('data',chunk=>{
      if(sent) return;
      size+=chunk.length;
      if(size>4096) {
        chunks.length=0;
        // Use the shared validation path so even early rejections honor CORS.
        void respond(' '.repeat(4097));
      } else chunks.push(chunk);
    });
    req.on('end',()=>{void respond(Buffer.concat(chunks).toString('utf8'));});
    req.on('error',()=>{void respond('{');});
  };
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const file=process.env.BOARD_FILE || fileURLToPath(new URL('./data/events.ndjson',import.meta.url));
  const port=Number(process.env.BOARD_PORT || 8787);
  const options=process.env.BOARD_ALLOWED_ORIGINS ? {allowedOrigins:process.env.BOARD_ALLOWED_ORIGINS.split(',').map(x=>x.trim()).filter(Boolean)} : {};
  const server=createDevServer(createFileJournal(file),options);
  server.listen(port,'127.0.0.1',()=>console.log(`Leaderboard listening on http://127.0.0.1:${server.address().port}`));
}
