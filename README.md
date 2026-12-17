# 星河工作台 · 前端工程

面向研发团队的协作工作台（Next.js + TypeScript）。

## 目录

- `src/app` 路由与布局
- `src/features` 业务模块（任务、空间、集成、报表）
- `src/components` 通用组件
- `src/lib` 请求封装、格式化
- `docs` 架构与接入说明

## 本地开发

```bash
pnpm install
pnpm dev
```

## 任务关联约定

分支名、提交说明、合并请求标题/正文里带任务标识（如 `WEB-101`）即可自动关联任务；
标识周围的词没有语义（`fixes` / `skip` 都不改变结果）。
