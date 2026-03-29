/**
 * 主应用逻辑（重构版）
 * 适配新UI和双模式：一键摇卦 + 逐爻摇卦
 */

// ===== 全局状态 =====
let currentMode = 'oneKey'; // 'oneKey' 或 'traditional'
let currentYaoIndex = 0;
let isPremiumUnlocked = false;
let isCastingInProgress = false;

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

/**
 * 初始化应用
 */
function initApp() {
  checkTodayDivination();
  loadHistory();
}

/**
 * 检查今日是否已起卦
 */
function checkTodayDivination() {
  const hasTodayRecord = divination.checkDailyLimit();
  
  if (hasTodayRecord) {
    const record = divination.getTodayRecord();
    if (record && record.hexagramData) {
      // 显示今日已起卦状态
      showTodayGuaState(record);
    }
  } else {
    // 显示起卦入口
    hideTodayGuaState();
  }
}

/**
 * 显示今日已起卦状态
 */
function showTodayGuaState(record) {
  const stateDiv = document.getElementById('todayGuaState');
  const actionsDiv = document.getElementById('homeActions');
  
  if (stateDiv && actionsDiv) {
    document.getElementById('todaySymbol').textContent = record.hexagramData.symbol || '☰';
    document.getElementById('todayName').textContent = record.hexagramData.fullName || record.hexagramData.name;
    document.getElementById('todayCi').textContent = record.hexagramData.judgement || '';
    
    stateDiv.style.display = 'block';
    actionsDiv.style.display = 'none';
  }
}

/**
 * 隐藏今日已起卦状态
 */
function hideTodayGuaState() {
  const stateDiv = document.getElementById('todayGuaState');
  const actionsDiv = document.getElementById('homeActions');
  
  if (stateDiv && actionsDiv) {
    stateDiv.style.display = 'none';
    actionsDiv.style.display = 'flex';
  }
}

// ===== 页面切换 =====
function switchSection(sectionId) {
  document.querySelectorAll('section').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(sectionId).classList.add('active');
  window.scrollTo(0, 0);
  
  // 更新底部导航状态
  updateBottomNav(sectionId);
}

/**
 * 更新底部导航激活状态
 */
function updateBottomNav(sectionId) {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.remove('active');
  });
  
  const targetItem = document.querySelector(`.nav-item[data-target="${sectionId}"]`);
  if (targetItem) {
    targetItem.classList.add('active');
  }
}

/**
 * 处理底部导航"起卦"点击
 * 根据当前状态决定动作
 */
function handleNavCast() {
  const hasTodayRecord = divination.checkDailyLimit();
  
  if (hasTodayRecord) {
    // 已有今日记录，询问是否重新起卦
    if (confirm('今日已起卦，是否重新起卦？')) {
      resetAndCast();
    }
  } else {
    // 无今日记录，直接开始起卦
    startOneKeyCasting();
  }
}

function goToHome() {
  checkTodayDivination();
  switchSection('home');
}

function goToHexagram() {
  switchSection('hexagram');
}

function goToReading() {
  const record = divination.getTodayRecord();
  if (!record) {
    alert('请先起卦');
    goToHome();
    return;
  }
  displayReading(record);
  switchSection('reading');
}

function goToShare() {
  prepareShareCard();
  switchSection('share');
}

function goToHistory() {
  loadHistory();
  switchSection('history');
}

// ===== 一键摇卦模式 =====
/**
 * 开始一键摇卦
 */
async function startOneKeyCasting() {
  if (isCastingInProgress) return;
  isCastingInProgress = true;
  
  currentMode = 'oneKey';
  currentYaoIndex = 0;
  divination.yaoList = [];
  
  // 切换到一键摇卦页
  switchSection('oneKeyCasting');
  
  // 重置铜钱状态
  coinAnimation.resetCoins();
  coinAnimation.hideCastResult();
  
  // 更新提示
  updateCastingHint('准备起卦...');
  
  // 等待一下让用户看到初始状态
  await sleep(500);
  
  // 开始连续六次摇卦
  await performOneKeyCasting();
}

/**
 * 执行一键摇卦（连续六次）
 */
async function performOneKeyCasting() {
  const yaoNames = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];
  
  for (let i = 0; i < 6; i++) {
    currentYaoIndex = i;
    
    // 更新爻位指示器
    coinAnimation.updateYaoIndicator(i);
    updateCastingHint(`正在摇第 ${i + 1} 爻...`);
    coinAnimation.hideCastResult();
    
    // 等待一下让用户看到当前爻位
    await sleep(300);
    
    // 执行单次摇卦
    const result = await coinAnimation.tossCoinsOnce(i);
    
    if (result) {
      // 保存结果
      divination.yaoList[i] = result.sum;
      
      // 显示结果
      updateCastingHint(`${yaoNames[i]}：${coinAnimation.getYaoName(result.sum)}`);
      
      // 等待用户看到结果
      await sleep(600);
    }
  }
  
  // 完成成卦
  coinAnimation.updateYaoIndicator(0, true);
  updateCastingHint('成卦完成');
  
  await sleep(500);
  
  // 完成起卦
  completeDivination();
  isCastingInProgress = false;
}

/**
 * 更新摇卦提示
 */
function updateCastingHint(text) {
  const hint = document.getElementById('castingHint');
  if (hint) {
    hint.textContent = text;
  }
}

// ===== 逐爻摇卦模式 =====
/**
 * 开始逐爻摇卦
 */
function startTraditionalCasting() {
  currentMode = 'traditional';
  currentYaoIndex = 0;
  divination.yaoList = [];
  
  // 切换到逐爻摇卦页
  switchSection('traditionalCasting');
  
  // 重置状态
  coinAnimation.initTraditionalMode();
  coinAnimation.clearYaoSlots();
  coinAnimation.hideTraditionalPreview();
  
  // 更新当前爻提示
  coinAnimation.updateCurrentYaoHint(0);
  
  // 启用摇卦按钮
  const castBtn = document.getElementById('castBtn');
  if (castBtn) {
    castBtn.disabled = false;
  }
}

/**
 * 执行单次逐爻摇卦
 */
async function castTraditional() {
  if (currentYaoIndex >= 6) {
    // 已完成六爻
    completeDivination();
    return;
  }
  
  // 禁用按钮
  const castBtn = document.getElementById('castBtn');
  if (castBtn) {
    castBtn.disabled = true;
  }
  
  // 翻转铜钱
  const result = await coinAnimation.flipTraditionalCoins();
  
  if (result) {
    // 保存结果
    divination.yaoList[currentYaoIndex] = result.sum;
    
    // 更新爻位显示
    coinAnimation.updateYaoSlot(currentYaoIndex, result.sum);
    
    // 显示结果预览
    const yaoNames = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];
    coinAnimation.showTraditionalPreview(result.sum, coinAnimation.getYaoName(result.sum));
    
    // 进入下一爻
    currentYaoIndex++;
    
    if (currentYaoIndex < 6) {
      // 更新当前爻提示
      coinAnimation.updateCurrentYaoHint(currentYaoIndex);
      
      // 启用按钮
      if (castBtn) {
        castBtn.disabled = false;
      }
    } else {
      // 已完成六爻
      if (castBtn) {
        castBtn.textContent = '查看卦象';
        castBtn.disabled = false;
      }
    }
  }
}

// ===== 完成起卦 =====
/**
 * 完成起卦
 */
function completeDivination() {
  // 根据yaoList生成卦象
  const result = divination.completeFromYaoList();
  
  // 保存记录
  divination.saveDailyRecord(result);
  
  // 显示成卦页
  displayHexagram(result);
  switchSection('hexagram');
}

/**
 * 重置并重新起卦
 */
function resetAndCast() {
  // 清除今日记录
  localStorage.removeItem('dailyGua_lastDate');
  localStorage.removeItem('dailyGua_today');
  
  // 开始一键摇卦
  startOneKeyCasting();
}

// ===== 显示成卦 =====
/**
 * 显示成卦页
 */
function displayHexagram(result) {
  const hexData = result.hexagramData;
  const bianData = result.bianHexagramData;
  const changeYaoPositions = result.changeYaoPositions;
  
  if (!hexData) {
    alert('卦象数据加载失败');
    goToHome();
    return;
  }
  
  // 本卦信息
  document.getElementById('hexSymbol').textContent = hexData.symbol || '☰';
  document.getElementById('hexName').textContent = hexData.fullName || hexData.name;
  document.getElementById('hexIndex').textContent = `第${hexData.id}卦`;
  
  // 本卦背景装饰
  const benBgSymbol = document.getElementById('benBgSymbol');
  if (benBgSymbol) {
    benBgSymbol.textContent = hexData.upperTrigram || hexData.symbol;
  }
  
  // 本卦爻线
  const hexLines = document.getElementById('hexLines');
  hexLines.innerHTML = '';
  
  // 从上爻到初爻显示（索引5到0）
  for (let i = 5; i >= 0; i--) {
    const yaoValue = divination.yaoList[i];
    const isYang = yaoValue === 7 || yaoValue === 9;
    const isChange = yaoValue === 6 || yaoValue === 9;
    
    const line = document.createElement('div');
    line.className = 'hex-line';
    if (!isYang) {
      line.classList.add('yin');
    }
    if (isChange) {
      line.classList.add('change');
    }
    hexLines.appendChild(line);
  }
  
  // 变卦信息
  const bianCard = document.getElementById('bianCard');
  const changeHint = document.getElementById('changeHint');
  
  if (bianData && changeYaoPositions.length > 0) {
    bianCard.style.display = 'block';
    changeHint.style.display = 'flex';
    
    document.getElementById('bianSymbol').textContent = bianData.symbol || '☷';
    document.getElementById('bianName').textContent = bianData.fullName || bianData.name;
    
    // 变卦背景装饰
    const bianBgSymbol = document.getElementById('bianBgSymbol');
    if (bianBgSymbol) {
      bianBgSymbol.textContent = bianData.upperTrigram || bianData.symbol;
    }
    
    // 变卦爻线
    const bianLines = document.getElementById('bianLines');
    bianLines.innerHTML = '';
    
    for (let i = 5; i >= 0; i--) {
      const yaoValue = divination.yaoList[i];
      let isYang = yaoValue === 7 || yaoValue === 9;
      
      // 变爻反转
      if (changeYaoPositions.includes(i)) {
        isYang = !isYang;
      }
      
      const line = document.createElement('div');
      line.className = 'hex-line';
      if (!isYang) {
        line.classList.add('yin');
      }
      bianLines.appendChild(line);
    }
  } else {
    bianCard.style.display = 'none';
    changeHint.style.display = 'none';
  }
}

// ===== 显示解读 =====
/**
 * 显示解读页
 */
function displayReading(record) {
  const hexData = record.hexagramData;
  
  if (!hexData) {
    alert('卦象数据加载失败');
    return;
  }
  
  // 卦象标题区
  document.getElementById('readingSymbol').textContent = hexData.symbol || '☰';
  document.getElementById('readingGuaName').textContent = hexData.fullName || hexData.name;
  document.getElementById('readingIndex').textContent = `第${hexData.id}卦`;
  
  // 卦辞
  document.getElementById('readingGuaCi').textContent = hexData.judgement || '（卦辞）';
  document.getElementById('readingGuaCiShiyi').textContent = hexData.judgementExplanation || '（释义）';
  
  // 象传
  document.getElementById('readingXiangCi').textContent = hexData.image || '（象传）';
  document.getElementById('readingXiangShiyi').textContent = hexData.imageExplanation || '（释义）';
  
  // 通俗解读和行动建议
  document.getElementById('readingSummary').textContent = hexData.summary || '（通俗解读）';
  document.getElementById('readingAdvice').textContent = hexData.advice || '（行动建议）';
  
  // 重置付费状态
  isPremiumUnlocked = localStorage.getItem('dailyGua_premium') === 'true';
  updatePaywall();
}

/**
 * 解锁高级内容
 */
function unlockPremium() {
  isPremiumUnlocked = true;
  localStorage.setItem('dailyGua_premium', 'true');
  updatePaywall();
}

/**
 * 更新付费蒙层
 */
function updatePaywall() {
  const overlay1 = document.getElementById('paywallOverlay');
  const overlay2 = document.getElementById('paywallOverlay2');
  const summary = document.getElementById('readingSummary');
  const advice = document.getElementById('readingAdvice');
  
  if (isPremiumUnlocked) {
    overlay1?.classList.add('hidden');
    overlay2?.classList.add('hidden');
    summary?.classList.remove('blur');
    advice?.classList.remove('blur');
  } else {
    overlay1?.classList.remove('hidden');
    overlay2?.classList.remove('hidden');
    summary?.classList.add('blur');
    advice?.classList.add('blur');
  }
}

// ===== 分享功能 =====
/**
 * 准备分享卡片
 */
function prepareShareCard() {
  const record = divination.getTodayRecord();
  if (!record) return;
  
  const hexData = record.hexagramData;
  
  // 农历日期（简化处理，实际应该用农历库）
  const today = new Date();
  const dateStr = today.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  document.getElementById('shareLunarDate').textContent = dateStr;
  document.getElementById('shareSymbol').textContent = hexData.symbol || '☰';
  document.getElementById('shareName').textContent = hexData.fullName || hexData.name;
  document.getElementById('shareQuote').textContent = hexData.image || '天行健，君子以自强不息。';
  document.getElementById('shareGuaci').textContent = `卦辞：${hexData.judgement || '元，亨，利，贞。'}`;
}

/**
 * 下载分享图
 */
async function downloadShare() {
  const shareCard = document.getElementById('shareCard');
  if (!shareCard) {
    alert('分享卡片未找到');
    return;
  }
  
  try {
    const canvas = await html2canvas(shareCard, {
      backgroundColor: '#1a1815',
      scale: 2,
      logging: false,
      useCORS: true
    });
    
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `每日一卦-${new Date().toLocaleDateString('zh-CN')}.png`;
    link.click();
  } catch (error) {
    console.error('生成分享图失败:', error);
    alert('生成分享图失败，请重试');
  }
}

// ===== 历史记录 =====
/**
 * 加载历史记录
 */
function loadHistory() {
  const history = divination.getHistory();
  const historyList = document.getElementById('historyList');
  const historyEmpty = document.getElementById('historyEmpty');
  
  if (!historyList) return;
  
  historyList.innerHTML = '';
  
  if (history.length === 0) {
    historyList.style.display = 'none';
    if (historyEmpty) historyEmpty.style.display = 'block';
    return;
  }
  
  historyList.style.display = 'flex';
  if (historyEmpty) historyEmpty.style.display = 'none';
  
  history.forEach((record, index) => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.onclick = () => {
      displayReading(record);
      switchSection('reading');
    };
    
    const symbol = document.createElement('div');
    symbol.className = 'history-item-symbol';
    symbol.textContent = record.hexagramData.symbol || '☰';
    
    const info = document.createElement('div');
    info.className = 'history-item-info';
    
    const date = document.createElement('div');
    date.className = 'history-item-date';
    date.textContent = record.date;
    
    const name = document.createElement('div');
    name.className = 'history-item-name';
    name.textContent = record.hexagramData.fullName || record.hexagramData.name;
    
    const arrow = document.createElement('div');
    arrow.className = 'history-item-arrow';
    arrow.textContent = '→';
    
    info.appendChild(date);
    info.appendChild(name);
    item.appendChild(symbol);
    item.appendChild(info);
    item.appendChild(arrow);
    historyList.appendChild(item);
  });
}

// ===== 工具函数 =====
/**
 * 延迟函数
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 防止页面缩放
 */
document.addEventListener('touchmove', (e) => {
  if (e.scale !== 1) {
    e.preventDefault();
  }
}, { passive: false });
