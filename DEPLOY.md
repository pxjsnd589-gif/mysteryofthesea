# 🚀 部署指南

## 当前状态

✅ 游戏核心功能完整  
✅ 所有必需文件已就绪  
⚠️ 需要生成 `clues.png` 文件（可选，不影响核心游戏）

## 快速部署步骤

### 方案 1: Vercel CLI（推荐）

```bash
# 1. 安装 Vercel CLI（如果还没安装）
npm i -g vercel

# 2. 登录
vercel login

# 3. 部署到生产环境
vercel --prod
```

### 方案 2: Vercel Dashboard

1. 访问 https://vercel.com/new
2. 导入你的 Git 仓库
3. Vercel 会自动检测配置
4. 点击 "Deploy"

### 方案 3: GitHub Pages

```bash
# 1. 确保代码已推送到 GitHub

# 2. 在仓库设置中启用 GitHub Pages
# Settings -> Pages -> Source: main branch -> /game folder

# 3. 访问 https://yourusername.github.io/your-repo-name/
```

## 部署前准备（可选）

### 生成缺失的 clues.png

1. 在浏览器中打开：
   ```
   game/assets/portraits/generate-clues-placeholder.html
   ```

2. 点击"下载 clues.png"按钮

3. 将下载的文件放到：
   ```
   game/assets/portraits/clues.png
   ```

### 清理测试文件（可选）

如果不想部署测试文件，可以删除：
```bash
rm game/test-*.html
rm game/assets/portraits/generate-*.html
rm game/assets/portraits/*.html
```

## 部署后验证

访问部署的URL，检查：

1. **首页加载** ✓
   - 开场画面正常显示
   - 开始游戏按钮可点击

2. **游戏流程** ✓
   - Day 1: 时钟谜题可以完成
   - Day 2: 二进制谜题可以完成
   - Day 3: 摩斯电码谜题可以完成
   - Day 4: 终局选择可以完成

3. **资源加载** ✓
   - 场景图片正常显示
   - 角色头像正常显示
   - 没有404错误

4. **功能测试** ✓
   - 存档/读档正常
   - 福尔摩斯对话面板正常
   - 线索面板正常

## 环境变量（可选功能）

如果要启用AI功能，需要配置：

### Vercel 环境变量
在 Vercel Dashboard -> Settings -> Environment Variables 添加：
```
ZHIPU_API_KEY=your_api_key_here
```

### Supabase（排行榜功能）
```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
```

## 常见问题

### Q: 图片不显示？
A: 检查路径是否正确，Vercel部署时路径是相对于game文件夹的。

### Q: 404错误？
A: 检查 `vercel.json` 配置，确保路由设置正确。

### Q: 游戏无法开始？
A: 打开浏览器控制台（F12）查看错误信息。

### Q: clues.png 缺失会怎样？
A: 线索获得画面会显示默认图标（🔎），不影响游戏进行。

## 性能优化（可选）

### 图片压缩
```bash
# 使用 imagemin 或在线工具压缩PNG
# 可以减小约30-50%的文件大小
```

### 添加缓存
在 `vercel.json` 中添加：
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## 部署命令总结

```bash
# 开发环境测试
npm start

# 部署到 Vercel
vercel --prod

# 查看部署状态
vercel ls

# 查看部署日志
vercel logs
```

## 成功部署后

你的游戏将可以通过以下URL访问：
- Vercel: `https://your-project.vercel.app`
- 自定义域名: 在 Vercel Dashboard 中配置

---

🎮 祝部署顺利！如有问题，查看 `PRE_DEPLOYMENT_CHECKLIST.md`
