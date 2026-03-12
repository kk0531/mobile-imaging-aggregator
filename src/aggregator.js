const fs = require('fs');
const path = require('path');
const https = require('https');
const { XMLParser } = require('fast-xml-parser');

const CONFIG_PATH = path.join(__dirname, '../config/sources.json');
const OUTPUT_DIR = path.join(__dirname, '../output');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'index.html');

// 读取配置
const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));

// 解析 RSS Feed
async function fetchRSS(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MobileImagingAggregator/1.0)' },
      timeout: 10000
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
          const result = parser.parse(data);
          resolve(result);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

// 检查关键词匹配
function matchKeywords(title, description, keywords) {
  const text = (title + ' ' + description).toLowerCase();
  const matched = keywords.some(kw => text.includes(kw.toLowerCase()));
  if (!matched) {
    // 宽松模式：检查是否有 camera/phone 相关词
    return text.includes('camera') || text.includes('photography') || text.includes('pixel') || text.includes('iphone');
  }
  return matched;
}

// 生成 HTML
function generateHTML(articles) {
  const today = new Date().toLocaleDateString('zh-CN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    weekday: 'long'
  });

  let articlesHTML = articles.map(article => `
    <div class="article-card">
      <h3><a href="${article.link}" target="_blank">${article.title}</a></h3>
      <div class="meta">
        <span class="source">${article.source}</span>
        <span class="date">${article.pubDate}</span>
      </div>
      ${article.description ? `<p class="excerpt">${article.description}</p>` : ''}
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>手机影像技术日报 - ${today}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      overflow: hidden;
    }
    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      text-align: center;
    }
    header h1 { font-size: 2.5em; margin-bottom: 10px; }
    header p { opacity: 0.9; font-size: 1.1em; }
    .content { padding: 40px; }
    .article-card {
      border-left: 4px solid #667eea;
      padding: 20px;
      margin-bottom: 25px;
      background: #f8f9fa;
      border-radius: 0 8px 8px 0;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .article-card:hover {
      transform: translateX(5px);
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    .article-card h3 {
      margin-bottom: 10px;
    }
    .article-card h3 a {
      color: #333;
      text-decoration: none;
      transition: color 0.2s;
    }
    .article-card h3 a:hover { color: #667eea; }
    .meta {
      display: flex;
      gap: 15px;
      font-size: 0.9em;
      color: #666;
      margin-bottom: 10px;
    }
    .source {
      background: #667eea;
      color: white;
      padding: 2px 10px;
      border-radius: 12px;
      font-size: 0.85em;
    }
    .excerpt {
      color: #555;
      line-height: 1.6;
      margin-top: 10px;
    }
    footer {
      text-align: center;
      padding: 30px;
      background: #f8f9fa;
      color: #666;
      font-size: 0.9em;
    }
    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }
    @media (max-width: 600px) {
      header h1 { font-size: 1.8em; }
      .content { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>📱 手机影像技术日报</h1>
      <p>${today}</p>
    </header>
    <div class="content">
      ${articles.length > 0 ? articlesHTML : `
        <div class="empty-state">
          <h2>😕 今天还没有新内容</h2>
          <p>稍后再来看看吧～</p>
        </div>
      `}
    </div>
    <footer>
      <p>自动聚合 · 每日更新 · Made with ❤️</p>
      <p>数据来源：华为、小米、OPPO、vivo、GSMArena、Android Authority、PetaPixel、XDA、arXiv</p>
    </footer>
  </div>
</body>
</html>`;
}

// 主函数
async function main() {
  console.log('🚀 开始抓取手机影像技术资讯...');
  
  const allArticles = [];
  
  for (const source of config.sources) {
    if (!source.rss) {
      console.log(`⏭️ 跳过 ${source.name}（无 RSS 源）`);
      continue;
    }
    
    try {
      console.log(`📡 抓取 ${source.name}...`);
      const feed = await fetchRSS(source.rss);
      
      console.log(`  🔍 原始数据结构：${Object.keys(feed).join(', ')}`);
      const items = feed.rss?.channel?.item || feed.feed?.entry || [];
      const articles = Array.isArray(items) ? items : [items];
      console.log(`  📦 解析到 ${articles.length} 篇文章`);
      
      for (const article of articles) {
        const title = typeof article.title === 'string' ? article.title : (article.title?.['#text'] || '无标题');
        const description = typeof (article.description || article.summary) === 'string' 
          ? (article.description || article.summary) 
          : (article.description?.['#text'] || article.summary?.['#text'] || '');
        const link = typeof article.link === 'string' ? article.link : (article.link?.['@_href'] || article.link?.['#text'] || '#');
        const pubDate = article.pubDate ? new Date(article.pubDate).toLocaleDateString('zh-CN') : '未知日期';
        
        console.log(`  📄 检查：${title.substring(0, 50)}...`);
        console.log(`     关键词匹配：${matchKeywords(title, description, source.keywords)}`);
        
        // 放宽条件：有标题就收录，关键词作为标签
        if (title && title !== '无标题') {
          allArticles.push({
            title,
            description: description.substring(0, 200),
            link,
            source: source.name,
            pubDate,
            tags: source.keywords.filter(kw => (title + ' ' + description).toLowerCase().includes(kw.toLowerCase()))
          });
        }
      }
      console.log(`  ✅ ${source.name}: 抓取 ${articles.length} 篇，匹配 ${allArticles.length} 篇`);
    } catch (error) {
      console.error(`❌ ${source.name} 抓取失败：`, error.message);
    }
  }
  
  // 按日期排序
  allArticles.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
  
  // 生成 HTML
  const html = generateHTML(allArticles.slice(0, 50));
  
  // 确保输出目录存在
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // 写入文件
  fs.writeFileSync(OUTPUT_FILE, html, 'utf-8');
  
  console.log(`✅ 完成！共抓取 ${allArticles.length} 篇文章`);
  console.log(`📄 输出文件：${OUTPUT_FILE}`);
}

main().catch(console.error);
