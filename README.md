# 苏新消费数据中枢平台 - 政府管理端

一个现代化的政府消费数据管理和分析平台，专为G端政府管理设计。

## 🏛️ 项目概述

苏新消费数据中枢平台是一个完整的政府级消费数据管理解决方案，提供政策制定、市场运营、风险控制、财务结算等核心功能模块。

## ✨ 核心功能

### 📊 八大核心模块
- **工作台** - 数据概览与统计图表
- **政策设计** - 消费政策制定与管理
- **市场运营** - 市场活动运营管理
- **内容商务** - 内容与商务合作管理
- **风险控制** - 风险监控与预警
- **财务结算** - 财务数据与结算
- **战略决策** - 数据分析与决策支持
- **系统管理** - 系统配置与用户管理

## 🚀 技术栈

- **前端框架**: React 19.1.1 + TypeScript
- **路由管理**: React Router v7
- **样式框架**: Tailwind CSS v4.1.13
- **数据可视化**: Recharts (折线图、柱状图、饼图)
- **图标库**: Lucide React
- **状态管理**: Zustand
- **构建工具**: Vite
- **开发环境**: Node.js v24.11.1

## 🎯 项目特色

### 🎨 UI/UX 设计
- 政府专业风格设计
- 蓝色主题配色方案
- 响应式布局适配
- 交互动画效果
- 中文本土化界面

### 📱 响应式设计
- 桌面端: 完整功能展示
- 平板端: 自适应布局
- 移动端: 优化触控体验

### 📈 数据可视化
- 实时数据统计
- 多维度图表展示
- 交互式数据探索
- 导出功能支持

## 🛠️ 快速开始

### 环境要求
- Node.js >= 18.0.0
- npm 或 yarn

### 安装依赖
```bash
npm install
# 或者
yarn install
```

### 开发环境
```bash
npm run dev
# 或者
yarn dev
```

应用将在 `http://localhost:5173` 启动

### 生产构建
```bash
npm run build
# 或者
yarn build
```

## 📦 Docker 部署

构建镜像:
```bash
docker build -t suxin-platform .
```

运行容器:
```bash
docker run -p 3000:3000 suxin-platform
```

## 🏗️ 项目结构

```
suxin-platform/
├── app/                    # 应用源码
│   ├── components/         # 公共组件
│   ├── routes/            # 页面路由
│   ├── app.css            # 全局样式
│   ├── root.tsx           # 根组件
│   └── routes.ts          # 路由配置
├── public/                # 静态资源
├── test-*.html           # 测试文件
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
├── vite.config.ts        # Vite配置
└── Dockerfile            # Docker配置
```

## 🔧 核心组件

### Layout.tsx
主要布局组件，包含:
- 响应式侧边栏导航
- 顶部导航栏
- 用户信息显示
- 通知系统

### 数据可视化组件
- 折线图: 趋势分析
- 柱状图: 对比分析
- 饼图: 占比分析
- 统计卡片: 关键指标

## 🎨 设计系统

### 色彩方案
- 主色: 蓝色系 (#3B82F6, #1E40AF)
- 辅助色: 绿色、紫色、橙色、红色
- 中性色: 灰色系

### 字体系统
- 主要字体: 系统默认中文字体
- 字号层级: 12px, 14px, 16px, 18px, 20px, 24px
- 字重: normal (400), medium (500), semibold (600), bold (700)

## 📋 开发规范

### 代码规范
- TypeScript 严格模式
- ESLint 代码检查
- 组件化开发
- 响应式设计优先

### 命名规范
- 组件: PascalCase
- 变量: camelCase
- 常量: UPPER_SNAKE_CASE
- 文件: 小写连字符

## 🚀 部署方案

支持多种部署方式:
- **Vercel**: 一键部署
- **Netlify**: 静态站点部署
- **Docker**: 容器化部署
- **云服务**: AWS, Google Cloud, Azure

## 📄 许可证

MIT License

## 👥 贡献者

Developer - 项目开发和维护

## 📞 联系方式

如有问题或建议，欢迎通过以下方式联系:
- 提交 Issue
- 发送邮件

---

**苏新消费数据中枢平台** - 为政府消费数据管理提供专业解决方案