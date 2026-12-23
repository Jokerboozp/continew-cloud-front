# 木兰低空平台前端

基于 Vue 3 + TypeScript + Arco Design Vue + Vite + Pinia 的管理端前端工程。

## 后端网关对接说明

- 默认通过 `.env.development` 对接本地网关 `http://localhost:8000`。
- `vite.config.ts` 已将开发代理前缀 `/dev-api` 重写为 `/api`，自动对齐网关（`8000`）的统一路由规则：
  - 系统服务：`/api/auth/**`、`/api/system/**`、`/api/tenant/**`、`/api/common/**`、`/api/area/**` 等
  - 业务微服务：`/api/ai/**`、`/api/mulan/asset/**`、`/api/mulan/airspace/**`、`/api/mulan/tasks/**`、`/api/mulan/sorties/**`、`/api/mulan/iot/**`

## 快速开始

```bash
# 安装依赖（推荐 pnpm 9+ / Node.js 22+）
pnpm install

# 启动本地开发服务
pnpm dev

# 代码规范检查、类型检查与生产构建
pnpm lint
pnpm typecheck
pnpm build
```
