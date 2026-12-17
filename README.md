<p align="center"><img src="docs/assets/banner.jpg" alt="Sola Apps — Make Android yours." width="100%"></p>

# Sola Apps · 给折叠屏做的 Android 小工具

**简体中文** · [English](README.en.md)　｜　[官网](https://513131lss.github.io/Sola-Apps/) · [安全与隐私](https://513131lss.github.io/Sola-Apps/trust.html) · [更新记录](https://513131lss.github.io/Sola-Apps/updates.html) · [开发路线图](https://513131lss.github.io/Sola-Apps/roadmap.html) · [反馈](https://github.com/513131lss/Sola-Apps/issues/new/choose)

换了 OPPO Find N6 之后，我想让桌面上的相框各放各的照片，想知道照现在的用法还能撑多久，也想让内外屏亮起不同颜色的呼吸灯。于是我用 AI 辅助开发了这三个小工具。

**三款都能单独安装，免费试用，无需 Root 或 Shizuku。** 新版界面随系统语言显示中文或英文。如果你也喜欢折腾手机，欢迎挑一款试试。

## 选一款试试 · Preview 02

| 应用 | 这次可以试什么 | 安装包 | 最低系统¹ |
| --- | --- | --- | --- |
| **拾光** Shiguang · 桌面相框 | 在桌面放两个相框，分别选照片、拖动取景、设置轮播间隔和点按动作。 | [Shiguang-1.11.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Shiguang-1.11.apk) | Android 9 |
| **续刻** Xuke · 充放电估时 | 看当前负载下的剩余使用时间；插上电，切换为到达目标电量的估算。 | [Xuke-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Xuke-1.5.apk) | Android 9 |
| **呼吸** Breath · 屏幕边缘灯 | 八种光效，分别调整内外屏的颜色、圆角、细节和触发事件。 | [Breath-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Breath-1.5.apk) | Android 12 |

[📖 拾光详情](https://513131lss.github.io/Sola-Apps/apps/shiguang.html)　·　[📖 续刻详情](https://513131lss.github.io/Sola-Apps/apps/xuke.html)　·　[📖 呼吸详情](https://513131lss.github.io/Sola-Apps/apps/breath.html)　·　[校验文件 SHA256SUMS.txt](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/SHA256SUMS.txt)

¹ 最低系统取自安装包声明，不代表每台设备都测试过。主要开发环境是 OPPO Find N6 / ColorOS 17，其他折叠屏和直板机的反馈都欢迎。

| 拾光 | 续刻 | 呼吸 |
|:---:|:---:|:---:|
| ![拾光预览](images/shiguang.jpg) | ![续刻预览](images/xuke.jpg) | ![呼吸预览](images/breath.jpg) |

旧版图片依照较早源码布局模拟，照片、时间和读数为示例，不是实机截图或性能测试结果。最新说明与界面预览见官网详情页。

## 默认不联网，权限自己决定

| 当前发布包 | INTERNET 权限 | 账号 | 费用 |
| --- | --- | --- | --- |
| 拾光 1.11 · `studio.sola.frame` | 无 | 无 | 免费 |
| 续刻 1.5 · `studio.sola.xuke` | 无 | 无 | 免费 |
| 呼吸 1.5 · `studio.sola.breath` | 无 | 无 | 免费 |

以上按公开 APK 的 AndroidManifest 核对。系统、照片选择器、浏览器和 GitHub 自身联网不属于这些 App 的权限。数据在设备本地处理，不含广告 SDK 或使用统计。

- [安全与隐私详情](https://513131lss.github.io/Sola-Apps/trust.html)
- [用浏览器本地校验 APK](https://513131lss.github.io/Sola-Apps/trust.html#verify)：哈希在浏览器中用 Web Crypto 计算，文件不会上传。
- [完整隐私说明（中文）](PRIVACY.md) · [English](PRIVACY.en.md)
- 权限按需授予，可在应用内停止服务，或在系统设置撤销悬浮窗、通知使用权等授权。使用敏感权限前请先读说明，不要为了试用而盲目全部允许。

## 第一次用

1. 从上方链接或[官网](https://513131lss.github.io/Sola-Apps/)下载 APK。只装需要的应用，展开 Release 的 **Assets**；GitHub 自动生成的 Source code 压缩包不是安装包。
2. 核对文件名称与 SHA-256。确认来源可信后再安装。若系统要求，只给本次下载所用应用开启安装权限，装完可关闭。不要跳过安全警告。
3. **拾光**：点 **Add photos / 添加照片**，再长按桌面空白处添加拾光组件。**续刻**：打开后等几次采样，负载突变时给估算一点时间。**呼吸**：先用应用内预览，满意后再按需授权并启动服务。
4. 更新时选择相同签名的新版本覆盖安装。遇到签名冲突请先反馈，不要直接卸载或清数据。

## 已知限制

- 桌面最小占格、后台轮播、通知样式和悬浮显示受系统限制。后台恢复逻辑仍在验证，不能保证常驻。若拾光组件漏更新，可关闭“按需刷新”。
- 续刻依赖设备提供的电池数据。估算不是承诺，充电目标仅用于预测，不会控制手机停止充电。切换模板语言不会翻译你保存的自定义文字。
- 持续亮灯和高频采样可能增加耗电。按需开启，耗电情况以个人感受为准。
- 英文界面已做离线回归，不同机型的英文排版、后台行为和实际耗电仍待实测。

## 还在继续做

当前公开维护的重点是拾光、续刻和呼吸。其他同系列想法还在开发或探索，完成度不同，暂无发布日期。技术细节和未完成功能不在这里承诺。

| 方向 | 状态 |
| --- | --- |
| 拾光 · 续刻 · 呼吸 | ✅ 已发布 Preview 02 |
| 双映、噜噜、余量、折记、折光、留剪 | 计划中，尚未公开 |
| 灵境、随境、浮屿、脉搏、背面、噜噜宇宙、本地 AI | 探索中，可能有变化 |

[查看完整路线图](https://513131lss.github.io/Sola-Apps/roadmap.html) · [讨论区](https://github.com/513131lss/Sola-Apps/discussions)

## 一起试试

最想知道三件事：换一台手机，拾光的照片取景对吗？续刻在充电时读数正常吗？呼吸能不能贴合你手机的圆角？

欢迎在 [Issues](https://github.com/513131lss/Sola-Apps/issues) 留下机型、系统版本、App 版本、复现步骤。也可以在 [Discussions](https://github.com/513131lss/Sola-Apps/discussions) 聊聊想法。**这些区域公开可见，请勿上传个人照片、通知正文、账号、密钥或完整日志。**

本仓库用于发布安装包、文档与收集反馈，不包含应用源码。免费个人试用不等于开源授权，分享时请优先转发本仓库或官网。第三方内容权利归各自权利人所有。
