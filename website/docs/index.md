---
pageType: home

hero:
  name: Android Publisher
  text: 国内 6 大安卓应用商店一站式发版桌面工作台
  tagline: 纯 Rust + Tauri 2 原生驱动 · 安装包仅 ~6 MB · 6 路并发提审 · 1 分钟过审 Telegram / 企微极速推送
  image:
    src: /logo.png
    alt: Android Publisher Logo
  actions:
    - theme: brand
      text: 快速上手 →
      link: /guide/getting-started
    - theme: alt
      text: 下载最新版（macOS / Windows）
      link: https://github.com/liudonjun/android-publisher-releases/releases/latest

features:
  - title: 6 大商店 6 路并发直传
    details: 纯 Rust 原生实现华为、小米、OPPO、VIVO、荣耀、腾讯应用宝官方接口，零 Node.js / JDK 依赖，发版前自动预检包名、签名与版本号，单店失败一键重提。
    icon: 🚀
  - title: 本机 APK 秒级解析 & 真实图标
    details: 窗口任意位置拖入 .apk 文件，纯 Rust 零遍历解析包名、版本号、ABI、证书指纹与真实 App Logo；同时支持 uni-app 单包直传与多渠道分包自动匹配。
    icon: 📦
  - title: 过审 1 分钟极速点名推送
    details: 系统托盘静默盯审，有渠道审核中时最低支持 1 分钟轮询；过审上线或被拒立即推送 Telegram（原生引用块卡片）、企业微信、飞书、钉钉，支持多群并发。
    icon: 🔔
  - title: 本地构建与局域网扫码分发
    details: 内置 Flutter（兼容 FVM）/ 自定义脚本多渠道构建器；内置局域网 HTTP 下载服务，测试机同 Wi-Fi 扫码满速安装，一键复制测试交付文案与阿里云 OSS CDN 链接。
    icon: 📱
  - title: 零弹窗本地加密保险库
    details: 全部 API 密钥使用 AES-256-GCM 加密落盘，本地 0600 权限主密钥彻底告别 macOS 钥匙串反复弹窗；支持多应用一键复用共享密钥与 .apvault 加密跨机迁移。
    icon: 🔐
  - title: 极致轻量与应用内热更新
    details: macOS 安装包仅 ~5.9 MB，Windows NSIS 仅 ~3.4 MB；支持暗/浅双主题与 ⌘K 全局命令面板，所有应用内更新包经 Ed25519 非对称签名校验后一键重启升级。
    icon: ⚡
---

