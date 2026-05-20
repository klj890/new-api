## 开发工具对接

下面列出常见 AI 客户端 / IDE 插件如何接入 Rise Router。所有工具的对接套路一致：

> **🔑 通用对接公式**
>
> 选「**OpenAI 兼容**」类型供应商 → 填 Base URL `https://your-rise-router.example.com/v1` → 填 API Key `sk-xxxxxxx` → 选模型 → Verify 通过 → 保存

### 本章覆盖工具

- **桌面客户端**：Chatbox、Cherry Studio、LobeChat
- **AI 编辑器**：Cursor、Continue、Roo Code / Cline
- **Web 客户端**：OpenWebUI
- **应用编排**：Dify

## 桌面客户端

### Chatbox

跨平台桌面客户端。

1. **设置 → AI 模型 → 添加模型**
2. 提供方选择 **OpenAI API 兼容**
3. 配置：

| 字段 | 值 |
|---|---|
| API Host | `https://your-rise-router.example.com/v1` |
| API Key | `sk-xxxxxxx` |
| 模型 | `qwen-max`（对话中可切换） |

### Cherry Studio

国内常用桌面客户端。

1. **设置 → 模型服务 → 添加自定义服务**
2. 服务商类型选 **OpenAI**
3. API 地址：`https://your-rise-router.example.com/v1`（末尾不要 `/`）
4. API Key：`sk-xxxxxxx`
5. 在「模型管理」中添加 `deepseek-chat`、`qwen-max`、`glm-4-plus` 等

### LobeChat

自部署 Web 客户端，通过 `.env` 配置：

```env
OPENAI_API_KEY=sk-xxxxxxx
OPENAI_PROXY_URL=https://your-rise-router.example.com/v1
CUSTOM_MODELS=+deepseek-chat,+qwen-max,+glm-4-plus,+doubao-1.5-pro-256k
```

## AI 编辑器

### Cursor

AI 优先的代码编辑器。

1. **Settings → Models → Add Model**
2. 提供方选 **OpenAI**
3. 自定义参数：
   - **OpenAI API Key**：`sk-xxxxxxx`
   - **Override OpenAI Base URL**：`https://your-rise-router.example.com/v1`
4. 点击 **Verify** 验证连接
5. 在 model 列表把所需模型（如 `deepseek-chat`、`claude-3-7-sonnet-20250219`）加入 Cursor 可选列表

> **💡 Cursor 注意**
> Cursor 的 "Verify" 必须先验证通过才能保存。若失败，先确认 Base URL 末尾没多余 `/`，再检查令牌的模型组是否包含 `gpt-3.5-turbo` 或 Cursor 内置的测试模型。

### Continue（VSCode / JetBrains 插件）

编辑 `~/.continue/config.json`：

```json
{
  "models": [
    {
      "title": "Rise Router · DeepSeek",
      "provider": "openai",
      "model": "deepseek-chat",
      "apiBase": "https://your-rise-router.example.com/v1",
      "apiKey": "sk-xxxxxxx"
    },
    {
      "title": "Rise Router · Qwen Max",
      "provider": "openai",
      "model": "qwen-max",
      "apiBase": "https://your-rise-router.example.com/v1",
      "apiKey": "sk-xxxxxxx"
    }
  ]
}
```

### Roo Code / Cline（VSCode 插件）

| 字段 | 值 |
|---|---|
| API Provider | **OpenAI Compatible** |
| OpenAI Base URL | `https://your-rise-router.example.com/v1` |
| OpenAI API Key | `sk-xxxxxxx` |
| Model ID | `deepseek-chat`（或其他） |

## Web 客户端

### OpenWebUI

自部署的 Web 客户端。

1. **设置 → 连接 → OpenAI API**
2. 添加端点：
   - **URL**：`https://your-rise-router.example.com/v1`
   - **Key**：`sk-xxxxxxx`
3. 在「模型」页面拉取列表，Rise Router 会返回所有可用模型

## 应用编排

### Dify

LLM 应用编排平台。

1. **设置 → 模型供应商 → 添加供应商**
2. 选 **OpenAI-API-compatible**
3. 填写：

| 字段 | 值 |
|---|---|
| 模型名称 | 例如 `deepseek-chat` |
| API Key | `sk-xxxxxxx` |
| API endpoint URL | `https://your-rise-router.example.com/v1` |
| 模型类型 | Chat / Embeddings / Rerank（按用途选） |

保存后即可在 Workflow / Chatflow 中调用。

## 排错速查

| 现象 | 排查方向 |
|---|---|
| `401 Unauthorized` | 令牌错 / 被吊销 / IP 不在白名单 |
| `404 Not Found` | Base URL 末尾多了 `/` 或写了全路径 |
| `403 Forbidden` | 令牌的「模型组」不含此模型 |
| Verify 卡住 | 上游响应超时，检查 Base URL 网络可达 / 看后台「日志」 |
| 模型列表为空 | OpenWebUI 调 `/models` 失败，确认令牌权限 |

## 相关章节

- **令牌使用** — 协议层细节（鉴权 / 流式 / 错误码）
- **开发语言对接** — 在自己代码里调用的示例
