# 🎨 游戏资源清单

## ✅ 已有的PNG文件

### 角色头像 (portraits/)

| 文件名 | 大小 | 用途 | 状态 |
|--------|------|------|------|
| watson.png | 237KB | 华生医生 - 主角 | ✅ 已引用 |
| holmes.png | 255KB | 福尔摩斯 - 提示系统 | ✅ 已引用 |
| xiangcong.png | 488KB | 香葱 - 被绑架者 | ✅ 已引用 |
| guard.png | 329KB | 警察/警卫 | ✅ 已引用 |
| bartender.png | 192KB | 酒保 | ✅ 已引用 |
| clerk.png | 182KB | 店员 | ✅ 已引用 |
| docker.png | 609KB | 码头工人 | ✅ 已引用 |
| newsboy.png | 149KB | 报童 | ✅ 已引用 |
| default.png | 159KB | 默认/系统消息 | ✅ 已引用 |

**总计**: 9个PNG文件，全部已正确引用 ✅

### 场景背景 (poi/)

| 文件名 | 大小 | 场景 | 天数 | 状态 |
|--------|------|------|------|------|
| study.png | ? | 书房 | Day 1 | ✅ 已引用 |
| town.png | 1.0MB | 小镇 | Day 2 | ✅ 已引用 |
| inn305.png | 675KB | 305房间 | Day 3 | ✅ 已引用 |
| innHall.png | 826KB | 旅店大厅 | Day 4 | ✅ 已引用 |

**总计**: 4个PNG文件，全部已正确引用 ✅

---

## 📋 代码引用检查

### 角色头像映射 (ui.js)

```javascript
const CHARACTER_PORTRAITS = {
  'watson': 'watson.png',           ✅
  '华生': 'watson.png',              ✅
  'holmes': 'holmes.png',           ✅
  '福尔摩斯': 'holmes.png',          ✅
  'xiangcong': 'xiangcong.png',     ✅
  '香葱': 'xiangcong.png',           ✅
  'guard': 'guard.png',             ✅
  '警卫': 'guard.png',               ✅
  '警察': 'guard.png',               ✅
  'newsboy': 'newsboy.png',         ✅
  '报童': 'newsboy.png',             ✅
  'docker': 'docker.png',           ✅
  '码头工人': 'docker.png',          ✅
  'bartender': 'bartender.png',     ✅
  '酒保': 'bartender.png',           ✅
  'clerk': 'clerk.png',             ✅
  '店员': 'clerk.png',               ✅
  '提示': 'default.png',             ✅
  '调查': 'default.png',             ✅
  '发现': 'default.png',             ✅
  '系统': 'default.png',             ✅
  'default': 'default.png'          ✅
}
```

### 场景背景引用 (ui.js)

```javascript
// 优先使用PNG，如果不存在则使用SVG
bgDiv.style.backgroundImage = 
  `url('assets/poi/${sceneId}.png'), url('assets/poi/${sceneId}.svg')`;
```

**场景ID映射**:
- Day 1: `study` → study.png ✅
- Day 2: `town` → town.png ✅
- Day 3: `inn305` → inn305.png ✅
- Day 4: `innHall` → innHall.png ✅

---

## ❌ 不需要的文件

以下SVG文件可以删除（已有PNG替代）：

### portraits/ 目录
- ❌ watson.svg
- ❌ holmes.svg
- ❌ xiangcong.svg
- ❌ guard.svg
- ❌ bartender.svg
- ❌ clerk.svg
- ❌ docker.svg
- ❌ newsboy.svg
- ❌ default.svg

### poi/ 目录
- ⚠️ study.svg (可保留作为降级)
- ⚠️ town.svg (可保留作为降级)
- ⚠️ inn305.svg (可保留作为降级)
- ⚠️ innHall.svg (可保留作为降级)

**建议**: SVG文件可以保留作为降级方案，或者删除以减小仓库大小。

---

## 🎯 使用情况总结

### ✅ 所有PNG文件都已正确引用

1. **角色头像**: 9个PNG全部在 `CHARACTER_PORTRAITS` 中映射
2. **场景背景**: 4个PNG通过 `sceneId` 动态加载
3. **降级方案**: PNG加载失败时自动使用SVG或表情符号

### 📊 文件大小统计

- **角色头像总计**: ~2.6MB (9个文件)
- **场景背景总计**: ~2.5MB (4个文件)
- **游戏总资源**: ~5.1MB

### 🚀 优化建议

1. ✅ 所有PNG文件已正确引用
2. ✅ 没有遗漏的PNG文件
3. ✅ 没有错误的文件引用
4. ⚠️ 可选：删除SVG文件以减小仓库大小
5. ⚠️ 可选：压缩PNG文件以提升加载速度

---

## 🔍 验证命令

检查所有PNG文件是否被引用：

```bash
# 检查角色头像
grep -r "watson.png" game/js/
grep -r "holmes.png" game/js/
grep -r "xiangcong.png" game/js/

# 检查场景背景
grep -r "assets/poi/" game/js/
```

---

**最后更新**: 2024-12-27  
**状态**: ✅ 所有PNG文件已正确引用，无遗漏
