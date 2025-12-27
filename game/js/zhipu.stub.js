/**
 * 智谱 API 接口（存根）
 * 用于福尔摩斯对话提示和 NPC 变体对白
 */

// 智谱 API 配置
const ZHIPU_CONFIG = {
  apiKey: '7c4be75d8bce43d68d3a015ad34f5621.nDuF2vAcn66wYm74',
  model: 'glm-4-flash',
  baseUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions'
};

/**
 * 检查智谱 API 是否已配置
 */
function isZhipuConfigured() {
  return !!ZHIPU_CONFIG.apiKey;
}

/**
 * 调用智谱聊天 API
 */
async function callZhipuChat({ system, user, temperature = 0.7 }) {
  if (!isZhipuConfigured()) {
    console.log('Zhipu API not configured, using fallback');
    return null;
  }
  
  try {
    const response = await fetch(ZHIPU_CONFIG.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ZHIPU_CONFIG.apiKey}`
      },
      body: JSON.stringify({
        model: ZHIPU_CONFIG.model,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user }
        ],
        temperature
      })
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (e) {
    console.error('Zhipu API call failed:', e);
    return null;
  }
}

/**
 * 获取福尔摩斯提示
 */
async function getHolmesHint(context) {
  const { day, clues, visitedPOIs, correctDirection } = context;
  
  // 如果 API 未配置，返回预设提示
  if (!isZhipuConfigured()) {
    return getCurrentDayData()?.holmesHint || '华生，仔细观察周围的线索...';
  }
  
  const system = `你是福尔摩斯，正在协助华生医生调查一起绑架案。
你的风格：冷静、睿智、略带傲慢但关心华生。
回复要求：1-3句话，给出方向性提示但不直接说出答案。
使用维多利亚时期的英式口吻。`;
  
  const user = `当前是第${day}天的调查。
已获得线索：${clues.map(c => c.title).join('、') || '暂无'}
已访问地点：${visitedPOIs.join('、') || '暂无'}
正确方向提示：${correctDirection}

请给华生一个提示，帮助他找到正确的调查方向。`;
  
  const hint = await callZhipuChat({ system, user, temperature: 0.8 });
  return hint || getCurrentDayData()?.holmesHint;
}

/**
 * 获取 NPC 变体对白
 */
async function getNpcVariantLine(npcId, baseLine, context) {
  // 检查缓存
  const cacheKey = `npc_line_${npcId}_${gameState.day}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) return cached;
  
  // 如果 API 未配置，返回原始对白
  if (!isZhipuConfigured()) {
    return baseLine;
  }
  
  const system = `你是一个维多利亚时期像素游戏的 NPC 对白改写器。
要求：
1. 保持原意，但用维多利亚时期的口吻改写
2. 简短，不超过2句话
3. 可以加入一些时代特色的用语
4. 保持像素游戏的简洁风格`;
  
  const user = `请改写这句 NPC 对白：
"${baseLine}"

NPC 身份：${npcId}
场景：维多利亚时期的海雾小镇`;
  
  const variant = await callZhipuChat({ system, user, temperature: 0.9 });
  
  if (variant) {
    // 缓存结果
    localStorage.setItem(cacheKey, variant);
    return variant;
  }
  
  return baseLine;
}
