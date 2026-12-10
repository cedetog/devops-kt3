const http = require('node:http');

function createApp() {

  return http.createServer(async (request, response) => {

    if (request.method === 'GET' && request.url === '/') {
      return response.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'}).end('KT3 App');
    }
    if (request.method === 'GET' && request.url === '/health') {
      return response.writeHead(200, {'Content-Type': 'application/json'}).end('{"status":"ok"}');
    }

    return response.writeHead(404).end();
  });
}

if (require.main === module) {
  createApp().listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
}
module.exports = { createApp };
