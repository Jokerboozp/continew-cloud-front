# ContiNew Cloud Front

[![CI](https://github.com/Jokerboozp/continew-cloud-front/actions/workflows/ci.yml/badge.svg)](https://github.com/Jokerboozp/continew-cloud-front/actions/workflows/ci.yml)

**ContiNew Cloud Front** 是 [ContiNew Cloud Backend](https://github.com/Jokerboozp/continew-cloud-backend) 微服务平台的配套前端工程（基于 ContiNew Admin UI 4.2.0 · Vue 3 + TypeScript + Arco Design Vue + Vite + Pinia）。

## 后端网关对接说明

- 默认通过 `.env.development` 对接本地网关 `http://localhost:8000`。
- `vite.config.ts` 已将开发代理前缀 `/dev-api` 重写为 `/api`，自动对齐 `continew-gateway`（`8000`）的统一路由规则：
  - 系统底座：`/api/auth/**`、`/api/system/**`、`/api/tenant/**`、`/api/common/**`、`/api/area/**`、`/api/code/**` 等
  - 业务微服务：`/api/biz/**`、`/api/mulan/asset/**`、`/api/mulan/airspace/**`、`/api/mulan/tasks/**`、`/api/mulan/sorties/**`、`/api/mulan/iot/**`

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

## 许可证

本项目基于 [Apache-2.0](LICENSE) 协议开源。
