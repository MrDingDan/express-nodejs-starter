# Change: 初始化 Express 最小化服务器

## Why
作为 Node.js 新手想要练手，需要一个最简单的 Express 后端项目作为学习起点。

## What Changes
- 初始化 Node.js 项目结构
- 添加 Express 框架依赖
- 创建基础的 HTTP 服务器
- 实现两个简单的 API 端点（GET /health 健康检查，GET /api/hello 示例接口）
- 添加基本的错误处理
- 配置开发环境（nodemon 热重载）

## Impact
- 新增功能：basic-server（基础服务器能力）
- 新增文件：
  - `package.json` - 项目配置和依赖
  - `src/index.js` - 服务器入口文件
  - `.gitignore` - Git 忽略配置
  - `README.md` - 项目说明文档