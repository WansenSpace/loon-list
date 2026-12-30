# Loon List

个人维护的 iOS Loon 分流规则集（`.list`）仓库。

## 规则列表

### 局域网直连规则（`LAN.list`）

- **作用**：将路由器管理页、局域网/内网穿透域名（`.local`、`.lan`、`home.arpa`、Tailscale `ts.net`、`plex.direct` 等）、内网反向解析及私有 IPv4/IPv6 网段设为直连。
- **优化点**：
  - 合并/去重重复的 `DOMAIN` 与 `DOMAIN-SUFFIX` 条目（150 条，含 `falogin.cn`、`melogin.cn` 常见路由器管理域名）；
  - 为全部 18 条 `IP-CIDR` / `IP-CIDR6` 添加 `no-resolve`，避免对外部域名触发多余的本地 DNS 解析；
  - 顶部预留「自定义局域网域名」区块，方便后续随时添加 NAS / 路由器 / 自建服务。
- **规则订阅链接（Raw，策略选 `DIRECT`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/LAN.list
  ```

### 抖音与字节跳动精细化直连规则（`Douyin.list`）

- **作用**：专门解决开启代理后抖音搜索推荐词/热搜不显示、点击图文提示刷新或报错的问题；已精准拆解 `byted` 关键词为国内字节后缀，与 `TikTok.list` **100% 物理隔离零串台**。
- **包含内容（共 58 条）**：
  - 3 条核心关键词（`douyin`、`toutiao`、`ixigua`）+ 16 条国内字节主域后缀；
  - 25 条图文 / 视频 / 静态 / 对象存储 CDN 域名后缀（含 `ecombdstatic.com`、`bytegecko-cdn.com`）；
  - 11 条核心接口 / 火山引擎 / HTTPDNS 调度域名后缀（含 `ndcpp.com`）；
  - 3 条字节核心 IP 段（兜底 HTTPDNS 纯 IP 请求，均附带 `no-resolve`）。
- **规则订阅链接（Raw，策略选 `DIRECT`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Douyin.list
  ```

### TikTok 与字节海外生态精准分流规则（`TikTok.list`）

- **作用**：替代仅 35 条且串台混入国内 `snssdk.com` 的第三方 `TikTok.lsr`，与 `Douyin.list` **零交集隔离**；补全海外效应 CDN（`byteeffecttos-g.com`、`pitaya-clientai.com`）、美欧合规域（`tiktokv.eu`、`tiktokw.us/eu`）、静态与直播 CDN（`ttwstatic.com`、`ttlivecdn.com`）及字节海外全系后缀（共 52 条；后台偷跑的 `tiktok-minis.us/.com` 小游戏由 `General_AdBlock_Supplement.plugin` 高优拦截）。
- **规则订阅链接（Raw，策略选 `Tiktok`，排 #7 位）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/TikTok.list
  ```

### Telegram 全系精准分流规则（`Telegram.list`）

- **作用**：完整覆盖 Telegram 官方主域、短链、媒体 CDN、Telegraph、Fragment、TON 生态、Swiftgram/iMe/Nicegram/Turrit（`iturrit.com`）全后缀，以及全部官方 IPv4 / IPv6 网段与 5 大 ASN（共 48 条，全部 `no-resolve`），替代第三方 `Telegram.lsr`，消除子域与客户端域漏入 `Final` 兜底策略。
- **规则订阅链接（Raw，策略选 `Telegram`，可保留原标签名 `Telegram.lsr`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Telegram.list
  ```

### Google 全系纯域名分流规则（`Google.list`）

- **作用**：统一归口 Gmail、Google 搜索、Workspace、Firebase 推送/校验、Chromium Passkey 中继（`cable.ua5v.com`）、Google API / 静态资源 / AI / Cloud / Chrome / Android 等全系域名，避免零散落入 `Final` 兜底策略。
- **设计要点**：
  - 纯域名规则（不含 `IP-CIDR` / `IP-ASN` / `STUN` / `QUIC`），且排除 YouTube 专属域名；
  - 在 `[Remote Rule]` 中排在 `YouTube.lsr` 之后、`Apple Siri.list` / `ChinaMax.lsr` 之前，与顶部去广告插件、`Antigravity 5G` 插件及 `YouTube.lsr` 100% 零冲突。
- **规则订阅链接（Raw，策略选 `MainProxy`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Google.list
  ```

### Apple Siri 与 Apple Intelligence 精准分流规则（`Apple Siri.list`）

- **作用**：仅将 Siri 语音/听写（`guzzoni.apple.com`）、Spotlight 智能建议（`smoot.apple.com` / `smoot.apple.cn`）、Apple Intelligence 私有云计算（PCC）中继及 Siri ChatGPT 扩展精准送往美国专线（`MainProxy`），**绝不影响** Apple PassKey 直连、App Store 国内高速下载与云上贵州。
- **排序要求**：在 `[Remote Rule]` 中排在 `ChinaMax.lsr` 之前，确保 `api.smoot.apple.cn` 不会被 `.cn` 截流回国内。
- **规则订阅链接（Raw，策略选 `MainProxy`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Apple%20Siri.list
  ```

### 自有域名精准分流规则（`Wansen.list`）

- **作用**：统一管理自有 Cloudflare 域名（`m.wansen.cc.cd`、`r2.wansen.cc.cd`），告别 `Final` 兜底策略绕美国中转 9s 转圈与电信直连 CF 绕欧洲 1.2~1.5s 丢包；用户可在 Loon「分流 → 远程规则 → `Wansen.list`」随时一键自由切换策略（默认推荐 `新加坡自动策略`，可随时切香港/日本/美国/直连）。
- **防冲突边界**：不包含 `img.wansen.cc.cd`（由高优先级插件 `cnBeta 图片修复V1.0` 独立管理，零冲突）。
- **规则订阅链接（Raw，推荐策略 `新加坡自动策略`，排 `ChinaMax.lsr` 之前）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Wansen.list
  ```

### 中国大陆 GeoIP 兜底直连规则（`GeoIP_CN.list`）

- **作用**：替代 Loon 本地 `[Rule]` 中的 `GEOIP,CN,DIRECT`。将其置于 `[Remote Rule]` 最末位（`ChinaMax.lsr` 之后、`FINAL` 之前）并指向 `DIRECT`，既避免本地 `GEOIP,CN` 压死所有插件的国内 IP（HTTPDNS）与国内 QUIC 拦截规则，又完整保留 App Store 等国内 CDN 域名满速直连。
- **规则订阅链接（Raw，策略选 `DIRECT`，排最末位）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/GeoIP_CN.list
  ```

## 使用方法

1. 打开 iOS 上的 **Loon** → 底部 **配置** → **分流** → **规则** → 右上角 `+`。
2. 选择 **远程规则**，粘贴上面的 Raw 链接，按各规则说明选择对应策略并调整顺序后保存。
