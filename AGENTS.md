# Pixel Clock Website 协作指南

使用简体中文与贡献者交流。本仓库（`pixel-me-website`）是 **像素时钟（Pixel Clock）** 的零构建纯静态官网与隐私政策页面（线上域名 `https://clock.pixel-me.cc/`，直接部署于 Cloudflare Pages）。

## 界面图标来源与维护（Pixel Icon）

- 本站全部界面图标（浅/深/系统主题切换、语言地球与下拉箭头等）统一来源于上层独立图标库仓库 **`/Users/pomelo/github/pixel-icon`**（远程仓库：`https://github.com/pomelo-chuan/pixel-icon`）。
- 接入方式：将 `pixel-icon` 编译生成的零依赖 Web Component 单文件产物 `dist/web/pixel-icon.min.js` 同步到本站 `assets/js/pixel-icon.min.js`，在 [index.html](index.html) 与 [privacy/index.html](privacy/index.html) 中通过 `<pixel-icon name="..." size="16"></pixel-icon>` 使用。
- **禁止在本仓库手写内联 `<svg>` 图标或手动修改 `assets/js/pixel-icon.min.js`**：需要新增、修改或删除界面图标时，必须前往 **`/Users/pomelo/github/pixel-icon`** 操作：
  1. 先在 `pixel-icon` 使用 OpenPencil 更新设计稿（`npm run design`）并审阅确认；
  2. 在 `pixel-icon` 运行 `npm run verify` 编译最新产物；
  3. 将最新的 `../pixel-icon/dist/web/pixel-icon.min.js` 复制覆盖本站 `assets/js/pixel-icon.min.js`，并在页面中使用 `<pixel-icon name="...">`。
- 注意：`assets/img/icons/*.png`（橘白猫 / 小狗 / 小鸡）属于 App 桌面图标展示图，来源于 `/Users/pomelo/github/pixel-timer`，不属于 `pixel-icon` 的 `16×16` UI 图标。

## 静态站约束与验证

- 保持**零构建步骤、零外部依赖**，根目录可直接部署到 Cloudflare Pages。
- 页面文案、功能特性与静态素材需与关联 iOS 仓库 `/Users/pomelo/github/pixel-timer` 保持一致，同步维护简中 / 繁中 / EN / 日本語四语言与浅/暗黑模式。
- 修改页面、样式或图标脚本后，在本地静态服务打开首页与 `/privacy/` 检查浅/暗黑模式、语言切换及浏览器控制台无报错。
