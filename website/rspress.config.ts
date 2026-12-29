import * as path from 'node:path';
import { defineConfig } from 'rspress/config';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  base: '/android-publisher-releases/',
  lang: 'zh',
  title: 'Android Publisher',
  description: '国内安卓 6 大应用商店一站式构建、并发提审与 1 分钟过审推送桌面工作台操作手册',
  icon: '/logo.png',
  logo: '/logo.png',
  logoText: 'Android Publisher',
  globalStyles: path.join(__dirname, 'styles/index.css'),
  themeConfig: {
    darkMode: true,
    enableScrollToTop: true,
    outlineTitle: '本页目录',
    prevPageText: '上一篇',
    nextPageText: '下一篇',
    searchPlaceholderText: '搜索文档、商店配置或报错…',
    searchNoResultsText: '未找到相关内容',
    searchSuggestedQueryText: '请尝试更换关键词，例如「小米」「Telegram」「xattr」',
    lastUpdated: true,
    lastUpdatedText: '最后更新',
    nav: [
      { text: '快速上手', link: '/guide/getting-started', activeMatch: '/guide/getting-started' },
      { text: '操作手册', link: '/guide/stores-setup', activeMatch: '/guide/(stores-setup|publish-workflow|notifications|distribution-oss|security-faq)' },
      { text: '下载安装包', link: 'https://github.com/liudonjun/android-publisher-releases/releases/latest' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '入门指南',
          items: [
            { text: '快速上手与安装', link: '/guide/getting-started' },
            { text: '6 大商店凭证配置', link: '/guide/stores-setup' },
          ],
        },
        {
          text: '核心工作流',
          items: [
            { text: '发版工作流与本地打包', link: '/guide/publish-workflow' },
            { text: '过审 1 分钟推送与 Telegram', link: '/guide/notifications' },
            { text: '局域网扫码与阿里云 OSS', link: '/guide/distribution-oss' },
          ],
        },
        {
          text: '安全与运维',
          items: [
            { text: '密钥安全、跨机迁移与 FAQ', link: '/guide/security-faq' },
          ],
        },
      ],
    },
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/liudonjun/android-publisher-releases',
      },
    ],
    footer: {
      message: '纯 Rust + Tauri 2 原生跨平台桌面端 · 零中转服务器 · 本地加密保险库',
    },
  },
});
