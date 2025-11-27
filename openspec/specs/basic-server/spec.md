# basic-server Specification

## Purpose
提供基础的 Express.js HTTP 服务器能力，包括健康检查、示例 API 端点、错误处理和开发环境支持。适合作为 Node.js 新手的学习起点。
## Requirements
### Requirement: HTTP 服务器启动
系统 MUST 能够启动一个 HTTP 服务器并监听指定端口。

#### Scenario: 服务器成功启动
- **WHEN** 执行 `npm run dev` 或 `npm start` 命令
- **THEN** 服务器应在指定端口启动（默认 3002）
- **AND** 控制台输出服务器运行信息

#### Scenario: 端口已被占用
- **WHEN** 指定端口已被其他进程占用
- **THEN** 服务器应输出错误信息
- **AND** 进程应优雅退出

### Requirement: 健康检查端点
系统 MUST 提供健康检查 API 端点，用于监控服务状态。

#### Scenario: 健康检查成功
- **WHEN** 发送 GET 请求到 `/health`
- **THEN** 返回 HTTP 200 状态码
- **AND** 返回 JSON 格式响应 `{"status": "ok"}`

### Requirement: 示例 API 端点
系统 MUST 提供一个示例 API 端点，展示基本的请求响应流程。

#### Scenario: 获取问候消息
- **WHEN** 发送 GET 请求到 `/api/hello`
- **THEN** 返回 HTTP 200 状态码
- **AND** 返回 JSON 格式响应包含 `message` 字段

#### Scenario: 带参数的问候消息
- **WHEN** 发送 GET 请求到 `/api/hello?name=张三`
- **THEN** 返回 HTTP 200 状态码
- **AND** 返回个性化问候消息包含提供的名称

### Requirement: 错误处理
系统 MUST 处理未定义的路由和服务器错误。

#### Scenario: 访问不存在的路由
- **WHEN** 发送请求到未定义的路由（如 `/unknown`）
- **THEN** 返回 HTTP 404 状态码
- **AND** 返回 JSON 格式错误消息

#### Scenario: 服务器内部错误
- **WHEN** 处理请求时发生未捕获的错误
- **THEN** 返回 HTTP 500 状态码
- **AND** 返回通用错误消息（生产环境不暴露详细错误信息）

### Requirement: 开发体验
系统 MUST 支持开发模式下的代码热重载。

#### Scenario: 代码修改后自动重启
- **WHEN** 在开发模式下修改源代码文件
- **THEN** 服务器应自动重启
- **AND** 控制台输出重启信息

### Requirement: 项目配置
系统 MUST 包含完整的项目配置和文档。

#### Scenario: 查看项目依赖
- **WHEN** 查看 package.json 文件
- **THEN** 应包含 Express 核心依赖
- **AND** 应包含 nodemon 开发依赖
- **AND** 应定义 start 和 dev 启动脚本

#### Scenario: 阅读项目文档
- **WHEN** 打开 README.md 文件
- **THEN** 应包含项目简介
- **AND** 应包含安装步骤
- **AND** 应包含运行说明
- **AND** 应包含 API 端点列表

