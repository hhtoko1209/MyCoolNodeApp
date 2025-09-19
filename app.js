const http = require('http');

// Dùng cổng Heroku cung cấp hoặc fallback 3000 khi chạy local
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  // Thêm charset để hiển thị tiếng Việt không bị lỗi
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<h1>Hi. I\'m Hoang Tram</h1>');
});

server.listen(port, () => {
  console.log(`✅ Server running at port ${port}`);
});
