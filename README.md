# 每日一卦 (Daily Gua) - H5 应用

## 📱 项目概述

**每日一卦** 是一个纯前端 H5 应用，提供易经卦象的随机摇卦功能。用户可以通过虚拟摇卦获得每日卦象，并分享结果。

## ✨ 功能特性

- 🎲 **随机摇卦** - 虚拟摇卦，获取随机卦象
- 📖 **完整易经数据** - 包含 64 卦象的详细信息
- 📱 **响应式设计** - 完美支持移动端和桌面端
- 🔗 **分享功能** - 支持分享卦象结果
- ⚡ **纯前端应用** - 无需后端服务，快速加载

## 🛠️ 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计
- **JavaScript (Vanilla)** - 交互逻辑
- **无后端** - 纯静态应用

## 📁 项目结构

```
daily-gua/
├── index.html              # 主页面
├── css/
│   └── style.css          # 样式表
├── js/
│   ├── app.js             # 应用主逻辑
│   ├── yijing.js          # 易经卦象数据库
│   ├── divination.js      # 卦象解读逻辑
│   ├── coin.js            # 摇卦算法
│   └── share.js           # 分享功能
├── assets/                # 图片和资源
├── DEPLOYMENT_GUIDE.md    # 部署指南
├── deploy.bat             # Windows 快速部署脚本
├── deploy.ps1             # PowerShell 部署脚本
└── README.md              # 本文件
```

## 🚀 快速开始

### 本地测试

```bash
cd daily-gua
python -m http.server 8000
```

然后访问 `http://localhost:8000`

### 部署到云平台

#### 方案一：GitHub Pages (推荐)

1. 在 GitHub 创建新仓库: https://github.com/new
2. 复制仓库 HTTPS URL
3. 运行部署脚本:
   ```powershell
   .\deploy.ps1
   ```
4. 选择选项 1，输入仓库 URL
5. 在 GitHub 仓库设置中启用 Pages

#### 方案二：Vercel

1. 访问 https://vercel.com
2. 用 GitHub 账号登录
3. 导入此仓库
4. 自动部署完成

#### 方案三：Netlify

1. 访问 https://app.netlify.com
2. 用 GitHub 账号登录
3. 拖拽此文件夹到上传区域
4. 自动部署完成

## 📖 使用说明

### 用户操作

1. **打开应用** - 访问部署后的网址
2. **摇卦** - 点击"摇卦"按钮
3. **查看结果** - 显示卦象名称、卦辞、解读
4. **分享** - 点击"分享"按钮分享结果

### 开发者操作

#### 修改卦象数据

编辑 `js/yijing.js` 中的卦象数据库

#### 修改样式

编辑 `css/style.css` 中的样式规则

#### 修改逻辑

编辑 `js/app.js` 中的应用逻辑

#### 更新部署

```bash
git add .
git commit -m "更新说明"
git push
```

云平台会自动重新部署

## 🔧 部署脚本使用

### Windows 批处理脚本

```bash
deploy.bat
```

### PowerShell 脚本

```powershell
.\deploy.ps1
```

### 脚本功能

- ✅ GitHub Pages 部署
- ✅ Vercel 部署指引
- ✅ Netlify 部署指引
- ✅ 本地测试服务器
- ✅ 查看部署指南
- ✅ Git 仓库初始化

## 📊 部署方案对比

| 方案 | 部署时间 | 自定义域名 | 免费额度 | 推荐度 |
|------|--------|---------|--------|------|
| GitHub Pages | 1-2 分钟 | ✅ | 无限 | ⭐⭐⭐⭐⭐ |
| Vercel | 30 秒 | ✅ | 无限 | ⭐⭐⭐⭐ |
| Netlify | 1 分钟 | ✅ | 无限 | ⭐⭐⭐⭐ |

## 🌐 已部署实例

- GitHub Pages: `https://YOUR_USERNAME.github.io/daily-gua`
- Vercel: `https://daily-gua.vercel.app`
- Netlify: `https://daily-gua.netlify.app`

## 📝 常见问题

### Q: 部署后无法访问？

A: 
- 检查网址是否正确
- GitHub Pages 需要等待 1-2 分钟生效
- 清除浏览器缓存后重试

### Q: 如何更新应用？

A:
1. 修改本地文件
2. 执行 `git add .`
3. 执行 `git commit -m "更新说明"`
4. 执行 `git push`
5. 云平台会自动重新部署

### Q: 如何使用自定义域名？

A:
1. 购买域名
2. 在域名提供商的 DNS 设置中添加 CNAME 记录
3. 指向平台提供的域名
4. 在平台设置中配置自定义域名

### Q: 支持哪些浏览器？

A: 支持所有现代浏览器（Chrome、Firefox、Safari、Edge）

### Q: 可以离线使用吗？

A: 可以。应用是纯前端的，可以保存为 HTML 文件离线使用

## 🔐 隐私和安全

- ✅ 无数据收集
- ✅ 无用户追踪
- ✅ 无第三方脚本
- ✅ 完全本地运行

## 📄 许可证

MIT License

## 👨‍💻 开发者

- 项目名: 每日一卦
- 创建日期: 2026-03-27
- 最后更新: 2026-03-27

## 🤝 贡献

欢迎提交 Issue 和 Pull Request

## 📞 联系方式

如有问题，请通过以下方式联系:
- GitHub Issues
- 电子邮件: bot@daily-gua.local

---

**准备好部署了吗？** 运行 `deploy.ps1` 或 `deploy.bat` 开始吧！ 🚀
