# 老吃家前端开发指南

## 项目简介

老吃家是一个专注于在地图上展示网红博主探店信息的平台，使用Taro框架开发，支持多端部署（微信、抖音、快手等小程序）。

## 技术栈

- **框架**：Taro 4.1.9 + React
- **语言**：TypeScript
- **样式**：Less
- **构建工具**：Vite
- **地图SDK**：高德地图

## 开发环境搭建

### 1. 安装依赖

```bash
# 全局安装Taro CLI
npm install -g @tarojs/cli

# 进入前端目录
cd frontend

# 安装项目依赖
yarn install
```

### 2. 启动开发服务器

#### H5开发模式（推荐）
```bash
npm run dev:h5
# 访问地址: http://localhost:10086/
```

#### 微信小程序开发
```bash
npm run dev:weapp
# 使用微信开发者工具导入dist目录
```

#### 抖音小程序开发
```bash
npm run dev:tt
# 使用抖音开发者工具导入dist目录
```

#### 快手小程序开发
```bash
npm run dev:kwai
# 使用快手开发者工具导入dist目录
```

## 项目结构

```
frontend/
├── config/             # Taro配置目录
├── src/                # 源代码目录
│   ├── pages/          # 页面组件
│   │   └── index/      # 首页
│   ├── components/     # 通用组件
│   ├── services/       # API服务
│   ├── utils/          # 工具函数
│   ├── assets/         # 静态资源
│   ├── app.config.ts   # 全局配置
│   ├── app.less        # 全局样式
│   └── app.ts          # 应用入口
├── package.json        # 项目配置
└── README.md           # 开发指南
```

## 开发流程

### 1. 创建新页面

使用Taro CLI创建新页面：

```bash
# 进入前端目录
cd frontend

# 创建新页面
taro new page <页面名称>
```

### 2. 组件开发

在 `src/components/` 目录下创建通用组件，例如：

```tsx
// src/components/MapMarker/index.tsx
import { View } from '@tarojs/components'
import './index.less'

interface MapMarkerProps {
  title: string
  position: { latitude: number; longitude: number }
}

export default function MapMarker(props: MapMarkerProps) {
  return (
    <View className="map-marker">
      <View className="marker-title">{props.title}</View>
    </View>
  )
}
```

### 3. API服务

在 `src/services/` 目录下创建API服务：

```ts
// src/services/api.ts
import Taro from '@tarojs/taro'

export const fetchShopList = async (params) => {
  const res = await Taro.request({
    url: 'https://api.example.com/shops',
    method: 'GET',
    data: params
  })
  return res.data
}
```

### 4. 工具函数

在 `src/utils/` 目录下创建工具函数：

```ts
// src/utils/map.ts
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  // 计算两点距离的逻辑
  return distance
}
```

### 5. 页面配置

每个页面需要创建对应的配置文件：

```ts
// src/pages/index/index.config.ts
export default {
  navigationBarTitleText: '老吃家',
  usingComponents: {
    'map': 'ec-canvas'
  }
}
```

## 构建与部署

### 构建生产版本

#### H5版本
```bash
npm run build:h5
# 构建产物在 dist 目录
```

#### 微信小程序版本
```bash
npm run build:weapp
# 构建产物在 dist 目录，使用微信开发者工具上传
```

#### 抖音小程序版本
```bash
npm run build:tt
# 构建产物在 dist 目录，使用抖音开发者工具上传
```

#### 快手小程序版本
```bash
npm run build:kwai
# 构建产物在 dist 目录，使用快手开发者工具上传
```

## 代码规范

- **组件命名**：使用 PascalCase 命名法，例如 `MapMarker`
- **文件命名**：组件文件使用 PascalCase，其他文件使用 kebab-case
- **代码风格**：遵循 ESLint 规范，使用 Prettier 格式化
- **提交规范**：使用 Conventional Commits 规范

## 常见问题

### 1. 高德地图SDK导入

```tsx
// 在页面中导入高德地图SDK
import amap from '@amap/amap-wx'

// 初始化地图
const myAmapFun = new amap.AMapWX({key: '你的高德地图key'})
```

### 2. 跨端兼容

```tsx
import Taro from '@tarojs/taro'

// 使用 Taro API 确保跨端兼容
Taro.getLocation({
  type: 'gcj02',
  success: (res) => {
    console.log('获取位置成功', res)
  }
})
```

### 3. 性能优化

- 使用 `React.memo` 缓存组件
- 合理使用 `useState` 和 `useEffect`
- 图片使用懒加载
- 避免在渲染中执行复杂计算

## 注意事项

1. **API Key**：高德地图需要在 `app.config.ts` 中配置 API Key
2. **权限配置**：小程序需要在 `app.json` 中配置相关权限（如位置权限）
3. **版本控制**：每次构建前请确保更新版本号
4. **代码提交**：提交代码前请执行 `yarn lint` 检查代码规范

## 联系方式

- **项目地址**：https://github.com/HuangHongHui-FE/old-foodie
- **文档地址**：本文件
