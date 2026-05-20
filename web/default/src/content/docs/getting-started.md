## 快速开始

Rise Router 是统一的 AI API 网关，把 OpenAI、Claude、Gemini，以及 DeepSeek、通义千问、豆包、Kimi、智谱 GLM、零一万物 Yi、百川等国产大模型聚合在一套 **OpenAI 兼容协议** 下。你用一个令牌调用所有上游模型，按统一账单计量。

> **💡 适合你吗？**
> 如果你的应用要接入 5 个以上的 AI 模型，或希望**统一计费、统一限流、统一审计、统一密钥管理**，Rise Router 能减少 90% 的多供应商接入工作。

### 本章要点

- 注册账户并登录控制台
- 创建第一个 API 令牌
- 用 `curl` 验证调用成功
- 了解后续文档结构

### 前置条件

- 一个可访问的 Rise Router 实例（企业部署或自建均可）
- 浏览器（注册账户用）
- 一个能执行 `curl` 的终端（macOS / Linux / Windows PowerShell 均可）

## 第 1 步：注册账户

1. 打开站点首页，点击右上角 **Sign in / 登录**
2. 切换到 **注册** 标签页填写邮箱 + 密码
3. 成功后自动跳转到控制台 `/dashboard`

> **⚠️ 私有部署注意**
> 部分企业部署关闭了开放注册，需要管理员在后台 **用户管理** 中手动建账。如果注册按钮不可见，请联系你所在组织的 admin。

## 第 2 步：创建第一个令牌

进入 **控制台 → 令牌（Tokens）→ 新建令牌**，最简配置如下：

| 字段 | 推荐值 | 说明 |
|---|---|---|
| 名称 | `my-first-key` | 便于自己识别 |
| 模型组 | 保持默认 | 后续可限制 |
| 配额 | ¥10 / $1 | 测试用小额度 |
| 过期时间 | 留空 | 永不过期 |

提交后弹出 `sk-xxxxxxxxxxxxxxxxxxxxxxxxx` 格式的密钥。

> **🔒 立即保存**
> 关闭弹窗后**无法再次查看完整密钥**，只能查看末尾 4 位。建议立刻复制到密码管理器或本地 `.env` 文件。

## 第 3 步：发起第一次调用

把密钥和 Base URL 替换到下面的命令里：

```bash
curl https://your-rise-router.example.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-chat",
    "messages": [
      {"role": "user", "content": "你好，请用一句话介绍 Rise Router"}
    ]
  }'
```

成功响应形如：

```json
{
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "Rise Router 是统一的 AI API 网关..."
    }
  }],
  "usage": { "total_tokens": 42 }
}
```

### 验证清单

- ✅ curl 返回 HTTP **200 OK**
- ✅ 响应体 `choices[0].message.content` 有内容
- ✅ 控制台 **日志** 页能看到这条调用记录
- ✅ 控制台 **令牌** 页配额已被扣减

## 下一步

| 想做的事 | 去看 |
|---|---|
| 给令牌加 IP 白名单 / 限模型 / 限流 | **令牌管理** |
| 看更多 API 字段 / 错误码 / 流式响应 | **令牌使用** |
| 在 Cursor / Chatbox / Dify 里用上 | **开发工具对接** |
| 写 Python / Node / Go 调用代码 | **开发语言对接** |
