const express = require('express');

const app = express();
const PORT = process.env.PORT || 3002;

// 基础中间件 - JSON 解析
app.use(express.json());

// 请求日志中间件
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 示例 API 端点
app.get('/api/hello', (req, res) => {
  const name = req.query.name;

  if (name) {
    res.json({
      message: `你好，${name}！欢迎使用 Express.js`
    });
  } else {
    res.json({
      message: '你好！欢迎使用 Express.js'
    });
  }
});

// 404 错误处理
app.use((req, res) => {
  res.status(404).json({
    error: '未找到请求的资源',
    path: req.url
  });
});

// 全局错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);

  res.status(500).json({
    error: '服务器内部错误'
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📋 健康检查: http://localhost:${PORT}/health`);
  console.log(`👋 示例接口: http://localhost:${PORT}/api/hello`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ 端口 ${PORT} 已被占用，请更改 PORT 环境变量或关闭占用该端口的程序`);
    process.exit(1);
  } else {
    console.error('❌ 服务器启动失败:', err);
    process.exit(1);
  }
});