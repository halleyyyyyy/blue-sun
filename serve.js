const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,types={'.html':'text/html','.svg':'image/svg+xml','.png':'image/png','.js':'text/javascript','.css':'text/css'};
http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
if(!f.startsWith(root))return s.writeHead(403).end();fs.readFile(f,(e,d)=>{if(e)return s.writeHead(404).end();s.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});s.end(d);});}).listen(process.env.PORT||5180);
