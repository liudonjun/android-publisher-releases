<div align="center">
  <img src="assets/logo.png" alt="Android Publisher Logo" width="112" height="112" />
  <h1>Android Publisher</h1>
  <p><strong>国内安卓多渠道一站式构建与 6 大应用商店分发桌面工作台</strong></p>
  <p>纯 Rust + Tauri 2 原生驱动 · 零运行依赖 · 本地密钥保险库 · 开箱即用</p>

  <p>
    <a href="https://github.com/liudonjun/android-publisher-releases/releases/latest">
      <img src="https://img.shields.io/github/v/release/liudonjun/android-publisher-releases?style=flat-square&color=3b82f6&label=%E6%9C%80%E6%96%B0%E7%89%88%E6%9C%AC&cacheSeconds=300" alt="Latest Release" />
    </a>
    <a href="https://github.com/liudonjun/android-publisher-releases/releases">
      <img src="https://img.shields.io/github/downloads/liudonjun/android-publisher-releases/total?style=flat-square&color=10b981&label=%E7%B4%AF%E8%AE%A1%E4%B8%8B%E8%BD%BD&cacheSeconds=300" alt="Total Downloads" />
    </a>
    <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows-6366f1?style=flat-square" alt="Platforms" />
    <img src="https://img.shields.io/badge/Built%20with-Rust%20%2B%20Tauri%202-f97316?style=flat-square" alt="Rust + Tauri 2" />
  </p>

  <p>
    <a href="#-下载安装">下载安装</a> ·
    <a href="#-核心特性">核心特性</a> ·
    <a href="#-支持的应用商店">支持商店</a> ·
    <a href="#-快速上手">快速上手</a> ·
    <a href="#-安全与隐私">安全与隐私</a> ·
    <a href="#-常见问题">常见问题</a>
  </p>
</div>

---

## 📦 下载安装

前往 **[GitHub Releases 最新版本页面](https://github.com/liudonjun/android-publisher-releases/releases/latest)**，按设备平台选择对应安装包：

| 平台 | 架构 / 系统 | 推荐安装包 | 说明 |
| :--- | :--- | :--- | :--- |
| **macOS** | Apple Silicon（M1 / M2 / M3 / M4） | `Android Publisher_*_aarch64.dmg` | 原生 ARM64 构建，拖入 Applications 即可 |
| **macOS** | Intel（x86_64） | `Android Publisher_*_x64.dmg` | 兼容 Intel 芯片 Mac |
| **Windows** | 64 位（Windows 10 / 11） | `Android Publisher_*_x64-setup.exe` | NSIS 安装包（推荐，支持应用内自动更新） |
| **Windows** | 64 位（企业静默部署） | `Android Publisher_*_x64_en-US.msi` | 标准 MSI 安装包 |

> [!TIP]
> 安装完成后，后续版本可直接在客户端左下角版本号胶囊或 **「系统设置 → 检查更新」** 中一键下载并自动重启升级，无需再次手动下载安装包。

---

## ✨ 核心特性

### 1. 国内 6 大安卓应用商店并发直传
- 纯 Rust 原生实现 **华为、小米、OPPO、VIVO、荣耀、腾讯应用宝** 官方开放平台接口，无需安装 Node.js、Python 或 JDK/aapt 等运行环境。
- 发布前自动完成包名、版本、签名与渠道凭证预检，并发上传实时回显各商店进度；单店失败支持**一键单独重试**，历史记录可随时展开查看每家商店返回详情。

### 2. 本机 APK 零拷贝秒级解析
- 任意页面**直接拖入 `.apk` 文件**即可秒级解析包名、版本号、`versionCode`、ABI 架构（32/64 位）及签名证书 SHA-256 指纹。
- 同时支持 **「单包发多店」**（完美适配 uni-app 云打包与通用包场景）与 **「多渠道分包自动匹配」**，按应用记忆历史更新文案并支持一键复用。

### 3. 本地多渠道打包与局域网扫码分发
- 内置 Flutter（自动兼容 FVM 与 Android SDK 路径探测）及自定义 Shell / Batch 脚本构建器，提供实时日志流、错误/警告一键筛选与智能滚动跟随。
- 内置轻量局域网 HTTP 分发服务，同 Wi-Fi 下测试机**扫码满速下载安装**，关闭即释放端口；原生支持阿里云 OSS 自动同步与 CDN 链接一键复制。

### 4. 系统级本地密钥安全
- 采用 **「单把系统主密钥 + AES-256-GCM 本地加密保险库」** 架构：主密钥托管于 macOS Keychain / Windows 凭据管理器，消除反复弹窗，敏感凭证全程加密落盘。
- 同公司主体多应用支持**一键复用共享密钥**，并提供表单与 JSON 文本双模式配置编辑器。

### 5. 后台静默盯审与原生提醒
- 支持最小化到系统托盘后台定时轮询各商店审核进度，缓存状态秒开即看；审核通过或被拒时即时推送**系统原生桌面通知**及 **飞书 / 钉钉 / 企业微信** 群机器人消息。

---

## 🏪 支持的应用商店

| 应用商店 | 自动上传 APK | 提交更新日志 | 实时查询审核状态 | 连接测试 | 官方开发者后台 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **华为 AppGallery** | ✅ | ✅ | ✅ | ✅ | [华为开发者联盟](https://developer.huawei.com/consumer/cn/service/josp/agc/index.html) |
| **小米应用商店** | ✅ | ✅ | ✅ | ✅ | [小米开放平台](https://dev.mi.com/console/appservice/index.html) |
| **OPPO 软件商店** | ✅ | ✅ | ✅ | ✅ | [OPPO 开放平台](https://open.oppomobile.com/new/developmentDoc/info?id=10998) |
| **VIVO 应用商店** | ✅ | ✅ | ✅ | ✅ | [VIVO 开放平台](https://dev.vivo.com.cn/) |
| **荣耀应用市场** | ✅ | ✅ | ✅ | ✅ | [荣耀开发者服务平台](https://developer.honor.com/cn/) |
| **腾讯应用宝** | ✅ | ✅ | ✅ | ✅ | [腾讯开放平台](https://open.tencent.com/) |

> 密钥获取指引可参考应用内「获取密钥指南」按钮，或查阅 [各应用商店 API 密钥申请教程](https://uniapp.dcloud.net.cn/uni-publish/config.html#getkey)。

---

## 🚀 快速上手

### 场景 A：uni-app 云打包 / 已有本地 APK 直接分发
1. 打开 **「应用配置」**，点击 **「新建应用」** 或直接导入旧版 JSON 配置文件，构建模式选择 `uni-app 云打包（仅本机 APK 直传）`。
2. 填入需要发布的商店 API 凭证，点击每家商店右上角 **「测试连接」** 确认连通无误后保存（`⌘S` / `Ctrl+S`）。
3. 将本地打包好的 `.apk` 直接拖入客户端窗口 → 选择 **「立即去渠道发布」** → 填写更新说明 → 勾选商店一键并发提交。

### 场景 B：Flutter / 原生项目本机多渠道打包并发布
1. 在 **「应用配置 → 本地构建」** 中指定项目根目录与渠道矩阵（支持 `fvm flutter` 与自定义脚本）。
2. 在 **「本地构建」** 页填写版本号与分支，一键批量构建并自动归档 APK 与 `mapping.txt`。
3. 构建完成后可直接进入 **「分发与归档」** 扫码自测，确认无误后一键跳转 **「渠道发布」** 自动匹配各渠道包并发提审。

---

## ⌨️ 常用快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `⌘1` ~ `⌘6`（Windows: `Ctrl+1` ~ `Ctrl+6`） | 快速切换 6 大核心功能模块 |
| `⌘S`（Windows: `Ctrl+S`） | 在「应用配置」或「系统设置」页快捷保存 |
| `Esc` | 关闭当前确认弹窗、更新弹窗或二维码预览 |
| 拖拽 `.apk` 到窗口任意位置 | 触发全局解析并一键跳转发布或归档入库 |

---

## 🔒 安全与隐私

- **纯本地运行，无任何中转服务器**：应用直接与各大应用商店官方 API 及你的阿里云 OSS 通信，APK、签名证书、API 密钥与发布记录全部保留在你的本机。
- **高强度密钥隔离**：敏感凭证使用 AES-256-GCM 加密存储，主密钥托管于操作系统原生凭据库（macOS Keychain / Windows Credential Manager）。
- **可验证的应用内更新**：所有自动更新包均采用 **Ed25519 非对称数字签名**校验，防止下载包在传输过程中被篡改。

---

## ❓ 常见问题

<details>
<summary><strong>macOS 打开时提示「已损坏，无法打开」或「无法验证开发者」怎么办？</strong></summary>

由于当前版本尚未购买 Apple Developer 商业公证证书，macOS Gatekeeper 可能会拦截从浏览器下载的应用。在终端执行以下命令移除隔离属性后即可正常打开：

```bash
xattr -cr "/Applications/Android Publisher.app"
```
</details>

<details>
<summary><strong>国内环境下点击「检查更新」较慢或拉取失败怎么办？</strong></summary>

在客户端 **「系统设置」** 中填入本地 HTTP / SOCKS5 代理地址（例如 `http://127.0.0.1:7890`），保存后应用内检查更新与下载更新包都会自动复用该代理；也支持在设置页填写自建镜像的 `latest.json` 地址。
</details>

<details>
<summary><strong>同一家公司有多个 App，需要每个应用重复填写一遍商店密钥吗？</strong></summary>

不需要。新建第二个应用后，在 **「应用配置 → 6 大商店渠道」** 顶部的提示栏选择源应用，点击 **「一键复用共享密钥」**，即可在本地加密保险库内部安全复用各商店与 OSS 共享凭证（随后只需补充应用独立参数如腾讯应用宝 `app_id` 等）。
</details>

<details>
<summary><strong>本地数据、归档 APK 和日志存放在哪里？</strong></summary>

可在客户端 **「系统设置 → 本地数据目录与磁盘清理」** 中一键打开数据目录、自由更改归档路径，或按设定保留最近 N 个版本一键释放磁盘空间。
</details>

---

## 💬 问题反馈

使用过程中如遇到任何 Bug、商店接口变动或功能建议，欢迎在本仓库 **[Issues](https://github.com/liudonjun/android-publisher-releases/issues)** 提交反馈。
