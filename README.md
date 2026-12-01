# 猜猜你是哪省人 (`where_ru_from`)

一个通过日常习惯、口味、气候与方言选择题猜测玩家来自中国哪个省级行政区的互动小游戏，内置**贝叶斯推理 + 最大信息增益动态选题 + SQLite 反馈自学习题库**。

## 核心特性

- **129 道零地名原创题库**：覆盖饮食、方言、气候、习惯、节庆与日常六大维度，所有题目均不含明确省市地名，并统一附带「以上均没有」选项。
- **10 人先验 + 贝叶斯自学习**：每题对全国 34 省预设 10 位虚拟本地人的初始分布，每局结束玩家确认/公布真实省份后，实时按 `+1` 写入 SQLite 持久化更新权重，越玩越准。
- **两阶段隐蔽动态选题**：前 4 题优先挑选隐性生活线索避免剧透，后期结合最大期望熵减（互信息）与 15 组邻省决胜触发器精准收口，配合四次方根阻尼先验 `(1 + count)^0.25` 兼顾大小省命中率。
- **高清结果转发卡 & 后台看板**：内置 Canvas 2 倍高清转发卡生成与多平台分享弹窗，并提供 `/admin` 后台实时查看总体命中率、各省统计、每题 34 省当下权重矩阵以及用户贡献题管理。
- **零依赖原生后端**：后端基于 Node.js 22+ 原生 `http` 与 `node:sqlite`，无需安装任何第三方 npm 包。

## 目录结构

```text
where_ru_from/
├── frontend/          # React + TypeScript + Vite 前端
├── backend/           # Node.js 22+ 原生 HTTP + SQLite 后端
├── API_CONTRACT.md    # 前后端 REST API 接口契约
├── LICENSE            # MIT License
└── README.md
```

## 快速开始

### 1. 启动后端（需要 Node.js 22.13+ 或 Node.js 24+）

```bash
cd backend
npm start
```

默认监听 `http://localhost:8000`（可通过环境变量 `PORT`、`HOST`、`DB_PATH` 自定义）。

运行后端测试：

```bash
cd backend
npm test
```

### 2. 启动前端

```bash
cd frontend
npm install
npm run dev
```

默认运行在 `http://localhost:5173`，开发代理已将 `/api/*` 自动转发至 `http://localhost:8000`（可通过 `VITE_API_TARGET` 覆盖）。

## 生产部署建议

- 前端执行 `cd frontend && npm run build`，将 `frontend/dist` 交给 Nginx 等静态服务器托管（建议为 `index.html` 配置 `Cache-Control: no-cache, no-store, must-revalidate`）。
- 后端将 `/api/` 反向代理至 `http://127.0.0.1:8000`，使用 `systemd` 或 `pm2` 守护运行。
- 管理看板路径为 `/admin`；公开部署时建议在反向代理层为 `/admin` 与 `/api/admin/*` 配置 Basic Auth 或 IP 白名单保护。

## License

[MIT](./LICENSE)
