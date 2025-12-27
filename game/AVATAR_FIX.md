# 头像显示修复说明

## 问题描述
福尔摩斯头像在 Holmes 面板中不显示，只显示 emoji 🕵️

## 问题原因

1. **HTML 中缺少图片标签**
   - 原来只有 emoji 文本
   - 没有 `<img>` 标签加载图片

2. **图片尺寸不一致**
   - holmes.png: 423x445px
   - watson.png: 427x748px
   - xiangcong.png: 598x931px
   - 不同尺寸可能导致显示问题

3. **CSS 渲染模式**
   - 使用 `image-rendering: pixelated` 可能导致大图显示异常
   - 需要改为 `auto` 模式

## 修复内容

### 1. 更新 HTML ✅
**文件**: `index.html`

```html
<!-- 修复前 -->
<div class="holmes-avatar">
  🕵️
</div>

<!-- 修复后 -->
<div class="holmes-avatar">
  <img src="assets/portraits/holmes.png" alt="福尔摩斯" 
       onerror="this.style.display='none'; this.parentElement.innerHTML='🕵️';">
</div>
```

### 2. 更新 CSS ✅
**文件**: `css/styles.css`

```css
.holmes-avatar {
  font-size: 32px;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-dark);
  border: 2px solid var(--gold);
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;  /* 新增：防止容器被压缩 */
}

.holmes-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;  /* 新增：居中显示 */
  image-rendering: auto;    /* 修改：从 pixelated 改为 auto */
  display: block;           /* 新增：消除图片底部空隙 */
}
```

### 3. 对话框头像同步修复 ✅
**文件**: `css/styles.css`

```css
.dialog-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  image-rendering: auto;
  display: block;
}
```

## 图片文件状态

### 当前图片文件
```
✅ watson.png      - 237KB (427x748px)
✅ holmes.png      - 152KB (423x445px)
✅ xiangcong.png   - 488KB (598x931px)
✅ guard.png       - 329KB
✅ newsboy.png     - 149KB
✅ docker.png      - 609KB
✅ bartender.png   - 192KB
✅ clerk.png       - 182KB
✅ default.png     - 159KB
```

### 图片格式
- ✅ 格式：PNG with RGBA
- ✅ 透明背景支持
- ⚠️ 尺寸不统一（建议统一为 128x128px）

## 测试方法

### 方法1：使用测试页面
打开 `test-holmes-avatar.html` 查看：
1. 直接 IMG 标签测试
2. Holmes Avatar 样式测试
3. Holmes 面板完整测试
4. 所有角色头像对比

### 方法2：游戏内测试
1. 打开 `index.html`
2. 点击"Ask Holmes"按钮
3. 查看 Holmes 面板左上角
4. 应该显示福尔摩斯头像（不是 emoji）

### 方法3：浏览器控制台
```javascript
// 检查图片是否加载
const img = document.querySelector('.holmes-avatar img');
console.log('图片路径:', img.src);
console.log('图片加载:', img.complete);
console.log('图片尺寸:', img.naturalWidth, 'x', img.naturalHeight);
```

## 降级处理

如果图片加载失败，会自动显示 emoji：

```html
<img src="assets/portraits/holmes.png" alt="福尔摩斯" 
     onerror="this.style.display='none'; this.parentElement.innerHTML='🕵️';">
```

## 优化建议

### 短期优化（已完成）
- ✅ 添加图片标签
- ✅ 修复 CSS 样式
- ✅ 添加错误处理

### 长期优化（可选）
- ⬜ 统一所有头像尺寸为 128x128px
- ⬜ 优化图片文件大小（压缩到 50KB 以下）
- ⬜ 考虑使用 WebP 格式
- ⬜ 添加图片预加载

## 相关文件

- `index.html` - Holmes 面板 HTML
- `css/styles.css` - 头像样式
- `css/character-theme.css` - 角色主题样式
- `js/ui.js` - CHARACTER_PORTRAITS 映射
- `assets/portraits/*.png` - 头像图片文件
- `test-holmes-avatar.html` - 测试页面

---

**修复日期**: 2025-12-27  
**版本**: 1.2  
**状态**: ✅ 已修复
