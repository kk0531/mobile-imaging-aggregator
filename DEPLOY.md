# 🚀 5 分钟部署指南

## 第一步：创建 GitHub 仓库

1. 打开 https://github.com/new
2. 仓库名：`mobile-imaging-aggregator`
3. 公开仓库（Public）
4. **不要** 初始化 README
5. 点击 **Create repository**

## 第二步：上传代码

在你的仓库页面，点击 **uploading an existing file**，然后：

```bash
# 或者用命令行（推荐）
cd /root/.openclaw/workspace/mobile-imaging-aggregator
git init
git remote add origin https://github.com/你的用户名/mobile-imaging-aggregator.git
git add .
git commit -m "🎉 初始化手机影像技术聚合器"
git push -u origin main
```

## 第三步：启用 Actions

1. 进入仓库 **Settings** → **Actions** → **General**
2. 选择 **Allow all actions**
3. 滚动到底部点击 **Save**

## 第四步：配置 Pages

1. 进入 **Settings** → **Pages**
2. **Build and deployment**
   - Source: **GitHub Actions**
3. 保存

## 第五步：运行第一次

1. 点击 **Actions** 标签页
2. 点击 **Daily Imaging News Aggregator**
3. 点击 **Run workflow**（下拉菜单）
4. 选择 **main** 分支
5. 点击 **Run workflow**

## 第六步：等待完成

大约 1-2 分钟后：
- ✅ 显示绿色勾
- 点击 **deploy-pages** 任务
- 查看 **Output** 中的访问地址

## 第七步：访问网站

```
https://你的用户名.github.io/mobile-imaging-aggregator/
```

## 🎉 完成！

网站会自动在每天 8:00、12:00、18:00 更新。

---

## 常见问题

### Q: Actions 没有运行？
A: 检查 Settings → Actions 是否启用了所有 actions

### Q: Pages 显示 404？
A: 等待 1-2 分钟，GitHub 需要时间部署

### Q: 想修改更新时间？
A: 编辑 `.github/workflows/aggregate.yml` 中的 cron 表达式

### Q: 想添加新的数据源？
A: 编辑 `config/sources.json`，添加新的 source 对象

### Q: 如何手动更新？
A: Actions 标签页 → Run workflow

---

**需要帮助？** 提 Issue 或者私信我！
