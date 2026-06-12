import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatRouter from './routes/chat';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    model: process.env.MODEL_NAME
  });
});

// API 路由
app.use('/api', chatRouter);

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 启航1921 后端服务运行在 http://127.0.0.1:${PORT}`);
  console.log(`📊 模型服务地址: ${process.env.MODEL_BASE_URL}`);
});
