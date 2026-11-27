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

- **作用**：将抖音、今日头条、西瓜视频及字节跳动系图文/视频 CDN、核心接口与火山引擎 HTTPDNS 流量设为直连，重点解决挂代理后图片模糊、封面/评论加载不出的问题。
- **包含内容**：
  - 4 条核心关键词（`douyin`、`byted`、`toutiao`、`ixigua`，无误杀）；
  - 23 条图文 / 视频 / 对象存储 CDN 域名后缀；
  - 10 条核心接口 / 火山引擎 / HTTPDNS 调度域名后缀；
  - 3 条字节核心 IP 段（兜底 HTTPDNS 纯 IP 请求，均附带 `no-resolve`）。
- **规则订阅链接（Raw，策略选 `DIRECT`）**：
  ```
  https://raw.githubusercontent.com/WansenSpace/loon-list/main/Douyin.list
  ```

## 使用方法

1. 打开 iOS 上的 **Loon** → 底部 **配置** → **分流** → **规则** → 右上角 `+`。
2. 选择 **远程规则**，粘贴上面的 Raw 链接，策略选择 **`DIRECT`**（直连）并保存。
