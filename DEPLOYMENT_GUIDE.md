# 每日一卦 H5 应用 - 部署指南

## 📋 项目信息
- **项目名称**: 每日一卦 (Daily Gua)
- **项目类型**: 纯静态 H5 应用
- **技术栈**: HTML5 + CSS3 + JavaScript (无后端)
- **项目路径**: `C:\Users\liu\.qclaw\workspace\daily-gua`

## ✅ 部署前检查
- [x] Git 已安装 (v2.53.0)
- [x] 项目文件完整
- [x] 本地 Git 仓库已初始化
- [x] 所有文件已提交

## 🚀 推荐部署方案

### 方案一：GitHub Pages（推荐）

**优点**: 免费、稳定、支持自定义域名

**步骤**:

1. **在 GitHub 上创建新仓库**
   - 访问 https://github.com/new
   - 仓库名: `daily-gua` (或任意名称)
   - 选择 "Public"
   - 点击 "Create repository"

2. **获取仓库 HTTPS URL**
   - 复制类似这样的 URL: `https://github.com/YOUR_USERNAME/daily-gua.git`

3. **在本地推送代码**
   ```powershell
   cd C:\Users\liu\.qclaw\workspace\daily-gua
   git remote add origin https://github.com/YOUR_USERNAME/daily-gua.git
   git branch -M main
   git push -u origin main
   ```
   - 系统会提示输入 GitHub 用户名和密码（或 Personal Access Token）

4. **启用 GitHub Pages**
   - 进入仓库设置: https://github.com/YOUR_USERNAME/daily-gua/settings
   - 左侧菜单找到 "Pages"
   - Source 选择 "Deploy from a branch"
   - Branch 选择 "main"，文件夹选择 "/ (root)"
   - 点击 "Save"

5. **获取访问网址**
   - GitHub Pages 会自动生成网址: `https://YOUR_USERNAME.github.io/daily-gua`
   - 等待 1-2 分钟后即可访问

---

### 方案二：Vercel（备选）

**优点**: 部署速度快、自动 HTTPS、支持自定义域名

**步骤**:

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 用 GitHub 账号登录

2. **导入项目**
   - 点击 "New Project"
   - 选择 "Import Git Repository"
   - 输入 GitHub 仓库 URL
   - 点击 "Import"

3. **配置部署**
   - Framework: 选择 "Other"
   - Build Command: 留空
   - Output Directory: `.`
   - 点击 "Deploy"

4. **获取访问网址**
   - Vercel 会自动分配网址，如: `https://daily-gua.vercel.app`

---

### 方案三：Netlify（备选）

**优点**: 免费、功能丰富、支持自定义域名

**步骤**:

1. **访问 Netlify**
   - 打开 https://app.netlify.com
   - 用 GitHub 账号登录

2. **拖拽部署**
   - 点击 "Add new site"
   - 选择 "Deploy manually"
   - 将 `C:\Users\liu\.qclaw\workspace\daily-gua` 文件夹拖拽到上传区域

3. **获取访问网址**
   - Netlify 会自动分配网址，如: `https://daily-gua-app.netlify.app`

---

## 📊 部署方案对比

| 方案 | 部署时间 | 自定义域名 | 免费额度 | 推荐度 |
|------|--------|---------|--------|------|
| GitHub Pages | 1-2 分钟 | ✅ | 无限 | ⭐⭐⭐⭐⭐ |
| Vercel | 30 秒 | ✅ | 无限 | ⭐⭐⭐⭐ |
| Netlify | 1 分钟 | ✅ | 无限 | ⭐⭐⭐⭐ |

---

## 🔧 本地测试

如果想在部署前本地测试应用：

```powershell
cd C:\Users\liu\.qclaw\workspace\daily-gua
python -m http.server 8000
```

然后访问 `http://localhost:8000` 即可查看应用。

---

## 📝 项目文件结构

```
daily-gua/
├── index.html              # 主页面
├── css/
│   └── style.css          # 样式表
├── js/
│   ├── app.js             # 应用主逻辑
│   ├── yijing.js          # 易经数据
│   ├── divination.js      # 卦象逻辑
│   ├── coin.js            # 摇卦逻辑
│   └── share.js           # 分享功能
├── assets/                # 资源文件
├── netlify.toml           # Netlify 配置
└── .git/                  # Git 仓库
```

---

## ✨ 功能特性

- 📱 响应式设计，支持移动端
- 🎲 随机摇卦功能
- 📖 完整的易经卦象数据
- 🔗 分享功能
- ⚡ 纯前端，无需后端服务

---

## 🎯 下一步

1. **选择部署方案**（推荐 GitHub Pages）
2. **按照步骤部署**
3. **测试应用功能**
4. **分享网址给用户**

---

## 📞 常见问题

**Q: 部署后无法访问？**
A: 检查网址是否正确，GitHub Pages 需要等待 1-2 分钟才能生效。

**Q: 如何更新应用？**
A: 修改本地文件后，执行 `git add .` → `git commit -m "更新"` → `git push`，云平台会自动重新部署。

**Q: 如何使用自定义域名？**
A: 在各平台的 DNS 设置中配置 CNAME 记录，指向平台提供的域名。

---

**部署状态**: ✅ 已准备就绪
**最后更新**: 2026-03-27 13:15 GMT+8
