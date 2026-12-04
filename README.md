# Caps Demo

一个最小化的帽子产品目录 Demo，重点演示 Next.js 15 App Router 下的 **SSR + RSC** 和 axios 服务端封装。

## 技术栈

- Next.js 15.5（App Router）
- React 19
- TypeScript 6
- Tailwind CSS 4（`@tailwindcss/postcss`，仅用于编译 Tailwind）
- axios

没有 UI 组件库、状态管理、Zod、ESLint、pnpm。

## 页面

| 路由 | 说明 |
| --- | --- |
| `/` | 首页，只有一个“列表”入口 |
| `/products` | 产品列表，服务端直接请求 API 并渲染 |
| `/products/[slug]` | 占位详情页，仅回显 URL 中的 `slug`（详情 API 尚未创建） |

列表页只展示产品的 `name` 和 `description`；整行可点击进入详情页。

## 运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000。

生产构建 / 启动：

```bash
npm run build
npm start
```

> `dev` 使用 Turbopack；`build` 使用稳定的 webpack（Next 15.5 的 Turbopack production build 仍为 beta）。

## API 封装

```text
src/lib/api/
├── client.ts    # axios 实例、请求/响应拦截器、ApiError、apiGet
├── products.ts  # getProducts()，用 React cache 做请求内去重
└── types.ts     # ApiEnvelope / Product / ProductListData
```

- 接口返回 `{ code, message, data }`，响应拦截器统一校验 `code` 并解包 `data`。
- API 请求只在服务端发生，不会进入客户端 bundle。
- 地址通过 `.env.local` 的 `API_BASE_URL` 配置（代码里也有同样的兜底默认值）：

```bash
API_BASE_URL=https://mockapi.eolink.com/HPKB8CC482b3db494a5e9db11b530faba36cb48bb8b25b4/api
```

## RSC 边界

- 页面、产品卡片、列表 item 全部是 Server Component。
- 全项目只有 `src/app/products/error.tsx` 带 `"use client"`，因为 React Error Boundary 必须是客户端组件。
- `/products` 使用 `export const dynamic = "force-dynamic"`，每次请求都由服务端重新取数渲染；页脚的 `Server-rendered at` 时间可用于验证。
