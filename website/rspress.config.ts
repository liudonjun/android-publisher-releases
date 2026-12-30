import * as path from 'node:path';
import { defineConfig } from 'rspress/config';

const isVercel = Boolean(process.env.VERCEL || process.env.VERCEL_ENV);
const docsBase = process.env.DOCS_BASE || (isVercel ? '/' : '/app-publisher-releases/');

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  base: docsBase,
  lang: 'zh-Hans',
  title: 'App Publisher',
  description: 'Android 6 大商店 · 鸿蒙应用 / 元服务 · iOS App Store 一站式本地发版工作台与操作手册',
  icon: '/logo.png',
  logo: '/logo.png',
  logoText: 'App Publisher',
  globalStyles: path.join(__dirname, 'styles/index.css'),
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;600;700&display=swap',
      },
    ],
  ],
  themeConfig: {
    darkMode: true,
    enableScrollToTop: true,
    outlineTitle: '本页目录',
    prevPageText: '上一篇',
    nextPageText: '下一篇',
    searchPlaceholderText: '搜索文档',
    searchNoResultsText: '未找到相关内容',
    searchSuggestedQueryText: '尝试搜索商店名称或功能关键词，如 小米、Telegram、xattr',
    lastUpdated: true,
    lastUpdatedText: '最后更新',
    nav: [
      { text: '快速上手', link: '/guide/getting-started', activeMatch: '/guide/getting-started' },
      {
        text: '操作手册',
        link: '/guide/stores-setup',
        activeMatch: '/guide/(stores-setup|publish-workflow|notifications|distribution-oss|security-faq)',
      },
      {
        text: '下载',
        link: 'https://github.com/liudonjun/app-publisher-releases/releases/latest',
      },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '入门指南',
          items: [
            { text: '快速上手与安装', link: '/guide/getting-started' },
            { text: '全平台商店与 AGC/ASC 凭证', link: '/guide/stores-setup' },
          ],
        },
        {
          text: '核心工作流',
          items: [
            { text: '发版工作流与本地打包', link: '/guide/publish-workflow' },
            { text: '过审 1 分钟推送与 Webhook', link: '/guide/notifications' },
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
        content: 'https://github.com/liudonjun/app-publisher-releases',
      },
    ],
    footer: {
      message: 'App Publisher · 纯 Rust + Tauri 2 本地跨平台多端发版工作台',
    },
  },
});
