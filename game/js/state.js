/**
 * 游戏状态机 - 支持谜题系统
 */

// 游戏状态枚举
const GameState = {
  BOOT: 'BOOT',
  INTRO: 'INTRO',
  DAY_START: 'DAY_START',
  EXPLORE: 'EXPLORE',
  PUZZLE: 'PUZZLE',
  CLUE_GAINED: 'CLUE_GAINED',
  FINALE_CHOICE: 'FINALE_CHOICE',
  DAY_END: 'DAY_END',
  ENDING: 'ENDING'
};

// 默认存档状态
const defaultSaveState = {
  day: 1,
  score: 0,
  clues: [],
  items: [],
  evidence: [],
  visitedPOIByDay: {},
  puzzleAttempts: {},
  puzzleSolved: {},
  usedHints: {},
  history: [],
  currentState: GameState.BOOT,
  dayComplete: {},
  endingUnlocked: null
};

// 全局游戏状态
let gameState = { ...defaultSaveState };
let storyData = null;

/**
 * 初始化游戏状态
 */
function initGameState() {
  gameState = JSON.parse(JSON.stringify(defaultSaveState));
  gameState.visitedPOIByDay = { 1: [], 2: [], 3: [], 4: [] };
  gameState.puzzleAttempts = {};
  gameState.puzzleSolved = {};
  gameState.usedHints = {};
  gameState.dayComplete = { 1: false, 2: false, 3: false, 4: false };
}

/**
 * 获取当前天数的数据
 */
function getCurrentDayData() {
  if (!storyData || !storyData.days) return null;
  return storyData.days.find(d => d.dayIndex === gameState.day);
}

/**
 * 切换游戏状态
 */
function transitionTo(newState) {
  console.log(`State transition: ${gameState.currentState} -> ${newState}`);
  gameState.currentState = newState;
  saveGame();
  return newState;
}

/**
 * 标记 POI 已访问
 */
function markPOIVisited(poiId) {
  const day = gameState.day;
  if (!gameState.visitedPOIByDay[day]) {
    gameState.visitedPOIByDay[day] = [];
  }
  if (!gameState.visitedPOIByDay[day].includes(poiId)) {
    gameState.visitedPOIByDay[day].push(poiId);
  }
  saveGame();
}

/**
 * 检查 POI 是否已访问
 */
function isPOIVisited(poiId) {
  const day = gameState.day;
  return gameState.visitedPOIByDay[day]?.includes(poiId) || false;
}

/**
 * 添加线索
 */
function addClue(clue) {
  if (!gameState.clues.find(c => c.id === clue.id)) {
    gameState.clues.push({
      ...clue,
      day: gameState.day,
      timestamp: Date.now()
    });
    saveGame();
  }
}

/**
 * 添加物品
 */
function addItem(itemId, description) {
  if (!gameState.items.find(i => i.id === itemId)) {
    gameState.items.push({
      id: itemId,
      description,
      day: gameState.day,
      timestamp: Date.now()
    });
    saveGame();
  }
}

/**
 * 检查是否拥有物品
 */
function hasItem(itemId) {
  return gameState.items.some(i => i.id === itemId);
}

/**
 * 添加证据
 */
function addEvidence(evidenceId) {
  if (!gameState.evidence.includes(evidenceId)) {
    gameState.evidence.push(evidenceId);
    saveGame();
  }
}

/**
 * 获取谜题尝试次数
 */
function getPuzzleAttempts(puzzleId) {
  return gameState.puzzleAttempts[puzzleId] || 0;
}

/**
 * 增加谜题尝试次数
 */
function incrementPuzzleAttempts(puzzleId) {
  gameState.puzzleAttempts[puzzleId] = (gameState.puzzleAttempts[puzzleId] || 0) + 1;
  saveGame();
  return gameState.puzzleAttempts[puzzleId];
}

/**
 * 标记谜题已解决
 */
function markPuzzleSolved(puzzleId) {
  gameState.puzzleSolved[puzzleId] = true;
  saveGame();
}

/**
 * 检查谜题是否已解决
 */
function isPuzzleSolved(puzzleId) {
  return gameState.puzzleSolved[puzzleId] || false;
}

/**
 * 记录使用提示
 */
function recordHintUsed(puzzleId, hintType) {
  if (!gameState.usedHints[puzzleId]) {
    gameState.usedHints[puzzleId] = [];
  }
  if (!gameState.usedHints[puzzleId].includes(hintType)) {
    gameState.usedHints[puzzleId].push(hintType);
    
    // 扣分
    const scoring = storyData?.scoring || {};
    if (hintType === 'light') {
      updateScore(scoring.holmesLightHint || -3);
    } else if (hintType === 'strong') {
      updateScore(scoring.holmesStrongHint || -8);
    }
  }
  saveGame();
}

/**
 * 检查是否使用过提示
 */
function hasUsedHint(puzzleId, hintType) {
  return gameState.usedHints[puzzleId]?.includes(hintType) || false;
}

/**
 * 计算谜题得分
 */
function calculatePuzzleScore(puzzleId) {
  const attempts = getPuzzleAttempts(puzzleId);
  const usedStrongHint = hasUsedHint(puzzleId, 'strong');
  const scoring = storyData?.scoring || {};
  
  let score = 0;
  
  if (usedStrongHint) {
    score = scoring.puzzleWithStrongHint || -10;
  } else if (attempts === 1) {
    score = scoring.puzzleFirstTry || 25;
  } else if (attempts === 2) {
    score = scoring.puzzleSecondTry || 15;
  } else {
    score = scoring.puzzleThirdTry || 5;
  }
  
  return score;
}

/**
 * 记录选择历史
 */
function recordChoice(question, chosenOption, scoreChange) {
  gameState.history.push({
    day: gameState.day,
    question,
    chosen: chosenOption,
    scoreChange,
    timestamp: Date.now()
  });
  saveGame();
}

/**
 * 更新分数
 */
function updateScore(delta) {
  gameState.score = Math.max(0, gameState.score + delta);
  saveGame();
}

/**
 * 标记当天完成
 */
function markDayComplete() {
  gameState.dayComplete[gameState.day] = true;
  saveGame();
}

/**
 * 检查当天是否完成
 */
function isDayComplete() {
  return gameState.dayComplete[gameState.day] || false;
}

/**
 * 进入下一天
 */
function advanceDay() {
  if (gameState.day < 4) {
    gameState.day++;
    saveGame();
    return true;
  }
  return false;
}

/**
 * 计算结局
 */
function calculateEnding(finaleChoice = null) {
  let score = gameState.score;
  const endings = storyData.endings;
  
  // 如果有终局选择，应用分数修正
  if (finaleChoice) {
    score += finaleChoice.scoreModifier || 0;
    gameState.score = score;
    
    // 特殊结局逻辑
    if (finaleChoice.ending === 'good' && score >= 60) {
      gameState.endingUnlocked = 'good';
    } else if (finaleChoice.ending === 'variable') {
      // 设局选项：根据证据完整度决定
      if (gameState.evidence.length >= 3 && score >= 50) {
        gameState.endingUnlocked = 'good';
      } else {
        gameState.endingUnlocked = 'bad';
      }
    } else {
      // 标准阈值判断
      if (score >= endings.good.threshold) {
        gameState.endingUnlocked = 'good';
      } else if (score >= endings.normal.threshold) {
        gameState.endingUnlocked = 'normal';
      } else {
        gameState.endingUnlocked = 'bad';
      }
    }
  } else {
    // 无选择时的标准判断
    if (score >= endings.good.threshold) {
      gameState.endingUnlocked = 'good';
    } else if (score >= endings.normal.threshold) {
      gameState.endingUnlocked = 'normal';
    } else {
      gameState.endingUnlocked = 'bad';
    }
  }
  
  saveGame();
  return endings[gameState.endingUnlocked];
}

/**
 * 重置游戏
 */
function resetGame() {
  console.log('Resetting game state...');
  
  // 重置游戏状态到初始值
  initGameState();
  
  // 清除 localStorage 存档
  clearSave();
  
  // 重置谜题状态
  if (typeof resetPuzzleState === 'function') {
    resetPuzzleState();
  }
  
  // 重置 Holmes 对话历史（在 ui.js 中定义）
  if (typeof holmesChatHistory !== 'undefined') {
    holmesChatHistory = [];
  }
  
  console.log('Game state reset complete:', {
    day: gameState.day,
    score: gameState.score,
    clues: gameState.clues.length,
    items: gameState.items.length,
    evidence: gameState.evidence.length,
    currentState: gameState.currentState
  });
}

/**
 * 获取当天的谜题
 */
function getCurrentPuzzle() {
  const dayData = getCurrentDayData();
  return dayData?.puzzle || null;
}

/**
 * 检查 POI 是否可交互
 */
function canInteractWithPOI(poi) {
  // 如果需要解谜才能解锁
  if (poi.requiresPuzzle) {
    return isPuzzleSolved(poi.requiresPuzzle);
  }
  // 如果需要证据
  if (poi.requiresEvidence) {
    return gameState.evidence.length > 0;
  }
  return true;
}
