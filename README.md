# 启航1921 - 红船精神全景导览系统

一个基于 React + Express + AI 的红船精神交互式学习平台，通过智能对话和可视化展示，帮助用户深入了解中国共产党诞生的历史。

## 项目简介

本系统以"红船精神"为主题，通过5个历史节点的串联，结合AI智能导览，为用户提供沉浸式的党史学习体验。

### 核心功能

- 📚 **五节点知识库**：上海石库门、嘉兴南湖红船、红船精神展陈、人物与文献、当代传承
- 💬 **AI智能对话**：基于本地大模型的智能问答系统
- 🎯 **推荐追问**：每个节点提供精心设计的推荐问题
- 📝 **学习小结**：访问多个节点后可生成学习总结
- 🎨 **党政风格设计**：红金配色，庄重大气的视觉呈现

## 技术栈

**前端：**
- React 18 + TypeScript
- TailwindCSS
- react-image-gallery

**后端：**
- Node.js + Express
- 本地大模型集成（Ollama）
- 流式响应支持

## 快速开始

### 1. 环境要求

- Node.js >= 18
- npm >= 9
- Ollama（本地大模型）

### 2. 安装依赖

```bash
# 安装前端依赖
cd frontend
npm install

# 安装后端依赖
cd ../backend
npm install
```

### 3. 启动本地大模型

```bash
# 安装 Ollama
brew install ollama

# 启动服务
ollama serve

# 下载模型（推荐 qwen2.5）
ollama pull qwen2.5
```

### 4. 启动项目

```bash
# 启动后端服务（端口 3000）
cd backend
npm start

# 启动前端服务（端口 5173）
cd frontend
npm run dev
```

访问 http://localhost:5173 即可使用。

## 项目结构

```
qihang1921/
├── frontend/               # 前端 React 应用
│   ├── src/
│   │   ├── components/    # React 组件
│   │   ├── data/          # 节点知识库数据
│   │   ├── services/      # API 服务
│   │   └── types/         # TypeScript 类型定义
│   └── public/
│       └── images/        # 历史图片资源
├── backend/               # 后端 Express 服务
│   ├── server.js          # 服务入口
│   └── knowledge/         # 知识库数据
└── README.md
```

## 功能说明

### 节点导览

点击左侧节点卡片进入对应的历史场景，查看：
- 历史图片
- 节点摘要
- 历史事实
- 精神内涵
- 资料依据

### 智能问答

在右侧对话面板中：
- 点击推荐问题快速提问
- 手动输入自定义问题
- 获得基于知识库的AI回答

### 学习小结

访问2个及以上节点后，点击"小结"按钮，系统将生成：
- 访问节点回顾
- 核心精神总结
- 学习建议

## 开发说明

### 添加新节点

在 `frontend/src/data/nodes.ts` 中按格式添加节点数据，并在 `frontend/public/images/` 中添加对应图片。

### 切换模型

修改 `backend/server.js` 中的 `MODEL_NAME` 变量，支持任何 Ollama 模型。

## 致谢

- 历史资料参考：中共一大会址纪念馆、嘉兴南湖革命纪念馆
- 技术支持：Anthropic Claude、Ollama

## 许可证

本项目仅供学习交流使用。
