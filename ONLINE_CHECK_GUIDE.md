# 🔍 线上部署检查指南

## 📋 快速检查清单

### 1️⃣ 访问GitHub仓库
**URL**: https://github.com/FlameAIStudio/PyroGPT-com

**检查项**:
- [ ] 代码已成功推送
- [ ] 最新提交显示正确
- [ ] 所有文件都在仓库中

---

### 2️⃣ 检查Vercel部署状态

**访问**: https://vercel.com/dashboard

**检查项**:
- [ ] 项目已连接到GitHub仓库
- [ ] 最新部署状态为"Ready"
- [ ] 没有构建错误
- [ ] 生成了访问URL

**常见Vercel URL格式**:
- `https://pyro-gpt-com.vercel.app`
- `https://pyro-gpt-com-[hash].vercel.app`
- `https://[project-name].vercel.app`

---

### 3️⃣ 测试游戏功能

访问Vercel提供的URL后，测试以下功能：

#### 基础加载
- [ ] 页面能正常打开
- [ ] 没有白屏或错误页面
- [ ] 标题显示"海雾迷踪"
- [ ] 开始按钮可见

#### 资源加载
- [ ] 角色头像正常显示（不是问号或表情符号）
- [ ] 场景背景图片正常显示
- [ ] CSS样式正确应用
- [ ] 维多利亚主题生效

#### 游戏功能
- [ ] 可以开始游戏
- [ ] Day 1 谜题可以打开
- [ ] 对话框正常显示
- [ ] 福尔摩斯面板可以打开
- [ ] 线索面板可以打开

---

## 🐛 常见问题排查

### 问题1: 页面404或无法访问

**可能原因**:
- Vercel还在部署中（等待5-10分钟）
- 路由配置错误

**解决方案**:
1. 检查 `vercel.json` 配置
2. 确认访问的是正确的URL
3. 尝试访问 `[your-url]/game/index.html`

---

### 问题2: 图片无法加载（显示问号或表情符号）

**可能原因**:
- 图片路径错误
- 图片文件未上传
- CORS问题

**检查方法**:
1. 打开浏览器开发者工具（F12）
2. 查看Console标签页
3. 查看Network标签页，筛选Images

**解决方案**:
```javascript
// 检查图片路径是否正确
// 应该是相对路径：assets/portraits/holmes.png
// 不应该是绝对路径：/assets/portraits/holmes.png
```

---

### 问题3: JavaScript错误

**检查方法**:
1. 打开浏览器开发者工具（F12）
2. 查看Console标签页
3. 记录所有红色错误信息

**常见错误**:
- `Uncaught SyntaxError`: 语法错误
- `Uncaught ReferenceError`: 变量未定义
- `Failed to fetch`: 资源加载失败

---

### 问题4: 样式不正确

**可能原因**:
- CSS文件未加载
- CSS路径错误
- 缓存问题

**解决方案**:
1. 强制刷新：Ctrl+Shift+R (Windows) 或 Cmd+Shift+R (Mac)
2. 清除浏览器缓存
3. 检查Network标签，确认CSS文件已加载

---

### 问题5: 场景背景不显示

**检查项**:
- [ ] PNG文件是否上传到仓库
- [ ] 文件名是否正确（study.png, town.png, inn305.png, innHall.png）
- [ ] 文件路径是否正确（assets/poi/）

**调试代码**:
```javascript
// 在浏览器Console中运行
console.log(document.querySelector('.scene-background'));
console.log(getComputedStyle(document.querySelector('.scene-background')).backgroundImage);
```

---

## 🔧 调试工具

### 浏览器开发者工具

**打开方式**:
- Chrome/Edge: F12 或 Ctrl+Shift+I
- Firefox: F12 或 Ctrl+Shift+I
- Safari: Cmd+Option+I

**重要标签页**:
1. **Console**: 查看JavaScript错误和日志
2. **Network**: 查看资源加载情况
3. **Elements**: 检查HTML结构和CSS
4. **Application**: 查看LocalStorage存档

### 检查资源加载

在Console中运行：
```javascript
// 检查所有图片
document.querySelectorAll('img').forEach(img => {
  console.log(img.src, img.complete ? '✅' : '❌');
});

// 检查角色映射
console.log(CHARACTER_PORTRAITS);

// 检查游戏状态
console.log(gameState);
```

---

## 📊 性能检查

### Lighthouse测试

1. 打开Chrome开发者工具
2. 切换到"Lighthouse"标签
3. 选择"Performance"和"Best Practices"
4. 点击"Generate report"

**目标分数**:
- Performance: > 80
- Best Practices: > 90

### 加载时间

**检查项**:
- [ ] 首屏加载 < 3秒
- [ ] 图片加载 < 5秒
- [ ] 交互响应 < 100ms

---

## 📱 移动端测试

### 响应式检查

1. 打开开发者工具
2. 点击设备模拟按钮（手机图标）
3. 测试不同设备尺寸

**测试设备**:
- [ ] iPhone SE (375x667)
- [ ] iPhone 12 Pro (390x844)
- [ ] iPad (768x1024)
- [ ] Desktop (1920x1080)

---

## 🔍 具体检查步骤

### Step 1: 访问首页
```
URL: [your-vercel-url]/
或: [your-vercel-url]/game/index.html
```

**预期结果**:
- 看到"海雾迷踪"标题
- 看到开场介绍文字
- 看到"开始游戏"按钮

### Step 2: 开始游戏
点击"开始游戏"按钮

**预期结果**:
- 进入Day 1日报画面
- 看到报纸样式的介绍
- 看到"开始调查"按钮

### Step 3: 进入探索
点击"开始调查"按钮

**预期结果**:
- 看到场景背景横幅（书房）
- 看到3个POI卡片（神秘信纸、圆盘时钟、上锁宝箱）
- 卡片有图标和名称

### Step 4: 测试对话
点击任意POI卡片

**预期结果**:
- 底部弹出对话框
- 显示角色头像（不是问号）
- 显示对话内容
- 有关闭按钮

### Step 5: 测试福尔摩斯
点击右上角"Ask Holmes"按钮

**预期结果**:
- 弹出福尔摩斯面板
- 显示福尔摩斯头像（不是表情符号）
- 显示欢迎消息
- 有输入框和快捷按钮

---

## 📝 问题报告模板

如果发现问题，请记录以下信息：

```
### 问题描述
[简要描述问题]

### 访问URL
[你访问的完整URL]

### 浏览器信息
- 浏览器: [Chrome/Firefox/Safari/Edge]
- 版本: [版本号]
- 操作系统: [Windows/Mac/Linux/iOS/Android]

### 复现步骤
1. [步骤1]
2. [步骤2]
3. [步骤3]

### 预期结果
[应该发生什么]

### 实际结果
[实际发生了什么]

### 截图
[如果可能，附上截图]

### Console错误
[开发者工具Console中的错误信息]

### Network错误
[开发者工具Network中失败的请求]
```

---

## ✅ 检查完成确认

完成所有检查后，填写：

- [ ] 页面可以正常访问
- [ ] 所有图片正常加载
- [ ] 游戏功能正常运行
- [ ] 没有Console错误
- [ ] 移动端显示正常
- [ ] 性能表现良好

**如果所有项都打勾，部署成功！🎉**

---

## 🆘 需要帮助？

如果遇到问题：
1. 记录详细的错误信息
2. 截图问题页面
3. 复制Console中的错误
4. 提供访问URL

我会根据这些信息帮你诊断和修复问题！
