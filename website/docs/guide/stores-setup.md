# 6 大应用商店凭证配置指南

所有商店的凭证均保存在本机 **AES-256-GCM 加密保险库** 中，客户端直接与各大商店官方开放平台通信，不经过任何第三方服务器。

配置完成后，强烈建议点击每家商店卡片右上角的 **「测试连通」**（或顶部的 **「全部测试」**），无需先保存即可实时验证密钥是否有效。

> 也可参考 DCloud 整理的通用密钥申请图文说明：[各应用市场 API 密钥申请指南](https://uniapp.dcloud.net.cn/uni-publish/config.html#getkey)。

---

## 1. 华为 AppGallery

- **开发者后台**：[华为开发者联盟 AGC](https://developer.huawei.com/consumer/cn/service/josp/agc/index.html)
- **申请入口**：`用户与访问 → API 密钥 → Connect API → 创建`（角色选「应用管理」或「管理员」；项目级或团队级均可，建议项目选 **N/A（团队级）** 方便同公司多应用复用）。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `client_id` | Connect API 客户端 ID | 否 |
| `client_secret` | Connect API 客户端密钥 | 是 |
| `fileNameIdentify` | 多渠道分包匹配关键词（默认 `huawei`） | 否 |

---

## 2. 小米应用商店

- **开发者后台**：[小米开放平台控制台](https://dev.mi.com/platform/console)
- **申请入口**：`管理中心 → 应用分发 → 自动发布 API`（开通后下载官方公钥证书 `.cer` / `.pem` 并获取接口密码/私钥）。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `account` | 小米开放平台主账号（邮箱或手机号） | 否 |
| `publicKey` | 小米官方提供的 X.509 证书公钥（PEM 格式），可点「导入证书文件」直接读取 `.cer` / `.pem` | 否 |
| `privateKey` | 小米开放平台自动发布接口密码 / Secret | 是 |
| `fileNameIdentify` | 多渠道分包匹配关键词（默认 `xiaomi`，也可填 `mi`） | 否 |

:::warning 小米平台两个常见注意点
1. **公钥证书格式**：支持标准 `-----BEGIN CERTIFICATE-----` PEM 证书与纯 RSA 公钥；如果手头是二进制 `.cer` 文件，直接点击字段旁的 **「选择证书文件」** 按钮，桌面端会自动转换为 PEM。
2. **驳回状态与待审版本号**：小米 `/dev/query` 接口在审核中仅返回在架旧版且不返回明确驳回码。App Publisher 已内置智能状态校正——结合本机提审记录，审核中自动展示待审新版本号（副文案保留线上旧版），驳回回退时自动标红提示并引导进小米后台查看驳回详情。
:::

---

## 3. OPPO 软件商店

- **开发者后台**：[OPPO 开放平台](https://open.oppomobile.com/)
- **申请入口**：`管理中心 → 开发者服务 → 发布 API`（开通权限并获取 `client_id` 与 `client_secret`）。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `client_id` | 发布 API 客户端 ID | 否 |
| `client_secret` | 发布 API 客户端密钥 | 是 |
| `fileNameIdentify` | 多渠道分包匹配关键词（默认 `oppo`） | 否 |

---

## 4. VIVO 应用商店

- **开发者后台**：[VIVO 开放平台](https://dev.vivo.com.cn/)
- **申请入口**：`管理中心 → 开放能力 → 应用发布 API`（创建凭证获取 `access_key` 与 `access_secret`）。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `access_key` | 发布 API Access Key | 否 |
| `access_secret` | 发布 API Access Secret | 是 |
| `fileNameIdentify` | 多渠道分包匹配关键词（默认 `vivo`） | 否 |

---

## 5. 荣耀应用市场

- **开发者后台**：[荣耀开发者服务平台](https://developer.honor.com/cn/)
- **申请入口**：`管理中心 → 凭据管理 → 创建凭据（应用发布 API）`。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `client_id` | 荣耀发布 API Client ID | 否 |
| `client_secret` | 荣耀发布 API Client Secret | 是 |
| `fileNameIdentify` | 多渠道分包匹配关键词（默认 `honor`） | 否 |

---

## 6. 腾讯应用宝

- **开发者后台**：[腾讯应用开放平台](https://app.open.qq.com/)
- **申请入口**：`账户管理 → API 发布接口` 获取 `user_id` 与 `access_secret`；在目标应用详情页查看对应的 **`app_id`**。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `user_id` | 开放平台开发者 User ID（同账号共用） | 否 |
| `access_secret` | API 发布接口密钥（同账号共用） | 是 |
| `app_id` | **单个应用专属的 App ID**（每个 App 不同） | 否 |
| `fileNameIdentify` | 多渠道分包匹配关键词（默认 `tencent`，也可填 `qq`） | 否 |

:::tip 腾讯应用宝版本与驳回信息说明
- 腾讯开放平台 `query_app_update_status` 接口本身不返回版本号。客户端会自动**并发抓取应用宝官网公开详情页**的线上版本，并在审核中结合本机提审记录准确展示正在审核的新版本号。
- 若审核被拒，客户端会自动提取并展示应用宝返回的 `audit_reason` 驳回原因；若开发商手动撤销审核（`audit_status = 8`），将显示「已撤销」。
- 腾讯应用宝更新说明不允许包含 Emoji，客户端上传前会自动清洗 Emoji 避免接口报错。
:::

---

## 7. 鸿蒙应用 & 鸿蒙元服务（华为 AGC v3）

- **适用平台**：`harmonyos`（HarmonyOS 5+ 原生 ArkTS / Flutter 鸿蒙化）与 `atomic_service`（元服务）。
- **凭证复用**：直接复用上方 **华为 Connect API** 团队级 `client_id` 与 `client_secret` 即可（无需单独建一套 API 客户端）；可选填写 `app_id`（留空自动按 `packageName` + `packageTypes=7` 查询）。

:::warning 鸿蒙 / 元服务提审注意点
1. **必须上传正式 Release 签名的 `.app` 文件**：华为 AGC 不允许上传 `.hap` 或 debug 签名包，客户端在本地构建与发版前预检阶段会自动校验并拦截。
2. **元服务首次提审主标签**：若提审返回 `no main tag`，前往华为 AGC 控制台「应用信息 / 版本信息 → 应用分类与标签」勾选一个「主标签」保存后重试即可，后续版本自动继承。
:::

---

## 8. Apple App Store（iOS / TestFlight）

- **开发者后台**：[App Store Connect · API 密钥](https://appstoreconnect.apple.com/access/integrations/api)
- **申请入口**：`用户和访问 → 集成 → App Store Connect API → 团队密钥（Team Keys） → 生成 API 密钥`（权限选「App 管理」或「管理员」，`.p8` 私钥仅可下载一次请妥善保存）。

| 参数名 | 说明 | 敏感加密 |
| :--- | :--- | :---: |
| `issuer_id` | 团队密钥页顶部的 Issuer ID（UUID 格式） | 否 |
| `key_id` | 10 位 API Key ID（同时出现在文件名 `AuthKey_<KeyID>.p8` 中） | 否 |
| `private_key` | `.p8` 私钥内容（点击「选择 .p8 私钥文件」一键导入） | 是 |
| `app_id` | Apple App ID（可选，留空自动按 Bundle ID 查询） | 否 |
| `submit_mode` | `review`（完整提交 App Store 审核）或 `testflight`（仅上传 TestFlight） | 否 |
| `release_type` | `AFTER_APPROVAL`（过审自动上架）或 `MANUAL`（过审后手动发布） | 否 |
| `export_compliance` | `manual`（按 IPA `Info.plist` 处理，缺省时手动确认）或 `exempt`（构建 `VALID` 后自动调用 API 声明免出口管制，免开网页点「管理」） | 否 |

:::tip 跨平台能力与出口合规说明
- **审核状态查询、1 分钟高频盯审与群机器人推送**：采用纯 Rust ES256 JWT 直连 App Store Connect API，**macOS 与 Windows 均可使用**。
- **本地打包与 `.ipa` 上传**：需在 macOS 上配合 Xcode（`xcodebuild` / `xcrun altool`）执行，全程自动通过 `.p8` 临时隔离密钥完成签名与上传，免 Apple ID 密码和 2FA；若同一版本+构建号已上传过（例如从 TestFlight 转正式提审），客户端会自动复用已有 `VALID` 构建。
- **免开网页自动声明出口合规**：如应用仅使用标准/豁免加密，可将 `export_compliance` 设为 `exempt`，或在工程 `Info.plist` 中配置 `ITSAppUsesNonExemptEncryption = NO`。
:::

---

## 多应用一键复用共享密钥

同一主体下有多个 App 时，无需重复粘贴 6 家密钥：

1. 在「应用配置」创建并选中新应用；
2. 点击顶部蓝色提示栏中的源应用下拉框，点击 **「一键复用共享密钥」**；
3. 客户端会直接在加密库内部复制华为、小米、OPPO、VIVO、荣耀、应用宝 `user_id/access_secret` 以及阿里云 OSS 密钥；
4. 补填新应用独有的 **腾讯应用宝 `app_id`**（以及各自的 OSS `prefix`），保存即可。
