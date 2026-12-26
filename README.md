# Toolkit Page

一个聚合实用工具的极简站点，**本地优先、零追踪、SEO/GEO 友好**。

> 当前版本基于 **Next.js 14 App Router**，所有页面静态生成，原生支持 SEO / GEO。

## 已上线的工具

- **图片叠加** — `/tools/image-combine`
  - 11 种 Canvas `globalCompositeOperation` 混合模式
  - 可调画布尺寸，一键下载 PNG
  - 所有处理在浏览器内完成，**不上传任何文件**

## 技术栈

- Next.js 14 (App Router, RSC, SSG)
- React 18
- TypeScript
- MUI v5 (统一用 `sx`，无 Tailwind)
- Emotion (App Router 适配的 SSR cache)

## 本地开发

```bash
npm install
npm run dev        # http://localhost:3000
```

## 构建

```bash
npm run build
npm run start      # 生产模式启动
```

## 部署到 Cloudflare（Workers + 静态资源）

站点为**纯静态导出**（`npm run build` 产出 `out/`），通过 [wrangler.jsonc](./wrangler.jsonc) 把 `out/` 作为 Worker 的静态资源托管，**不需要** `@cloudflare/next-on-pages` / OpenNext 等 SSR 适配器。

1. 推送代码到 GitHub
2. Cloudflare Dashboard → **Workers & Pages → 创建应用程序 → 来自 Git 仓库**，选择本仓库
3. 构建设置：
   - 项目名称：与 [wrangler.jsonc](./wrangler.jsonc) 里的 `name` 保持一致（默认 `toolkitpage`）
   - 构建命令：`npm run build`
   - 部署命令：`npx wrangler deploy`
   - Node 版本：由仓库根目录的 `.node-version`（20）指定
4. 环境变量：
   - `NEXT_PUBLIC_SITE_URL`：线上域名，如 `https://your-domain.com`
   - `NEXT_PUBLIC_MIGAN_MODEL_URL`：模型外置地址（见下）
5. 部署；之后每次 `git push` 自动构建部署

> `wrangler.jsonc` 的 `assets.directory` 指向 `out/`，`not_found_handling: "404-page"` 会使用 `out/404.html`。
> 静态导出同时生成 `out/sitemap.xml` / `out/robots.txt` / `out/manifest.webmanifest` / `out/llms.txt`。

### 大模型外置（Cloudflare R2）

Cloudflare Pages/Workers 的静态资源**单文件上限为 25 MiB**。`migan_pipeline_v2.onnx`（27 MiB）超限，已从 `public/` 移出并加入 `.gitignore`（现位于本地 `assets/models/`，**不入库、不进构建产物**）。

请把它上传到 **Cloudflare R2**（或任意对象存储/CDN），再用 `NEXT_PUBLIC_MIGAN_MODEL_URL` 指向其公网地址：

```bash
# 上传到 R2（需已配置 wrangler 登录与 R2 权限）
npx wrangler r2 object put toolkit-assets/models/migan_pipeline_v2.onnx \
  --file assets/models/migan_pipeline_v2.onnx
```

- `NEXT_PUBLIC_MIGAN_MODEL_URL` 示例：`https://pub-xxxxxxxx.r2.dev/models/migan_pipeline_v2.onnx`（或绑定自定义域名）
- 模型经浏览器 IndexedDB 缓存，用户仅首次访问时下载一次（见 `src/lib/onnx-runtime/model-cache.ts`）
- 本地开发若无该环境变量，模型会回退到 `/models/migan_pipeline_v2.onnx`；可在 `.env.local` 中配置指向 R2

## 目录结构

```
src/
  app/                       # App Router 路由
    layout.tsx               # 根布局，注入 MUI Theme + 全局 metadata
    page.tsx                 # 首页
    about/page.tsx
    tools/
      page.tsx               # 工具索引
      image-combine/page.tsx # 图片叠加
    sitemap.ts               # 动态生成 sitemap.xml
    robots.ts                # 动态生成 robots.txt
    manifest.ts              # PWA manifest
    not-found.tsx            # 404
  components/
    layout/AppShell.tsx      # Header + SideBar
  lib/
    site-config.ts           # 站点配置（SITE_URL/SITE_NAME/...）
    ThemeRegistry.tsx        # MUI + Emotion SSR 适配
  tools/
    image-combine/
      ImageCombine.tsx       # 工具主体（client component）
public/
  favicon.ico
  llms.txt                   # GEO: AI 搜索引擎入口
```

## SEO / GEO 措施

- ✅ 所有页面 SSG，搜索引擎拿到的是完整 HTML
- ✅ 每个工具页独立 `<title>`、`<description>`、Canonical、OG/Twitter Card
- ✅ 每个工具页注入 `WebApplication` JSON-LD
- ✅ `sitemap.xml` / `robots.txt` 自动生成
- ✅ `llms.txt` 为 ChatGPT / Perplexity / Kimi 等 AI 搜索引擎提供结构化站点索引
- ✅ PWA manifest + theme-color，移动端可"添加到主屏幕"

## 迁移日志

| 版本 | 框架 | 状态 |
|---|---|---|
| v0.1 (旧) | React 18 + Webpack 5 SPA | 已删除 |
| v1.0 (当前) | Next.js 14 App Router + MUI v5 | ✅ |

## License

本项目使用 **MIT License** 开源，Copyright © 2026 Toolkit Page contributors。完整协议见根目录 [LICENSE](./LICENSE) 文件。

- 允许：商用、修改、分发、私用
- 要求：保留版权声明与许可声明
- 禁止：责任担保（软件按"原样"提供）

> 站内使用的第三方字体（Geist，SIL OFL 1.1）、图标与第三方依赖（Next.js、React、MUI、pdfjs-dist、jsqr 等）各自保留其版权与许可证，不在本项目 MIT 授权范围内。
