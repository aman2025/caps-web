# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目

Caps Demo 前端（caps-web）：产品目录 Demo，重点演示 Next.js 15 App Router 下的 SSR + RSC。

`package.json` 带 `"type": "module"`，包管理器是 npm。

## 技术栈

| 依赖 | 版本 | 用途 |
| --- | --- | --- |
| next | 15.5.29 | App Router、RSC、SSR；`dev` 用 Turbopack，`build` 用 webpack |
| react / react-dom | 19.1.0 | UI；`cache()` 用于请求内去重 |
| typescript | ^6.0.3 | `strict`、`noEmit`、`moduleResolution: bundler` |
| tailwindcss + @tailwindcss/postcss | ^4 | 样式；PostCSS 插件只负责编译 Tailwind，类名直接写在 JSX 里 |
| axios | ^1.22.0 | 服务端 HTTP 请求，封装在 `src/lib/api/client.ts` |
| @types/node / @types/react / @types/react-dom | ^20 / ^19 / ^19 | 类型定义 |

没有 UI 组件库、状态管理、Zod、ESLint、测试框架。

## 同级项目

工作目录 `../caps-demo/` 下是多个相互独立的服务，各自在自己的目录里开发和启动：

| 目录 | 服务 | 技术栈 | 端口 |
| --- | --- | --- | --- |
| `.` | caps-demo 根目录 | 只放根级 README 和 `.gitignore`，无代码 | — |
| `../api` | caps-api 后端 API | Elysia + Prisma 7 + PostgreSQL，Bun 启动 | `3001`（`PORT` 可覆盖） |
| `../web` | 本项目 | Next.js 15 + React 19 + Tailwind 4 | `3000` |
| `../admin` | caps-admin 后台管理端 | Bun 1.4.5 + React 19 + Tailwind CSS 4 + axios | `3002` |

`../admin` 是后台管理端（商品列表/新增/修改/删除），UI 组件全部手写，不引入 UI 库；它通过自己的 Bun 服务把 `/api/*` 反向代理到 `http://localhost:3001/api/*`，与本项目一样只调后端 API，不互相依赖。

后端路由前缀是 `/api`：`/api/products`（分页列表，query 为 `page` / `pageSize`，默认每页 10）、`/api/products/:slug`（详情）、`/api/admin/products`（管理端列表，与公开路由共用 service）。后端本地起库流程：`bunx --bun prisma migrate dev` → `bun run db:generate` → `bunx --bun prisma db seed` → `bun run dev`。

本项目在 `.env.local` 里用 `API_BASE_URL=http://localhost:3001/api` 指向后端。

### 跨服务边界

- **不要修改 `../api/` 和 `../admin/` 里的代码**，那是独立仓库。需要它们配合时，把需求描述清楚交给用户，不要自己动手改。
- 本服务需要其他服务提供：
  - `../api/`：`GET /api/products`（分页列表，query 为 `page` / `pageSize`，默认每页 10）和 `GET /api/products/:slug`（详情）；响应结构固定为 `{ code, message, data }`，成功时 `code` 为 `200`。
  - `../admin/`：不提供服务依赖，两边都只调 `../api/`。

## 命令

```bash
npm install
npm run dev        # next dev --turbopack，http://localhost:3000
npm run build      # next build（webpack；Next 15.5 的 Turbopack production build 仍是 beta）
npm start          # 生产启动
npx tsc --noEmit   # 类型检查（没有 lint / test 脚本）
```

## 架构

**数据流**：URL `?page=` → `src/app/products/page.tsx`（Server Component）→ `getProducts()` → `apiGet()` → 后端 API → 渲染 `ProductTable` + `ProductPagination`。

- `src/lib/api/client.ts`：axios 实例（10s 超时）、请求/响应拦截器、`ApiError`、`apiGet<T>()`。后端统一返回 `{ code, message, data }`，响应拦截器校验 `code === 200` 并把 `response.data` 解包成 `data`；业务失败和 HTTP 错误都收敛成 `ApiError`。**调用方拿到的直接是 `data`，看不到 envelope。**
- `src/lib/api/products.ts`：`getProducts` 用 React `cache` 做单次请求内去重。接口对越界页码返回空列表（`pagination.page` 仍是请求值），这里会再请求最后一页并返回。
- `src/lib/api/types.ts`：`ApiEnvelope` / `Product` / `Pagination` / `ProductListData`，与后端契约一一对应。
- `src/lib/pagination.ts`：`parsePage`（非法 `page` 回落第 1 页）、`buildPageItems`（>7 页时保留首末页 + 当前页前后各两页，`"gap"` 占位）。

**RSC 边界**：页面、表格、分页全部是 Server Component，API 请求只在服务端发生，不会进客户端 bundle。全项目只有 `src/app/products/error.tsx` 带 `"use client"`（Error Boundary 必须是客户端组件）。分页用 `<Link href="/products?page=N" scroll={false}>` 实现，没有客户端状态。

**渲染模式**：`/products` 是 `export const dynamic = "force-dynamic"`，每次请求都重新取数；页脚的 `Server-rendered at` 用来验证这一点。`/products/[slug]` 目前只是占位页，回显 URL 里的 `slug`；后端其实已有详情接口 `/api/products/:slug`（返回 sku / price / stock / updatedAt），但本项目 `types.ts` 里的 `Product` 还没有这些字段，接详情时两边要一起改。

## 配置

- `API_BASE_URL` 在 `.env.local`（被 gitignore）；`client.ts` 里有同样的兜底默认值 `http://localhost:3001/api`。
- 路径别名 `@/*` → `./src/*`。
- `src/types/global.d.ts` 声明 `*.css` 模块：TypeScript 6 默认校验副作用导入，而 Next 15 只为 `*.module.css` 提供声明。
- Tailwind 4 只通过 `@tailwindcss/postcss` 编译，`globals.css` 里 `@import "tailwindcss"`，没有 tailwind 配置文件。
- 主题色是深色 stone 调色板，底色 `#12100e`（见 `layout.tsx` 和 `globals.css`）。

## 数据库

- 可以用 postgres MCP 连接数据库做**只读**验证（查表结构、比对数据、核对字段），连接串：
  `postgresql://postgres:ZR2008@192.168.2.5:5432/caps?schema=public`
- **不要用 MCP 新增、修改或删除数据库里的任何数据。**
- 所有数据库变更（建表、加字段、改约束、灌种子数据）都归 `../api/` 用 Prisma 命令完成，必须留下迁移文件和记录（`bunx --bun prisma migrate dev` + `bun run db:generate`）。**禁止 `prisma db push`**（不产生迁移记录，无法追踪和回滚），也不要手写 SQL 直连改库。

## 约定

- 代码注释用中文。
- 新增数据获取函数放在 `src/lib/api/`，返回类型放 `types.ts`，不要绕过 `apiGet` 直接用 axios。
- 新增页面默认写成 Server Component，只有需要交互或 Error Boundary 时才加 `"use client"`。
- 只推 `origin`（`aman2025/caps-web`）。**push 由用户手动执行**，提交后不要自行 `git push`。
