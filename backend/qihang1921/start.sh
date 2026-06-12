#!/bin/bash

echo "🚀 启航1921 - 快速启动脚本"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js 18+"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo ""

# 启动后端
echo "📦 启动后端服务..."
cd backend

if [ ! -f ".env" ]; then
    echo "⚠️  未找到 .env 文件，从 .env.example 创建..."
    cp .env.example .env
    echo "⚠️  请编辑 backend/.env 填入你的 API Key"
    echo ""
fi

if [ ! -d "node_modules" ]; then
    echo "📥 安装后端依赖..."
    npm install
fi

npm run dev &
BACKEND_PID=$!
echo "✅ 后端服务已启动 (PID: $BACKEND_PID)"
echo ""

# 启动前端
echo "🎨 启动前端服务..."
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo "📥 安装前端依赖..."
    npm install
fi

npm run dev &
FRONTEND_PID=$!
echo "✅ 前端服务已启动 (PID: $FRONTEND_PID)"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎉 启动完成！"
echo ""
echo "📍 前端地址: http://127.0.0.1:5173"
echo "📍 后端地址: http://127.0.0.1:3001"
echo ""
echo "⚠️  请确保 deepseek-v4-pro 模型服务运行在 http://127.0.0.1:4000"
echo ""
echo "按 Ctrl+C 停止所有服务"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 等待用户中断
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
