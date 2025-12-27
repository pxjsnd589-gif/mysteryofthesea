# 角色形象集成说明

## 📋 概述

本文档说明如何将华生、福尔摩斯和香葱三个角色的像素风格形象集成到《海雾迷踪》游戏中。

## 🎭 角色信息

### 1. 华生医生 (Watson)
- **角色定位**: 玩家扮演的主角
- **外观特征**: 戴眼镜，拿笔记本，棕色格子西装
- **主题色**: 棕色系 (#8b6f47, #a0826d)
- **文件名**: `watson.png`

### 2. 夏洛克·福尔摩斯 (Holmes)
- **角色定位**: 提示系统NPC
- **外观特征**: 猎鹿帽，烟斗，放大镜，灰绿色风衣
- **主题色**: 金色系 (#d4af37, #f4d03f)
- **文件名**: `holmes.png`

### 3. 香葱小姐 (Xiangcong)
- **角色定位**: 被绑架的市长千金
- **外观特征**: 皇冠，蓝宝石项链，紫红色宫廷裙
- **主题色**: 紫红色系 (#d4698f, #8b4789)
- **文件名**: `xiangcong.png`

## 📁 文件结构

```
game/
├── assets/
│   └── portraits/
│       ├── watson.png          # 华生头像（需要添加）
│       ├── holmes.png          # 福尔摩斯头像（需要添加）
│       ├── xiangcong.png       # 香葱头像（需要添加）
│       ├── README.md           # 头像说明文件
│       └── character-guide.html # 角色指南页面
├── css/
│   ├── styles.css              # 主样式文件（已更新）
│   └── character-theme.css     # 角色主题样式（新增）
├── js/
│   └── ui.js                   # UI逻辑（已更新）
├── index.html                  # 主游戏页面（已更新）
├── test-characters.html        # 角色测试页面（新增）
└── CHARACTER_INTEGRATION.md    # 本文档
```

## 🔧 已完成的集成工作

### 1. CSS 样式更新

#### `css/styles.css`
- 添加了角色主题色变量（`--watson-primary`, `--holmes-primary`, `--xiangcong-primary`等）
- 优化了对话框样式，增大头像尺寸（80x80px）
- 添加了头像边框和阴影效果
- 优化了像素艺术渲染（`image-rendering: pixelated`）
- 增强了UI整体协调性（渐变背景、动画效果）

#### `css/character-theme.css` (新增)
- 为每个角色定义了专属主题色
- 对话框根据角色显示不同的边框颜色和阴影
- 角色名称显示对应的主题色
- 添加了头像闪光动画和福尔摩斯头像脉冲效果
- 聊天消息根据发送者显示不同样式

### 2. JavaScript 逻辑更新

#### `js/ui.js`
- 添加了 `CHARACTER_PORTRAITS` 映射对象，关联角色ID和头像文件
- 更新了 `showDialog()` 函数：
  - 根据角色ID或名称自动加载对应头像
  - 设置角色主题色属性（`data-character`）
  - 添加了图片加载失败的降级处理
- 更新了 `showHolmesPanel()` 函数：
  - 自动加载福尔摩斯头像到对话面板
  - 添加了头像加载失败的降级处理

### 3. HTML 结构更新

#### `index.html`
- 引入了新的角色主题样式文件 `character-theme.css`

### 4. 测试和文档

- 创建了 `test-characters.html` 用于测试角色形象显示
- 创建了 `assets/portraits/character-guide.html` 角色指南页面
- 创建了 `assets/portraits/README.md` 头像说明文件

## 🎨 UI 优化细节

### 配色方案
游戏采用维多利亚时期氛围的像素艺术风格：

- **主色调**: 深蓝灰 (#1a1a2e)、中灰蓝 (#2d2d44)
- **强调色**: 金色 (#d4af37)、暖黄 (#f4d03f)
- **辅助色**: 雾灰 (#6b7b8c)、印章红 (#8b0000)
- **角色色**: 
  - 华生：棕色系
  - 福尔摩斯：金色系
  - 香葱：紫红色系

### 视觉效果
- 像素艺术渲染（crisp-edges）
- 对话框滑入动画
- 头像闪光效果
- 福尔摩斯头像脉冲动画
- 标题发光动画
- POI卡片悬停效果

## 📝 使用步骤

### 1. 准备角色图片
将提供的三个角色像素图保存到 `game/assets/portraits/` 目录：
- `watson.png` - 华生（左侧角色）
- `holmes.png` - 福尔摩斯（中间角色）
- `xiangcong.png` - 香葱（右侧角色）

**图片要求**:
- 尺寸：128x128 像素
- 格式：PNG（支持透明背景）
- 风格：像素艺术

### 2. 测试显示效果
打开 `game/test-characters.html` 查看角色形象预览和对话框测试。

### 3. 启动游戏
打开 `game/index.html` 开始游戏，角色头像将在对话时自动显示。

## 🔍 角色显示位置

### 对话框
- 位置：屏幕底部
- 触发：与NPC交互、查看物品描述时
- 显示：80x80px 头像 + 角色名称 + 对话内容

### 福尔摩斯面板
- 位置：屏幕中央弹窗
- 触发：点击"Ask Holmes"按钮
- 显示：64x64px 头像 + 聊天历史 + 输入框

## 🎯 角色映射规则

代码中通过以下方式识别角色：

```javascript
const CHARACTER_PORTRAITS = {
  'watson': 'watson.png',
  '华生': 'watson.png',
  'holmes': 'holmes.png',
  '福尔摩斯': 'holmes.png',
  'xiangcong': 'xiangcong.png',
  '香葱': 'xiangcong.png',
  'default': 'default.png'
};
```

支持中英文角色名称和ID。

## 🐛 故障排除

### 头像不显示
1. 检查文件名是否正确（区分大小写）
2. 检查文件路径是否为 `game/assets/portraits/`
3. 检查图片格式是否为 PNG
4. 打开浏览器控制台查看错误信息

### 头像显示模糊
- 确保图片尺寸为 128x128 像素
- 确保 CSS 中的 `image-rendering: pixelated` 生效

### 主题色不显示
- 确保 `character-theme.css` 已正确引入
- 检查 `data-character` 属性是否正确设置

## 📚 相关文件

- `assets/portraits/README.md` - 头像文件说明
- `assets/portraits/character-guide.html` - 角色指南页面
- `test-characters.html` - 角色测试页面
- `css/character-theme.css` - 角色主题样式

## 🎉 完成效果

集成完成后，游戏将具有以下特性：

✅ 对话时显示对应角色的像素风格头像  
✅ 每个角色有专属的主题色和视觉效果  
✅ 头像加载失败时显示降级图标  
✅ 福尔摩斯对话面板显示专属头像  
✅ UI整体协调统一，符合像素艺术风格  
✅ 流畅的动画效果和视觉反馈  

---

**最后更新**: 2025-12-27  
**版本**: 1.0
