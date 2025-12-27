/**
 * 游戏主入口
 */

async function loadStoryData() {
  try {
    const response = await fetch('data/story.json');
    if (!response.ok) throw new Error('Failed to load story data');
    storyData = await response.json();
    console.log('Story data loaded:', storyData.title);
    return true;
  } catch (e) {
    console.error('Failed to load story:', e);
    return false;
  }
}

function bindEvents() {
  // 开始按钮
  document.getElementById('start-btn')?.addEventListener('click', () => {
    transitionTo(GameState.DAY_START);
    renderDayStart();
  });
  
  // 探索按钮
  document.getElementById('explore-btn')?.addEventListener('click', () => {
    transitionTo(GameState.EXPLORE);
    renderExplore();
  });
  
  // 线索继续按钮
  document.getElementById('clue-continue-btn')?.addEventListener('click', () => {
    transitionTo(GameState.EXPLORE);
    renderExplore();
  });
  
  // 下一天按钮
  document.getElementById('nextday-btn')?.addEventListener('click', () => {
    if (gameState.day >= 4) {
      // Day 4 需要先做终局选择
      const dayData = getCurrentDayData();
      if (dayData?.puzzle?.type === 'finaleChoice' && !isPuzzleSolved(dayData.puzzle.id)) {
        openPuzzlePanel(dayData.puzzle);
      } else {
        transitionTo(GameState.ENDING);
        renderEnding();
      }
    } else {
      advanceDay();
      transitionTo(GameState.DAY_START);
      renderDayStart();
    }
  });
  
  // 重玩按钮
  document.getElementById('replay-btn')?.addEventListener('click', () => {
    console.log('=== REPLAY BUTTON CLICKED ===');
    console.log('Current state before reset:', {
      day: gameState.day,
      score: gameState.score,
      clues: gameState.clues.length,
      currentState: gameState.currentState
    });
    
    // 重置游戏状态（会清除 localStorage 和所有状态）
    resetGame();
    
    // 重置 Holmes 对话历史
    if (typeof holmesChatHistory !== 'undefined') {
      holmesChatHistory = [];
      console.log('Holmes chat history cleared');
    }
    
    // 重置谜题状态
    if (typeof resetPuzzleState === 'function') {
      resetPuzzleState();
      console.log('Puzzle state reset');
    }
    
    // 关闭所有面板
    hideCluesPanel();
    hideHolmesPanel();
    if (document.getElementById('puzzle-panel')) {
      document.getElementById('puzzle-panel').classList.add('hidden');
    }
    if (document.getElementById('overlay')) {
      document.getElementById('overlay').classList.add('hidden');
    }
    console.log('All panels closed');
    
    // 切换到开场画面
    transitionTo(GameState.INTRO);
    renderIntro();
    
    console.log('=== GAME RESET COMPLETE ===');
    console.log('New state:', {
      day: gameState.day,
      score: gameState.score,
      clues: gameState.clues.length,
      currentState: gameState.currentState
    });
  });

  // 线索面板
  UI.cluesBtn?.addEventListener('click', showCluesPanel);
  document.getElementById('clues-close')?.addEventListener('click', hideCluesPanel);
  
  // Holmes 面板
  UI.holmesBtn?.addEventListener('click', showHolmesPanel);
  document.getElementById('holmes-close')?.addEventListener('click', hideHolmesPanel);
  
  // Holmes 发送消息
  document.getElementById('holmes-send')?.addEventListener('click', handleHolmesSend);
  document.getElementById('holmes-input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleHolmesSend();
  });
  
  // Holmes 快捷问题
  document.querySelectorAll('.quick-q').forEach(btn => {
    btn.addEventListener('click', () => handleQuickQuestion(btn.dataset.type));
  });
  
  // 对话框关闭
  document.getElementById('dialog-close')?.addEventListener('click', hideDialog);
  
  // 谜题面板关闭
  document.getElementById('puzzle-close')?.addEventListener('click', () => {
    closePuzzlePanel();
    transitionTo(GameState.EXPLORE);
    renderExplore();
  });
  
  // 遮罩层点击
  document.getElementById('overlay')?.addEventListener('click', () => {
    hideHolmesPanel();
    if (gameState.currentState === GameState.PUZZLE) {
      closePuzzlePanel();
      transitionTo(GameState.EXPLORE);
      renderExplore();
    }
  });
}

function restoreFromState() {
  updateHUD();
  
  switch (gameState.currentState) {
    case GameState.BOOT:
    case GameState.INTRO:
      renderIntro();
      break;
    case GameState.DAY_START:
      renderDayStart();
      break;
    case GameState.EXPLORE:
    case GameState.PUZZLE:
    case GameState.CLUE_GAINED:
      renderExplore();
      break;
    case GameState.DAY_END:
      if (gameState.day >= 4) {
        renderEnding();
      } else {
        advanceDay();
        renderDayStart();
      }
      break;
    case GameState.ENDING:
      renderEnding();
      break;
    default:
      renderIntro();
  }
}

async function initGame() {
  console.log('Initializing game...');
  
  initUI();
  
  const loaded = await loadStoryData();
  if (!loaded) {
    alert('游戏数据加载失败，请刷新页面重试');
    return;
  }
  
  const hasSaved = loadGame();
  if (!hasSaved) initGameState();
  
  bindEvents();
  
  if (isSupabaseConfigured()) {
    await initSupabase();
    await syncSave();
  }
  
  restoreFromState();
  console.log('Game initialized!');
}

document.addEventListener('DOMContentLoaded', initGame);
