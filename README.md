# Sola Apps · 给折叠屏做的 Android 小工具

[官网下载](https://513131lss.github.io/Sola-Apps/) · **简体中文** · [English](README.en.md)　｜　[下载 APK / Download](https://github.com/513131lss/Sola-Apps/releases/tag/preview-02) · [权限与隐私](PRIVACY.md) · [反馈体验](https://github.com/513131lss/Sola-Apps/issues/new/choose)

> Three Android apps I built for my OPPO Find N6: photo widgets, battery time estimates and edge lighting. Free to try, no root or Shizuku required. [English guide →](README.en.md)

换了 OPPO Find N6 之后，我想让桌面上的两个相框各放各的照片，想知道照现在的用法还能撑多久，也想让内外屏亮起不同颜色的呼吸灯。于是我用 AI 辅助开发了这三个小工具。

**三款都能单独安装，免费试用，全部功能无需 Root 或 Shizuku。** 新版界面随系统语言显示中文或英文。如果你也喜欢折腾手机，欢迎挑一款试试，告诉我在你的手机上用起来怎么样。

## 选一款试试 · Preview 02

| 应用 | 这次可以试什么 | 安装包 | 最低系统¹ |
| --- | --- | --- | --- |
| 拾光 | 在桌面放两个相框，分别选照片、拖动取景、设置轮播间隔 | [Shiguang-1.11.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Shiguang-1.11.apk) | Android 9 |
| 续刻 | 看当前负载下的剩余使用时间；插上电，切换为到达目标电量的估算 | [Xuke-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Xuke-1.5.apk) | Android 9 |
| 呼吸 | 自选屏幕边缘光效，分别调整内外屏的颜色、圆角和触发事件 | [Breath-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Breath-1.5.apk) | Android 12 |

¹ 最低系统取自安装包声明，不代表每台设备都测试过。主要开发环境是 OPPO Find N6 / ColorOS 17，其他折叠屏和直板机的反馈都欢迎。

| 拾光 | 续刻 | 呼吸 |
|:---:|:---:|:---:|
| ![拾光预览](images/shiguang.jpg) | ![续刻预览](images/xuke.jpg) | ![呼吸预览](images/breath.jpg) |

旧版图片依照源码布局模拟，照片、时间和读数为示例，不是实机截图或性能测试结果。

## 第一次用

1. 进入 [测试版下载页](https://github.com/513131lss/Sola-Apps/releases/tag/preview-02)，展开 **Assets**，选表格中的 `.apk`。GitHub 自动生成的 Source code 压缩包不是安装包。
2. 核对安装包名称与发布页的 SHA-256。确认来源可信后再安装。若系统要求，只给本次下载所用应用开启安装权限，装完可关闭。不要跳过安全警告。
3. **拾光**：先加照片，再长按桌面空白处添加拾光组件。**续刻**：打开后等几次采样，负载突变时给估算一点时间。**呼吸**：先用应用内预览，满意后再按需授权并启动服务。
4. 更新时选择相同签名的新版本覆盖安装。遇到签名冲突请先反馈，不要直接卸载或清数据。

## 已知限制

- 桌面最小占格、后台轮播、通知样式和悬浮显示受系统限制。新版后台恢复逻辑仍在验证，不能保证常驻。
- 续刻依赖设备提供的电池数据。估算不是承诺，充电目标仅用于预测，不会控制手机停止充电。
- 持续亮灯和高频采样可能增加耗电。按需开启，耗电情况以个人感受为准。

## 一起试试

最想知道三件事：换一台手机，拾光的照片会不会被裁掉？续刻在充电时读数正常吗？呼吸能不能贴合你手机的圆角？

欢迎在 [Issues](https://github.com/513131lss/Sola-Apps/issues) 留下机型、系统版本、App 版本、复现步骤。**这是公开区域，请勿上传个人照片、通知正文、账号或完整日志。**

本仓库用于发布测试安装包、文档与收集反馈，不包含应用源码。免费个人试用不等于开源授权，分享时请优先转发本仓库链接。第三方内容权利归各自权利人所有。
