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
2. **驳回状态与待审版本号**：小米 `/dev/query` 接口在审核中仅返回在架旧版且不返回明确驳回码。Android Publisher 已内置智能状态校正——结合本机提审记录，审核中自动展示待审新版本号（副文案保留线上旧版），驳回回退时自动标红提示并引导进小米后台查看驳回详情。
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

## 多应用一键复用共享密钥

同一主体下有多个 App 时，无需重复粘贴 6 家密钥：

1. 在「应用配置」创建并选中新应用；
2. 点击顶部蓝色提示栏中的源应用下拉框，点击 **「一键复用共享密钥」**；
3. 客户端会直接在加密库内部复制华为、小米、OPPO、VIVO、荣耀、应用宝 `user_id/access_secret` 以及阿里云 OSS 密钥；
4. 补填新应用独有的 **腾讯应用宝 `app_id`**（以及各自的 OSS `prefix`），保存即可。
