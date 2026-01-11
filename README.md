# 老吃家 (Old Foodie)

一个专注于在地图上展示网红博主探店信息的平台，方便用户直接搜索和发现美食。

## 项目介绍

老吃家是一个专注于美食探店领域的应用，旨在为用户提供：
- 在地图上展示各个网红博主的探店信息
- 方便用户直接搜索感兴趣的餐厅和美食
- 查看博主的详细探店评价和推荐
- 地图标注显示店铺位置及简介

## 技术栈

- 前端：Taro（支持打包成微信、快手、抖音等小程序） + 高德地图SDK
- 后端：Node.js + Koa（最新版本）
- 数据库：MongoDB

## 安装步骤

1. 克隆仓库
```bash
git clone https://github.com/HuangHongHui-FE/old-foodie.git
cd old-foodie
```

2. 安装依赖

### 前端依赖
```bash
# 安装Taro CLI
npm install -g @tarojs/cli

# 进入前端目录
cd frontend

# 安装项目依赖
npm install
```

### 后端依赖
```bash
# 进入后端目录
cd backend

# 安装依赖
npm install
```

3. 启动项目

### 启动后端服务
```bash
# 进入后端目录
cd backend

# 启动服务
npm run dev
```

### 启动前端开发
```bash
# 进入前端目录
cd frontend

# 微信小程序
npm run dev:weapp

# 抖音小程序
npm run dev:tt

# 快手小程序
npm run dev:kwai
```

## 项目结构

```
old-foodie/
├── README.md          # 项目说明
├── .gitignore         # Git忽略文件
├── frontend/          # 前端目录（Taro项目）
│   ├── package.json   # 前端项目配置
│   ├── src/           # 前端源代码目录
│   │   ├── pages/     # 页面组件
│   │   ├── components/ # 通用组件
│   │   ├── services/  # API服务
│   │   ├── utils/     # 工具函数
│   │   └── assets/    # 静态资源
│   └── config/        # Taro配置目录
└── backend/           # 后端目录
    ├── package.json   # 后端项目配置
    ├── src/           # 后端源代码
    │   ├── routes/    # 路由
    │   ├── controllers/ # 控制器
    │   ├── models/    # 数据模型
    │   ├── services/  # 业务逻辑
    │   └── config/    # 配置文件
    └── app.js         # 后端入口文件
```

## 贡献指南

欢迎提交Issue和Pull Request来帮助改进这个项目！

## 许可证

MIT License

## 联系方式

- GitHub: [HuangHongHui-FE](https://github.com/HuangHongHui-FE)
