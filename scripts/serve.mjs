// Local static production preview only. Hosted deployments use out/ directly.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
const root = resolve('out');
if (!existsSync(resolve(root, 'index.html'))) {
  console.error('Run npm run build before npm start.');
  process.exit(1);
}
const portArg = process.argv.indexOf('--port');
const port = Number(portArg < 0 ? process.env.PORT || 3000 : process.argv[portArg + 1]);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'};
createServer((req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405,{Allow:'GET, HEAD'}); return res.end(); }
  let file;
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    file = resolve(root,'.'+pathname);
    if (file!==root&&!file.startsWith(root+sep)) { res.writeHead(403); return res.end(); }
  } catch { res.writeHead(400); return res.end(); }
  if (existsSync(file)&&statSync(file).isDirectory()) file=resolve(file,'index.html');
  const ok=existsSync(file)&&statSync(file).isFile();
  if(!ok) file=resolve(root,'404.html');
  if(!existsSync(file)){res.writeHead(404);return res.end('Not found');}
  res.writeHead(ok?200:404,{'Content-Type':mime[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')return res.end();
  createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Portfolio preview: http://127.0.0.1:'+port));
