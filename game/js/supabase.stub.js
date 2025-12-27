/**
 * Supabase 存档同步接口（存根）
 * 配置后可实现跨设备同步
 */

// Supabase 配置（需要用户填入）
const SUPABASE_CONFIG = {
  url: '',      // 例如: 'https://xxx.supabase.co'
  anonKey: ''   // 例如: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};

let supabaseClient = null;

/**
 * 检查 Supabase 是否已配置
 */
function isSupabaseConfigured() {
  return SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey;
}

/**
 * 初始化 Supabase 客户端
 */
async function initSupabase(config = SUPABASE_CONFIG) {
  if (!config.url || !config.anonKey) {
    console.log('Supabase not configured, using local storage only');
    return false;
  }
  
  try {
    // 动态加载 Supabase SDK
    if (typeof supabase === 'undefined') {
      console.warn('Supabase SDK not loaded. Add the script tag to use cloud saves.');
      return false;
    }
    
    supabaseClient = supabase.createClient(config.url, config.anonKey);
    console.log('Supabase initialized');
    return true;
  } catch (e) {
    console.error('Failed to initialize Supabase:', e);
    return false;
  }
}

/**
 * 从云端加载存档
 */
async function loadCloudSave(userKey) {
  if (!supabaseClient) return null;
  
  try {
    const { data, error } = await supabaseClient
      .from('saves')
      .select('payload_json')
      .eq('user_key', userKey)
      .single();
    
    if (error) throw error;
    return data?.payload_json || null;
  } catch (e) {
    console.error('Failed to load cloud save:', e);
    return null;
  }
}

/**
 * 推送存档到云端
 */
async function pushCloudSave(userKey, saveState) {
  if (!supabaseClient) return false;
  
  try {
    const { error } = await supabaseClient
      .from('saves')
      .upsert({
        user_key: userKey,
        payload_json: saveState,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_key'
      });
    
    if (error) throw error;
    console.log('Cloud save successful');
    return true;
  } catch (e) {
    console.error('Failed to push cloud save:', e);
    return false;
  }
}

/**
 * 同步存档（合并本地和云端）
 */
async function syncSave() {
  if (!isSupabaseConfigured()) return;
  
  const userKey = getUserKey();
  const cloudSave = await loadCloudSave(userKey);
  const localSave = gameState;
  
  const merged = mergeSave(localSave, cloudSave);
  
  if (merged !== localSave) {
    // 云端存档更新，更新本地
    gameState = merged;
    saveGame();
    console.log('Synced from cloud');
  } else if (merged !== cloudSave) {
    // 本地存档更新，推送到云端
    await pushCloudSave(userKey, merged);
    console.log('Synced to cloud');
  }
}
