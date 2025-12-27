# 🕵️ 海雾迷踪 - Holmes Assist

一款维多利亚时期背景的像素风格推理解谜游戏。

## 🎮 游戏简介

在海雾弥漫的港口小镇，市长的女儿香葱神秘失踪。作为华生医生，你受福尔摩斯委托深入调查此案。在四天的时间里，你需要：

- 🔍 探索不同地点，收集线索
- 🧩 解开各种谜题
- 💬 与NPC对话获取信息
- 🤔 做出关键推理决策
- 🎯 揭开"深渊之眼"组织的阴谋

## ✨ 游戏特色

- **像素艺术风格** - 精美的维多利亚时期像素画风
- **多结局系统** - 根据你的选择获得不同结局
- **智能提示系统** - 福尔摩斯随时为你提供帮助
- **谜题挑战** - 时钟密码、二进制解码、摩斯电码等
- **角色系统** - 华生、福尔摩斯、香葱等角色各具特色

## 🚀 快速开始

### 在线游戏

访问：https://flameaistudio.github.io/PyroGPT-com/game/

### 本地运行

1. 克隆仓库
```bash
git clone https://github.com/FlameAIStudio/PyroGPT-com.git
cd PyroGPT-com
```

2. 启动本地服务器
```bash
cd game
python3 -m http.server 8000
```

3. 打开浏览器访问
```
http://localhost:8000/index.html
```

## 📁 项目结构

```
game/
├── index.html              # 主游戏页面
├── test-characters.html    # 角色测试页面
├── css/
│   ├── styles.css         # 主样式
│   └── character-theme.css # 角色主题样式
├── js/
│   ├── main.js            # 游戏主逻辑
│   ├── state.js           # 状态管理
│   ├── ui.js              # UI渲染
│   ├── puzzle.js          # 谜题系统
│   ├── storage.js         # 存档系统
│   ├── zhipu.stub.js      # AI对话接口
│   └── supabase.stub.js   # 数据库接口
├── data/
│   └── story.json         # 剧情数据
└── assets/
    ├── portraits/         # 角色头像
    ├── poi/              # 地点图片
    └── ui/               # UI素材
```

## 🎨 角色设置

游戏包含三个主要角色：

### 华生医生 (Watson)
- 玩家扮演的主角
- 细心、理性、善于记录
- 主题色：棕色系

### 夏洛克·福尔摩斯 (Holmes)
- 提示系统NPC
- 睿智、冷静、略带傲慢
- 主题色：金色系

### 香葱小姐 (Xiangcong)
- 被绑架的市长千金
- 优雅、坚强、聪慧
- 主题色：紫红色系

## 🎯 游戏玩法

### 第一天：书房密码
破解时钟密码，找到代码卡

### 第二天：机器的语言
解读二进制代码，找到旅店房间

### 第三天：无声的求救
破译摩斯电码，拨打神秘电话

### 第四天：终局抉择
收集证据，做出最终选择

## 🛠️ 技术栈

- **前端**: 纯 HTML5 + CSS3 + JavaScript
- **样式**: 像素艺术风格 + 自定义CSS
- **存储**: LocalStorage
- **AI集成**: 智谱AI API（可选）
- **数据库**: Supabase（可选）

## 📝 开发文档

- [角色集成说明](game/CHARACTER_INTEGRATION.md)
- [快速开始指南](game/QUICK_START.md)
- [图片保存指南](game/assets/portraits/SAVE_IMAGES.md)

## 🎨 自定义角色头像

1. 准备三个角色的像素图（128x128 PNG）
2. 打开图片分割工具：`game/assets/portraits/image-splitter.html`
3. 上传角色合照，自动分割
4. 下载并保存到 `game/assets/portraits/` 目录
5. 刷新游戏页面

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👥 作者

FlameAI Studio

---

**享受推理的乐趣！🕵️‍♂️**
