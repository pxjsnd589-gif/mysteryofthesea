#!/bin/bash

echo "🚀 开始部署海雾迷踪游戏..."
echo ""

# 检查Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI 未安装"
    echo "请运行: npm i -g vercel"
    exit 1
fi

echo "✅ Vercel CLI 已安装"
echo "👤 当前用户: $(vercel whoami)"
echo ""

# 部署到生产环境
echo "📦 正在部署到生产环境..."
vercel --prod --confirm

echo ""
echo "✨ 部署完成！"
