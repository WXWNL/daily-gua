/**
 * 铜钱动画模块（重构版）
 * 支持双模式：一键摇卦 + 逐爻摇卦
 * 设计：真实物理感的抛起翻转动画
 */

class CoinAnimation {
  constructor() {
    this.isAnimating = false;
    this.coinResults = []; // 三枚铜钱的结果 [3/2, 3/2, 3/2]（3=字，2=背）
    this.mode = 'oneKey'; // 'oneKey' 或 'traditional'
  }

  /**
   * 初始化一键摇卦模式
   * @param {string} containerId 容器ID
   */
  initOneKeyMode(containerId) {
    this.mode = 'oneKey';
    // DOM已在HTML中定义，这里只做初始化
    this.resetCoins();
  }

  /**
   * 初始化逐爻摇卦模式
   */
  initTraditionalMode() {
    this.mode = 'traditional';
    this.resetTraditionalCoins();
  }

  /**
   * 重置一键模式铜钱状态
   */
  resetCoins() {
    const coins = document.querySelectorAll('#oneKeyCasting .coin');
    coins.forEach((coin, index) => {
      coin.classList.remove('tossing', 'flipping', 'falling', 'show-front', 'show-back');
      coin.style.animation = 'none';
      // 重置位置
      const offsets = [
        { x: -60, y: 10 },
        { x: 0, y: -10 },
        { x: 60, y: 10 }
      ];
      coin.style.transform = `translate(-50%, -50%) translateX(${offsets[index].x}px) translateY(${offsets[index].y}px)`;
    });
    this.coinResults = [];
    this.isAnimating = false;
  }

  /**
   * 重置逐爻模式铜钱状态
   */
  resetTraditionalCoins() {
    const coins = document.querySelectorAll('.t-coin');
    coins.forEach(coin => {
      coin.classList.remove('flipping', 'show-front', 'show-back');
      coin.style.animation = 'none';
      coin.style.transform = 'rotateY(0deg)';
    });
    this.coinResults = [];
    this.isAnimating = false;
  }

  /**
   * 一键摇卦：抛起并翻转铜钱（单次摇卦）
   * @param {number} yaoIndex 当前爻位索引（0-5）
   * @returns {Promise<object>} 包含sum和results的对象
   */
  async tossCoinsOnce(yaoIndex) {
    if (this.isAnimating) return null;
    this.isAnimating = true;

    const coins = document.querySelectorAll('#oneKeyCasting .coin');
    
    // 生成随机结果（3=字/正面，2=背/反面）
    this.coinResults = [];
    for (let i = 0; i < 3; i++) {
      this.coinResults.push(Math.random() < 0.5 ? 3 : 2);
    }

    // 第一阶段：铜钱叠放后抛起
    await this.animateCoinsToss(coins);

    // 第二阶段：铜钱翻转
    await this.animateCoinsFlip(coins);

    // 第三阶段：铜钱落下定格
    await this.animateCoinsLand(coins, yaoIndex);

    this.isAnimating = false;

    // 返回结果
    return {
      results: this.coinResults,
      sum: this.coinResults.reduce((a, b) => a + b, 0)
    };
  }

  /**
   * 阶段一：铜钱抛起动画
   */
  animateCoinsToss(coins) {
    return new Promise(resolve => {
      // 先叠放
      coins.forEach((coin, index) => {
        coin.style.transition = 'transform 0.3s ease-out';
        coin.style.transform = 'translate(-50%, -50%) translateY(0)';
      });

      // 0.3秒后抛起
      setTimeout(() => {
        coins.forEach((coin, index) => {
          coin.classList.add('tossing');
          coin.style.animation = `coinToss 0.8s ease-out`;
        });
        resolve();
      }, 300);
    });
  }

  /**
   * 阶段二：铜钱翻转动画
   */
  animateCoinsFlip(coins) {
    return new Promise(resolve => {
      // 等待抛起动画进行到一半
      setTimeout(() => {
        coins.forEach((coin, index) => {
          // 移除抛起动画，添加翻转
          coin.style.animation = 'none';
          coin.classList.remove('tossing');
          
          // 根据结果显示正面或背面
          const isHeads = this.coinResults[index] === 3;
          const flipDegrees = isHeads ? 0 : 180;
          const rotations = Math.floor(Math.random() * 3) + 2; // 2-4次完整翻转
          
          coin.style.transition = 'transform 0.5s ease-in-out';
          coin.style.transform = `translate(-50%, -50%) translateX(${[-60, 0, 60][index]}px) rotateY(${flipDegrees + rotations * 360}deg)`;
        });
        resolve();
      }, 600);
    });
  }

  /**
   * 阶段三：铜钱落下定格
   */
  animateCoinsLand(coins, yaoIndex) {
    return new Promise(resolve => {
      // 铜钱已经翻转完成，现在添加落下效果
      setTimeout(() => {
        const offsets = [
          { x: -60, y: 10 },
          { x: 0, y: -10 },
          { x: 60, y: 10 }
        ];

        coins.forEach((coin, index) => {
          const isHeads = this.coinResults[index] === 3;
          const flipDegrees = isHeads ? 0 : 180;
          
          // 最终位置
          coin.style.transition = 'transform 0.3s ease-out';
          coin.style.transform = `translate(-50%, -50%) translateX(${offsets[index].x}px) translateY(${offsets[index].y}px) rotateY(${flipDegrees}deg)`;
        });

        // 显示结果
        this.showCastResult(yaoIndex);
        resolve();
      }, 500);
    });
  }

  /**
   * 显示单次摇卦结果
   */
  showCastResult(yaoIndex) {
    const sum = this.coinResults.reduce((a, b) => a + b, 0);
    const resultDiv = document.getElementById('castResult');
    const sumDiv = document.getElementById('resultSum');
    const nameDiv = document.getElementById('resultName');

    // 根据和值确定爻名
    const yaoNames = {
      6: '老阴',
      7: '少阳',
      8: '少阴',
      9: '老阳'
    };

    sumDiv.textContent = sum;
    nameDiv.textContent = yaoNames[sum];
    
    // 老阴老阳添加特殊样式
    nameDiv.className = 'result-name';
    if (sum === 6 || sum === 9) {
      nameDiv.classList.add(sum === 6 ? 'old-yin' : 'old-yang');
    }

    // 显示结果
    resultDiv.classList.add('visible');
  }

  /**
   * 隐藏摇卦结果
   */
  hideCastResult() {
    const resultDiv = document.getElementById('castResult');
    resultDiv.classList.remove('visible');
  }

  /**
   * 更新爻位指示器
   * @param {number} yaoIndex 当前爻位（0-5）
   * @param {boolean} isComplete 是否已完成
   */
  updateYaoIndicator(yaoIndex, isComplete = false) {
    const dots = document.querySelectorAll('.yao-dots .dot');
    const yaoText = document.getElementById('yaoText');
    const yaoNames = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];

    dots.forEach((dot, index) => {
      dot.classList.remove('active', 'done');
      if (index < yaoIndex) {
        dot.classList.add('done');
      } else if (index === yaoIndex && !isComplete) {
        dot.classList.add('active');
      }
    });

    if (!isComplete) {
      yaoText.textContent = yaoNames[yaoIndex];
    } else {
      yaoText.textContent = '成卦完成';
    }
  }

  /**
   * 逐爻摇卦：翻转铜钱
   * @returns {Promise<object>}
   */
  async flipTraditionalCoins() {
    if (this.isAnimating) return null;
    this.isAnimating = true;

    const coins = document.querySelectorAll('.t-coin');

    // 生成随机结果
    this.coinResults = [];
    for (let i = 0; i < 3; i++) {
      this.coinResults.push(Math.random() < 0.5 ? 3 : 2);
    }

    // 翻转动画
    coins.forEach((coin, index) => {
      coin.classList.add('flipping');
      
      const isHeads = this.coinResults[index] === 3;
      const rotations = Math.floor(Math.random() * 2) + 1; // 1-2次翻转
      const finalDegrees = isHeads ? 0 : 180;
      
      coin.style.transition = 'transform 0.6s ease-in-out';
      coin.style.transform = `rotateY(${finalDegrees + rotations * 360}deg)`;
    });

    return new Promise(resolve => {
      setTimeout(() => {
        this.isAnimating = false;
        resolve({
          results: this.coinResults,
          sum: this.coinResults.reduce((a, b) => a + b, 0)
        });
      }, 600);
    });
  }

  /**
   * 更新逐爻模式的爻位显示
   * @param {number} yaoIndex 爻位索引
   * @param {number} yaoValue 爻值（6/7/8/9）
   */
  updateYaoSlot(yaoIndex, yaoValue) {
    const slots = document.querySelectorAll('.yao-slot');
    const slot = slots[yaoIndex];
    if (!slot) return;

    // 判断阴阳
    const isYang = yaoValue === 7 || yaoValue === 9;
    const isChange = yaoValue === 6 || yaoValue === 9;

    // 添加填充样式
    slot.classList.add('filled');
    if (!isYang) {
      slot.classList.add('yin');
    }
    if (isChange) {
      slot.classList.add('change');
    }
  }

  /**
   * 清空逐爻模式的爻位显示
   */
  clearYaoSlots() {
    const slots = document.querySelectorAll('.yao-slot');
    slots.forEach(slot => {
      slot.classList.remove('filled', 'yin', 'change');
    });
  }

  /**
   * 更新当前爻提示
   * @param {number} yaoIndex 爻位索引
   */
  updateCurrentYaoHint(yaoIndex) {
    const nameDiv = document.getElementById('currentYaoName');
    const yaoNames = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];
    if (nameDiv) {
      nameDiv.textContent = yaoNames[yaoIndex];
    }
  }

  /**
   * 显示逐爻模式的结果预览
   * @param {number} sum 和值
   * @param {string} yaoName 爻名
   */
  showTraditionalPreview(sum, yaoName) {
    const preview = document.getElementById('castPreview');
    const previewSum = document.getElementById('previewSum');
    const previewLine = document.getElementById('previewLine');

    if (preview && previewSum && previewLine) {
      preview.style.display = 'block';
      previewSum.textContent = `${sum} · ${yaoName}`;
      previewLine.textContent = sum === 6 || sum === 9 ? '（变爻）' : '';
    }
  }

  /**
   * 隐藏逐爻模式的结果预览
   */
  hideTraditionalPreview() {
    const preview = document.getElementById('castPreview');
    if (preview) {
      preview.style.display = 'none';
    }
  }

  /**
   * 获取爻名
   * @param {number} sum 和值
   * @returns {string}
   */
  getYaoName(sum) {
    const names = {
      6: '老阴',
      7: '少阳',
      8: '少阴',
      9: '老阳'
    };
    return names[sum] || '';
  }

  /**
   * 获取上次的结果
   * @returns {array}
   */
  getLastResults() {
    return this.coinResults;
  }

  /**
   * 获取上次的和值
   * @returns {number}
   */
  getLastSum() {
    return this.coinResults.reduce((a, b) => a + b, 0);
  }
}

// 全局实例
const coinAnimation = new CoinAnimation();
