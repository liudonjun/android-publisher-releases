<div align="center">
  <img src="assets/logo.png" alt="App Publisher Logo" width="108" height="108" />
  <h1>App Publisher</h1>
  <p><strong>Android 6 大商店 · 鸿蒙应用 / 元服务 · iOS App Store 一站式本地构建、提审与极速盯审工作台</strong></p>
  <p>纯 Rust + Tauri 2 原生驱动 · 安装包仅 ~6 MB · 零运行依赖 · 本地 AES-256-GCM 加密保险库</p>

  <p>
    <a href="https://apd.ygjoon.com/">
      <img src="https://img.shields.io/badge/%E5%AE%98%E6%96%B9%E7%BD%91%E7%AB%99%E4%B8%8E%E6%89%8B%E5%86%8C-apd.ygjoon.com-16a34a?style=flat-square" alt="Official Site" />
    </a>
    <a href="https://liudonjun.github.io/app-publisher-releases/">
      <img src="https://img.shields.io/badge/%E5%A4%87%E7%94%A8%E6%96%87%E6%A1%A3-GitHub%20Pages-059669?style=flat-square" alt="GitHub Pages Mirror" />
    </a>
    <a href="https://github.com/liudonjun/app-publisher-releases/releases/latest">
      <img src="https://img.shields.io/github/v/release/liudonjun/app-publisher-releases?style=flat-square&color=16a34a&label=%E6%9C%80%E6%96%B0%E7%89%88%E6%9C%AC&cacheSeconds=300" alt="Latest Release" />
    </a>
    <a href="https://github.com/liudonjun/app-publisher-releases/releases">
      <img src="https://img.shields.io/github/downloads/liudonjun/app-publisher-releases/total?style=flat-square&color=2563eb&label=%E7%B4%AF%E8%AE%A1%E4%B8%8B%E8%BD%BD&cacheSeconds=300" alt="Total Downloads" />
    </a>
    <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows-52525b?style=flat-square" alt="Platforms" />
    <img src="https://img.shields.io/badge/Size-~5.9%20MB%20%2F%203.4%20MB-0ea5e9?style=flat-square" alt="Lightweight" />
    <img src="https://img.shields.io/badge/Built%20with-Rust%20%2B%20Tauri%202-ea580c?style=flat-square" alt="Rust + Tauri 2" />
  </p>

  <p>
    <a href="https://apd.ygjoon.com/"><strong>📖 官方文档与手册</strong></a>（<a href="https://liudonjun.github.io/app-publisher-releases/">备用镜像</a>） ·
    <a href="#-下载安装"><strong>立即下载</strong></a> ·
    <a href="#-界面预览">界面预览</a> ·
    <a href="#-核心能力">核心能力</a> ·
    <a href="#-支持的应用商店">支持商店</a> ·
    <a href="#-telegram--群机器人推送">消息推送</a> ·
    <a href="#-安全与跨机迁移">安全与迁移</a> ·
    <a href="#-常见问题">常见问题</a>
  </p>
</div>

<br />

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/preview-dashboard-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/preview-dashboard-light.png" />
    <img src="assets/preview-dashboard-dark.png" alt="App Publisher 工作台总览（支持暗色 / 浅色自适应主题）" width="100%" />
  </picture>
  <sub>工作台总览（随 GitHub 主题自动切换暗色 / 浅色视图 · 界面为脱敏演示数据）</sub>
</div>

---

## 📦 下载安装

前往 **[GitHub Releases 最新版本页面](https://github.com/liudonjun/app-publisher-releases/releases/latest)**，按系统与芯片选择对应安装包：

| 平台 | 架构 / 适用场景 | 推荐安装包 | 体积参考 |
| :--- | :--- | :--- | :---: |
| **macOS** | Apple Silicon（M1 / M2 / M3 / M4） | `App.Publisher_*_aarch64.dmg` | ~5.9 MB |
| **macOS** | Intel（x86_64） | `App.Publisher_*_x64.dmg` | ~6.2 MB |
| **Windows** | 64 位（Windows 10 / 11，推荐） | `App.Publisher_*_x64-setup.exe` | ~3.4 MB |
| **Windows** | 64 位（企业 MSI 部署） | `App.Publisher_*_x64_en-US.msi` | ~4.6 MB |

> [!TIP]
> 首次安装完成后，后续新版本可直接在客户端左下角版本号胶囊或 **「偏好设置 → 检查更新」** 中一键下载、校验 Ed25519 数字签名并自动重启升级，无需再次手动下载安装包。

---

## 🖼️ 界面预览

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/preview-publish-dark.png" alt="6 大商店一键并发提审" width="100%" />
      <sub><strong>渠道发布</strong> · 6 路并发上传、自动匹配渠道包、发布前预检与单店重试</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/preview-distribution-dark.png" alt="安装包归档与局域网扫码分发" width="100%" />
      <sub><strong>分发与归档</strong> · 真实 App 图标识别、局域网扫码下载、OSS 同步与 Mapping 归档</sub>
    </td>
  </tr>
</table>

---

## ✨ 核心能力

### 1. 国内 6 大应用商店 6 路并发直传
- 纯 Rust 原生实现 **华为、小米、OPPO、VIVO、荣耀、腾讯应用宝** 开放平台协议，零 Node.js / Python / JDK 依赖。
- 发版前自动执行**包名一致性、签名证书指纹、版本号递增、更新日志长度**预检；支持 **6 路全并发流式上传**（256 KB 分片 + 连接池复用），单店失败一键单独重试。
- 针对接口缺口做专项补全：自动识别小米审核驳回并提示原因、补全腾讯应用宝 `audit_reason` 驳回原因与在架/待审版本号。

### 2. 本机 APK 零遍历秒级解析 & 真实图标提取
- 窗口任意位置**拖入 `.apk` 文件**即可纯 Rust 秒级解析包名、`versionName`、`versionCode`、ABI 架构（32/64 位）、签名 SHA-256 指纹与 **APK 内真实 App Logo**（原生解析 AXML + `resources.arsc`）。
- 同时覆盖 **「多渠道分包自动匹配」** 与 **「单包直传多店」**（完美适配 uni-app 云打包与通用包场景），自动记忆并复用各应用历史更新日志。

### 3. 1 分钟极速盯审与多平台变更推送
- 支持最小化到系统托盘后台静默盯审，有渠道在审时最低支持 **1 分钟高频轮询**（发版提交或修改配置立即唤醒，全量上线后自动降频省配额）。
- 检测到商店**过审上线、全量上线、免审版本跳升或被驳回**时，立即发送系统原生桌面通知，并自动推送带**点名标题、进度条与「刚刚变动」明细**的群机器人卡片。

### 4. 本地单/多渠道打包与局域网扫码测试
- 内置 Flutter（自动探测 FVM 与 Android SDK）及自定义 Shell / Batch 构建器，支持单渠道双击直出与任意渠道子集勾选，实时日志流支持按错误/警告筛选与虚拟窗口平滑渲染。
- 内置零配置局域网 HTTP 下载服务，同 Wi-Fi 下测试机**扫码满速安装**，一键复制测试交付文案；原生支持阿里云 OSS 并发同步与 CDN 链接复制。

---

## 🏪 支持的应用商店

| 应用商店 | 并发上传 APK | 更新日志 | 实时审核状态 | 驳回原因 / 待审版本 | 官方开发者后台 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **华为 AppGallery** | ✅（APK / 鸿蒙 `.app` / 元服务 `.app`） | ✅ | ✅ | ✅（含 AGC v3 驳回意见） | [华为开发者联盟](https://developer.huawei.com/consumer/cn/service/josp/agc/index.html) |
| **Apple App Store** | ✅（`.ipa` · 提审 / TestFlight） | ✅ | ✅ | ✅（纯 Rust ES256 JWT 直连） | [App Store Connect](https://appstoreconnect.apple.com/apps) |
| **小米应用商店** | ✅ | ✅ | ✅ | ✅（智能识别驳回与待审版本） | [小米开放平台](https://dev.mi.com/platform/console) |
| **OPPO 软件商店** | ✅ | ✅ | ✅ | ✅ | [OPPO 开放平台](https://open.oppomobile.com/) |
| **VIVO 应用商店** | ✅ | ✅ | ✅ | ✅ | [VIVO 开放平台](https://dev.vivo.com.cn/) |
| **荣耀应用市场** | ✅ | ✅ | ✅ | ✅ | [荣耀开发者服务平台](https://developer.honor.com/cn/) |
| **腾讯应用宝** | ✅ | ✅ | ✅ | ✅（官网版本 + 提审记录补全） | [腾讯应用开放平台](https://app.open.qq.com/) |

---

## 🔔 Telegram / 群机器人推送

在 **「应用配置」**（单应用独立配置）或 **「偏好设置」**（全局默认兜底）的 Webhook 输入框中填入地址，支持**换行同时推送多个机器人**，并可点击输入框右上角 **「测试推送」** 实时验证连通性：

| 平台 | 配置格式 | 特性 |
| :--- | :--- | :--- |
| **Telegram Bot** | `https://api.telegram.org/bot<TOKEN>/sendMessage?chat_id=<CHAT_ID>` | 原生 HTML 引用块卡片、驳回原因折叠；支持超级群话题 `&message_thread_id=<ID>`、静音 `&disable_notification=true`、自建反代域名与 HTTP/SOCKS5 代理 |
| **企业微信** | `https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=<KEY>` | 原生 `template_card` 卡片排版，展示上线进度与各店明细 |
| **飞书 / Lark** | `https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>` | 自动适配飞书文本通知 |
| **钉钉** | `https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>` | 自动适配钉钉机器人消息 |

<details>
<summary><strong>如何快速拿到 Telegram 的 Bot Token 和 chat_id？</strong></summary>

1. 在 Telegram 搜索 `@BotFather` 发送 `/newbot`，按提示创建后获得 `BOT_TOKEN`。
2. **私聊推送**：打开你的 Bot 点击 **Start** 并发送任意消息；**群组推送**：将 Bot 拉入群并在群里发送 `/start@你的Bot用户名`。
3. 浏览器（需代理）访问 `https://api.telegram.org/bot<BOT_TOKEN>/getUpdates`，取返回 JSON 中的 `"chat":{"id": ...}` 即为 `CHAT_ID`（群组通常为 `-100...` 开头的负数）。
4. 按 `https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>` 填入桌面端，点击 **「测试推送」** 即可。
</details>

---

## ⌨️ 常用快捷键

| 快捷键（macOS / Windows） | 功能 |
| :--- | :--- |
| `⌘K` / `Ctrl+K` | 打开全局快捷命令面板（秒切应用、跳转页面、刷新状态、切换暗/浅主题） |
| `⌘1` ~ `⌘6` / `Ctrl+1` ~ `Ctrl+6` | 快速切换 6 大工作区页面 |
| `⌘R` / `Ctrl+R` | 立即刷新当前应用 6 大商店审核状态 |
| `⌘S` / `Ctrl+S` | 快捷保存当前「应用配置」或「偏好设置」 |
| `⌘/` / `Ctrl+/` | 打开 / 关闭快捷键速查表 |
| `Esc` | 关闭弹窗、二维码预览或命令面板 |
| 拖拽 `.apk` 到窗口任意位置 | 自动解析包名与版本，匹配应用并一键发布或归档 |

---

## 🔒 安全与跨机迁移

- **纯本地架构，零中转服务器**：客户端直连 6 大商店官方 API、你的阿里云 OSS 与群机器人，APK、签名证书、API 密钥和发布记录全部留在本地。
- **零弹窗本地加密保险库**：所有商店密钥与 OSS 密钥使用 **AES-256-GCM** 加密存入本地 SQLite，随机主密钥以 `0600` 仅当前用户可读权限保存在本机数据目录（彻底消除 macOS 更新后反复弹系统钥匙串密码框的问题，并自动兼容无损迁移旧版钥匙串数据）。
- **加密工作区备份与换机迁移**：在 **「偏好设置 → 加密工作区备份与跨机迁移」** 可设置临时口令（PBKDF2-HMAC-SHA256 + AES-256-GCM）导出 `.apvault` 单文件，换电脑或团队协作时一键恢复全部应用配置、密钥与偏好设置。
- **可验证的应用内热更新**：所有官方更新包均附带 **Ed25519 非对称数字签名**，客户端自动验签后才执行覆盖升级。

---

## ❓ 常见问题

<details>
<summary><strong>macOS 首次打开提示「已损坏，无法打开」或「无法验证开发者」？</strong></summary>

由于当前免费开源分发版本尚未购买 Apple Developer 商业公证证书，macOS Gatekeeper 会拦截浏览器下载的应用。拖入 `Applications` 后在终端执行一行命令移除隔离属性即可正常打开：

```bash
xattr -cr "/Applications/App Publisher.app"
```
> 若安装的是 `v0.2.x` 旧包名，将路径替换为 `"/Applications/Android Publisher.app"` 即可。
</details>

<details>
<summary><strong>国内环境下「检查更新」或 Telegram 推送超时怎么办？</strong></summary>

在客户端 **「偏好设置 → 网络代理与全局通知」** 中填入本地代理地址（支持 `http://127.0.0.1:7890` 或 `socks5://127.0.0.1:7890`），保存后检查更新、下载更新包、6 大商店请求以及 Telegram 推送均会自动复用该代理。
</details>

<details>
<summary><strong>同一家公司有多个 App，需要每个应用重复填一遍商店密钥吗？</strong></summary>

不需要。新建应用后，在 **「应用配置 → 6 大商店渠道」** 顶部的复用栏选择已有应用，点击 **「一键复用共享密钥」**，即可在本地加密保险库内部安全复用各商店与 OSS 凭据（随后仅需补充各应用独立 ID 如腾讯应用宝 `app_id`）。
</details>

<details>
<summary><strong>如何实现「商店刚过审就立刻收到 Telegram 推送」？</strong></summary>

在 **「偏好设置」** 中保持开启「后台盯审」与「审核状态变更自动推送 Webhook」，将 **「在审高频盯审间隔」** 设为 **`1 分钟 · 极速`**，并保持客户端常驻菜单栏/系统托盘。任何一家商店过审上线或被拒都会在 1 分钟内自动点名推送。
</details>

---

## 💬 问题反馈

使用过程中如遇 Bug、应用商店接口变更或功能建议，欢迎在 **[Issues](https://github.com/liudonjun/app-publisher-releases/issues)** 提交反馈。
