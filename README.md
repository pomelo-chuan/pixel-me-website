# Pixel Clock Website

极轻量纯静态官网与隐私政策页面，供 **像素时钟（Pixel Clock / ピクセル時計）** iOS 应用上架 App Store 使用，零构建步骤、零外部依赖，可直接部署到 **Cloudflare Pages**。

## 目录结构

- `index.html` — 静态产品介绍页（复用 `pixel-timer` 静态像素画、宠物动作与表盘预览，支持简中 / 繁中 / EN / 日本語 四语言切换与浅/暗黑模式）
- `privacy/index.html` — 隐私政策页（路径为 `/privacy/`，支持四语言切换及 `?lang=zh` / `?lang=zh-hant` / `?lang=en` / `?lang=ja`）
- `robots.txt` / `sitemap.xml` — 搜索引擎抓取规则与站点地图（线上域名 `https://clock.pixel-me.cc/`）
- `assets/` — 精简静态像素素材、`Silkscreen.ttf`（31.5 KB，含 OFL 许可）、CSS 与极简多语言脚本
- `_headers` / `_redirects` — Cloudflare Pages 缓存、安全响应头与重定向配置

## 部署到 Cloudflare Pages

### 方式一：通过 GitHub 自动部署（推荐）
1. 将本仓库推送到 GitHub。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 选择本仓库，构建配置保持最简：
   - **Framework preset**: `None`
   - **Build command**: 留空
   - **Build output directory**: `/`（或 `.`）
4. 点击 **Save and Deploy**，绑定自定义域名即可。

### 方式二：使用 Wrangler CLI 直接上传
```sh
npx wrangler pages deploy . --project-name=pixel-timer-website
```

## App Store Connect 填写参考

- **Marketing URL**: `https://clock.pixel-me.cc/`（可按地区指定 `?lang=zh` / `?lang=zh-hant` / `?lang=en` / `?lang=ja`）
- **Privacy Policy URL**: `https://clock.pixel-me.cc/privacy/`（同上支持 `?lang=` 参数直达对应语言）
- **Support URL**: `https://clock.pixel-me.cc/#support`
- 上架后可将 `index.html` 中的 App Store 按钮链接替换为你的正式商店链接。
