# Old Foodie Backend

## 简介

老吃家后端服务，基于 Node.js + Koa2 + MongoDB 开发。

## 技术栈

- **Runtime**: Node.js
- **Framework**: Koa2
- **Database**: MongoDB (Mongoose)
- **Router**: @koa/router
- **Middleware**: koa-bodyparser, @koa/cors

## 目录结构

```
backend/
├── src/
│   ├── config/         # 配置文件 (数据库连接等)
│   ├── controllers/    # 控制器 (业务逻辑)
│   ├── models/         # 数据模型 (Schema)
│   ├── routes/         # 路由定义
│   ├── middlewares/    # 中间件
│   ├── utils/          # 工具函数
│   └── app.js          # 应用入口
├── .env                # 环境变量
├── package.json
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
cd backend
npm install
```

### 2. 配置环境变量

复制 `.env` 文件并根据需要修改：

```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/old-foodie
NODE_ENV=development
```

### 3. 启动服务

开发模式：

```bash
npm run dev
```

生产模式：

```bash
npm start
```

## API 接口

- `GET /api/health`: 健康检查
- `GET /api/examples`: 获取示例列表
- `POST /api/examples`: 添加示例
