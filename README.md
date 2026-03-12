# 📱 手机影像技术日报

自动聚合各大手机厂商的影像技术资讯和论文，每日更新。

## 🎯 功能特点

- **自动抓取**：每天 3 次定时更新（8:00 / 12:00 / 18:00）
- **智能过滤**：只抓取与影像技术相关的内容
- **免费托管**：GitHub Pages 部署，零成本
- **响应式设计**：手机电脑都能看

## 📡 数据来源

| 厂商/媒体 | 类型 |
|-----------|------|
| 华为影像 | 官方博客 |
| 小米影像 | 官方博客 |
| OPPO 影像 | 官方博客 |
| vivo 影像 | 官方博客 |
| GSMArena | 科技媒体 |
| Android Authority | 科技媒体 |
| PetaPixel | 摄影媒体 |
| XDA Developers | 技术社区 |
| arXiv CS-CV | 学术论文 |

## 🚀 快速开始

### 1. Fork 本项目

点击右上角 Fork 按钮

### 2. 启用 GitHub Actions

- 进入你的 Fork 仓库
- 点击 **Settings** → **Actions** → **General**
- 确保 **Allow all actions** 已启用

### 3. 配置 GitHub Pages

- 进入 **Settings** → **Pages**
- Source 选择 **GitHub Actions**
- 保存

### 4. 手动触发一次

- 进入 **Actions** 标签页
- 点击 **Daily Imaging News Aggregator**
- 点击 **Run workflow** → **Run workflow**
- 等待 1-2 分钟完成

### 5. 访问你的网站

```
https://你的用户名.github.io/mobile-imaging-aggregator/
```

## ⚙️ 自定义配置

### 添加/修改数据源

编辑 `config/sources.json`：

```json
{
  "sources": [
    {
      "name": "自定义来源",
      "url": "https://example.com",
      "rss": "https://example.com/feed.xml",
      "keywords": ["camera", "imaging", "影像"]
    }
  ]
}
```

### 修改更新频率

编辑 `.github/workflows/aggregate.yml` 中的 `cron` 表达式：

```yaml
on:
  schedule:
    - cron: '0 0 * * *'   # 每天 UTC 0:00（北京 8:00）
```

[Cron 表达式生成器](https://crontab.guru/)

## 📂 项目结构

```
mobile-imaging-aggregator/
├── .github/workflows/
│   └── aggregate.yml      # GitHub Actions 工作流
├── config/
│   └── sources.json       # 数据源配置
├── src/
│   └── aggregator.js      # 抓取脚本
├── output/
│   └── index.html         # 生成的网页（自动）
├── package.json
└── README.md
```

## 🔧 本地运行

```bash
# 安装依赖
npm install

# 运行抓取
npm start

# 查看结果
open output/index.html
```

## 📝 说明

- 本项目仅用于学习和研究目的
- 所有数据来自公开渠道
- 如需商用，请确保遵守各网站的使用条款

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
