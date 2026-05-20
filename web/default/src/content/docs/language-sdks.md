## 开发语言对接

Rise Router 完全兼容 OpenAI 协议，所有官方 / 社区 OpenAI SDK 都可直接使用，**只需要替换 `base_url` 和 `api_key`**。本章给出 5 种语言的最简模板 + 流式 / Function Calling 进阶示例。

### 本章覆盖语言

- **Python** —— 官方 `openai` SDK
- **Node.js / TypeScript** —— 官方 `openai` SDK
- **Go** —— 社区 `go-openai`
- **Java** —— 社区 `openai-gpt3-java`
- **cURL** —— 任意语言通用

末尾给出 Claude Messages 原生协议、Google Gemini 原生协议、Embeddings 等附加接口。

## Python

### 安装

```bash
pip install openai
```

### 基础调用

```python
from openai import OpenAI

client = OpenAI(
    api_key="sk-xxxxxxx",
    base_url="https://your-rise-router.example.com/v1",
)

resp = client.chat.completions.create(
    model="deepseek-chat",
    messages=[{"role": "user", "content": "用一句话介绍 Rise Router"}],
)
print(resp.choices[0].message.content)
```

### 流式调用

```python
stream = client.chat.completions.create(
    model="qwen-max",
    messages=[{"role": "user", "content": "写一首关于秋天的诗"}],
    stream=True,
)
for chunk in stream:
    delta = chunk.choices[0].delta.content
    if delta:
        print(delta, end="", flush=True)
```

### Function Calling

```python
tools = [{
    "type": "function",
    "function": {
        "name": "get_weather",
        "description": "Get current weather for a city",
        "parameters": {
            "type": "object",
            "properties": {"city": {"type": "string"}},
            "required": ["city"],
        },
    },
}]
resp = client.chat.completions.create(
    model="claude-3-7-sonnet-20250219",
    messages=[{"role": "user", "content": "上海今天天气如何？"}],
    tools=tools,
)
print(resp.choices[0].message.tool_calls)
```

## Node.js / TypeScript

### 安装

```bash
npm install openai
```

### 基础调用

```ts
import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: 'sk-xxxxxxx',
  baseURL: 'https://your-rise-router.example.com/v1',
})

const resp = await client.chat.completions.create({
  model: 'deepseek-chat',
  messages: [{ role: 'user', content: '用一句话介绍 Rise Router' }],
})
console.log(resp.choices[0].message.content)
```

### 流式调用

```ts
const stream = await client.chat.completions.create({
  model: 'qwen-max',
  messages: [{ role: 'user', content: '写一首关于秋天的诗' }],
  stream: true,
})
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? '')
}
```

## Go

### 安装

```bash
go get github.com/sashabaranov/go-openai
```

### 基础调用

```go
package main

import (
    "context"
    "fmt"
    openai "github.com/sashabaranov/go-openai"
)

func main() {
    cfg := openai.DefaultConfig("sk-xxxxxxx")
    cfg.BaseURL = "https://your-rise-router.example.com/v1"
    client := openai.NewClientWithConfig(cfg)

    resp, err := client.CreateChatCompletion(
        context.Background(),
        openai.ChatCompletionRequest{
            Model: "deepseek-chat",
            Messages: []openai.ChatCompletionMessage{
                {Role: "user", Content: "用一句话介绍 Rise Router"},
            },
        },
    )
    if err != nil {
        panic(err)
    }
    fmt.Println(resp.Choices[0].Message.Content)
}
```

## Java

### 安装（Maven）

```xml
<dependency>
  <groupId>com.theokanning.openai-gpt3-java</groupId>
  <artifactId>client</artifactId>
  <version>0.18.2</version>
</dependency>
```

### 基础调用

```java
import com.theokanning.openai.service.OpenAiService;
import com.theokanning.openai.completion.chat.*;
import java.time.Duration;
import java.util.List;

OpenAiService service = new OpenAiService(
    "sk-xxxxxxx",
    Duration.ofSeconds(60),
    "https://your-rise-router.example.com/v1/"  // ⚠️ 末尾要加 /
);

ChatCompletionRequest req = ChatCompletionRequest.builder()
    .model("qwen-max")
    .messages(List.of(new ChatMessage("user", "Hello")))
    .build();

System.out.println(
    service.createChatCompletion(req).getChoices().get(0).getMessage().getContent()
);
```

> **⚠️ Java SDK 特殊性**
> theokanning 的 Java SDK 内部用 `OkHttp` 直接拼接 `chat/completions`，因此 Base URL **末尾必须有 `/`**，与其他语言相反。

## cURL（任意语言通用）

### 普通对话

```bash
curl https://your-rise-router.example.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role":"user","content":"hello"}]
  }'
```

### 流式对话

```bash
curl https://your-rise-router.example.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxx" \
  -H "Content-Type: application/json" \
  -N \
  -d '{
    "model": "qwen-max",
    "stream": true,
    "messages": [{"role":"user","content":"写一首咏秋的诗"}]
  }'
```

### Embeddings

```bash
curl https://your-rise-router.example.com/v1/embeddings \
  -H "Authorization: Bearer sk-xxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "text-embedding-3-small",
    "input": "Rise Router 是统一 AI 网关"
  }'
```

## 其他协议直通

### Claude Messages 协议

如果你的代码原本调 Anthropic 官方 `/v1/messages` 接口，也可直接对接：

```bash
curl https://your-rise-router.example.com/v1/messages \
  -H "x-api-key: sk-xxxxxxx" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-3-7-sonnet-20250219",
    "max_tokens": 1024,
    "messages": [{"role":"user","content":"hello"}]
  }'
```

### Google Gemini 协议

```bash
curl "https://your-rise-router.example.com/v1beta/models/gemini-2.5-pro:generateContent?key=sk-xxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{"parts":[{"text":"hello"}]}]
  }'
```

## 工程化建议

| 维度 | 建议 |
|---|---|
| **重试** | 5xx 错误指数退避；429 错误降低 QPS |
| **超时** | 默认 60s；推理模型（o3 / claude-thinking / gemini-thinking）建议 300s |
| **配额监控** | 定期 `GET /api/token` 检查剩余配额接入告警 |
| **多 key 轮询** | **业务侧无需自己做** —— Rise Router 后端自动做 channel 加权负载均衡 |
| **日志脱敏** | 落本地日志前先脱敏 user prompt 里的 PII，避免合规风险 |

## 相关章节

- **令牌使用** — 协议字段大全（鉴权 / 流式 / 错误码）
- **令牌管理** — 创建 / 限制 / 吊销
- **开发工具对接** — 现成客户端的填法
