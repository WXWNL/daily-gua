/**
 * 六爻摇卦算法（修复版）
 * 
 * 核心逻辑：
 * - 字面=3，背面=2
 * - 三枚铜钱求和：6→老阴(变爻) 7→少阳 8→少阴 9→老阳(变爻)
 * - 六爻从下到上排列（初爻=索引0，上爻=索引5）
 * - binary编码：上爻在左(bit5)，初爻在右(bit0) → 与HEXAGRAMS数据一致
 */

class Divination {
  constructor() {
    this.yaoList = [];       // 六爻数组，索引0=初爻，索引5=上爻
    this.hexagramData = null;
    this.bianHexagramData = null;
    this.changeYaoPositions = [];  // 所有变爻位置
  }

  /**
   * 摇一次三枚铜钱（纯随机）
   * @returns {number} 6/7/8/9
   */
  castCoin() {
    let sum = 0;
    for (let i = 0; i < 3; i++) {
      sum += Math.random() < 0.5 ? 3 : 2;
    }
    return sum;
  }

  /**
   * 根据三枚铜钱结果计算爻值
   * @param {number} coin1 字面=3或背面=2
   * @param {number} coin2
   * @param {number} coin3
   * @returns {number} 6/7/8/9
   */
  coinToYao(coin1, coin2, coin3) {
    return coin1 + coin2 + coin3;
  }

  /**
   * 将爻值转换为阴阳：6→阴(0) 7→阳(1) 8→阴(0) 9→阳(1)
   */
  yaoToYinYang(yaoValue) {
    if (yaoValue === 7 || yaoValue === 9) return 1;
    return 0;
  }

  /**
   * 判断是否为变爻：6→老阴(变) 9→老阳(变)
   */
  isChangeYao(yaoValue) {
    return yaoValue === 6 || yaoValue === 9;
  }

  /**
   * 根据六爻数组生成binary编码
   * HEXAGRAMS中的binary格式：上爻在左(bit5)，初爻在右(bit0)
   * yaoList索引：0=初爻，5=上爻 → 需要反转顺序
   * @returns {string} 如 "111111"
   */
  generateHexagramCode() {
    let code = '';
    // 从上爻(bit5)到初爻(bit0)
    for (let i = 5; i >= 0; i--) {
      code += this.yaoToYinYang(this.yaoList[i]);
    }
    return code;
  }

  /**
   * 计算变卦binary编码（所有变爻阴阳反转）
   * @returns {string}
   */
  generateBianGuaCode() {
    let bianCode = '';
    for (let i = 5; i >= 0; i--) {
      let yy = this.yaoToYinYang(this.yaoList[i]);
      if (this.isChangeYao(this.yaoList[i])) {
        yy = yy === 0 ? 1 : 0;
      }
      bianCode += yy;
    }
    return bianCode;
  }

  /**
   * 根据binary编码在HEXAGRAMS数组中查找卦象
   * @param {string} binary
   * @returns {object|null}
   */
  findHexagram(binary) {
    if (typeof HEXAGRAMS === 'undefined') {
      console.error('HEXAGRAMS 未加载');
      return null;
    }
    return HEXAGRAMS.find(g => g.binary === binary) || null;
  }

  /**
   * 根据已有yaoList完成起卦（不重新生成随机数）
   * 用于铜钱动画完成后调用
   */
  completeFromYaoList() {
    // 找出所有变爻位置
    this.changeYaoPositions = [];
    for (let i = 0; i < 6; i++) {
      if (this.isChangeYao(this.yaoList[i])) {
        this.changeYaoPositions.push(i);
      }
    }

    // 生成本卦编码并查找
    const benCode = this.generateHexagramCode();
    this.hexagramData = this.findHexagram(benCode);

    // 如果有变爻，计算变卦
    if (this.changeYaoPositions.length > 0) {
      const bianCode = this.generateBianGuaCode();
      this.bianHexagramData = this.findHexagram(bianCode);
    } else {
      this.bianHexagramData = null;
    }

    return {
      yaoList: this.yaoList,
      hexagramData: this.hexagramData,
      bianHexagramData: this.bianHexagramData,
      changeYaoPositions: this.changeYaoPositions,
      hasChange: this.changeYaoPositions.length > 0
    };
  }

  /**
   * 检查今日是否已起卦（北京时间）
   */
  checkDailyLimit() {
    const today = new Date();
    const bjOffset = today.getTime() + (today.getTimezoneOffset() + 480) * 60000;
    const bjDate = new Date(bjOffset).toISOString().slice(0, 10);
    const lastDate = localStorage.getItem('dailyGua_lastDate');
    return lastDate === bjDate;
  }

  /**
   * 保存今日起卦记录
   * @param {object} result completeFromYaoList 的返回值
   */
  saveDailyRecord(result) {
    const today = new Date();
    const bjOffset = today.getTime() + (today.getTimezoneOffset() + 480) * 60000;
    const bjDate = new Date(bjOffset).toISOString().slice(0, 10);

    localStorage.setItem('dailyGua_lastDate', bjDate);

    const record = {
      date: bjDate,
      yaoList: result.yaoList,
      hexagramData: result.hexagramData,
      bianHexagramData: result.bianHexagramData,
      changeYaoPositions: result.changeYaoPositions,
      hasChange: result.hasChange,
      timestamp: Date.now()
    };

    localStorage.setItem('dailyGua_today', JSON.stringify(record));

    // 保存到历史（最近7天）
    let history = JSON.parse(localStorage.getItem('dailyGua_history') || '[]');
    // 移除同一天的旧记录
    history = history.filter(h => h.date !== bjDate);
    history.unshift(record);
    history = history.slice(0, 7);
    localStorage.setItem('dailyGua_history', JSON.stringify(history));
  }

  /**
   * 获取今日记录
   */
  getTodayRecord() {
    const raw = localStorage.getItem('dailyGua_today');
    return raw ? JSON.parse(raw) : null;
  }

  /**
   * 获取历史记录
   */
  getHistory() {
    const raw = localStorage.getItem('dailyGua_history');
    return raw ? JSON.parse(raw) : [];
  }
}

// 全局实例
const divination = new Divination();
