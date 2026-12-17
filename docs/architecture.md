# 前端架构说明

| 层 | 职责 |
| --- | --- |
| app | 路由、布局、权限守卫 |
| features | 领域模块，页面与数据获取 |
| components | 无业务状态的通用组件 |
| lib | 请求封装、格式化、埋点 |

## 约定

- 跨模块共享状态放 `src/lib/store`
- 接口请求统一走 `src/lib/api`，禁止页面内直接 fetch
- 所有可交互元素暴露稳定的 `data-testid`
