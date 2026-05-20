## 令牌使用

Rise Router 对外提供 **OpenAI 兼容协议**。所有支持 OpenAI API 的客户端 / SDK 都能直接对接，只需替换 `base_url` 和 `api_key`。

### 本章要点

- 鉴权方式 / Base URL 拼接规则
- 模型 ID 命名约定
- 流式 SSE 响应
- 错误码大全
- 配额查询接口
- 多模态、Function Calling、Reasoning 等进阶能力

## 鉴权方式

所有请求必须在 HTTP Header 中携带：

```
Authorization: Bearer sk-xxxxxxxxxxxxxxxxxxxxxxxxx
Content-Type: application/json
```

> **💡 Claude / Gemini 原生协议**
> 如果用 Anthropic / Gemini 原生路径（`/v1/messages`、`/v1beta/models/...`），用对应厂商的 header 风格即可（`x-api-key` / `?key=` query）。Rise Router 同时兼容。

## Base URL

```
https://your-rise-router.example.com/v1
```

> **⚠️ 拼接规则**
> 末尾 **不要**加 `/`，也**不要**写成 `/v1/chat/completions` 全路径 —— OpenAI 官方 SDK 会自动拼接子路径，重复拼接会得到 404。

## 模型 ID 选择

模型 ID 即上游厂商的标准命名。常用模型对照：

### 国产模型

| 厂商 | 推荐模型 ID | 适用场景 |
|---|---|---|
| **DeepSeek** | `deepseek-chat` | 日常对话、代码生成、综合性价比 |
| **DeepSeek** | `deepseek-reasoner` | 复杂推理、数学、规划 |
| **通义千问** | `qwen-max` | 通用最强，长文本理解 |
| **通义千问** | `qwen-plus` / `qwen-turbo` | 性价比 / 高速 |
| **豆包** | `doubao-1.5-pro-256k` | 长上下文（256K） |
| **豆包** | `doubao-1.5-lite` | 轻量 / 低延迟 |
| **Kimi（月之暗面）** | `moonshot-v1-128k` | 长文档摘要 |
| **智谱 GLM** | `glm-4-plus` / `glm-4-flash` | 通用 / 快速 |

### 国外模型

| 厂商 | 推荐模型 ID |
|---|---|
| **OpenAI** | `gpt-4o`、`gpt-4o-mini`、`o3-mini` |
| **Anthropic** | `claude-3-7-sonnet-20250219` |
| **Google** | `gemini-2.5-pro`、`gemini-2.5-flash` |

> 完整清单 + 每 1K Token 单价见控制台 **价格（Pricing）** 页面。

## 流式响应（SSE）

加 `"stream": true` 即可，响应格式为 SSE：

```bash
curl https://your-rise-router.example.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen-max",
    "stream": true,
    "messages": [{"role":"user","content":"写一首咏春诗"}]
  }'
```

每行 `data: {...}` 是增量 chunk，`data: [DONE]` 表示结束。

## 错误码大全

| HTTP | 含义 | 处理 |
|---|---|---|
| **200** | 成功 | — |
| **400** | 请求参数错误 | 检查 model ID / messages 结构 |
| **401** | 鉴权失败 | 令牌错误、被吊销、或 IP 不在白名单 |
| **402** | 配额耗尽 | 充值或续费 |
| **403** | 模型未授权 | 该令牌的模型组不包含此模型 |
| **429** | 速率限制 | 降低 QPS 或升级 Rate Limit |
| **5xx** | 上游错误 | 自动重试 N 次（管理员可配置） |

错误响应体格式：

```json
{
  "error": {
    "message": "quota exhausted",
    "type": "rise_router_error",
    "code": "QUOTA_EXHAUSTED"
  }
}
```

## 配额查询

```bash
curl https://your-rise-router.example.com/api/token \
  -H "Authorization: Bearer sk-xxxxxxx"
```

返回当前令牌的剩余配额、已用量、过期时间，方便业务侧做余额告警。

## 进阶能力

OpenAI 协议规范的所有功能都被原生转发到上游：

### Function Calling / Tool Use

`tools` + `tool_choice` 参数直传，上游模型按规范返回 `tool_calls`。

### Vision（多模态）

`messages` 内嵌 base64 或 URL：

```json
{
  "role": "user",
  "content": [
    {"type": "text", "text": "这张图里是什么？"},
    {"type": "image_url", "image_url": {"url": "data:image/png;base64,..."}}
  ]
}
```

### Reasoning Effort

| 模型族 | 用法 |
|---|---|
| OpenAI o3 / gpt-5 | 加后缀：`o3-mini-low` / `gpt-5-high` |
| Claude 3.7 | `claude-3-7-sonnet-20250219-thinking` |
| Gemini 2.5 | `gemini-2.5-flash-thinking` / `gemini-2.5-pro-thinking-128` |

## 相关章节

- **令牌管理** — 创建令牌、IP 白名单、吊销
- **开发工具对接** — Chatbox / Cursor / Continue 等
- **开发语言对接** — Python / Node / Go / cURL 完整示例
