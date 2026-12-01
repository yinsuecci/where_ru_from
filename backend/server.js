import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { openGame, check } from './game.js';

const game = openGame(process.env.DB_PATH || fileURLToPath(new URL('./data/game.sqlite',import.meta.url)));
async function body(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({destroyOnReturn:false})) {
    size += chunk.length;
    check(size <= 64 * 1024,413,'请求体过大');
    chunks.push(chunk);
  }
  let input;
  try { input = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); }
  catch { check(false,400,'JSON 格式无效'); }
  check(input && typeof input === 'object' && !Array.isArray(input),400,'需要 JSON 对象');
  return input;
}
const server = http.createServer(async (req,res) => {
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  try {
    const path = req.url.split('?')[0];
    if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
    let result;
    if (req.method === 'GET' && path === '/api/health') result = {status:'ok',mode:'live'};
    else if (req.method === 'GET' && path === '/api/stats') result = game.stats();
    else if (req.method === 'GET' && path === '/api/admin/overview') result = game.adminOverview();
    else if (req.method === 'POST' && path === '/api/questions') {
      result = game.contribute(await body(req));
      res.statusCode = 201;
    } else if (req.method === 'POST' && path === '/api/sessions') {
      await body(req);
      result = game.create();
    } else if (req.method === 'DELETE' && path.startsWith('/api/admin/contributions/')) {
      const id = decodeURIComponent(path.slice('/api/admin/contributions/'.length));
      result = game.deleteContribution(id);
    } else {
      const match = /^\/api\/sessions\/([^/]+)\/(answer|feedback)$/.exec(path);
      check(match && req.method === 'POST',404,'接口不存在');
      result = game[match[2]](match[1],await body(req));
    }
    res.end(JSON.stringify(result));
  } catch (err) {
    res.statusCode = err.status ?? 500;
    if (!err.status) console.error('API error', req.method, err.code ?? err.name);
    res.end(JSON.stringify({message:err.status ? err.message : '服务内部错误'}));
  }
});
server.listen(Number(process.env.PORT ?? 8000),process.env.HOST || undefined,() => {
  const port = server.address().port;
  console.log('Listening at http://localhost:'+port);
  process.send?.({port});
});
function stop() {
  server.close(() => { game.close(); process.disconnect?.(); });
}
process.once('SIGTERM',stop);
process.once('SIGINT',stop);
process.on('message',msg => { if (msg === 'stop') stop(); });
