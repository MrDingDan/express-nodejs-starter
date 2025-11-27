# Express.js 入门项目

一个简单的 Express.js 后端入门项目，适合 Node.js 新手学习和练手。

## 功能特性

- ✅ Express.js 服务器
- ✅ 健康检查端点
- ✅ 示例 API 接口
- ✅ 请求日志
- ✅ 错误处理
- ✅ 开发模式热重载

## 技术栈

- **Node.js** - JavaScript 运行时
- **Express.js** - Web 框架
- **nodemon** - 开发工具（热重载）

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:3002` 启动

### 3. 生产环境启动

```bash
npm start
```

## API 端点

### 健康检查

检查服务器运行状态

**请求**
```
GET /health
```

**响应**
```json
{
  "status": "ok"
}
```

### 问候接口

返回问候消息

**请求**
```
GET /api/hello
GET /api/hello?name=张三
```

**响应示例 1**（无参数）
```json
{
  "message": "你好！欢迎使用 Express.js"
}
```

**响应示例 2**（带 name 参数）
```json
{
  "message": "你好，张三！欢迎使用 Express.js"
}
```

## 环境变量

创建 `.env` 文件来自定义配置：

```env
PORT=3002
```

## 项目结构

```
express_nodejs/
├── src/
│   └── index.js      # 服务器入口文件
├── .gitignore        # Git 忽略配置
├── package.json      # 项目配置
└── README.md         # 项目文档
```

## 测试接口

使用 curl 测试：

```bash
# 健康检查
curl http://localhost:3002/health

# 问候接口
curl http://localhost:3002/api/hello
curl http://localhost:3002/api/hello?name=小明

# 测试 404
curl http://localhost:3002/notfound
```

## 下一步学习

- 添加更多路由
- 连接数据库（MongoDB、MySQL）
- 添加用户认证
- 使用中间件（CORS、日志等）
- 编写单元测试

## License

MIT
