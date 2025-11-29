const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 静态文件服务
app.use(express.static(path.join(__dirname, 'public')));

// API路由
app.get('/api/hello', (req, res) => {
  res.json({ 
    message: 'Hello from Render!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/api/info', (req, res) => {
  res.json({
    service: 'Hello Render Demo',
    version: '1.0.0',
    status: 'Running smoothly!',
    serverTime: new Date().toLocaleString()
  });
});

// 健康检查端点（Render需要）
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// 根路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🚀 Server is running!
📍 Local: http://localhost:${PORT}
🌐 Environment: ${process.env.NODE_ENV || 'development'}
📊 Memory usage: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB
  `);
});

// 优雅关闭处理
process.on('SIGTERM', () => {
  console.log('Received SIGTERM, shutting down gracefully');
  process.exit(0);
});

