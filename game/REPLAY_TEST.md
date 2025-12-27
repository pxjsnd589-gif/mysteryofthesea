# 重新开始功能测试文档

## 功能说明
当用户点击"重新开始"按钮时，游戏会完全重置到初始状态，就像第一次玩一样。

## 重置内容

### 1. 游戏状态重置
- ✅ 天数重置为 Day 1
- ✅ 分数重置为 0
- ✅ 清空所有线索
- ✅ 清空所有物品
- ✅ 清空所有证据
- ✅ 清空访问过的 POI 记录
- ✅ 清空谜题尝试次数
- ✅ 清空谜题解决状态
- ✅ 清空使用过的提示记录
- ✅ 清空选择历史
- ✅ 清空每日完成状态
- ✅ 清空结局解锁状态

### 2. 存档清除
- ✅ 清除 localStorage 中的存档数据
- ✅ 下次刷新页面不会加载旧存档

### 3. UI 状态重置
- ✅ 关闭所有面板（线索、Holmes、谜题）
- ✅ 返回到开场画面
- ✅ 清空 Holmes 对话历史
- ✅ 重置谜题状态

## 测试步骤

### 测试 1：基本重置
1. 玩完整个游戏到结局
2. 点击"重新开始"按钮
3. 验证：
   - 回到开场画面
   - 显示 Day 1/4
   - 分数显示 0
   - 线索面板为空

### 测试 2：存档清除
1. 玩到 Day 2 或 Day 3
2. 点击"重新开始"
3. 刷新页面（F5）
4. 验证：
   - 游戏从开场画面开始
   - 不会加载之前的进度
   - 显示 Day 1/4

### 测试 3：多次重玩
1. 玩到 Day 2
2. 点击"重新开始"
3. 再次玩到 Day 3
4. 再次点击"重新开始"
5. 验证：
   - 每次都能正常重置
   - 没有缓存问题
   - 可以无限次重玩

## 调试信息

打开浏览器控制台（F12），点击"重新开始"时会看到：

```
=== REPLAY BUTTON CLICKED ===
Current state before reset: { day: 4, score: 85, clues: 4, currentState: "ENDING" }
Resetting game state...
Save cleared
Game state reset complete: { day: 1, score: 0, clues: 0, items: 0, evidence: 0, currentState: "BOOT" }
Holmes chat history cleared
Puzzle state reset
All panels closed
State transition: BOOT -> INTRO
=== GAME RESET COMPLETE ===
New state: { day: 1, score: 0, clues: 0, currentState: "INTRO" }
```

## 常见问题

### Q: 点击重新开始后，为什么还是显示之前的进度？
A: 检查浏览器控制台是否有错误。确保 localStorage 被正确清除。

### Q: 刷新页面后会恢复之前的进度吗？
A: 不会。点击"重新开始"会清除 localStorage 存档，刷新后会从头开始。

### Q: 可以保留之前的进度吗？
A: 目前不支持多存档。点击"重新开始"会永久删除当前进度。

### Q: 重新开始后，谜题答案会改变吗？
A: 不会。谜题答案是固定的，但你需要重新解谜。

## 技术实现

### resetGame() 函数
```javascript
function resetGame() {
  initGameState();        // 重置所有状态变量
  clearSave();           // 清除 localStorage
  resetPuzzleState();    // 重置谜题状态
  holmesChatHistory = []; // 清空对话历史
}
```

### 重玩按钮事件
```javascript
document.getElementById('replay-btn').addEventListener('click', () => {
  resetGame();           // 完全重置
  hideAllPanels();       // 关闭所有面板
  transitionTo(GameState.INTRO); // 返回开场
  renderIntro();         // 渲染开场画面
});
```

## 结论

✅ 重新开始功能已完整实现
✅ 不会有缓存问题
✅ 可以无限次重玩
✅ 每次都是全新的游戏体验
