#!/bin/bash

# GitHub 推送脚本
# 请在替换 YOUR_USERNAME 后运行此脚本

echo "🚀 开始推送到 GitHub..."

# 添加远程仓库（请替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/sp-data-migration.git

# 推送到主分支
git branch -M master
git push -u origin master

echo "✅ 推送完成！"
echo "🌐 请访问: https://github.com/YOUR_USERNAME/sp-data-migration 查看您的项目"