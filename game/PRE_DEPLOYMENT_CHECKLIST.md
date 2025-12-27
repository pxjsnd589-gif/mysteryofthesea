# 🚀 部署前检查清单

## ✅ 已完成项

### 核心游戏文件
- [x] `index.html` - 主页面
- [x] `data/story.json` - 游戏剧本
- [x] `js/main.js` - 主逻辑
- [x] `js/ui.js` - UI渲染
- [x] `js/puzzle.js` - 谜题系统
- [x] `js/state.js` - 状态管理
- [x] `js/storage.js` - 存档系统

### 样式文件
- [x] `css/victorian-pixel-theme.css` - 主题样式
- [x] `css/styles.css` - 布局样式
- [x] `css/character-theme.css` - 角色主题

### 场景图片 (POI)
- [x] `assets/poi/study.png` - 书房场景
- [x] `assets/poi/town.png` - 小镇场景
- [x] `assets/poi/inn305.png` - 305房间场景
- [x] `assets/poi/innHall.png` - 旅店大厅场景

### 角色头像 (Portraits)
- [x] `assets/portraits/watson.png` - 华生
- [x] `assets/portraits/holmes.png` - 福尔摩斯
- [x] `assets/portraits/xiangcong.png` - 香葱
- [x] `assets/portraits/guard.png` - 警卫
- [x] `assets/portraits/newsboy.png` - 报童
- [x] `assets/portraits/docker.png` - 码头工人
- [x] `assets/portraits/bartender.png` - 酒保
- [x] `assets/portraits/clerk.png` - 店员
- [x] `assets/portraits/default.png` - 默认头像
- [x] `assets/portraits/codecard.png` - 代码卡头像

### 部署配置
- [x] `vercel.json` - Vercel配置
- [x] `package.json` - 项目配置

## ⚠️ 需要注意的问题

### 1. 缺失文件：clues.png
**状态**: ❌ 缺失  
**影响**: 线索获得画面会显示失败或使用默认图标  
**解决方案**: 
- 打开 `game/assets/portraits/generate-clues-placeholder.html`
- 点击下载按钮生成 `clues.png`
- 将文件放到 `game/assets/portraits/` 文件夹

### 2. 额外文件
发现以下可能不需要的文件：
- `assets/portraits/holmes长.png` - 可能是测试文件
- `assets/portraits/default1.png` - 可能是备份文件

**建议**: 删除或重命名这些文件以避免混淆

## 🧪 测试建议

### 本地测试
1. 启动本地服务器：`npm start` 或 `python3 -m http.server 8000`
2. 访问：`http://localhost:8000`
3. 测试流程：
   - [ ] 开场动画正常显示
   - [ ] Day 1 谜题可以完成
   - [ ] Day 2 代码卡显示正确头像
   - [ ] Day 3 摩斯电码谜题正常
   - [ ] Day 4 终局选择正常
   - [ ] 线索获得画面显示正确（需要clues.png）
   - [ ] 福尔摩斯对话面板正常
   - [ ] 存档/读档功能正常

### 功能测试页面
- `test-puzzles.html` - 谜题测试
- `test-characters.html` - 角色显示测试
- `test-codecard-portrait.html` - 代码卡头像测试
- `test-clues-portrait.html` - 线索头像测试

## 📦 部署步骤

### Vercel 部署
```bash
# 1. 确保已安装 Vercel CLI
npm i -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署
vercel --prod
```

### 或者通过 Vercel Dashboard
1. 访问 https://vercel.com
2. 导入 Git 仓库
3. 项目会自动检测配置并部署

## 🔍 部署后验证

部署完成后，访问生产环境URL并检查：
- [ ] 首页正常加载
- [ ] 所有图片资源正常显示
- [ ] 游戏流程完整可玩
- [ ] 没有控制台错误
- [ ] 移动端显示正常

## 📝 已知限制

1. **AI功能**: 智谱AI功能需要配置API密钥（可选功能）
2. **Supabase**: 排行榜功能需要配置Supabase（可选功能）
3. **浏览器兼容性**: 建议使用现代浏览器（Chrome, Firefox, Safari, Edge）

## 🎯 优化建议（可选）

- [ ] 压缩PNG图片以减小文件大小
- [ ] 添加 favicon.ico
- [ ] 添加 PWA 支持（manifest.json, service worker）
- [ ] 添加 Google Analytics（如需要）
- [ ] 添加 SEO meta 标签

## ✨ 当前状态

**游戏完成度**: 95%  
**可部署状态**: ⚠️ 需要添加 clues.png 后即可部署  
**建议**: 先生成 clues.png，然后进行完整测试，确认无误后部署

---

最后更新：2024-12-27
