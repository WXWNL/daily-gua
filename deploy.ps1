# 每日一卦 - 快速部署脚本 (PowerShell)
# 用法: .\deploy.ps1

$ErrorActionPreference = "Continue"

function Show-Menu {
    Clear-Host
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  每日一卦 H5 应用 - 快速部署工具" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "请选择部署方案:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  1. GitHub Pages (推荐)" -ForegroundColor Green
    Write-Host "  2. Vercel" -ForegroundColor Green
    Write-Host "  3. Netlify" -ForegroundColor Green
    Write-Host "  4. 本地测试" -ForegroundColor Green
    Write-Host "  5. 查看部署指南" -ForegroundColor Green
    Write-Host "  6. 初始化 Git 仓库" -ForegroundColor Green
    Write-Host ""
}

function Deploy-GitHub {
    Clear-Host
    Write-Host "准备 GitHub Pages 部署..." -ForegroundColor Cyan
    Write-Host ""
    Write-Host "步骤 1: 在 GitHub 创建新仓库" -ForegroundColor Yellow
    Write-Host "  访问: https://github.com/new"
    Write-Host "  仓库名: daily-gua"
    Write-Host "  选择: Public"
    Write-Host ""
    
    $repoUrl = Read-Host "请输入仓库 HTTPS URL (例: https://github.com/username/daily-gua.git)"
    
    if ([string]::IsNullOrWhiteSpace($repoUrl)) {
        Write-Host "❌ URL 不能为空" -ForegroundColor Red
        Read-Host "按 Enter 返回"
        return
    }
    
    Write-Host ""
    Write-Host "步骤 2: 推送代码..." -ForegroundColor Yellow
    
    $projectPath = "C:\Users\liu\.qclaw\workspace\daily-gua"
    Set-Location $projectPath
    
    try {
        git remote add origin $repoUrl 2>$null
        git branch -M main
        git push -u origin main
        
        Write-Host ""
        Write-Host "✅ 代码推送成功！" -ForegroundColor Green
        Write-Host ""
        Write-Host "步骤 3: 启用 GitHub Pages" -ForegroundColor Yellow
        Write-Host "  1. 访问: $($repoUrl -replace '.git$', '/settings')"
        Write-Host "  2. 左侧菜单找到 'Pages'"
        Write-Host "  3. Source 选择 'Deploy from a branch'"
        Write-Host "  4. Branch 选择 'main', 文件夹选择 '/ (root)'"
        Write-Host "  5. 点击 'Save'"
        Write-Host ""
        Write-Host "✅ 部署完成！" -ForegroundColor Green
        Write-Host "访问网址: https://YOUR_USERNAME.github.io/daily-gua" -ForegroundColor Cyan
    }
    catch {
        Write-Host "❌ 推送失败: $_" -ForegroundColor Red
    }
    
    Read-Host "按 Enter 返回"
}

function Deploy-Local {
    Clear-Host
    Write-Host "启动本地测试服务器..." -ForegroundColor Cyan
    Write-Host ""
    
    $projectPath = "C:\Users\liu\.qclaw\workspace\daily-gua"
    Set-Location $projectPath
    
    Write-Host "访问: http://localhost:8000" -ForegroundColor Green
    Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Yellow
    Write-Host ""
    
    python -m http.server 8000
}

function Show-Guide {
    Clear-Host
    $guidePath = "C:\Users\liu\.qclaw\workspace\daily-gua\DEPLOYMENT_GUIDE.md"
    
    if (Test-Path $guidePath) {
        & notepad $guidePath
    } else {
        Write-Host "❌ 部署指南文件不存在" -ForegroundColor Red
    }
    
    Read-Host "按 Enter 返回"
}

function Init-Git {
    Clear-Host
    Write-Host "初始化 Git 仓库..." -ForegroundColor Cyan
    Write-Host ""
    
    $projectPath = "C:\Users\liu\.qclaw\workspace\daily-gua"
    Set-Location $projectPath
    
    if (Test-Path ".git") {
        Write-Host "✅ Git 仓库已存在" -ForegroundColor Green
    } else {
        Write-Host "创建新的 Git 仓库..." -ForegroundColor Yellow
        git init
        git config user.name "Daily Gua Bot"
        git config user.email "bot@daily-gua.local"
        git add .
        git commit -m "Initial commit: Daily Gua H5 application"
        Write-Host "✅ Git 仓库初始化完成" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "仓库信息:" -ForegroundColor Yellow
    git log --oneline -1
    
    Read-Host "按 Enter 返回"
}

# 主循环
while ($true) {
    Show-Menu
    $choice = Read-Host "请输入选项 (1-6)"
    
    switch ($choice) {
        "1" { Deploy-GitHub }
        "2" { 
            Write-Host "访问 https://vercel.com 进行部署" -ForegroundColor Cyan
            Read-Host "按 Enter 返回"
        }
        "3" { 
            Write-Host "访问 https://app.netlify.com 进行部署" -ForegroundColor Cyan
            Read-Host "按 Enter 返回"
        }
        "4" { Deploy-Local }
        "5" { Show-Guide }
        "6" { Init-Git }
        default { 
            Write-Host "❌ 无效选项" -ForegroundColor Red
            Read-Host "按 Enter 重试"
        }
    }
}
