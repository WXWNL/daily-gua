/**
 * 分享图生成模块（重构版）
 * 适配新视觉风格
 */

class ShareGenerator {
  constructor() {
    this.shareImageUrl = null;
  }

  /**
   * 生成分享卡片（供html2canvas使用）
   * @param {object} hexagramData 卦象数据
   * @param {object} bianHexagramData 变卦数据（可选）
   * @param {array} changeYaoPositions 变爻位置数组
   * @returns {Promise<string>} 图片URL
   */
  async generateShareImage(hexagramData, bianHexagramData, changeYaoPositions) {
    // 分享卡片已在HTML中定义，这里只需确保数据已填充
    const shareCard = document.getElementById('shareCard');
    if (!shareCard) {
      console.error('分享卡片元素未找到');
      return null;
    }

    try {
      const canvas = await html2canvas(shareCard, {
        backgroundColor: '#1a1815',
        scale: 2,
        logging: false,
        useCORS: true,
        width: shareCard.offsetWidth,
        height: shareCard.offsetHeight
      });
      
      this.shareImageUrl = canvas.toDataURL('image/png');
      return this.shareImageUrl;
    } catch (error) {
      console.error('生成分享图失败:', error);
      return null;
    }
  }

  /**
   * 创建离线分享卡片DOM（备用方案）
   * @returns {HTMLElement}
   */
  createOfflineShareCard(hexagramData, bianHexagramData, changeYaoPositions) {
    const card = document.createElement('div');
    card.className = 'share-card-offline';
    card.style.cssText = `
      width: 600px;
      height: 800px;
      background: linear-gradient(135deg, #2a2520 0%, #1a1815 50%, #0f0e0d 100%);
      padding: 60px 40px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      font-family: 'Noto Serif SC', 'LXGW WenKai', serif;
      color: #f5f0e8;
      position: fixed;
      left: -9999px;
      top: -9999px;
    `;

    // 顶部：日期
    const dateDiv = document.createElement('div');
    dateDiv.style.cssText = `
      font-size: 14px;
      color: rgba(245, 240, 232, 0.5);
      letter-spacing: 0.2em;
    `;
    dateDiv.textContent = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    card.appendChild(dateDiv);

    // 中部：卦象
    const hexagramDiv = document.createElement('div');
    hexagramDiv.style.cssText = `
      text-align: center;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    `;

    // 卦象符号
    const symbolDiv = document.createElement('div');
    symbolDiv.style.cssText = `
      font-size: 80px;
      color: #f5f0e8;
      margin-bottom: 20px;
    `;
    symbolDiv.textContent = hexagramData.symbol || '☰';
    hexagramDiv.appendChild(symbolDiv);

    // 卦名
    const nameDiv = document.createElement('div');
    nameDiv.style.cssText = `
      font-family: 'LXGW WenKai', serif;
      font-size: 28px;
      font-weight: 700;
      color: #c9a96e;
      margin-bottom: 30px;
    `;
    nameDiv.textContent = hexagramData.fullName || hexagramData.name;
    hexagramDiv.appendChild(nameDiv);

    // 分隔线
    const sep1 = document.createElement('div');
    sep1.style.cssText = `
      width: 60%;
      height: 1px;
      background: linear-gradient(to right, transparent, rgba(245, 240, 232, 0.2), transparent);
      margin-bottom: 30px;
    `;
    hexagramDiv.appendChild(sep1);

    // 金句
    const quoteDiv = document.createElement('div');
    quoteDiv.style.cssText = `
      font-family: 'LXGW WenKai', serif;
      font-size: 16px;
      color: rgba(245, 240, 232, 0.85);
      line-height: 2;
      text-align: center;
      max-width: 80%;
      margin-bottom: 30px;
    `;
    quoteDiv.textContent = hexagramData.image || '天行健，君子以自强不息。';
    hexagramDiv.appendChild(quoteDiv);

    // 分隔线
    const sep2 = document.createElement('div');
    sep2.style.cssText = `
      width: 60%;
      height: 1px;
      background: linear-gradient(to right, transparent, rgba(245, 240, 232, 0.2), transparent);
      margin-bottom: 20px;
    `;
    hexagramDiv.appendChild(sep2);

    // 卦辞
    const guaciDiv = document.createElement('div');
    guaciDiv.style.cssText = `
      font-size: 14px;
      color: rgba(245, 240, 232, 0.6);
      line-height: 1.8;
    `;
    guaciDiv.textContent = `卦辞：${hexagramData.judgement || '元，亨，利，贞。'}`;
    hexagramDiv.appendChild(guaciDiv);

    // 变卦提示
    if (bianHexagramData && changeYaoPositions.length > 0) {
      const bianDiv = document.createElement('div');
      bianDiv.style.cssText = `
        font-size: 12px;
        color: #b5544a;
        margin-top: 20px;
      `;
      bianDiv.textContent = `变卦：${bianHexagramData.fullName || bianHexagramData.name}`;
      hexagramDiv.appendChild(bianDiv);
    }

    card.appendChild(hexagramDiv);

    // 底部：品牌水印
    const brandDiv = document.createElement('div');
    brandDiv.style.cssText = `
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid rgba(245, 240, 232, 0.15);
      width: 100%;
    `;

    const brandName = document.createElement('div');
    brandName.style.cssText = `
      font-family: 'LXGW WenKai', serif;
      font-size: 18px;
      font-weight: 700;
      color: #c9a96e;
      letter-spacing: 0.2em;
    `;
    brandName.textContent = '每日一卦';
    brandDiv.appendChild(brandName);

    const brandSlogan = document.createElement('div');
    brandSlogan.style.cssText = `
      font-size: 10px;
      color: rgba(245, 240, 232, 0.4);
      letter-spacing: 0.3em;
      margin-top: 5px;
    `;
    brandSlogan.textContent = '与古人对话';
    brandDiv.appendChild(brandSlogan);

    card.appendChild(brandDiv);

    document.body.appendChild(card);
    return card;
  }

  /**
   * 保存分享图片
   * @param {string} filename 文件名
   */
  downloadShareImage(filename = '每日一卦.png') {
    if (!this.shareImageUrl) {
      // 尝试生成
      const record = divination.getTodayRecord();
      if (!record) {
        alert('请先起卦');
        return;
      }
      
      // 使用离线方式生成
      const card = this.createOfflineShareCard(
        record.hexagramData,
        record.bianHexagramData,
        record.changeYaoPositions
      );
      
      html2canvas(card, {
        backgroundColor: '#1a1815',
        scale: 2,
        logging: false
      }).then(canvas => {
        this.shareImageUrl = canvas.toDataURL('image/png');
        card.remove();
        this.downloadShareImage(filename);
      }).catch(err => {
        console.error('生成分享图失败:', err);
        alert('生成分享图失败，请重试');
        card.remove();
      });
      return;
    }

    const link = document.createElement('a');
    link.href = this.shareImageUrl;
    link.download = filename;
    link.click();
  }

  /**
   * 获取分享图片URL
   * @returns {string|null}
   */
  getShareImageUrl() {
    return this.shareImageUrl;
  }

  /**
   * 清理分享卡片DOM
   */
  cleanup() {
    const card = document.querySelector('.share-card-offline');
    if (card) {
      card.remove();
    }
  }

  /**
   * 重置分享图片
   */
  reset() {
    this.shareImageUrl = null;
  }
}

// 全局实例
const shareGenerator = new ShareGenerator();
