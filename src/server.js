import http from 'node:http';

export function startServer(projectRoot) {
  const server = http.createServer((req, res) => {
    if (req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <html>
          <body style="font-family: sans-serif; max-width: 900px; margin: 40px auto;">
            <h2>Orchestrator AI</h2>
            <p>Project: ${projectRoot}</p>
            <textarea style="width:100%;height:180px;" placeholder="Опиши задачу"></textarea>
            <br /><br />
            <button onclick="alert('Пока это стартовая версия. Следующий шаг — подключить Claude и Codex.')">Запустить</button>
          </body>
        </html>
      `);
      return;
    }

    res.writeHead(404);
    res.end('Not found');
  });

  const port = 4317;
  server.listen(port, () => {
    console.log(`Orchestrator started: http://localhost:${port}`);
  });
}
