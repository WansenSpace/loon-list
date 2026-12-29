# Loon List

个人维护的 iOS Loon 分流规则集（`.list`）仓库。

## 规则列表

### 局域网直连规则（`LAN.list`）

- **作用**：将路由器管理页、局域网/内网穿透域名（`.local`、`.lan`、`home.arpa`、Tailscale `ts.net`、`plex.direct` 等）、内网反向解析及私有 IPv4/IPv6 网段设为直连。
- **优化点**：
  - 合并/去重重复的 `DOMAIN` 与 `DOMAIN-SUFFIX` 条目（原 153 条精简为 150 条，并补充 `falogin.cn`、`melogin.cn` 常见路由器管理域名）；
  - 为全部 18 条 `IP-CIDR` / `IP-CIDR6` 添加 `no-resolve`，避免对外部域名触发多余的本地 DNS 解析；
  - 顶部预留「自定义局域网域名」区块，方便后续随时添加 NAS / 路由器 / 自建服务。
- **规则订阅链接（Raw，策略选 `DIRECT`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/LAN.list
  ```

### 抖音与字节跳动精细化直连规则（`Douyin.list`）

- **作用**：专门解决开启代理后（即使抖音基础域名已直连），**搜索页下方的推荐关键词与热搜不显示**，以及**点击抖音图文时提示“需要刷新”或直接报错不显示**的问题。
- **包含内容**：
  - 4 条核心关键词（`douyin`、`byted`、`toutiao`、`ixigua`，无误杀）；
  - 23 条图文 / 视频 / 对象存储 CDN 域名后缀；
  - 10 条核心接口 / 火山引擎 / HTTPDNS 调度域名后缀；
  - 3 条字节核心 IP 段（兜底 HTTPDNS 纯 IP 请求，均附带 `no-resolve`）。
- **规则订阅链接（Raw，策略选 `DIRECT`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Douyin.list
  ```

### Google 全系纯域名分流规则（`Google.list`）

- **作用**：统一归口 Gmail、Google 搜索、Workspace、Firebase 推送/校验、Google API / 静态资源 / AI / Cloud / Chrome / Android 等全系域名，避免零散落入 `Final` 兜底策略。
- **设计要点**：
  - 纯域名规则（不含 `IP-CIDR` / `IP-ASN` / `STUN` / `QUIC`），且排除 YouTube 专属域名；
  - 在 `[Remote Rule]` 中排在 `YouTube.lsr` 之后、`ChinaMax.lsr` 之前，与顶部去广告插件、`Antigravity 5G` 插件及 `YouTube.lsr` 100% 零冲突。
- **规则订阅链接（Raw，策略选 `MainProxy`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Google.list
  ```

## 使用方法

1. 打开 iOS 上的 **Loon** → 底部 **配置** → **分流** → **规则** → 右上角 `+`。
2. 选择 **远程规则**，粘贴上面的 Raw 链接，策略选择 **`DIRECT`**（直连）并保存。
