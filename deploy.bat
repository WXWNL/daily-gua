@echo off
REM 每日一卦 - 快速部署脚本
REM 用法: 双击运行此脚本，按提示选择部署方案

setlocal enabledelayedexpansion

echo.
echo ========================================
echo   每日一卦 H5 应用 - 快速部署工具
echo ========================================
echo.
echo 请选择部署方案:
echo.
echo   1. GitHub Pages (推荐)
echo   2. Vercel
echo   3. Netlify
echo   4. 本地测试
echo   5. 查看部署指南
echo.

set /p choice="请输入选项 (1-5): "

if "%choice%"=="1" goto github_pages
if "%choice%"=="2" goto vercel
if "%choice%"=="3" goto netlify
if "%choice%"=="4" goto local_test
if "%choice%"=="5" goto show_guide
goto invalid

:github_pages
echo.
echo 准备 GitHub Pages 部署...
echo.
echo 步骤 1: 在 GitHub 创建新仓库
echo   访问: https://github.com/new
echo   仓库名: daily-gua
echo   选择: Public
echo.
echo 步骤 2: 复制仓库 HTTPS URL
echo   格式: https://github.com/YOUR_USERNAME/daily-gua.git
echo.
set /p repo_url="请输入仓库 URL: "
echo.
echo 步骤 3: 推送代码...
cd /d C:\Users\liu\.qclaw\workspace\daily-gua
git remote add origin %repo_url%
git branch -M main
git push -u origin main
echo.
echo 步骤 4: 启用 GitHub Pages
echo   访问: %repo_url:git=settings%
echo   找到 "Pages" 设置
echo   选择 "Deploy from a branch" - "main" - "/ (root)"
echo.
echo ✅ 部署完成！
echo 访问网址: https://YOUR_USERNAME.github.io/daily-gua
pause
goto end

:vercel
echo.
echo 准备 Vercel 部署...
echo.
echo 访问: https://vercel.com
echo 用 GitHub 账号登录
echo 选择 "New Project" - "Import Git Repository"
echo 输入 GitHub 仓库 URL
echo.
echo ✅ Vercel 会自动部署！
pause
goto end

:netlify
echo.
echo 准备 Netlify 部署...
echo.
echo 访问: https://app.netlify.com
echo 用 GitHub 账号登录
echo 选择 "Add new site" - "Deploy manually"
echo 将此文件夹拖拽到上传区域:
echo   C:\Users\liu\.qclaw\workspace\daily-gua
echo.
echo ✅ Netlify 会自动部署！
pause
goto end

:local_test
echo.
echo 启动本地测试服务器...
echo.
cd /d C:\Users\liu\.qclaw\workspace\daily-gua
python -m http.server 8000
echo.
echo 访问: http://localhost:8000
echo.
pause
goto end

:show_guide
echo.
echo 打开部署指南...
echo.
cd /d C:\Users\liu\.qclaw\workspace\daily-gua
start DEPLOYMENT_GUIDE.md
pause
goto end

:invalid
echo.
echo ❌ 无效选项，请重试
echo.
pause
goto github_pages

:end
echo.
echo 脚本执行完成
pause
