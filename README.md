# Loon List

个人维护的 iOS Loon 全量自有分流规则集（`.list`）仓库（手机 Loon 全部 17 套远程规则均 100% 托管于本仓库，彻底脱离第三方断更与 WAF 风险）。

## 手机端 `[Remote Rule]` 标准全序（17 套）

| 顺位 | 仓库文件 | 手机显示名 (`tag`) | 绑定策略 | 条数 | 核心说明 |
| :---: | :--- | :--- | :---: | :---: | :--- |
| #1 | `Wansen.list` | `Wansen.list` | `新加坡自动策略` | 2 | 自有 Cloudflare 域（`m/r2.wansen.cc.cd`，不含 `img.wansen.cc.cd`），可随时一键切换地区 |
| #2 | `GitHub.list` | `GitHub.list` | `新加坡自动策略` | 18 | GitHub 与 Raw 高速分流，加速手机 Loon 拉取自研插件/规则 |
| #3 | `LAN.list` | `LAN.list` | `DIRECT` | 150 | 路由器/局域网/内网穿透/私有 IPv4+IPv6（全部 `no-resolve`） |
| #4 | `115.list` | `115.lsr` | `DIRECT` | 14 | 115 网盘全系直连（已补齐 `115vod.com`/`115.cn`/`115cdn.cn`/`115img.cn`） |
| #5 | `Douyin.list` | `Douyin.list` | `DIRECT` | 58 | 抖音搜索/图文/热搜精细直连，与 `TikTok.list` 100% 零交集隔离 |
| #6 | `WeChat.list` | `WeChat.lsr` | `DIRECT` | 41 | 微信全系纯净直连（已去重、剔除广告冗余 `wxs.qq.com`/遥测 `btrace.qq.com`/过宽 ASN `132203`，补齐 `wechatpay.cn`/`weixin.qq.com.cn`） |
| #7 | `Microsoft.list` | `Microsoft.lsr` | `DIRECT` | 711 | Microsoft 全系分流（无损保留原 711 条；本地 `[Rule]` 已高优覆盖 `bing.com`/`copilot.microsoft.com` 走 `MainProxy`） |
| #8 | `Facebook.list` | `Facebook.lsr` | `MainProxy` | 573 | Facebook / Meta / Instagram / WhatsApp / Threads（已补齐 `meta.ai`/`threads.net`/`threads.com`/`fb.me`/`ig.me`） |
| #9 | `TikTok.list` | `TikTok.list` | `Tiktok` | 52 | TikTok 与字节海外生态精准分流（零国内 `snssdk.com` 串台） |
| #10 | `Telegram.list` | `Telegram.lsr` | `Telegram` | 48 | Telegram 全系（含 Swiftgram/iMe/Nicegram/Turrit 全后缀、全部官方 CIDR 与 5 大 ASN） |
| #11 | `YouTube.list` | `YouTube.lsr` | `YouTube` | 196 | YouTube 全系（在原 193 条基础上补齐 `jnn-pa.googleapis.com`/`yt3.googleusercontent.com`/`ytstatic.l.google.com`） |
| #12 | `Twitter.list` | `Twitter.lsr` | `Twitter` | 34 | Twitter / X / Grok 全系（已补齐 `x.ai`） |
| #13 | `Google.list` | `Google.list` | `MainProxy` | 56 | Google 全系纯域名（含 `cable.ua5v.com`/`g.cn`/`google.com.tr`） |
| #14 | `AI.list` | `AI.list` | `MainProxy` | 37 | 主流 AI 服务（OpenAI/ChatGPT/Sora、Anthropic/Claude、Perplexity、Cursor、Windsurf、Manus、Midjourney、Poe、Groq、Mistral、HuggingFace、OpenRouter 等） |
| #15 | `Apple Siri.list` | `Apple Siri.list` | `MainProxy` | 19 | 仅分流 Siri / Spotlight / Apple Intelligence PCC / ChatGPT 扩展至美线，绝不伤 Passkey 与 App Store 直连 |
| #16 | `ChinaMax.list` | `ChinaMax.lsr` | `DIRECT` | 123,109 | 中国大陆全量直连大库（上游 `blackmatrix7/ios_rule_script` 合并版，配套每周自动同步脚本） |
| #17 | `GeoIP_CN.list` | `GeoIP_CN.list` | `DIRECT` | 1 | 末位 `GEOIP,CN` 兜底直连（替代本地 `GEOIP,CN,DIRECT`，不压插件拦截规则） |

## 订阅链接规律

全部文件均托管于：
```text
https://raw.githubusercontent.com/WansenSpace/loon-list/main/<文件名>
```
（如 `Apple Siri.list` 需 URL 编码为 `Apple%20Siri.list`。）

## ChinaMax 保鲜同步

仓库内置一键同步脚本 `scripts/sync_chinamax.mjs`（随时运行 `node scripts/sync_chinamax.mjs` 即可秒级从 `blackmatrix7/ios_rule_script` 合并最新 12.3 万+ 条 `ChinaMax.list` 并推送；如需云端全自动周更，可在 GitHub 网页端手动添加定时 Workflow）。
