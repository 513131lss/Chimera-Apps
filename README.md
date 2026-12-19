<p align="center"><img src="docs/assets/banner-m3.jpg" alt="Chimera Apps 应用展示" width="100%"></p>

# Chimera Apps · 给折叠屏做的 Android 小工具

**简体中文** · [English](README.en.md)　｜　[官网](https://513131lss.github.io/Chimera-Apps/) · [安全与隐私](https://513131lss.github.io/Chimera-Apps/trust.html) · [更新记录](https://513131lss.github.io/Chimera-Apps/updates.html) · [路线图](https://513131lss.github.io/Chimera-Apps/roadmap.html) · [Shizuku 说明](https://513131lss.github.io/Chimera-Apps/shizuku.html) · [反馈](https://github.com/513131lss/Chimera-Apps/issues/new/choose)

Chimera Apps 是一组给折叠屏和 Android 手机做的免费小工具：桌面相框、电池与充电估时、额度与余额查询、屏幕边缘灯、本地剪贴板历史，把内屏操作展示到外屏的内外屏联动，以及离线陪伴的噜噜桌宠、记录屏幕使用时长的折记和悬浮窗工具任意门。九款应用共用同一套界面设计：常用操作放在相同的位置，各自最重要的内容照旧保留；每款都能单独安装、独立运行，不需要额外的管理软件。

**九款都能单独安装，免费使用，无需 Root；留剪的「自动记录」可选 Shizuku（不授权仍可用其他功能），折记的后台应用列表可选 Shizuku，内外屏联动的核心「双屏展示」必须使用 Shizuku——没有它无法开启双屏、应用基本无法使用。** 其中七款采用四分区界面（任意门三分区、噜噜六分区），窄屏底部四个入口、展开后变成侧栏与双栏，支持浅色、深色与纯黑背景，Android 12 及以上还能自动跟随壁纸配色。

## 九款应用

| 应用 | 新版可以试什么 | 安装包 | 最低系统¹ |
| --- | --- | --- | --- |
| **拾光相框 2.1** Shiguang · 桌面相框 | 概览、画框、工坊、设置四个分区；多个画框、逐张取景、轮播、分区点按与手动同步到外屏，照片只在本机。 | [Shiguang-2.1.apk](https://github.com/513131lss/Chimera-Apps/releases/download/shiguang-2.1/Shiguang-2.1.apk) | Android 9 |
| **实时续航 2.2** Xuke · 充放电估时 | 青柠绿标出剩余续航，插电后切换青蓝估时；窄屏先看时间，展开后在同一页对照充电曲线。 | [Xuke-2.2.apk](https://github.com/513131lss/Chimera-Apps/releases/download/xuke-2.2/Xuke-2.2.apk) | Android 9 |
| **余量查询 2.6** Pulse · 双账户额度与余额 | 双账户同级卡片、长期保留的分账户历史（本地镜像，更新/重登/换账户不丢）、五区展示与自动跟随壁纸配色；含离线保留上次结果与 10 级数字颜色分级。 | [Pulse-2.6.apk](https://github.com/513131lss/Chimera-Apps/releases/download/pulse-2.6/Pulse-2.6.apk) | Android 9 |
| **屏幕呼吸 2.2** Breath · 屏幕边缘灯 | 八种光效与内外屏独立计划；保留敏感应用避让与一键暂停，新界面。 | [Breath-2.2.apk](https://github.com/513131lss/Chimera-Apps/releases/download/breath-2.2/Breath-2.2.apk) | Android 12 |
| **留剪 2.6** Clip · 本地剪贴板历史² | 历史、悬浮窗、入口、设置四个分区；记录文字并支持全文搜索、收藏、自动分类、多选合并，可拖动悬浮球点选复制，自动记录可选 Shizuku；2.5 新增开机自动恢复与后台保持，2.3 起支持软键盘避让。 | [Liujian-2.6.apk](https://github.com/513131lss/Chimera-Apps/releases/download/liujian-2.6/Liujian-2.6.apk) | Android 13 |
| **内外屏联动 2.6** Neiwai Link · 折叠屏内外双屏³ | 概览、画板、工坊、设置四个分区；展开后用 Shizuku 点亮外屏独立窗口：画板、实时文字板、时钟、本地照片、外屏工坊排版；外屏亮度、避免外屏误触与切出继续展示。原名双映。 | [Duet-2.6.apk](https://github.com/513131lss/Chimera-Apps/releases/download/neiwai-2.6/Duet-2.6.apk) | Android 13 |
| **噜噜桌宠 2.1** Lulu · 桌宠陪伴 | 固定喜欢的造型或自动轮播九款专属动作；超英互动常驻悬浮窗、最多额外 5 只自选英雄悬浮窗、贴边停靠与朝向跟随；支持自定义图片、专注计时，仅检查更新时联网。 | [Lulu-2.1.apk](https://github.com/513131lss/Chimera-Apps/releases/download/lulu-2.1/Lulu-2.1.apk) | Android 11 |
| **折记 2.13** FoldLog · 屏幕时长记录 | 记录系统识别的屏幕状态与时长；可导入手机里已有的系统使用历史，与折记记录合并成一套统计（今天 / 7 天 / 30 天 / 年度 / 全部，四类屏幕）；可手动填写启用日期，按需导出 JSON / CSV。平时不联网（仅检查更新时联网），仅后台应用列表可选 Shizuku。设置中新增小组件刷新频率（默认 60 分钟，支持预设与 5–1440 分钟自定义）；采用非精确调度，系统可能延迟刷新。 | [FoldLog-2.13.apk](https://github.com/513131lss/Chimera-Apps/releases/download/foldlog-2.13/FoldLog-2.13.apk) | Android 9 |
| **任意门 2.2** Portal · 悬浮窗与通知 | 最多 3 个 App 常驻悬浮窗；有通知看通知面板，没通知直接进 App；通知角标、软键盘避让、进入 App 自动收起，开机、更新与被清理后自动恢复。不联网，不需要 Shizuku。 图标缩小并靠左下，右上留出通知数字角标空间；实机暂无通知，角标显示效果尚未验收。 | [Portal-2.2.apk](https://github.com/513131lss/Chimera-Apps/releases/download/portal-2.2/Portal-2.2.apk) | Android 9 |

[📖 拾光相框详情](https://513131lss.github.io/Chimera-Apps/apps/shiguang.html)　·　[📖 实时续航详情](https://513131lss.github.io/Chimera-Apps/apps/xuke.html)　·　[📖 余量查询详情](https://513131lss.github.io/Chimera-Apps/apps/pulse.html)　·　[📖 屏幕呼吸详情](https://513131lss.github.io/Chimera-Apps/apps/breath.html)　·　[📖 留剪详情](https://513131lss.github.io/Chimera-Apps/apps/liujian.html)　·　[📖 内外屏联动详情](https://513131lss.github.io/Chimera-Apps/apps/neiwai.html)　·　[📖 噜噜桌宠详情](https://513131lss.github.io/Chimera-Apps/apps/lulu.html)　·　[📖 折记详情](https://513131lss.github.io/Chimera-Apps/apps/foldlog.html)　·　[📖 任意门详情](https://513131lss.github.io/Chimera-Apps/apps/portal.html)　·　[🛠 Shizuku 说明](https://513131lss.github.io/Chimera-Apps/shizuku.html)

发布说明：[拾光相框 2.1](https://github.com/513131lss/Chimera-Apps/releases/tag/shiguang-2.1)　·　[实时续航 2.2](https://github.com/513131lss/Chimera-Apps/releases/tag/xuke-2.2)　·　[余量查询 2.6](https://github.com/513131lss/Chimera-Apps/releases/tag/pulse-2.6)　·　[屏幕呼吸 2.2](https://github.com/513131lss/Chimera-Apps/releases/tag/breath-2.2)　·　[留剪 2.6](https://github.com/513131lss/Chimera-Apps/releases/tag/liujian-2.6)　·　[内外屏联动 2.6](https://github.com/513131lss/Chimera-Apps/releases/tag/neiwai-2.6)　·　[噜噜桌宠 2.1](https://github.com/513131lss/Chimera-Apps/releases/tag/lulu-2.1)　·　[折记 2.13](https://github.com/513131lss/Chimera-Apps/releases/tag/foldlog-2.13)　·　[任意门 2.2](https://github.com/513131lss/Chimera-Apps/releases/tag/portal-2.2)

| 拾光相框 · 概览 | 实时续航 · 概览 | 余量查询 · 概览 | 屏幕呼吸 · 概览 | 留剪 · 历史 | 内外屏联动 · 概览 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| ![拾光相框 宽屏界面，示例图](docs/assets/shiguang20-wide.jpg) | ![实时续航 宽屏界面，示例数据](docs/assets/xuke20-wide.jpg) | ![余量查询 宽屏界面，示例数据](docs/assets/pulse20-wide.jpg) | ![屏幕呼吸 宽屏界面，示例光效](docs/assets/breath20-wide.jpg) | ![留剪 宽屏界面，示例数据](docs/assets/liujian20-wide.jpg) | ![内外屏联动 宽屏界面，示例状态](docs/assets/neiwai20-wide.jpg) |
| **拾光相框 · 画框** | **实时续航 · 电池** | **余量查询 · 工坊** | **屏幕呼吸 · 光效** | **留剪 · 悬浮窗** | **内外屏联动 · 画板** |
| ![拾光相框 画框页](docs/assets/shiguang20-frames.jpg) | ![实时续航 电池页](docs/assets/xuke20-battery.jpg) | ![余量查询 工坊页](docs/assets/pulse20-studio.jpg) | ![屏幕呼吸 光效页](docs/assets/breath20-studio.jpg) | ![留剪 悬浮窗设置页](docs/assets/liujian20-floating.jpg) | ![内外屏联动 画板页](docs/assets/neiwai20-board.jpg) |

以上均为较早版本的界面示意图：拾光相框的山景、实时续航与余量查询的数值、屏幕呼吸的光效、留剪的链接 / 命令 / 验证码、内外屏联动的状态与时间都是示例数据，不是实机截图。更多预览见各自官网详情页。

| 噜噜桌宠 · 形象与动作 | 折记 · 今日 |
|:---:|:---:|
| ![噜噜桌宠 多姿势等高示意](docs/assets/lulu-poses.jpg) | ![折记 今日页，示例数据](docs/assets/foldlog22-today.jpg) |
| **噜噜桌宠 · 悬浮效果** | **折记 · 激活以来** |
| ![噜噜桌宠 悬浮桌宠效果示意](docs/assets/lulu-cover.jpg) | ![折记 激活以来，示例数据](docs/assets/foldlog22-lifetime.jpg) |

| 任意门 · 宽屏 | 通知 | 设置 | 选择应用 | 窄屏 |
|:---:|:---:|:---:|:---:|:---:|
| ![任意门 宽屏界面，示例数据](docs/assets/portal-wide.jpg) | ![任意门 通知页](docs/assets/portal-alerts.jpg) | ![任意门 设置页](docs/assets/portal-settings.jpg) | ![任意门 选 App 页](docs/assets/portal-picker.jpg) | ![任意门 窄屏悬浮窗页](docs/assets/portal-small.jpg) |


上述均为较早版本的界面示意；噜噜素材、折记和任意门记录为模拟内容，不是新版实机截图。

校验文件：[拾光相框 2.1](https://github.com/513131lss/Chimera-Apps/releases/download/shiguang-2.1/SHA256SUMS.txt)　·　[实时续航 2.2](https://github.com/513131lss/Chimera-Apps/releases/download/xuke-2.2/SHA256SUMS.txt)　·　[余量查询 2.6](https://github.com/513131lss/Chimera-Apps/releases/download/pulse-2.6/SHA256SUMS.txt)　·　[屏幕呼吸 2.2](https://github.com/513131lss/Chimera-Apps/releases/download/breath-2.2/SHA256SUMS.txt)　·　[留剪 2.6](https://github.com/513131lss/Chimera-Apps/releases/download/liujian-2.6/SHA256SUMS.txt)　·　[内外屏联动 2.6](https://github.com/513131lss/Chimera-Apps/releases/download/neiwai-2.6/SHA256SUMS.txt)　·　[噜噜桌宠 2.1](https://github.com/513131lss/Chimera-Apps/releases/download/lulu-2.1/SHA256SUMS.txt)　·　[折记 2.13](https://github.com/513131lss/Chimera-Apps/releases/download/foldlog-2.13/SHA256SUMS.txt)　·　[任意门 2.2](https://github.com/513131lss/Chimera-Apps/releases/download/portal-2.2/SHA256SUMS.txt)（各款安装包通过对应发布标签下载）

¹ 最低系统取自安装包声明，不代表每台设备都测试过。主要在 OPPO Find N6 / ColorOS 17 上试用，其他折叠屏和直板机的反馈都欢迎。
² 留剪 2.6 只有「自动记录」会用到 Shizuku（可选，不需要 Root），其余功能不需要；详见下方 Shizuku 说明。
³ 内外屏联动 2.6 原名双映：核心「双屏展示」必须使用 Shizuku（不需要 Root），没有它无法开启双屏、应用基本无法使用（只能在内屏浏览与准备内容）；其余功能不需要 Shizuku。

## 噜噜桌宠 2.1

2.0 新增统一底部菜单 LuluSheet，互动页的猜拳、猜碗、心情与接话分支改用它，主界面支持 Esc 返回小窝。1.9.21 在 1.9.20 基础上合入设置里的「检查更新」。超英互动与常驻悬浮窗去除矩形背景，可调尺寸、不透明度与穿透；小窝可多选九款英雄，每多一位就是独立悬浮窗（最多额外 5 位）；贴边停靠并面向屏幕内侧，移动或慢拖时朝向跟随方向，触控模式选中项高亮。仍保留九款造型轮播、自定义图片、专注计时与通用闪电开关。

[![噜噜桌宠](docs/assets/lulu-poses.jpg)](https://513131lss.github.io/Chimera-Apps/apps/lulu.html)

[功能与权限说明](https://513131lss.github.io/Chimera-Apps/apps/lulu.html)

## 折记 2.13 · FoldLog

在本机记录 Android 系统识别的屏幕状态与时长；统计首页先选范围（今天 / 7 天 / 30 天 / 年度 / 全部历史），把系统使用历史与折记自己的记录合并显示，分仅内屏、仅外屏、双屏同时、未区分屏幕四类。设置 → 历史数据来源可选择性授权「使用情况访问」导入手机已有的系统使用汇总与近期事件（只保存设备级时长和次数，不保存其他应用名称或内容），也支持导入电池历史摘要。启用日期可以手动填写，按需导出 JSON / CSV 到你选择的位置。支持 Android 9 及以上，但具体能识别哪些屏幕状态取决于机型。记录的是系统识别的屏幕时长，不是硬件面板实际点亮的时长；不支持识别的状态显示为未知。已验证可启动，不能保证各机型后台持续运行和记录准确性。

包名：`studio.sola.foldlog` · [FoldLog-2.13.apk](https://github.com/513131lss/Chimera-Apps/releases/download/foldlog-2.13/FoldLog-2.13.apk)（210,456 字节） · SHA-256：`e5206268c0da7d6073a9ba485d5a25b1705ba66a9b1d42f09b895acd1662e30f`

[功能与权限说明](https://513131lss.github.io/Chimera-Apps/apps/foldlog.html)

## 联网与权限，写清楚给你看

| 当前版本 | 是否联网 | 账号 | 费用 |
| --- | --- | --- | --- |
| 拾光相框 2.1 | 仅检查更新时联网 | 无 | 免费 |
| 实时续航 2.2 | 仅检查更新时联网 | 无 | 免费 |
| 屏幕呼吸 2.2 | 仅检查更新时联网 | 无 | 免费 |
| 留剪 2.6 | 仅检查更新时联网 | 无 | 免费 |
| 内外屏联动 2.6 | 仅检查更新时联网 | 无 | 免费 |
| 噜噜桌宠 2.1 | 仅检查更新时联网 | 无 | 免费 |
| 折记 2.13 | 仅检查更新时联网 | 无 | 免费 |
| 任意门 2.2 | 不联网 | 无 | 免费 |
| 余量查询 2.6 | 是（查询官方服务 + 检查更新） | 可选（Codex / DeepSeek） | 免费 |

以上按公开安装包实际申请的权限核对。除任意门外，其余八款应用都申请了「联网」与「安装未知应用」权限，但只在 设置 → 关于 点击「检查更新」时才联网读取官网版本清单（主站 releases.json，备用 Cloudflare Pages）并下载新版本；其他功能不联网。任意门不申请联网权限，完全不联网。余量查询还会连接你主动连接的 OpenAI / ChatGPT 与 DeepSeek 官方服务。你填写的授权信息只在本机加密保存、密钥由手机系统保管，不经过自建服务器，没有广告，也没有使用统计。系统、照片选择器、浏览器和 GitHub 自身联网不属于这些应用。

- [安全与隐私详情](https://513131lss.github.io/Chimera-Apps/trust.html)
- [用浏览器本地校验安装包](https://513131lss.github.io/Chimera-Apps/trust.html#verify)：文件指纹（SHA-256）在你的浏览器里本地计算，文件不会上传。
- [完整隐私说明（中文）](PRIVACY.md) · [English](PRIVACY.en.md)
- 留剪 2.6 共申请 9 项权限（其中 1 项是 Shizuku 授权，仅「自动记录」使用；联网与安装未知应用仅用于「检查更新」；开机启动与精确闹钟仅用于自动恢复；另外是悬浮窗、后台运行与发送通知），平时不联网，自动记录不使用无障碍服务；键盘避让服务可选。历史保存在本机并加密，密钥由手机系统保管，不备份，卸载或清除数据会丢失。留剪不阻止截图、不过滤验证码 / 密码等文本、锁屏时也能记录和查看——复制敏感信息前请先停止记录，详见[留剪详情页](https://513131lss.github.io/Chimera-Apps/apps/liujian.html)。
- 内外屏联动 2.6 共申请 9 项权限（Shizuku 授权仅用于「双屏展示」；联网与安装未知应用仅用于「检查更新」；开机启动与精确闹钟仅用于自动恢复；后台运行、发送通知与保持屏幕常亮只在后台保持时使用），平时不联网；本地画框、签名与工坊方案只在本机，详见[内外屏联动详情页](https://513131lss.github.io/Chimera-Apps/apps/neiwai.html)。
- 折记 2.13 使用前台服务记录屏幕时长，用通知显示记录状态，开机后检查可选且默认关闭；「使用情况访问」完全可选，只在导入系统历史时使用。仅在「检查更新」时联网，不申请存储权限，不使用无障碍服务；后台应用列表可选 Shizuku。历史保存在本机，只有你主动操作才会导出 JSON / CSV。详见[折记详情页](https://513131lss.github.io/Chimera-Apps/apps/foldlog.html)。
- [Shizuku 说明](https://513131lss.github.io/Chimera-Apps/shizuku.html)：留剪的自动记录可选 Shizuku；内外屏联动的双屏展示必须使用 Shizuku，没有它无法开启双屏、应用基本无法使用；均可随时停止与撤销。
- 屏幕呼吸 2.2 保留可选的「使用情况访问」（用来判断当前在用哪个应用），只在本机判断，不保存使用记录、不读取页面内容。权限按需授予，可在应用内停止，或在系统设置里撤销悬浮窗、通知等授权。使用敏感权限前请先读说明，不必为了试用全部允许。

## Shizuku 说明

九款里会申请 Shizuku 授权的有三款：**留剪 2.6 的「自动记录」可选**（不授权时手动「存入当前」、历史、悬浮窗、快捷开关、常驻通知、粘贴键盘和主题设置照常可用）；**折记 2.13 的「应用页后台运行列表」可选**（不授权不影响记录与统计）；**内外屏联动 2.6 的核心「双屏展示」必须使用 Shizuku**——没有启动或没有授权 Shizuku 时无法开启双屏、点亮外屏，应用基本无法使用（只能在内屏浏览界面、准备内容）。拾光相框、实时续航、余量查询、屏幕呼吸、噜噜桌宠、任意门都不需要 Shizuku；折记仅后台应用列表可选。**不需要 Root**；Shizuku 是一个需要单独授权的第三方开源工具，用来让应用获得更高的系统能力，用无线调试（Android 11 及以上）启动后按应用分别授权；它的范围比剪贴板权限更广，只应在你信任本应用时开启。

| 应用 | 需要 Shizuku 的功能 | 其余功能 |
| --- | --- | --- |
| 留剪 2.6 | 只有「自动记录」（通过 Shizuku 读取剪贴板的新复制内容） | 手动存入、历史、悬浮窗、快捷开关、常驻通知、粘贴键盘、主题设置都不需要 |
| 内外屏联动 2.6 | **必须：核心「双屏展示」**（点亮外屏、维持双屏运行、隔离外屏触摸）；没有 Shizuku 无法开启双屏，应用基本无法使用 | 没有 Shizuku 时只能在内屏浏览界面，并准备画板、文字板、时钟、工坊与亮度设置，投不到外屏 |
| 拾光相框 2.1 | 无 | 全部不需要 |
| 实时续航 2.2 | 无 | 全部不需要 |
| 余量查询 2.6 | 无 | 全部不需要（需联网查询官方服务与检查更新） |
| 屏幕呼吸 2.2 | 无 | 全部不需要（可选「使用情况访问」） |
| 噜噜桌宠 2.1 | 无 | 全部不需要 |
| 折记 2.13 | 可选：仅「应用」页后台运行列表 | 记录、历史和导出均不需要 |
| 任意门 2.2 | 无 | 悬浮窗、通知预览与恢复都不需要；可选无障碍仅用于键盘避让 |

- 设备重启、Shizuku 重启或记录被系统清理后，需要在留剪里重新开启自动记录；通知和首页状态会显示当前是否在记录。
- 内外屏联动的双屏展示同样依赖 Shizuku 连接：设备重启、Shizuku 重启或断开后外屏展示会停止，需要回到「概览」重新点「开启双屏」。
- 不授权 Shizuku 也能正常安装和使用留剪的其他功能；留剪平时不联网（仅检查更新时联网），不收集也不上传。
- 内外屏联动的双屏展示在「概览」点「停止双屏」即可停止，授权可在 Shizuku 的「已授权应用」里撤销；撤销后无法再开启双屏。
- 在 Shizuku 的「已授权应用」里撤销，或在留剪里停止记录；卸载留剪即移除它在 Shizuku 里的授权。
- 完整说明：[官网 Shizuku 说明](https://513131lss.github.io/Chimera-Apps/shizuku.html)

- 噜噜桌宠平时不联网（仅检查更新时联网）。移除脚下短条。穿透时可从通知打开菜单，或在「作息」开启长按菜单与单指转发。全色穿透服务新增执行手势的能力，不读屏、不截图。转发默认关闭；启用后在松手时模拟单指点按或滑动，不转发多指手势，可能延迟、误触或打断其他手势。敏感操作前请关闭。全色穿透和看屏回应是两项独立可选的无障碍服务，普通玩法无需开启。详见[噜噜桌宠详情](https://513131lss.github.io/Chimera-Apps/apps/lulu.html)。

## 第一次用

1. 从上方链接或[官网](https://513131lss.github.io/Chimera-Apps/)下载安装包。只装需要的应用，展开 Release 的 **Assets**；GitHub 自动生成的 Source code 压缩包不是安装包。
2. 核对文件名称与 SHA-256（文件指纹）。确认来源可信后再安装。若系统要求，只给本次下载所用应用开启安装权限，装完可关闭。不要跳过安全警告。
3. **拾光相框**：在概览点「添加照片」，再长按桌面空白处添加拾光相框组件；画框、工坊、设置可在底部或侧栏切换。**实时续航**：打开后等几次采样，负载突变时给估算一点时间。**屏幕呼吸**：先在概览看实时预览，满意后再按需授权并启动；光效、规则与设置分在另外三个分区。自动避让需要在 **敏感应用避让 → 开启「使用情况访问」** 里手动授权；未授权时不会显示全局灯效，也可以关闭自动模式改用手动暂停。**余量查询**：连接 Codex 或 DeepSeek 账户，先只开需要的通知、悬浮窗或桌面组件。**留剪**：先点「存入当前」手动收录剪贴板文字（不需要 Shizuku）；要自动记录再按提示授权 Shizuku、允许发送通知并开启。悬浮窗需要允许「悬浮窗（显示在其他应用上面）」，粘贴键盘需在系统输入法列表里启用。**折记**：打开应用，知道启用日期时可手动填写，记录时按需允许发送通知；开机后检查默认关闭，需要留存副本时可主动导出。
4. 更新时直接覆盖安装新版本。如果系统提示签名冲突，请先反馈，不要卸载或清数据。

## 已知限制

- 桌面最小占格、后台轮播、通知样式和悬浮显示受系统限制。后台恢复仍在改进，不能保证一直运行。若拾光相框组件漏更新，可关闭「按需刷新」。
- 实时续航依赖设备提供的电池数据。估算不是承诺，充电目标只用于预测，不会控制手机停止充电。切换模板语言不会翻译你保存的自定义文字。
- 持续亮灯和高频采样可能增加耗电。按需开启，耗电情况以个人感受为准。
- 英文界面已做检查，不同机型的英文排版、后台表现和耗电还需要更多反馈。余量查询目前仅中文界面。拾光相框的桌面组件、壁纸与屏幕呼吸的灯效会随机型和系统版本有所不同，欢迎反馈。
- 留剪只记录文字（单条最多约 10 万字），不收图片或文件；安装前已经复制过的内容无法追回，过快连续复制也可能漏记。自动记录需要 Shizuku，设备重启、Shizuku 重启或被系统清理后需重新开启。
- 留剪不阻止截图、不过滤验证码 / 密码等文本、锁屏时也能记录和查看，粘贴键盘在任何输入框都会显示历史。复制敏感信息前请先停止记录，也可以清空历史。
- 折记记录的是系统识别的屏幕时长，不是硬件面板实际点亮的时长；不支持识别的状态显示为未知。已验证可启动，系统可能中断后台记录，不能保证持续记录或不同机型的准确性。
- 界面示意图使用示例数据，不是实机截图；更新后界面可能变化。
- 余量查询不是 OpenAI 或 DeepSeek 官方应用，额度与余额来自官方服务，不是官方账单，也不代表聊天消息数。系统可能影响实况通知、后台刷新与悬浮显示。查询失败或断网时，悬浮窗与左上角保留上一次成功结果并继续按本地时间倒计时，不推算新的额度百分比。

## 下载与升级

安装包统一从官网或 GitHub Releases 下载，两边是同一份文件。更新时直接覆盖安装新版本，遇到签名冲突请先反馈，不要卸载或清数据；旧版本保留在 Releases 历史里。

[当前版本登记表](docs/releases.json)

## 还在继续做

当前公开维护的是九款应用。接下来会继续打磨操作体验：少用长按，把常用操作放到看得见的按钮上，并逐步适配更多折叠屏机型与使用场景。其他方向仍在开发中，未公开，也不作承诺。

| 应用 | 状态 |
| --- | --- |
| 拾光相框 2.1 | 已发布（shiguang-2.1） |
| 实时续航 2.2 | 已发布（xuke-2.2） |
| 余量查询 2.6 | 已发布（中文界面，pulse-2.6） |
| 屏幕呼吸 2.2 | 已发布，含敏感应用避让（breath-2.2） |
| 留剪 2.6 | 已发布，自动记录可选 Shizuku（liujian-2.6） |
| 内外屏联动 2.6 | 已发布，双屏展示需要 Shizuku（neiwai-2.6） |
| 噜噜桌宠 2.1 | 已发布 |
| 折记 2.13 | 已发布，本地屏幕时长记录（foldlog-2.13） |
| 任意门 2.2 | 已发布（portal-2.2） |

正在进行：操作体验继续打磨（少用长按）、改进后的操作方式逐个应用到九款应用、适配更多折叠屏机型与使用场景、细节逐步改进。

[查看完整路线图](https://513131lss.github.io/Chimera-Apps/roadmap.html) · [讨论区](https://github.com/513131lss/Chimera-Apps/discussions)

## 一起试试

最想知道这几件事：拾光相框 2.1 的画框与组件在新界面里是否顺手，取景对吗？实时续航在充电时读数正常吗？屏幕呼吸 2.2 的边缘灯、校准和敏感应用避让正常吗？余量查询在不同机型和后台限制下刷新、显示正常吗？留剪 2.6 的历史、悬浮窗和粘贴键盘在真机上顺手吗？折记能否识别你的设备屏幕状态，记录恢复是否符合预期？

欢迎在 [Issues](https://github.com/513131lss/Chimera-Apps/issues) 留下机型、系统版本、App 版本、复现步骤。也可以在 [Discussions](https://github.com/513131lss/Chimera-Apps/discussions) 聊聊想法。**这些区域公开可见，请勿上传个人照片、通知正文、账号、密钥、个人历史导出文件或完整日志。**

本仓库用于发布安装包、文档与收集反馈，不包含应用源码。免费使用不等于开源授权，分享时请优先转发本仓库或官网。第三方内容权利归各自权利人所有。
