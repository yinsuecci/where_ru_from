# 猜猜你是哪省人 — 后端 API 契约 (API Contract)

本文档定义 `where_ru_from` 项目的后端接口规范、核心数据结构与题库自学习逻辑，供后端（Codex）直接按规范实现。前端已完全按此契约对接。

- **默认服务地址**：`http://localhost:8000`
- **接口前缀**：`/api`
- **数据格式**：`application/json; charset=utf-8`
- **CORS**：建议在开发环境下允许 `http://localhost:5173`（前端 Vite 代理也已将 `/api` 转发至 `http://localhost:8000`）

---

## 1. 省级行政区编码规范 (`provinceCode`)

全系统统一使用中国 34 个省级行政区的标准 2 位拼音/ISO 简码（大写）：

| 区域 | 编码与名称 |
| --- | --- |
| 华北 | `BJ` 北京, `TJ` 天津, `HE` 河北, `SX` 山西, `NM` 内蒙古 |
| 东北 | `LN` 辽宁, `JL` 吉林, `HL` 黑龙江 |
| 华东 | `SH` 上海, `JS` 江苏, `ZJ` 浙江, `AH` 安徽, `FJ` 福建, `JX` 江西, `SD` 山东 |
| 华中 | `HA` 河南, `HB` 湖北, `HN` 湖南 |
| 华南 | `GD` 广东, `GX` 广西, `HI` 海南 |
| 西南 | `CQ` 重庆, `SC` 四川, `GZ` 贵州, `YN` 云南, `XZ` 西藏 |
| 西北 | `SN` 陕西, `GS` 甘肃, `QH` 青海, `NX` 宁夏, `XJ` 新疆 |
| 港澳台 | `HK` 香港, `MO` 澳门, `TW` 台湾 |

---

## 2. 核心类型定义

```ts
export type QuestionCategory =
  | 'food'      // 饮食口味
  | 'dialect'   // 方言词汇
  | 'climate'   // 气候体感
  | 'habit'     // 生活习惯
  | 'festival'  // 节庆习俗
  | 'memory';   // 童年与日常

export interface QuestionOption {
  id: string;        // 如 "opt_sweet"
  label: string;     // 展示文案，如 "甜的，必须加白糖"
}

export interface QuestionDTO {
  id: string;
  category: QuestionCategory;
  categoryLabel: string; // 如 "饮食口味"
  text: string;          // 题干，如 "豆腐脑你习惯吃什么口味？"
  options: QuestionOption[];
}

export interface CandidateProvince {
  provinceCode: string;  // 如 "GD"
  provinceName: string;  // 如 "广东"
  probability: number;   // 0 ~ 1 之间，所有候选加和 <= 1
  clueBadge?: string;    // 该省最具代表性的一条命中线索短语（用于结果页条形图右侧标签）
}

export interface DecisiveClue {
  questionId: string;
  questionText: string;
  optionLabel: string;
  impactNote: string;    // 如 "强烈指向华南 / 广东"
  strength: 'high' | 'medium';
}
```

---

## 3. 接口清单

### 3.1 健康检查
`GET /api/health`

**Response 200:**
```json
{
  "status": "ok",
  "mode": "live"
}
```

---

### 3.2 全局统计信息
`GET /api/stats`

用于首页展示社会认同数据（已有多少人挑战、题库进化次数、当前准确率）。

**Response 200:**
```json
{
  "totalSessions": 1284,
  "completedSessions": 1190,
  "hitRate": 0.78,
  "questionCount": 24,
  "totalDataUpdates": 1190
}
```

---

### 3.3 创建一局新游戏
`POST /api/sessions`

**Request Body:** `{}`（空对象即可）

**Response 200:**
```json
{
  "sessionId": "sess_9f8a7b6c",
  "questionIndex": 1,
  "maxQuestions": 15,
  "confidence": 0.03,
  "question": {
    "id": "q_doufunao",
    "category": "food",
    "categoryLabel": "饮食口味",
    "text": "豆腐脑（豆花）你从小习惯吃什么味？",
    "options": [
      { "id": "opt_salty", "label": "咸口，加卤汁/虾皮/香菜" },
      { "id": "opt_sweet", "label": "甜口，加糖水/桂花/姜汁" },
      { "id": "opt_spicy", "label": "麻辣口，红油辣椒花椒必须安排" },
      { "id": "opt_none", "label": "很少吃 / 甜咸都可以" }
    ]
  },
  "topCandidates": [
    { "provinceCode": "GD", "provinceName": "广东", "probability": 0.03 }
  ]
}
```

---

### 3.4 提交单题答案并获取下一题或猜测结果
`POST /api/sessions/{sessionId}/answer`

**Request Body:**
```json
{
  "questionId": "q_doufunao",
  "optionId": "opt_sweet"
}
```

**Response 200 — 情况 A：继续出题 (`status: "question"`)**
```json
{
  "status": "question",
  "sessionId": "sess_9f8a7b6c",
  "questionIndex": 2,
  "maxQuestions": 15,
  "confidence": 0.24,
  "nextQuestion": {
    "id": "q_heating",
    "category": "climate",
    "categoryLabel": "气候体感",
    "text": "冬天在室内，你们那儿主要靠什么取暖？",
    "options": [
      { "id": "opt_central", "label": "集中供暖，屋里穿短袖吃雪糕" },
      { "id": "opt_ac", "label": "空调/电暖器/烤火炉，全靠一身正气" },
      { "id": "opt_warm", "label": "根本不太冷，冬天经常单衣" }
    ]
  },
  "topCandidates": [
    { "provinceCode": "GD", "provinceName": "广东", "probability": 0.24 },
    { "provinceCode": "FJ", "provinceName": "福建", "probability": 0.16 },
    { "provinceCode": "GX", "provinceName": "广西", "probability": 0.14 }
  ]
}
```

**Response 200 — 情况 B：达到确信阈值或题数上限，进入揭晓 (`status: "guess"`)**
```json
{
  "status": "guess",
  "sessionId": "sess_9f8a7b6c",
  "questionIndex": 9,
  "maxQuestions": 15,
  "confidence": 0.87,
  "guess": {
    "provinceCode": "GD",
    "provinceName": "广东",
    "probability": 0.87
  },
  "topCandidates": [
    { "provinceCode": "GD", "provinceName": "广东", "probability": 0.87, "clueBadge": "甜口豆花 · 煲汤" },
    { "provinceCode": "GX", "provinceName": "广西", "probability": 0.06, "clueBadge": "冬天不靠暖气" },
    { "provinceCode": "FJ", "provinceName": "福建", "probability": 0.04, "clueBadge": "怕辣但爱鲜" },
    { "provinceCode": "HK", "provinceName": "香港", "probability": 0.02 }
  ],
  "decisiveClues": [
    {
      "questionId": "q_soup",
      "questionText": "家里做饭时，“汤”通常扮演什么角色？",
      "optionLabel": "饭前先喝一碗老火靓汤",
      "impactNote": "强烈指向广东 / 港澳",
      "strength": "high"
    }
  ]
}
```

---

### 3.5 提交最终真实省份并更新题库数据
`POST /api/sessions/{sessionId}/feedback`

用户在揭晓页点击“猜中了”或选择真实省份后调用。**后端必须在此接口中持久化本局所有 `(questionId, optionId, actualProvinceCode)` 记录，并增量更新题库中该省份对各选项的计数/概率矩阵。**

**Request Body:**
```json
{
  "isCorrect": false,
  "actualProvinceCode": "GX"
}
```

**Response 200:**
```json
{
  "updated": true,
  "updatedAnswerCount": 9,
  "summary": {
    "sessionId": "sess_9f8a7b6c",
    "guessedProvinceCode": "GD",
    "guessedProvinceName": "广东",
    "actualProvinceCode": "GX",
    "actualProvinceName": "广西",
    "isCorrect": false,
    "rankOfActual": 2,
    "totalQuestions": 9,
    "confidence": 0.87,
    "provinceDistribution": [
      { "provinceCode": "GD", "provinceName": "广东", "probability": 0.87, "clueBadge": "甜口豆花" },
      { "provinceCode": "GX", "provinceName": "广西", "probability": 0.06, "clueBadge": "冬天不靠暖气" },
      { "provinceCode": "FJ", "provinceName": "福建", "probability": 0.04 },
      { "provinceCode": "HK", "provinceName": "香港", "probability": 0.02 },
      { "provinceCode": "HI", "provinceName": "海南", "probability": 0.01 }
    ],
    "decisiveClues": [
      {
        "questionId": "q_soup",
        "questionText": "家里做饭时，“汤”通常扮演什么角色？",
        "optionLabel": "饭前先喝一碗老火靓汤",
        "impactNote": "指向华南地区",
        "strength": "high"
      }
    ]
  }
}
```

---

### 3.6 用户贡献新题（可选增强）
`POST /api/questions`

允许玩家在结果页为题库提交新的地域区分题（后端可直接入库或进入待审核状态）。

**Request Body:**
```json
{
  "category": "dialect",
  "text": "你们那儿怎么称呼“土豆”？",
  "options": [
    { "label": "土豆" },
    { "label": "洋芋" },
    { "label": "马铃薯 / 薯仔" },
    { "label": "地蛋 / 山药蛋" }
  ],
  "authorProvinceCode": "YN"
}
```

**Response 201:**
```json
{
  "id": "q_user_104",
  "status": "accepted",
  "message": "感谢贡献！新题目已加入题库。"
}
```

---

## 4. 推荐后端推理与题库自学习算法

1. **后验概率更新（朴素贝叶斯 + 拉普拉斯平滑）**：
   - 维护表 `option_province_counts(question_id, option_id, province_code, count)`，初始可由先验权重（如虚拟计数 `prior_count`）初始化。
   - 对任意省份 $p$ 和题目 $q$ 的选项 $o$，平滑似然度为：
     $$P(o \mid p, q) = \frac{\text{count}(q, o, p) + \alpha}{\sum_{o' \in q} (\text{count}(q, o', p) + \alpha)}$$
     （建议 $\alpha = 1.0$，防止零概率塌缩）
   - 每次答题后更新后验分布 $P(p \mid \text{answers}) \propto P(p) \prod_i P(o_i \mid p, q_i)$ 并归一化。
2. **动态选题（最大信息增益 / 期望熵减）**：
   - 从未答题目中挑选使后验分布期望香农熵最小（即信息增益最大）的题目作为 `nextQuestion`，前 1~2 题可略加随机性让每局体验有新鲜感。
3. **停止条件（进入 `guess`）**：
   - 最高概率 `max(P) >= 0.82` 且至少回答了 `5` 题；或
   - 最高概率领先第二名超过 `0.45` 且至少回答了 `6` 题；或
   - 已达到 `maxQuestions`（如 `12` 或 `15` 题）。
4. **题库数据更新**：
   - 收到 `/api/sessions/{sessionId}/feedback` 后，将本局记录的所有 `(questionId, optionId)` 对应的 `option_province_counts[questionId][optionId][actualProvinceCode] += 1`（持久化至 SQLite / PostgreSQL），同时递增 `province_priors[actualProvinceCode]` 与全局统计，保证重启不丢失且越玩越准。
