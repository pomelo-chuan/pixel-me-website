# Pixel Clock Website

像素时钟 iOS 应用的官网和隐私政策。页面使用 Vite、React、Tailwind CSS 和 shadcn/ui，构建后生成静态 HTML，可部署到 Cloudflare Workers 或 Pages。

## 本地开发

使用 Node.js 22.12 或更高版本。

```sh
npm ci
npm run dev
```

运行 `npm run build` 生成 `dist/`，使用 `npm run preview` 在本地检查生产版本。首页和 `/privacy/` 都包含预渲染的简中正文。浏览器加载 React 后，根据 `?lang=`、已保存的语言偏好和浏览器语言切换内容。

生产页面直接从 `cdn.jsdelivr.net` 加载 React、React DOM、JSX runtime 及样式工具库。Vite 根据 `package-lock.json` 中的确切版本生成模块 URL，两个页面共享同一组 URL。语言选择器使用原生 `select`，按钮和链接使用本地组件。开发服务器和构建时预渲染使用本地 npm 依赖。

## 内容与组件

- `src/sections/` 和 `src/content/home.json` 存放首页各版块与四语言文案。
- `src/content/privacy/` 存放 `zh.md`、`zh-hant.md`、`en.md` 和 `ja.md`。政策正文使用 Markdown，二级标题会在页面上自动编号。标题、生效日期及摘要卡片在 `src/content/policy-header.json` 中维护。
- `src/components/ui/` 存放按本站像素风格调整的 shadcn/ui 组件。Tailwind 入口和主题变量在 `src/styles.css`。
- `public/assets/` 包含像素素材、字体和 Pixel Icon Web Component，构建时原样复制。图标更新流程见 [协作指南](AGENTS.md)。

## Cloudflare Workers

Workers Builds 连接的 Worker 为 `pixel-me-website`。构建命令填 `npm run build`，部署命令填 `npx wrangler deploy`。Cloudflare 会自动安装依赖。Wrangler 从仓库根目录的 `wrangler.jsonc` 读取 Worker 名称、兼容日期和静态资源目录 `./dist`。已有的部署命令 `npx wrangler deploy --assets ./dist` 也可以继续使用。

## Cloudflare Pages

使用现有 Pages 项目和自定义域名 `clock.pixel-me.cc`。通过 Git 自动部署时，将项目根目录设为仓库根目录，构建命令设为 `npm run build`，构建输出目录设为 `dist`。`public/_headers`、`public/_redirects`、`public/robots.txt` 和 `public/sitemap.xml` 会进入发布目录。

使用 Wrangler 手动发布时运行以下命令。

```sh
npm ci
npm run build
npx wrangler pages deploy dist --project-name=pixel-timer-website
```

## App Store Connect

- Marketing URL 为 `https://clock.pixel-me.cc/`。
- Privacy Policy URL 为 `https://clock.pixel-me.cc/privacy/`。
- Support URL 为 `https://clock.pixel-me.cc/#support`。
- 首页和隐私页都支持 `?lang=zh`、`?lang=zh-hant`、`?lang=en` 和 `?lang=ja`。上架后的商店链接在 `src/sections/Hero.jsx` 中维护。
