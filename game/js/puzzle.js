/**
 * 谜题交互系统
 */

// 当前谜题状态
let currentPuzzleState = {
  puzzleId: null,
  type: null,
  userInputs: [],
  currentLine: 0,
  clockPoints: [],
  isComplete: false
};

/**
 * 重置谜题状态
 */
function resetPuzzleState() {
  currentPuzzleState = {
    puzzleId: null,
    type: null,
    userInputs: [],
    currentLine: 0,
    clockPoints: [],
    isComplete: false
  };
}

/**
 * 初始化谜题
 */
function initPuzzle(puzzle) {
  resetPuzzleState();
  currentPuzzleState.puzzleId = puzzle.id;
  currentPuzzleState.type = puzzle.type;
  
  switch (puzzle.type) {
    case 'clockPath':
      initClockPathPuzzle(puzzle);
      break;
    case 'binaryDecode':
    case 'snakeBinary':
      initBinaryDecodePuzzle(puzzle);
      break;
    case 'morseDial':
      initMorseDialPuzzle(puzzle);
      break;
    case 'finaleChoice':
      initFinaleChoicePuzzle(puzzle);
      break;
  }
}

// ==================== 时钟连线谜题 ====================

function initClockPathPuzzle(puzzle) {
  const container = document.getElementById('puzzle-content');
  container.innerHTML = `
    <div class="puzzle-clock">
      <div class="clock-instructions">
        <h4>📜 泛黄的信纸</h4>
        <p class="clock-quote">「当指针连成线，真相便会浮现。」</p>
        <div class="letter-lines" id="letter-lines"></div>
        <p class="clock-tip">💡 点击信纸行 → 在钟面上按顺序点击数字 → 确认本行<br>
        连线的轨迹会形成阿拉伯数字！</p>
      </div>
      <div class="clock-face-container">
        <canvas id="clock-canvas" width="280" height="280"></canvas>
        <div class="clock-numbers" id="clock-numbers"></div>
      </div>
      <div class="clock-result">
        <h4>识别的数字（或手动输入）</h4>
        <div class="digit-slots" id="digit-slots">
          <input type="text" maxlength="1" class="digit-slot-input" data-idx="0" placeholder="?" />
          <input type="text" maxlength="1" class="digit-slot-input" data-idx="1" placeholder="?" />
          <input type="text" maxlength="1" class="digit-slot-input" data-idx="2" placeholder="?" />
          <input type="text" maxlength="1" class="digit-slot-input" data-idx="3" placeholder="?" />
        </div>
      </div>
    </div>
    <div class="puzzle-actions">
      <button class="pixel-btn" id="confirm-line-btn">✓ 确认本行</button>
      <button class="pixel-btn" id="reset-line-btn">↺ 重置当前行</button>
      <button class="pixel-btn primary" id="submit-puzzle-btn">🔓 提交密码</button>
    </div>
  `;
  
  // 渲染信纸行
  const linesContainer = document.getElementById('letter-lines');
  puzzle.inputs.forEach((input, idx) => {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'letter-line' + (idx === 0 ? ' active' : '');
    lineDiv.dataset.index = idx;
    lineDiv.innerHTML = `<span class="line-num">${idx + 1}.</span> ${input.line}`;
    lineDiv.addEventListener('click', () => selectLetterLine(idx));
    linesContainer.appendChild(lineDiv);
  });
  
  // 渲染时钟
  renderClockFace();
  
  // 绑定数字输入框事件
  document.querySelectorAll('.digit-slot-input').forEach(input => {
    input.addEventListener('input', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      currentPuzzleState.userInputs[idx] = e.target.value;
      
      // 自动跳到下一个输入框
      if (e.target.value && idx < 3) {
        document.querySelector(`.digit-slot-input[data-idx="${idx + 1}"]`).focus();
      }
      
      checkPuzzleComplete();
    });
  });
  
  // 绑定事件
  document.getElementById('confirm-line-btn').addEventListener('click', confirmCurrentLine);
  document.getElementById('reset-line-btn').addEventListener('click', resetCurrentLine);
  document.getElementById('submit-puzzle-btn').addEventListener('click', () => submitPuzzleAnswer(puzzle));
  
  currentPuzzleState.userInputs = ['', '', '', ''];
}

function renderClockFace() {
  const canvas = document.getElementById('clock-canvas');
  const ctx = canvas.getContext('2d');
  const centerX = 140, centerY = 140, radius = 120;
  
  // 清空画布
  ctx.clearRect(0, 0, 280, 280);
  
  // 画钟面圆
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#8b7355';
  ctx.lineWidth = 3;
  ctx.stroke();
  
  // 画刻度点（可点击）
  const numbersContainer = document.getElementById('clock-numbers');
  numbersContainer.innerHTML = '';
  
  for (let i = 1; i <= 12; i++) {
    const angle = (i - 3) * (Math.PI / 6);
    const x = centerX + radius * 0.85 * Math.cos(angle);
    const y = centerY + radius * 0.85 * Math.sin(angle);
    
    const numDiv = document.createElement('div');
    numDiv.className = 'clock-num';
    numDiv.textContent = i;
    numDiv.style.left = (x - 12) + 'px';
    numDiv.style.top = (y - 12) + 'px';
    numDiv.dataset.num = i;
    numDiv.addEventListener('click', () => clickClockNumber(i));
    numbersContainer.appendChild(numDiv);
  }
  
  // 画已连接的线
  drawClockLines(ctx, centerX, centerY, radius);
}

function clickClockNumber(num) {
  const lineIdx = currentPuzzleState.currentLine;
  if (lineIdx >= 4) return;
  
  currentPuzzleState.clockPoints.push(num);
  
  // 高亮点击的数字
  document.querySelectorAll('.clock-num').forEach(el => {
    if (parseInt(el.dataset.num) === num) {
      el.classList.add('selected');
    }
  });
  
  // 重绘连线
  const canvas = document.getElementById('clock-canvas');
  const ctx = canvas.getContext('2d');
  drawClockLines(ctx, 140, 140, 120);
}

function drawClockLines(ctx, centerX, centerY, radius) {
  if (currentPuzzleState.clockPoints.length < 2) return;
  
  ctx.beginPath();
  ctx.strokeStyle = '#d4a574';
  ctx.lineWidth = 2;
  
  for (let i = 0; i < currentPuzzleState.clockPoints.length; i++) {
    const num = currentPuzzleState.clockPoints[i];
    const angle = (num - 3) * (Math.PI / 6);
    const x = centerX + radius * 0.7 * Math.cos(angle);
    const y = centerY + radius * 0.7 * Math.sin(angle);
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
}

function selectLetterLine(idx) {
  // 保存当前行的结果
  if (currentPuzzleState.clockPoints.length > 0) {
    const shape = recognizeClockShape(currentPuzzleState.clockPoints);
    currentPuzzleState.userInputs[currentPuzzleState.currentLine] = shape;
    updateDigitSlots();
  }
  
  // 切换到新行
  currentPuzzleState.currentLine = idx;
  currentPuzzleState.clockPoints = [];
  
  // 更新 UI
  document.querySelectorAll('.letter-line').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
    if (currentPuzzleState.userInputs[i] && currentPuzzleState.userInputs[i] !== '?') {
      el.classList.add('completed');
    }
  });
  
  document.querySelectorAll('.clock-num').forEach(el => el.classList.remove('selected'));
  
  // 重绘时钟
  const canvas = document.getElementById('clock-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 280, 280);
    // 重画钟面圆
    ctx.beginPath();
    ctx.arc(140, 140, 120, 0, Math.PI * 2);
    ctx.strokeStyle = '#8b7355';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  
  checkPuzzleComplete();
}

function confirmCurrentLine() {
  // 确认当前行的连线结果
  if (currentPuzzleState.clockPoints.length >= 2) {
    const shape = recognizeClockShape(currentPuzzleState.clockPoints);
    currentPuzzleState.userInputs[currentPuzzleState.currentLine] = shape;
    updateDigitSlots();
    
    // 标记当前行完成
    document.querySelectorAll('.letter-line').forEach((el, i) => {
      if (i === currentPuzzleState.currentLine) {
        el.classList.add('completed');
      }
    });
    
    // 自动跳到下一行
    if (currentPuzzleState.currentLine < 3) {
      selectLetterLine(currentPuzzleState.currentLine + 1);
    }
    
    checkPuzzleComplete();
  }
}

function recognizeClockShape(points) {
  // 根据连线点序列识别数字形状
  const key = points.join('-');
  
  // 精确匹配（按 PRD 设计）
  const exactMap = {
    '10-2-8-4': '2',           // Z 形 → 2
    '12-2-4-6-8-10-12': '0',   // 完整圆圈 → 0
    '10-2-7': '7',             // 7 形 → 7
    '1-7': '1',                // 斜线 → 1
  };
  
  if (exactMap[key]) return exactMap[key];
  
  // 模糊匹配 - 数字 2 的形状（Z 或类似形状）
  if (points.length === 4) {
    const hasTopRight = points.includes(10) || points.includes(11) || points.includes(1) || points.includes(2);
    const hasBottomLeft = points.includes(7) || points.includes(8) || points.includes(4) || points.includes(5);
    if (hasTopRight && hasBottomLeft) return '2';
  }
  
  // 数字 0 - 完整圆圈（起点和终点都是12）
  if (points.length >= 6) {
    if (points[0] === 12 && points[points.length - 1] === 12) {
      return '0';
    }
  }
  
  // 数字 7 - 三点连线形成 7 形
  if (points.length === 3) {
    if (points.includes(10) && points.includes(2) && points.includes(7)) {
      return '7';
    }
  }
  
  // 数字 1 - 两点斜线（1点到7点）
  if (points.length === 2) {
    if ((points[0] === 1 && points[1] === 7) || (points[0] === 7 && points[1] === 1)) {
      return '1';
    }
    // 其他两点连线也可能是 1
    return '1';
  }
  
  return '?';
}

function updateDigitSlots() {
  document.querySelectorAll('.digit-slot-input').forEach((input, i) => {
    if (currentPuzzleState.userInputs[i] && currentPuzzleState.userInputs[i] !== '?') {
      input.value = currentPuzzleState.userInputs[i];
      input.classList.add('filled');
    }
  });
}

function resetCurrentLine() {
  currentPuzzleState.clockPoints = [];
  currentPuzzleState.userInputs[currentPuzzleState.currentLine] = '';
  
  document.querySelectorAll('.clock-num').forEach(el => el.classList.remove('selected'));
  renderClockFace();
  updateDigitSlots();
  checkPuzzleComplete();
}

// ==================== 二进制解码谜题 ====================

function initBinaryDecodePuzzle(puzzle) {
  const container = document.getElementById('puzzle-content');
  
  // 检查是否是新的"斗折蛇行"类型
  const isSnakeType = puzzle.type === 'snakeBinary';
  
  container.innerHTML = `
    <div class="puzzle-binary">
      <div class="binary-card">
        <h4>💳 代码卡</h4>
        <div class="card-hint">${puzzle.cardHint || '提示：「开 = 1，关 = 0」'}</div>
        ${isSnakeType ? `
          <div class="snake-binary">
            <div class="snake-row">
              <span class="arrow">→</span>
              <span class="bit">0</span>
              <span class="bit">1</span>
              <span class="bit">0</span>
              <span class="bit">0</span>
              <span class="bit">0</span>
              <span class="bit">1</span>
            </div>
            <div class="snake-row reverse">
              <span class="arrow">←</span>
              <span class="bit">0</span>
              <span class="bit">1</span>
              <span class="bit">0</span>
              <span class="bit">0</span>
              <span class="bit">1</span>
              <span class="bit">0</span>
            </div>
            <p class="snake-hint">按箭头方向斗折蛇行读取数字</p>
          </div>
        ` : `
          <div class="binary-groups" id="binary-groups"></div>
        `}
      </div>
      <div class="binary-helper">
        <button class="pixel-btn small" id="show-helper-btn">💡 显示转换提示</button>
        <div class="helper-content hidden" id="helper-content">
          ${isSnakeType ? `
            <p>1. 按箭头方向读取：0 1 0 0 0 1（→）然后 0 1 0 0 1 0（←）</p>
            <p>2. 连起来：0 0 1 1 0 0 0 0 0 1 0 1</p>
            <p>3. 分成三组：0011 | 0000 | 0101</p>
            <p>4. 转换：3 | 0 | 5 = 305</p>
          ` : `
            <p>二进制转十进制：从右往左</p>
            <p>位值: 128 64 32 16 8 4 2 1</p>
            <p>把值为1的位相加即可</p>
          `}
        </div>
      </div>
      <div class="binary-input">
        <h4>输入房间号（3位数）</h4>
        <div class="digit-inputs" id="digit-inputs">
          <input type="text" maxlength="1" class="digit-input" data-idx="0" />
          <input type="text" maxlength="1" class="digit-input" data-idx="1" />
          <input type="text" maxlength="1" class="digit-input" data-idx="2" />
        </div>
      </div>
    </div>
    <div class="puzzle-actions">
      <button class="pixel-btn primary" id="submit-puzzle-btn">提交答案</button>
    </div>
  `;
  
  // 如果不是蛇形类型，渲染传统的二进制组
  if (!isSnakeType && puzzle.binaryGroups) {
    const groupsContainer = document.getElementById('binary-groups');
    puzzle.binaryGroups.forEach((group, idx) => {
      const groupDiv = document.createElement('div');
      groupDiv.className = 'binary-group';
      groupDiv.innerHTML = `
        <span class="group-label">第${idx + 1}组:</span>
        <span class="binary-digits">${group.split('').map(b => 
          `<span class="bit ${b === '1' ? 'on' : 'off'}">${b}</span>`
        ).join('')}</span>
      `;
      groupsContainer.appendChild(groupDiv);
    });
  }
  
  // 绑定事件
  document.getElementById('show-helper-btn').addEventListener('click', () => {
    document.getElementById('helper-content').classList.toggle('hidden');
    recordHintUsed(puzzle.id, 'light');
    updateHUD();
  });
  
  document.querySelectorAll('.digit-input').forEach(input => {
    input.addEventListener('input', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      currentPuzzleState.userInputs[idx] = e.target.value;
      console.log('Input changed:', idx, e.target.value, 'Current inputs:', currentPuzzleState.userInputs);
      
      // 自动跳到下一个输入框
      if (e.target.value && idx < 2) {
        document.querySelector(`.digit-input[data-idx="${idx + 1}"]`).focus();
      }
      checkPuzzleComplete();
    });
  });
  
  const submitBtn = document.getElementById('submit-puzzle-btn');
  submitBtn.addEventListener('click', () => {
    console.log('Submit button clicked, inputs:', currentPuzzleState.userInputs);
    submitPuzzleAnswer(puzzle);
  });
  
  currentPuzzleState.userInputs = ['', '', ''];
  console.log('Binary puzzle initialized, userInputs:', currentPuzzleState.userInputs);
  
  // 初始化时检查按钮状态
  checkPuzzleComplete();
}


// ==================== 摩斯电码谜题 ====================

function initMorseDialPuzzle(puzzle) {
  const container = document.getElementById('puzzle-content');
  container.innerHTML = `
    <div class="puzzle-morse">
      <div class="morse-napkin">
        <h4>🧻 餐巾纸上的电码</h4>
        <div class="morse-sequence" id="morse-sequence"></div>
      </div>
      <div class="morse-reference">
        <h4>📋 摩斯电码表</h4>
        <div class="morse-table" id="morse-table"></div>
      </div>
      <div class="phone-dial">
        <h4>📞 拨号盘</h4>
        <div class="dial-display" id="dial-display">______</div>
        <div class="dial-buttons" id="dial-buttons"></div>
        <button class="pixel-btn small" id="clear-dial-btn">清除</button>
      </div>
    </div>
    <div class="puzzle-actions">
      <button class="pixel-btn primary" id="submit-puzzle-btn">拨号</button>
    </div>
  `;
  
  // 渲染摩斯序列
  const seqContainer = document.getElementById('morse-sequence');
  puzzle.morseSequence.forEach((code, idx) => {
    const codeDiv = document.createElement('div');
    codeDiv.className = 'morse-code';
    codeDiv.dataset.idx = idx;
    codeDiv.innerHTML = `<span class="morse-symbols">${code}</span>`;
    codeDiv.addEventListener('click', () => highlightMorseCode(code, idx));
    seqContainer.appendChild(codeDiv);
  });
  
  // 渲染摩斯电码表
  const tableContainer = document.getElementById('morse-table');
  const morseCodes = {
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
    '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.'
  };
  Object.entries(morseCodes).forEach(([num, code]) => {
    const item = document.createElement('div');
    item.className = 'morse-item';
    item.innerHTML = `<span class="morse-num">${num}</span><span class="morse-code-ref">${code}</span>`;
    item.addEventListener('click', () => dialNumber(num));
    tableContainer.appendChild(item);
  });
  
  // 渲染拨号按钮
  const dialContainer = document.getElementById('dial-buttons');
  for (let i = 0; i <= 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'dial-btn';
    btn.textContent = i;
    btn.addEventListener('click', () => dialNumber(i.toString()));
    dialContainer.appendChild(btn);
  }
  
  // 绑定事件
  document.getElementById('clear-dial-btn').addEventListener('click', clearDial);
  document.getElementById('submit-puzzle-btn').addEventListener('click', () => submitPuzzleAnswer(puzzle));
  
  currentPuzzleState.userInputs = [];
}

function highlightMorseCode(code, idx) {
  // 高亮选中的摩斯码
  document.querySelectorAll('.morse-code').forEach((el, i) => {
    el.classList.toggle('highlighted', i === idx);
  });
  
  // 在电码表中高亮对应数字
  const morseCodes = {
    '-----': '0', '.----': '1', '..---': '2', '...--': '3', '....-': '4',
    '.....': '5', '-....': '6', '--...': '7', '---..': '8', '----.': '9'
  };
  const num = morseCodes[code];
  document.querySelectorAll('.morse-item').forEach(el => {
    el.classList.toggle('highlighted', el.querySelector('.morse-num').textContent === num);
  });
}

function dialNumber(num) {
  if (currentPuzzleState.userInputs.length >= 6) return;
  
  currentPuzzleState.userInputs.push(num);
  updateDialDisplay();
  checkPuzzleComplete();
}

function clearDial() {
  currentPuzzleState.userInputs = [];
  updateDialDisplay();
  checkPuzzleComplete();
}

function updateDialDisplay() {
  const display = document.getElementById('dial-display');
  const digits = currentPuzzleState.userInputs.join('');
  display.textContent = digits.padEnd(6, '_');
}

// ==================== 终局选择 ====================

function initFinaleChoicePuzzle(puzzle) {
  const container = document.getElementById('puzzle-content');
  container.innerHTML = `
    <div class="puzzle-finale">
      <div class="finale-situation">
        <h4>⚠️ 当前局势</h4>
        <p>警察即将到来。你手中握有关键证据：</p>
        <ul class="evidence-list" id="evidence-list"></ul>
        <p class="finale-prompt">${puzzle.description}</p>
      </div>
      <div class="finale-options" id="finale-options"></div>
    </div>
  `;
  
  // 显示已收集的证据
  const evidenceList = document.getElementById('evidence-list');
  const evidenceNames = {
    'evidence_ledger': '📒 秘密账本',
    'evidence_badge': '🔱 组织徽章',
    'evidence_list': '📋 成员名单'
  };
  gameState.evidence.forEach(evId => {
    const li = document.createElement('li');
    li.textContent = evidenceNames[evId] || evId;
    evidenceList.appendChild(li);
  });
  
  // 渲染选项
  const optionsContainer = document.getElementById('finale-options');
  puzzle.options.forEach(option => {
    const btn = document.createElement('button');
    btn.className = 'pixel-btn finale-option';
    btn.innerHTML = `<span class="option-text">${option.text}</span>`;
    btn.addEventListener('click', () => handleFinaleChoice(option, puzzle));
    optionsContainer.appendChild(btn);
  });
}

function handleFinaleChoice(option, puzzle) {
  // 记录选择
  recordChoice(puzzle.description, option.text, option.scoreModifier);
  
  // 应用分数修正
  updateScore(option.scoreModifier);
  
  // 标记当天完成
  markDayComplete();
  markPuzzleSolved(puzzle.id);
  
  // 显示结果
  showFinaleResult(option);
}

function showFinaleResult(option) {
  const container = document.getElementById('puzzle-content');
  container.innerHTML = `
    <div class="finale-result">
      <h3>你的选择</h3>
      <p class="choice-text">${option.text}</p>
      <p class="result-text">${option.result}</p>
    </div>
  `;
  
  // 延迟后进入结局
  setTimeout(() => {
    transitionTo(GameState.ENDING);
    renderEnding(option);
  }, 3000);
}

// ==================== 通用函数 ====================

function checkPuzzleComplete() {
  const puzzle = getCurrentPuzzle();
  if (!puzzle) return;
  
  let isComplete = false;
  
  switch (puzzle.type) {
    case 'clockPath':
      // 检查手动输入框
      const clockInputs = document.querySelectorAll('.digit-slot-input');
      if (clockInputs.length > 0) {
        let filledCount = 0;
        clockInputs.forEach((input, i) => {
          if (input.value) {
            currentPuzzleState.userInputs[i] = input.value;
            filledCount++;
          }
        });
        isComplete = filledCount === 4;
      } else {
        isComplete = currentPuzzleState.userInputs.filter(d => d && d !== '?').length === 4;
      }
      break;
    case 'binaryDecode':
    case 'snakeBinary':
      const filledInputs = currentPuzzleState.userInputs.filter(d => d);
      console.log('Binary puzzle check - userInputs:', currentPuzzleState.userInputs, 'filled:', filledInputs, 'length:', filledInputs.length);
      isComplete = filledInputs.length === 3;
      console.log('Checking puzzle complete for binary:', currentPuzzleState.userInputs, 'isComplete:', isComplete);
      break;
    case 'morseDial':
      isComplete = currentPuzzleState.userInputs.length === 6;
      break;
  }
  
  const submitBtn = document.getElementById('submit-puzzle-btn');
  if (submitBtn) {
    submitBtn.disabled = !isComplete;
    console.log('Submit button disabled:', submitBtn.disabled, 'isComplete:', isComplete);
  }
  
  currentPuzzleState.isComplete = isComplete;
}

function submitPuzzleAnswer(puzzle) {
  console.log('submitPuzzleAnswer called with puzzle:', puzzle.id, 'userInputs:', currentPuzzleState.userInputs);
  const userAnswer = currentPuzzleState.userInputs.join('');
  console.log('User answer:', userAnswer, 'Expected solution:', puzzle.solution);
  const attempts = incrementPuzzleAttempts(puzzle.id);
  
  if (userAnswer === puzzle.solution) {
    // 正确！
    const score = calculatePuzzleScore(puzzle.id);
    updateScore(score);
    markPuzzleSolved(puzzle.id);
    
    showPuzzleSuccess(puzzle, score);
  } else {
    // 错误
    showPuzzleFailure(puzzle, attempts);
  }
}

function showPuzzleSuccess(puzzle, score) {
  const container = document.getElementById('puzzle-content');
  container.innerHTML = `
    <div class="puzzle-success">
      <h3>✅ 正确！</h3>
      <p>${puzzle.successText}</p>
      <p class="score-gain">+${score} 分</p>
    </div>
  `;
  
  // 解锁相关 POI
  if (puzzle.successUnlocks) {
    puzzle.successUnlocks.forEach(poiId => {
      console.log('Unlocked:', poiId);
    });
  }
  
  // 延迟后返回探索
  setTimeout(() => {
    closePuzzlePanel();
    renderExplore();
  }, 2000);
}

function showPuzzleFailure(puzzle, attempts) {
  const container = document.getElementById('puzzle-content');
  const limit = puzzle.attemptLimit || 2;
  
  let hintHtml = '';
  if (attempts >= limit && !hasUsedHint(puzzle.id, 'strong')) {
    hintHtml = `
      <div class="hint-offer">
        <p>需要福尔摩斯的帮助吗？</p>
        <button class="pixel-btn" id="get-strong-hint-btn">获取强提示 (-8分)</button>
      </div>
    `;
  } else if (attempts === 1 && !hasUsedHint(puzzle.id, 'light')) {
    hintHtml = `
      <div class="hint-offer">
        <p>需要一点提示吗？</p>
        <button class="pixel-btn" id="get-light-hint-btn">获取提示 (-3分)</button>
      </div>
    `;
  }
  
  container.innerHTML = `
    <div class="puzzle-failure">
      <h3>❌ 答案不对</h3>
      <p>已尝试 ${attempts} 次</p>
      ${hintHtml}
      <button class="pixel-btn primary" id="retry-puzzle-btn">重试</button>
    </div>
  `;
  
  document.getElementById('retry-puzzle-btn')?.addEventListener('click', () => {
    initPuzzle(puzzle);
  });
  
  document.getElementById('get-light-hint-btn')?.addEventListener('click', () => {
    recordHintUsed(puzzle.id, 'light');
    showHint(puzzle.hints.light);
    updateHUD();
  });
  
  document.getElementById('get-strong-hint-btn')?.addEventListener('click', () => {
    recordHintUsed(puzzle.id, 'strong');
    showHint(puzzle.hints.strong);
    updateHUD();
  });
}

function showHint(hintText) {
  const hintOffer = document.querySelector('.hint-offer');
  if (hintOffer) {
    hintOffer.innerHTML = `
      <div class="hint-text">
        <span class="hint-icon">🎩</span>
        <p>"${hintText}"</p>
        <span class="hint-source">— 福尔摩斯</span>
      </div>
    `;
  }
}

function closePuzzlePanel() {
  document.getElementById('puzzle-panel')?.classList.add('hidden');
  document.getElementById('overlay')?.classList.add('hidden');
}
