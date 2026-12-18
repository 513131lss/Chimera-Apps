<p align="center"><img src="docs/assets/banner-m3.jpg" alt="Sola Design · Material 3 — 拾光相框 2.0、实时续航 2.0、余量查询 2.0、屏幕呼吸 2.0" width="100%"></p>

# Sola Apps · 给折叠屏做的 Android 小工具

**简体中文** · [English](README.en.md)　｜　[官网](https://513131lss.github.io/Sola-Apps/) · [安全与隐私](https://513131lss.github.io/Sola-Apps/trust.html) · [更新记录](https://513131lss.github.io/Sola-Apps/updates.html) · [开发路线图](https://513131lss.github.io/Sola-Apps/roadmap.html) · [反馈](https://github.com/513131lss/Sola-Apps/issues/new/choose)

换了 OPPO Find N6 之后，我想让桌面上的相框各放各的照片，想知道照现在的用法还能撑多久，也想让内外屏亮起不同颜色的呼吸灯。后来还想把 Codex 和 DeepSeek 的额度与余额放在一起看。于是我借助 AI 做了这四个小工具，并把它们统一到了同一套 Material 3 设计语言。

**四款都能单独安装，免费试用，无需 Root 或 Shizuku。** 拾光相框、实时续航、余量查询、屏幕呼吸均已更新到 **2.0**：四个 Tab 的 Material 3 新界面，窄屏底部导航、宽屏侧栏与双栏，支持浅色、深色、OLED 纯黑和 Android 12+ 系统动态取色。

## Material 3 · 2.0 新界面

参考 Google Material 3 与 Android 自适应布局，让不同应用把常用操作放在相同的位置，同时保留各自最重要的内容。每款应用仍独立安装、独立运行，不需要额外的管理软件。

| 2.0 应用 | 新版可以试什么 | 安装包 | 最低系统¹ |
| --- | --- | --- | --- |
| **拾光相框 2.0** Shiguang · 桌面相框 | 概览、画框、工坊、设置四个 Tab；多画框、逐张取景、轮播、分区点按与双映手动同步，照片只在本机。 | [Shiguang-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/shiguang-2.0/Shiguang-2.0.apk) | Android 9 |
| **实时续航 2.0** Xuke · 充放电估时 | 青柠绿标出剩余续航，插电后切换青蓝估时；窄屏先看时间，展开后在同一页对照电流曲线。 | [Xuke-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/Xuke-2.0.apk) | Android 9 |
| **余量查询 2.0** Pulse · 双账户额度与余额 | 双账户同级卡片、分账户历史、五区展示和动态取色；可只连接其中一个账户。 | [Pulse-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/Pulse-2.0.apk) | Android 9 |
| **屏幕呼吸 2.0** Breath · 屏幕边缘灯 | 八种光效与内外屏独立计划；保留 1.6 敏感应用避让与一键暂停，四 Tab 新界面。 | [Breath-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/breath-2.0/Breath-2.0.apk) | Android 12 |

[📖 拾光相框详情](https://513131lss.github.io/Sola-Apps/apps/shiguang.html)　·　[📖 实时续航详情](https://513131lss.github.io/Sola-Apps/apps/xuke.html)　·　[📖 余量查询详情](https://513131lss.github.io/Sola-Apps/apps/pulse.html)　·　[📖 屏幕呼吸详情](https://513131lss.github.io/Sola-Apps/apps/breath.html)

发布说明：[拾光相框 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/shiguang-2.0)　·　[实时续航 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/preview-03)　·　[余量查询 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/pulse-2.0)　·　[屏幕呼吸 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/breath-2.0)

| 拾光相框 2.0 · 概览 | 实时续航 2.0 · 概览 | 余量查询 2.0 · 概览 | 屏幕呼吸 2.0 · 概览 |
|:---:|:---:|:---:|:---:|
| ![拾光相框 2.0 宽屏原生界面，示例图](docs/assets/shiguang20-wide.jpg) | ![实时续航 2.0 宽屏原生界面，示例数据](docs/assets/xuke20-wide.jpg) | ![余量查询 2.0 宽屏原生界面，示例数据](docs/assets/pulse20-wide.jpg) | ![屏幕呼吸 2.0 宽屏原生界面，示例光效](docs/assets/breath20-wide.jpg) |
| **拾光相框 2.0 · 画框** | **实时续航 2.0 · 电池** | **余量查询 2.0 · 工坊** | **屏幕呼吸 2.0 · 光效** |
| ![拾光相框 2.0 画框页](docs/assets/shiguang20-frames.jpg) | ![实时续航 2.0 电池页](docs/assets/xuke20-battery.jpg) | ![余量查询 2.0 工坊页](docs/assets/pulse20-studio.jpg) | ![屏幕呼吸 2.0 光效页](docs/assets/breath20-studio.jpg) |

四款均为原生界面离屏渲染；拾光相框的山景、实时续航与余量查询的数值、屏幕呼吸的光效均为示例，不是实机截图或性能测试结果。更多预览见各自官网详情页。

校验文件：[拾光相框 2.0](https://github.com/513131lss/Sola-Apps/releases/download/shiguang-2.0/SHA256SUMS.txt)　·　[实时续航 2.0](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/SHA256SUMS.txt)　·　[余量查询 2.0](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/SHA256SUMS.txt)　·　[屏幕呼吸 2.0](https://github.com/513131lss/Sola-Apps/releases/download/breath-2.0/SHA256SUMS.txt)（四款分别发布在独立标签下）

¹ 最低系统取自安装包声明，不代表每台设备都测试过。主要开发环境是 OPPO Find N6 / ColorOS 17，其他折叠屏和直板机的反馈都欢迎。

## 联网与权限，写清楚给你看

| 当前发布包 | INTERNET 权限 | 账号 | 费用 |
| --- | --- | --- | --- |
| 拾光相框 2.0 · `studio.sola.frame` | 无 | 无 | 免费 |
| 实时续航 2.0 · `studio.sola.xuke` | 无 | 无 | 免费 |
| 屏幕呼吸 2.0 · `studio.sola.breath` | 无 | 无 | 免费 |
| 余量查询 2.0 · `studio.sola.pulse` | 是（仅查询官方接口） | 可选（Codex / DeepSeek） | 免费 |

以上按公开 APK 的 AndroidManifest 核对。拾光相框、实时续航、屏幕呼吸不声明网络权限；余量查询只连接你主动连接的 OpenAI / ChatGPT 与 DeepSeek 官方接口，凭据由本机 Keystore 加密保存，不经过自建服务器，不含广告 SDK 或使用统计。系统、照片选择器、浏览器和 GitHub 自身联网不属于这些 App 的权限。

- [安全与隐私详情](https://513131lss.github.io/Sola-Apps/trust.html)
- [用浏览器本地校验 APK](https://513131lss.github.io/Sola-Apps/trust.html#verify)：哈希在浏览器中用 Web Crypto 计算，文件不会上传。
- [完整隐私说明（中文）](PRIVACY.md) · [English](PRIVACY.en.md)
- 屏幕呼吸 2.0 保留 1.6 新增的可选使用情况访问，仅在本机判断应用可见状态，不保存使用历史或读取页面内容。权限按需授予，可在应用内停止服务，或在系统设置撤销悬浮窗、通知使用权等授权。使用敏感权限前请先读说明，不要为了试用而盲目全部允许。

## 第一次用

1. 从上方链接或[官网](https://513131lss.github.io/Sola-Apps/)下载 APK。只装需要的应用，展开 Release 的 **Assets**；GitHub 自动生成的 Source code 压缩包不是安装包。
2. 核对文件名称与 SHA-256。确认来源可信后再安装。若系统要求，只给本次下载所用应用开启安装权限，装完可关闭。不要跳过安全警告。
3. **拾光相框**：在概览点「添加照片」，再长按桌面空白处添加拾光相框组件；画框、工坊、设置可在底部或侧栏切换。**实时续航**：打开后等几次采样，负载突变时给估算一点时间。**屏幕呼吸**：先在概览看实时预览，满意后再按需授权并启动服务；光效、规则与设置分在另外三个 Tab。自动避让需在 **敏感应用避让 → 开启使用情况访问** 手动授权；默认未授权时暂停全局灯效，也可关闭自动模式改用手动暂停。**余量查询**：连接 Codex 或 DeepSeek 账户，先只开需要的通知、悬浮窗或桌面组件。
4. 更新时选择相同签名的新版本覆盖安装。遇到签名冲突请先反馈，不要直接卸载或清数据。

## 已知限制

- 桌面最小占格、后台轮播、通知样式和悬浮显示受系统限制。后台恢复逻辑仍在验证，不能保证常驻。若拾光相框组件漏更新，可关闭“按需刷新”。
- 实时续航依赖设备提供的电池数据。估算不是承诺，充电目标仅用于预测，不会控制手机停止充电。切换模板语言不会翻译你保存的自定义文字。
- 持续亮灯和高频采样可能增加耗电。按需开启，耗电情况以个人感受为准。
- 英文界面已做离线回归，不同机型的英文排版、后台行为和实际耗电仍待实测。余量查询目前仅中文界面。拾光相框 2.0 与屏幕呼吸 2.0 已通过离屏渲染与逻辑测试，真机覆盖升级、桌面组件、壁纸与灯效仍待实测。
- 余量查询不是 OpenAI 或 DeepSeek 官方应用，额度与余额来自官方接口，不是官方账单，也不代表聊天消息数。系统可能影响实时通知、灵动胶囊、后台刷新与悬浮显示。

## 每款应用只维护一个版本

个人使用与公开发布采用同一份签名 APK 和同一条版本线，官网与 GitHub 下载保持一致。旧发布保留作历史，不再分别维护个人版与公开版。

[当前版本登记表（JSON）](docs/releases.json)

## 还在继续做

当前公开维护的重点是四款 2.0。其他同系列应用中，双映、噜噜、折记、折光、留剪与轻映已经做出内测版，但尚未公开发布；其余方向仍在探索。内测版不在此仓库分发，也不承诺公开日期。

| 方向 | 状态 |
| --- | --- |
| 拾光相框 2.0 | Material 3 · 已发布（shiguang-2.0） |
| 实时续航 2.0 | Material 3 · 已发布（preview-03） |
| 屏幕呼吸 2.0 | Material 3 · 含敏感应用避让（breath-2.0） |
| 余量查询 2.0 | Material 3 · 已发布（中文界面，pulse-2.0） |
| 双映 Duet | 内测版已制作 · 尚未公开（双屏照片与外屏时钟） |
| 噜噜 Lulu | 内测版已制作 · 尚未公开（桌面宠物与互动） |
| 折记 FoldLog | 内测版已制作 · 尚未公开（折叠开合记录） |
| 折光 Prism | 内测版已制作 · 尚未公开（折叠屏视觉效果） |
| 留剪 Liujian | 内测版已制作 · 尚未公开（剪贴板历史） |
| 轻映 Flow | 内测版已制作 · 尚未公开（精简刷抖音） |
| 灵境、随境、浮屿、脉搏、背面、噜噜宇宙 | 探索中，可能有变化 |
| 本地 AI | 已有本机实验（非独立 App） |

[查看完整路线图](https://513131lss.github.io/Sola-Apps/roadmap.html) · [讨论区](https://github.com/513131lss/Sola-Apps/discussions)

## 一起试试

最想知道这几件事：拾光相框 2.0 的画框与组件在新界面里是否顺手，取景对吗？实时续航在充电时读数正常吗？屏幕呼吸 2.0 的边缘灯、校准和敏感应用避让正常吗？余量查询在不同机型和后台限制下刷新、显示正常吗？

欢迎在 [Issues](https://github.com/513131lss/Sola-Apps/issues) 留下机型、系统版本、App 版本、复现步骤。也可以在 [Discussions](https://github.com/513131lss/Sola-Apps/discussions) 聊聊想法。**这些区域公开可见，请勿上传个人照片、通知正文、账号、密钥或完整日志。**

本仓库用于发布安装包、文档与收集反馈，不包含应用源码。免费个人试用不等于开源授权，分享时请优先转发本仓库或官网。第三方内容权利归各自权利人所有。
