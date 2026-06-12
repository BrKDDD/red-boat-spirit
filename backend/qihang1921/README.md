# 启航1921 - 红船精神全景导览智能体

基于五节点导览路线的红色文化学习系统，为学生提供红船精神主题导览、问答学习和学习小结生成。

## 项目结构

```
qihang1921/
├── frontend/          # 前端 (Vite + React + TypeScript + Tailwind)
├── backend/           # 后端 (Node.js + Express + TypeScript)
└── .trellis/          # 项目规范和文档
```

## 快速开始

### 前置要求

1. Node.js 18+ 已安装
2. 本地运行 deepseek-v4-pro 模型服务在端口 4000

### 1. 配置后端

```bash
cd backend

# 创建环境变量文件
cp .env.example .env

# 编辑 .env，填入你的 API Key
# MODEL_BASE_URL=http://127.0.0.1:4000/v1
# MODEL_NAME=deepseek-v4-pro
# MODEL_API_KEY=your-api-key
# PORT=3001

# 启动后端服务
npm run dev
```

后端将运行在 `http://127.0.0.1:3001`

### 2. 启动前端

```bash
cd frontend

# 启动开发服务器
npm run dev
```

前端将运行在 `http://127.0.0.1:5173`

### 3. 访问应用

在浏览器中打开 `http://127.0.0.1:5173`

## 功能特性

### ✅ 已完成功能

- [x] 五节点导览路线（上海石库门、嘉兴南湖红船、红船精神展陈、人物与文献、当代传承）
- [x] 节点自动导览讲解（120-180字）
- [x] 推荐追问（每节点3个）
- [x] 自由提问与回答
- [x] 流式消息展示
- [x] 资料依据折叠区
- [x] 学习小结生成（需访问≥2节点）
- [x] 模型健康检查
- [x] 红色展馆风格界面
- [x] 桌面端响应式布局

### 🎨 视觉风格

- 主色：深红/朱红（#8B1A1A, #C8232C）
- 背景：浅米白/低饱和灰白（#FAF7F2, #F5F5F0）
- 强调：金色（#D4AF37）
- 风格：红色文化展馆式，克制现代

## 标准演示路径（6-8分钟）

1. 打开页面，简介五节点路线
2. 点击"上海石库门"节点，查看自动导览
3. 点击推荐追问："一大会议为什么要转移？"
4. 切换到"嘉兴南湖红船"节点
5. 自由提问："红船精神体现在哪些方面？"
6. 展开"资料依据"查看来源
7. 进入"当代传承"节点
8. 点击"学习小结"按钮生成小结
9. 简述云边协同架构

## 验收标准

- [x] 1. 打开页面能看到 5 个"启航1921"节点
- [x] 2. 点击节点能自动生成准确导览讲解
- [x] 3. 推荐追问和自由提问都能正常回答
- [x] 4. 回答基于知识库，不编造事实
- [x] 5. 至少访问 2 个节点后能生成学习小结
- [x] 6. 每次回答显示基于哪个节点
- [x] 7. 资料依据可查看
- [x] 8. 模型异常时界面不崩溃，有清晰提示
- [ ] 9. 准备 5 张节点主视觉图（16:9，无水印）
- [x] 10. 桌面端演示路径完整可走

## API 接口

### 后端 API

- `GET /api/nodes` - 获取所有节点
- `POST /api/introduce` - 节点导览讲解
- `POST /api/chat` - 问答对话
- `POST /api/summary` - 生成学习小结
- `GET /api/model/health` - 模型健康检查

## 技术栈

**前端**：
- Vite 5.x
- React 18+
- TypeScript 5.x
- Tailwind CSS 3.x

**后端**：
- Node.js 18+
- Express 4.x
- TypeScript

**模型**：
- deepseek-v4-pro（本地部署）

## 待完成事项

### Phase 8: 视觉资源

- [ ] 准备 5 张节点主视觉图（16:9横图，无水印）
  - shanghai-shikumen.jpg
  - nanhu-red-boat.jpg
  - red-boat-spirit.jpg
  - people-documents.jpg
  - contemporary.jpg
- [ ] 将图片放入 `frontend/public/images/` 目录

### 可选优化

- [ ] 移动端响应式优化
- [ ] 添加加载动画
- [ ] 优化流式输出性能
- [ ] 添加错误边界处理

## 开发说明

### 前端开发

```bash
cd frontend
npm run dev    # 开发模式
npm run build  # 构建生产版本
```

### 后端开发

```bash
cd backend
npm run dev    # 开发模式（使用 tsx）
npm run build  # 构建
npm start      # 生产模式
```

## 项目文档

详细规范文档位于 `.trellis/` 目录：

- `prd.md` - 产品需求文档
- `specs/tech-stack.md` - 技术栈规范
- `specs/agent-prompt.md` - 智能体提示词规范
- `specs/knowledge-base.md` - 知识库数据规范
- `context/implementation.md` - 实现上下文

## 注意事项

1. **模型服务必须运行在 4000 端口** - 启动应用前请确保本地模型服务已启动
2. **API Key 配置** - 不要将 `.env` 文件提交到代码仓库
3. **图片资源** - 当前使用占位图，需要替换为真实的节点主视觉图
4. **历史准确性** - 所有历史事实必须基于知识库，不得编造

## License

MIT
