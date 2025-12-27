/**
 * UI 渲染与交互
 */

// 角色头像映射
const CHARACTER_PORTRAITS = {
  'watson': 'watson.png',
  '华生': 'watson.png',
  'holmes': 'holmes.png',
  '福尔摩斯': 'holmes.png',
  'xiangcong': 'xiangcong.png',
  '香葱': 'xiangcong.png',
  'guard': 'guard.png',
  '警卫': 'guard.png',
  '警察': 'guard.png',
  'newsboy': 'newsboy.png',
  '报童': 'newsboy.png',
  'docker': 'docker.png',
  '码头工人': 'docker.png',
  'bartender': 'bartender.png',
  '酒保': 'bartender.png',
  'clerk': 'clerk.png',
  '店员': 'clerk.png',
  // 特殊物品头像
  '打印的代码卡': 'codecard.png',
  'code_card_view': 'codecard.png',
  // 线索相关
  '线索': 'clues.png',
  '关键线索': 'clues.png',
  '打印代码卡': 'clues.png',  // Day 1 线索标题
  '揉皱的餐巾纸': 'clues.png',  // Day 2 线索标题
  '神秘录音': 'clues.png',  // Day 3 线索标题
  '最终罪证': 'clues.png',  // Day 4 线索标题
  // 系统消息使用默认头像
  '提示': 'default.png',
  '调查': 'default.png',
  '发现': 'default.png',
  '系统': 'default.png',
  'default': 'default.png'
};

// DOM 元素缓存
const UI = {
  introScreen: null,
  daystartScreen: null,
  exploreScreen: null,
  clueScreen: null,
  dayendScreen: null,
  endingScreen: null,
  dayDisplay: null,
  scoreDisplay: null,
  cluesBtn: null,
  holmesBtn: null,
  dialogBox: null,
  cluesPanel: null,
  holmesPanel: null,
  puzzlePanel: null,
  newspaperContent: null,
  poiMap: null,
  clueContent: null
};

/**
 * 初始化 UI 元素引用
 */
function initUI() {
  UI.introScreen = document.getElementById('intro-screen');
  UI.daystartScreen = document.getElementById('daystart-screen');
  UI.exploreScreen = document.getElementById('explore-screen');
  UI.clueScreen = document.getElementById('clue-screen');
  UI.dayendScreen = document.getElementById('dayend-screen');
  UI.endingScreen = document.getElementById('ending-screen');
  UI.dayDisplay = document.getElementById('day-display');
  UI.scoreDisplay = document.getElementById('score-display');
  UI.cluesBtn = document.getElementById('clues-btn');
  UI.holmesBtn = document.getElementById('holmes-btn');
  UI.dialogBox = document.getElementById('dialog-box');
  UI.cluesPanel = document.getElementById('clues-panel');
  UI.holmesPanel = document.getElementById('holmes-panel');
  UI.puzzlePanel = document.getElementById('puzzle-panel');
  UI.newspaperContent = document.getElementById('newspaper-content');
  UI.poiMap = document.getElementById('poi-map');
  UI.clueContent = document.getElementById('clue-content');
}

/**
 * 显示指定屏幕，隐藏其他
 */
function showScreen(screenId) {
  const screens = [
    UI.introScreen, UI.daystartScreen, UI.exploreScreen,
    UI.clueScreen, UI.dayendScreen, UI.endingScreen
  ];
  
  screens.forEach(screen => {
    if (screen) screen.classList.add('hidden');
  });
  
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('fade-in');
  }
}

/**
 * 更新 HUD 显示
 */
function updateHUD() {
  if (UI.dayDisplay) UI.dayDisplay.textContent = `Day ${gameState.day}/4`;
  if (UI.scoreDisplay) UI.scoreDisplay.textContent = `Score: ${gameState.score}`;
}

/**
 * 渲染开场画面
 */
function renderIntro() {
  showScreen('intro-screen');
  const introText = document.querySelector('.intro-text');
  if (introText && storyData) introText.textContent = storyData.intro;
}

/**
 * 渲染日报画面
 */
function renderDayStart() {
  showScreen('daystart-screen');
  updateHUD();
  const dayData = getCurrentDayData();
  if (dayData && UI.newspaperContent) {
    UI.newspaperContent.textContent = dayData.introText;
    document.getElementById('daystart-title').textContent = dayData.title;
  }
}

/**
 * 渲染 POI 探索地图
 */
function renderExplore() {
  showScreen('explore-screen');
  updateHUD();
  
  const dayData = getCurrentDayData();
  if (!dayData || !UI.poiMap) return;
  
  UI.poiMap.innerHTML = '';
  
  // 添加场景背景横幅（在POI地图之前）
  const sceneId = dayData.sceneId;
  if (sceneId) {
    const bgDiv = document.createElement('div');
    bgDiv.className = 'scene-background';
    // 使用PNG格式的场景图片
    bgDiv.style.backgroundImage = `url('assets/poi/${sceneId}.png')`;
    
    // 将背景横幅插入到探索屏幕的开头
    const exploreScreen = document.getElementById('explore-screen');
    const existingBg = exploreScreen.querySelector('.scene-background');
    if (existingBg) {
      existingBg.remove();
    }
    exploreScreen.insertBefore(bgDiv, UI.poiMap);
  }
  
  dayData.pois.forEach(poi => {
    const card = document.createElement('div');
    card.className = 'poi-card';
    card.dataset.poiId = poi.id;
    
    if (isPOIVisited(poi.id)) card.classList.add('visited');
    
    // 检查是否锁定
    const isLocked = !canInteractWithPOI(poi);
    if (isLocked) card.classList.add('locked');
    
    // 检查是否已解锁（谜题解决后）
    if (poi.requiresPuzzle && isPuzzleSolved(poi.requiresPuzzle)) {
      card.classList.add('unlocked');
    }
    
    card.innerHTML = `
      <div class="poi-icon">${poi.icon}</div>
      <div class="poi-name">${poi.name}</div>
      ${isLocked ? '<div class="poi-lock">🔒</div>' : ''}
    `;
    
    card.addEventListener('click', () => handlePOIClick(poi, dayData));
    UI.poiMap.appendChild(card);
  });
  
  // Day 4 特殊处理：收集证据后显示终局选择按钮
  if (gameState.day === 4 && gameState.evidence.length >= 3 && !isDayComplete()) {
    const finaleBtn = document.createElement('button');
    finaleBtn.className = 'pixel-btn primary';
    finaleBtn.textContent = '⚠️ 做出最终抉择';
    finaleBtn.style.gridColumn = '1 / -1';
    finaleBtn.style.marginTop = '20px';
    finaleBtn.addEventListener('click', () => {
      const puzzle = dayData.puzzle;
      if (puzzle) {
        openPuzzlePanel(puzzle);
      }
    });
    UI.poiMap.appendChild(finaleBtn);
  }
  // 其他天：谜题解决后显示结束按钮
  else if (gameState.day < 4) {
    const puzzle = dayData.puzzle;
    if (puzzle && isPuzzleSolved(puzzle.id) && !isDayComplete()) {
      const completeBtn = document.createElement('button');
      completeBtn.className = 'pixel-btn primary';
      completeBtn.textContent = '📋 结束今日调查';
      completeBtn.style.gridColumn = '1 / -1';
      completeBtn.style.marginTop = '20px';
      completeBtn.addEventListener('click', () => {
        markDayComplete();
        addClue(dayData.keyClue);
        transitionTo(GameState.DAY_END);
        renderDayEnd();
      });
      UI.poiMap.appendChild(completeBtn);
    }
  }
}

/**
 * 处理 POI 点击
 */
function handlePOIClick(poi, dayData) {
  markPOIVisited(poi.id);
  
  // 检查是否锁定
  if (!canInteractWithPOI(poi)) {
    if (poi.requiresPuzzle) {
      showDialog('提示', '这里需要先解开谜题才能进入...');
    } else if (poi.requiresEvidence) {
      showDialog('提示', '你需要先找到证据...');
    }
    return;
  }
  
  // 根据交互类型处理
  switch (poi.interactType) {
    case 'examine':
      handleExamine(poi, dayData);
      break;
    case 'puzzle':
      handlePuzzleInteract(poi, dayData);
      break;
    case 'locked':
      handleUnlockedPOI(poi, dayData);
      break;
    case 'evidence':
      handleEvidence(poi);
      break;
    default:
      if (poi.description) showDialog('调查', poi.description);
  }
  
  // 如果给予证据
  if (poi.givesEvidence && !gameState.evidence.length) {
    setTimeout(() => {
      gameState.evidence.push('evidence_ledger', 'evidence_badge', 'evidence_list');
      saveGame();
      showDialog('发现！', '你在油画背后发现了重要证据！');
      renderExplore();
    }, 1500);
  }
  
  renderExplore();
}

/**
 * 处理查看类型 POI
 */
function handleExamine(poi, dayData) {
  if (poi.content) {
    if (poi.content.codes) {
      // 摩斯电码表
      let codesHtml = '<div class="morse-ref-table">';
      Object.entries(poi.content.codes).forEach(([num, code]) => {
        codesHtml += `<div class="morse-ref-item"><span>${num}</span><span>${code}</span></div>`;
      });
      codesHtml += '</div>';
      showDialog(poi.content.title, codesHtml, null, true);
    } else if (poi.content.lines) {
      // 信纸内容
      const linesHtml = poi.content.lines.map((l, i) => `<div>${i + 1}. ${l}</div>`).join('');
      showDialog(poi.content.title, linesHtml + `<p class="hint">${poi.content.hint}</p>`, null, true);
    } else {
      showDialog(poi.content.title, poi.content.text);
    }
  } else {
    showDialog(poi.name, poi.description);
  }
}

/**
 * 处理谜题交互
 */
function handlePuzzleInteract(poi, dayData) {
  const puzzle = dayData.puzzle;
  if (!puzzle || puzzle.id !== poi.puzzleId) return;
  
  if (isPuzzleSolved(puzzle.id)) {
    showDialog('已解决', '你已经解开了这个谜题。', poi.id);
    return;
  }
  
  // 如果是代码卡，先显示描述对话框，使用代码卡头像
  if (poi.id === 'code_card_view' || poi.name === '打印的代码卡') {
    showDialog(poi.name, poi.description, poi.id);
    // 延迟打开谜题面板，让玩家先看到代码卡
    setTimeout(() => {
      openPuzzlePanel(puzzle);
    }, 100);
  } else {
    // 其他谜题直接打开面板
    openPuzzlePanel(puzzle);
  }
}

/**
 * 处理已解锁的 POI（获得奖励）
 */
function handleUnlockedPOI(poi, dayData) {
  if (poi.unlockReward) {
    // 添加物品
    if (poi.unlockReward.item) {
      addItem(poi.unlockReward.item, poi.unlockReward.description);
    }
    
    // 显示奖励
    showDialog('发现！', poi.unlockReward.description);
    
    // 如果是关键线索，添加到线索列表
    if (dayData.keyClue && !gameState.clues.find(c => c.id === dayData.keyClue.id)) {
      setTimeout(() => {
        transitionTo(GameState.CLUE_GAINED);
        renderClueGained(dayData.keyClue);
      }, 1500);
    }
  }
}

/**
 * 处理证据 POI
 */
function handleEvidence(poi) {
  addEvidence(poi.id);
  showDialog(poi.name, poi.description);
}

/**
 * 打开谜题面板
 */
function openPuzzlePanel(puzzle) {
  const panel = UI.puzzlePanel;
  if (!panel) return;
  
  document.getElementById('puzzle-title').textContent = puzzle.title;
  document.getElementById('puzzle-desc').textContent = puzzle.description;
  
  panel.classList.remove('hidden');
  document.getElementById('overlay').classList.remove('hidden');
  
  transitionTo(GameState.PUZZLE);
  initPuzzle(puzzle);
}

/**
 * 显示对话框
 */
function showDialog(name, text, npcId = null, isHtml = false) {
  if (!UI.dialogBox) return;
  
  const dialogName = document.getElementById('dialog-name');
  dialogName.textContent = name;
  
  // 设置角色主题色
  const characterKey = npcId || name;
  dialogName.setAttribute('data-character', characterKey);
  
  if (isHtml) {
    document.getElementById('dialog-text').innerHTML = text;
  } else {
    document.getElementById('dialog-text').textContent = text;
  }
  
  const portrait = document.getElementById('dialog-portrait-img');
  if (portrait) {
    // 根据角色名称或ID获取对应头像
    const portraitFile = CHARACTER_PORTRAITS[npcId] || CHARACTER_PORTRAITS[name] || CHARACTER_PORTRAITS['default'];
    portrait.src = `assets/portraits/${portraitFile}`;
    portrait.alt = name;
    
    // 如果图片加载失败，显示默认图标
    portrait.onerror = () => { 
      portrait.style.display = 'none';
      const portraitDiv = portrait.parentElement;
      if (portraitDiv) {
        portraitDiv.style.background = 'var(--bg-dark)';
        portraitDiv.innerHTML = `<div style="font-size: 48px; line-height: 80px;">👤</div>`;
      }
    };
    portrait.onload = () => {
      portrait.style.display = 'block';
    };
  }
  
  UI.dialogBox.classList.remove('hidden');
  UI.dialogBox.classList.add('fade-in');
}

/**
 * 隐藏对话框
 */
function hideDialog() {
  if (UI.dialogBox) UI.dialogBox.classList.add('hidden');
}

/**
 * 渲染线索获得画面
 */
function renderClueGained(keyClue) {
  showScreen('clue-screen');
  
  if (UI.clueContent) {
    UI.clueContent.innerHTML = `
      <strong>${keyClue.title}</strong><br><br>
      ${keyClue.description.replace(/\n/g, '<br>')}
    `;
  }
  
  // 设置线索头像
  const cluePortrait = document.getElementById('clue-portrait-img');
  if (cluePortrait) {
    const portraitFile = CHARACTER_PORTRAITS[keyClue.title] || CHARACTER_PORTRAITS['线索'] || CHARACTER_PORTRAITS['default'];
    cluePortrait.src = `assets/portraits/${portraitFile}`;
    cluePortrait.alt = keyClue.title;
    
    cluePortrait.onerror = () => {
      cluePortrait.style.display = 'none';
      const portraitDiv = cluePortrait.parentElement;
      if (portraitDiv) {
        portraitDiv.style.background = 'var(--bg-dark)';
        portraitDiv.innerHTML = `<div style="font-size: 48px; line-height: 100px;">🔎</div>`;
      }
    };
  }
  
  addClue(keyClue);
  updateHUD();
}

/**
 * 渲染日结算画面
 */
function renderDayEnd() {
  showScreen('dayend-screen');
  
  const dayData = getCurrentDayData();
  const puzzle = dayData?.puzzle;
  const attempts = puzzle ? getPuzzleAttempts(puzzle.id) : 0;
  const score = puzzle ? calculatePuzzleScore(puzzle.id) : 0;
  
  document.getElementById('dayend-title').textContent = `第 ${gameState.day} 天结束`;
  
  let resultHtml = '';
  if (puzzle && isPuzzleSolved(puzzle.id)) {
    resultHtml = `
      <p>✅ 谜题「${puzzle.title}」已解决</p>
      <p>尝试次数：${attempts}</p>
      <p>获得分数：${score > 0 ? '+' : ''}${score}</p>
    `;
  }
  
  document.getElementById('dayend-result').innerHTML = resultHtml;
  document.getElementById('dayend-score').textContent = `当前总分: ${gameState.score}`;
  
  const nextBtn = document.getElementById('nextday-btn');
  nextBtn.textContent = gameState.day >= 4 ? '查看结局' : '进入下一天';
  
  updateHUD();
}

/**
 * 渲染结局画面
 */
function renderEnding(finaleChoice = null) {
  console.log('renderEnding called, finaleChoice:', finaleChoice);
  showScreen('ending-screen');
  
  const ending = calculateEnding(finaleChoice);
  const endingCard = document.querySelector('.ending-card');
  
  if (!endingCard) {
    console.error('Ending card not found!');
    return;
  }
  
  endingCard.className = 'ending-card ' + gameState.endingUnlocked;
  
  // 根据结局类型设置庆祝图标
  const celebrationDiv = document.querySelector('.ending-celebration');
  if (celebrationDiv) {
    const celebrationIcons = {
      'good': '🎉🏆✨',
      'normal': '👏📋✓',
      'bad': '💭📖🔍'
    };
    celebrationDiv.textContent = celebrationIcons[gameState.endingUnlocked] || '🎉';
  }
  
  // 添加恭喜文案
  const congratsMessages = {
    'good': '🎊 恭喜！完美破案！',
    'normal': '👍 干得不错！案件告破！',
    'bad': '💪 虽有遗憾，但你已尽力！'
  };
  
  const congratsText = congratsMessages[gameState.endingUnlocked] || '游戏结束';
  
  document.getElementById('ending-title').innerHTML = `
    <div class="ending-congrats">${congratsText}</div>
    <div class="ending-subtitle">${ending.title}</div>
  `;
  
  // 如果有终局选择，显示玩家的选择
  let choiceHtml = '';
  if (finaleChoice) {
    choiceHtml = `
      <div class="player-choice">
        <h4>📋 你的选择</h4>
        <p class="choice-text">${finaleChoice.text}</p>
        <p class="choice-result">${finaleChoice.result}</p>
      </div>
    `;
  }
  
  document.getElementById('ending-text').innerHTML = choiceHtml + `<p class="ending-story">${ending.text}</p>`;
  
  const summary = document.getElementById('ending-summary');
  summary.innerHTML = `
    <div class="ending-stats">
      <div class="stat-item highlight">
        <span class="stat-label">最终得分</span>
        <span class="stat-value">${gameState.score}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">收集线索</span>
        <span class="stat-value">${gameState.clues.length}/4</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">收集证据</span>
        <span class="stat-value">${gameState.evidence.length}/3</span>
      </div>
    </div>
    <p class="ending-message">${ending.summary}</p>
    <p class="ending-thanks">感谢你与华生一起破解了这个案件！🎩</p>
  `;
  
  // 确保关闭按钮和重玩按钮可见并可点击
  const closeBtn = document.getElementById('ending-close-btn');
  if (closeBtn) {
    closeBtn.style.display = 'block';
    closeBtn.style.visibility = 'visible';
    closeBtn.style.opacity = '1';
    closeBtn.onclick = () => {
      console.log('Close button clicked');
      // 关闭结局画面，返回到开始画面
      showScreen('intro-screen');
    };
    console.log('Close button configured');
  } else {
    console.error('Close button not found!');
  }
  
  const replayBtn = document.getElementById('replay-btn');
  if (replayBtn) {
    replayBtn.style.display = 'inline-block';
    replayBtn.style.visibility = 'visible';
    replayBtn.style.opacity = '1';
    replayBtn.style.pointerEvents = 'auto';
    replayBtn.disabled = false;
    console.log('Replay button configured:', {
      display: replayBtn.style.display,
      visibility: replayBtn.style.visibility,
      opacity: replayBtn.style.opacity,
      pointerEvents: replayBtn.style.pointerEvents,
      disabled: replayBtn.disabled
    });
  } else {
    console.error('Replay button not found!');
  }
  
  console.log('renderEnding complete');
}

/**
 * 显示线索面板
 */
function showCluesPanel() {
  const list = document.getElementById('clues-list');
  if (!list) return;
  
  list.innerHTML = '';
  
  if (gameState.clues.length === 0) {
    list.innerHTML = '<li>暂无线索</li>';
  } else {
    gameState.clues.forEach(clue => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span class="clue-day">Day ${clue.day}</span>
        <strong>${clue.title}</strong><br>
        ${clue.description}
      `;
      list.appendChild(li);
    });
  }
  
  // 显示物品
  if (gameState.items.length > 0) {
    const itemsHeader = document.createElement('li');
    itemsHeader.innerHTML = '<strong style="color:#d4a574;">📦 物品</strong>';
    list.appendChild(itemsHeader);
    
    gameState.items.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item.description;
      list.appendChild(li);
    });
  }
  
  UI.cluesPanel.classList.remove('hidden');
}

function hideCluesPanel() {
  if (UI.cluesPanel) UI.cluesPanel.classList.add('hidden');
}

// Holmes 对话历史
let holmesChatHistory = [];

function showHolmesPanel() {
  UI.holmesPanel.classList.remove('hidden');
  document.getElementById('overlay').classList.remove('hidden');
  
  // 设置福尔摩斯头像
  const holmesAvatar = document.querySelector('.holmes-avatar');
  if (holmesAvatar) {
    // 检查是否已经有图片
    if (!holmesAvatar.querySelector('img')) {
      const img = document.createElement('img');
      img.src = 'assets/portraits/holmes.png';
      img.alt = '福尔摩斯';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      
      img.onerror = () => {
        // 如果图片加载失败，保持表情符号
        console.log('福尔摩斯头像加载失败，使用默认图标');
      };
      
      img.onload = () => {
        // 图片加载成功，替换内容
        holmesAvatar.innerHTML = '';
        holmesAvatar.appendChild(img);
      };
      
      // 先添加图片，如果失败会触发onerror
      holmesAvatar.appendChild(img);
    }
  }
  
  if (holmesChatHistory.length === 0) {
    const welcomeMsg = `华生，第${gameState.day}天的调查进展如何？有什么需要我帮忙分析的吗？`;
    holmesChatHistory.push({ sender: 'holmes', text: welcomeMsg });
  }
  
  renderChatHistory();
  document.getElementById('holmes-input').focus();
}

function hideHolmesPanel() {
  if (UI.holmesPanel) UI.holmesPanel.classList.add('hidden');
  document.getElementById('overlay')?.classList.add('hidden');
}

function renderChatHistory() {
  const chatHistory = document.getElementById('holmes-chat-history');
  if (!chatHistory) return;
  
  chatHistory.innerHTML = '';
  
  holmesChatHistory.forEach(msg => {
    const div = document.createElement('div');
    div.className = `chat-message ${msg.sender}`;
    const senderName = msg.sender === 'holmes' ? '福尔摩斯' : '华生（你）';
    div.innerHTML = `<span class="sender">${senderName}</span>${msg.text}`;
    chatHistory.appendChild(div);
  });
  
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

function showTypingIndicator() {
  const chatHistory = document.getElementById('holmes-chat-history');
  const typing = document.createElement('div');
  typing.className = 'chat-message holmes typing';
  typing.id = 'typing-indicator';
  typing.innerHTML = `<span class="sender">福尔摩斯</span><div class="typing-indicator"><span></span><span></span><span></span></div>`;
  chatHistory.appendChild(typing);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

function hideTypingIndicator() {
  document.getElementById('typing-indicator')?.remove();
}

async function handleHolmesSend() {
  const input = document.getElementById('holmes-input');
  const userMessage = input.value.trim();
  if (!userMessage) return;
  
  holmesChatHistory.push({ sender: 'watson', text: userMessage });
  input.value = '';
  renderChatHistory();
  showTypingIndicator();
  
  const response = await getHolmesResponse(userMessage);
  
  hideTypingIndicator();
  holmesChatHistory.push({ sender: 'holmes', text: response });
  renderChatHistory();
  
  // 扣分
  updateScore(-3);
  updateHUD();
}

async function handleQuickQuestion(type) {
  const questions = {
    hint: '请给我一些调查方向的提示',
    clue: '帮我分析一下目前收集到的线索',
    summary: '请总结一下目前的案情进展'
  };
  
  const question = questions[type];
  holmesChatHistory.push({ sender: 'watson', text: question });
  renderChatHistory();
  showTypingIndicator();
  
  const response = await getHolmesResponse(question, type);
  
  hideTypingIndicator();
  holmesChatHistory.push({ sender: 'holmes', text: response });
  renderChatHistory();
  
  updateScore(-3);
  updateHUD();
}

async function getHolmesResponse(userMessage, quickType = null) {
  const dayData = getCurrentDayData();
  
  const context = {
    day: gameState.day,
    clues: gameState.clues,
    visitedPOIs: gameState.visitedPOIByDay[gameState.day] || [],
    correctDirection: dayData?.holmesHint || '',
    puzzle: dayData?.puzzle
  };
  
  if (isZhipuConfigured()) {
    return await callHolmesAI(userMessage, context, quickType);
  }
  
  return getPresetHolmesResponse(quickType, context, dayData);
}

async function callHolmesAI(userMessage, context, quickType) {
  const cluesList = context.clues.map(c => `- ${c.title}: ${c.description}`).join('\n');
  const puzzleInfo = context.puzzle ? `当前谜题：${context.puzzle.title}` : '';
  
  const system = `你是夏洛克·福尔摩斯，维多利亚时期最伟大的咨询侦探。
你正在协助华生医生调查一起绑架案。

性格：冷静、睿智、略带傲慢但关心华生。说话简洁有力。

当前案情：
- 第 ${context.day} 天（共4天）
- 已收集线索：${cluesList || '暂无'}
${puzzleInfo}

回复要求：
1. 保持角色扮演
2. 给出方向性提示，不直接说答案
3. 回复2-4句话`;

  const response = await callZhipuChat({ system, user: userMessage, temperature: 0.8 });
  return response || getPresetHolmesResponse(quickType, context, getCurrentDayData());
}

function getPresetHolmesResponse(quickType, context, dayData) {
  if (quickType === 'hint') {
    return dayData?.holmesHint || '华生，仔细观察每一个细节。真相往往隐藏在最不起眼的地方。';
  }
  
  if (quickType === 'clue') {
    if (context.clues.length === 0) {
      return '华生，我们还没有收集到任何线索。去探索那些地点，寻找蛛丝马迹。';
    }
    const lastClue = context.clues[context.clues.length - 1];
    return `让我看看...「${lastClue.title}」这条线索很有意思。你觉得这指向什么？`;
  }
  
  if (quickType === 'summary') {
    const puzzle = context.puzzle;
    const puzzleStatus = puzzle ? (isPuzzleSolved(puzzle.id) ? '已解决' : '待解决') : '';
    return `这是第${context.day}天的调查。我们已收集${context.clues.length}条线索。${puzzleStatus ? `当前谜题：${puzzleStatus}` : ''}`;
  }
  
  const responses = [
    '华生，你的问题很有意思。但我建议你先去实地调查，证据会告诉我们答案。',
    '耐心，我的朋友。每一条线索都是拼图的一部分。',
    '当你排除了所有不可能的情况，剩下的无论多么不可思议，都一定是真相。',
    '细节，华生，细节！魔鬼藏在细节之中。'
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}
