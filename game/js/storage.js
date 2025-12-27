/**
 * 本地存储管理
 */

const SAVE_KEY = 'haiwu_mystery_save';

/**
 * 保存游戏到 localStorage
 */
function saveGame() {
  try {
    const saveData = {
      ...gameState,
      savedAt: Date.now()
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    console.log('Game saved to localStorage');
    
    // 如果 Supabase 已配置，同步到云端
    if (typeof pushCloudSave === 'function' && isSupabaseConfigured()) {
      pushCloudSave(getUserKey(), saveData).catch(err => {
        console.warn('Cloud save failed:', err);
      });
    }
  } catch (e) {
    console.error('Failed to save game:', e);
  }
}

/**
 * 从 localStorage 加载游戏
 */
function loadGame() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      const saveData = JSON.parse(saved);
      gameState = { ...defaultSaveState, ...saveData };
      console.log('Game loaded from localStorage');
      return true;
    }
  } catch (e) {
    console.error('Failed to load game:', e);
  }
  return false;
}

/**
 * 清除存档
 */
function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
    console.log('Save cleared');
  } catch (e) {
    console.error('Failed to clear save:', e);
  }
}

/**
 * 检查是否有存档
 */
function hasSave() {
  return localStorage.getItem(SAVE_KEY) !== null;
}

/**
 * 获取用户标识（用于云存档）
 */
function getUserKey() {
  let userKey = localStorage.getItem('haiwu_user_key');
  if (!userKey) {
    userKey = 'anon_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('haiwu_user_key', userKey);
  }
  return userKey;
}

/**
 * 合并本地和云端存档（取进度更大的）
 */
function mergeSave(local, cloud) {
  if (!cloud) return local;
  if (!local) return cloud;
  
  // 优先取天数更大的，天数相同取时间更新的
  if (cloud.day > local.day) {
    return cloud;
  } else if (cloud.day === local.day && cloud.savedAt > local.savedAt) {
    return cloud;
  }
  return local;
}
