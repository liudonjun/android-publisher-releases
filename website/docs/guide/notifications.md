# 过审 1 分钟极速推送与 Webhook 配置

应用提审之后不用反复打开 6 个开发者后台刷页面——把 Android Publisher 留在菜单栏 / 系统托盘运行，任何一家商店**过审上线或被驳回**，都会在 **1 分钟内**自动点名推送到你的 Telegram、企业微信、飞书或钉钉。

---

## 1. 开启「1 分钟极速盯审」

进入左侧 **「偏好设置」**：

1. 开启 **「开启后台定时盯审」**；
2. 开启 **「审核状态变更自动推送群机器人 Webhook」**；
3. 开启 **「关闭窗口时最小化到系统托盘」**；
4. 在 **「在审高频盯审间隔」** 点击 **`1 分钟 · 极速`**（或按需选 `3 分钟 · 推荐`），点击 **「保存设置」**。

:::info 智能降频与立即唤醒机制
- **发版完成自动唤醒**：一旦通过桌面端提交新版本，后台轮询器会立即从空闲休眠唤醒进入高频盯审；
- **全量上线自动降频**：当所有应用都不再有「审核中」的商店时，自动降频至 15–60 分钟，节省商店 API 配额；
- **免审秒过也能捕获**：即使商店跳过审核直接从旧版 `已上线` 跳到新版 `已上线`，客户端也会对比版本号升级并触发推送；
- **运行前提**：本应用为纯本地客户端，需保持应用在托盘运行且电脑未休眠。
:::

---

## 2. Telegram Bot 原生推送配置

桌面端原生识别 Telegram Bot API，自动按 **HTML 引用块卡片** 排版（带进度条、版本号高亮、驳回原因折叠与时间戳），无需中转脚本。

### 第一步：创建 Bot 获取 Token
1. 在 Telegram 搜索 **`@BotFather`**；
2. 发送 `/newbot`，按提示输入 Bot 显示名与以 `bot` 结尾的用户名；
3. 复制返回的 `HTTP API Token`（形如 `1234567890:AAHxxx...`）。

### 第二步：获取 `chat_id`
- **推送给个人（私聊）**：打开你的 Bot 链接（`t.me/你的Bot用户名`），点击底部 **Start** 并随便发一句话。
- **推送到群组**：将 Bot 拉入目标群组，并在群里发送一条 **`/start@你的Bot用户名`**（重要：新 Bot 默认开启隐私模式，不带 `/` 指令的普通消息 Bot 收不到）。
- 在开启代理的浏览器打开：
  ```text
  https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
  ```
- 在返回的 JSON 中找到 `"chat":{"id": ...}`：
  - 个人私聊为正整数（如 `9106970209`）；
  - 群组为负数，超级群通常以 `-100` 开头（如 `-1001234567890`）。

### 第三步：拼出 Webhook 并一键测试
将下面格式填入 **「应用配置 → 群机器人 Webhook」**（或 **「偏好设置 → 全局默认 Webhook」**）：

```text
https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>
```

**常用进阶参数：**
- **超级群指定话题（Topics）**：追加 `&message_thread_id=<话题ID>`
- **静音推送（不响铃）**：追加 `&disable_notification=true`
- **国内网络代理**：在 **「偏好设置 → HTTP / SOCKS5 代理地址」** 填入 `http://127.0.0.1:7890` 或 `socks5://127.0.0.1:7890`
- **自建反代免代理直连**：把 `https://api.telegram.org` 换成你的 Cloudflare Workers 反代域名即可，只要路径包含 `/bot<TOKEN>/sendMessage` 就会自动走 Telegram 协议。

填完后直接点输入框右上角的 **「测试推送」**（无需先保存），Telegram 立即收到测试消息即说明代理与配置全部打通。

---

## 3. 企业微信 / 飞书 / 钉钉与多群并发推送

客户端根据 URL 自动识别平台格式，并支持 **多行（或逗号分隔）同时并发推送多个机器人**。例如同时推给公司企业微信群 + 个人 Telegram：

```text
https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=你的企业微信key
https://api.telegram.org/bot1234567890:AAHxxx/sendMessage?chat_id=9106970209
```

| 平台 | 识别规则 | 推送样式 |
| :--- | :--- | :--- |
| **Telegram** | `api.telegram.org` 或 `/bot.../sendMessage` | 动态结论标题 + 进度条 + `✨ 刚刚变动` + 引用块卡片 + 超长驳回原因自动折叠 |
| **企业微信** | URL 含 `weixin` / `wecom` | 原生 `template_card` 卡片（展示上线进度与 6 店版本明细） |
| **飞书 / Lark** | URL 含 `feishu` / `larksuite` | 结构化文本汇报卡片 |
| **钉钉** | URL 含 `dingtalk` | 结构化文本汇报卡片 |
| **自定义 Webhook** | 其他任意 HTTPS 地址 | 通用 JSON `{ title, text, source, sentAt }` |

:::tip 优先级说明
每个应用可在 **「应用配置」** 填写专属 Webhook（例如 A 项目推 A 群、B 项目推 B 群）；留空时自动回退使用 **「偏好设置」** 里的全局默认 Webhook。
:::
