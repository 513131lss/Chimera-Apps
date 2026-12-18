<p align="center"><img src="docs/assets/banner-m3.jpg" alt="Sola Design · Material 3 — Shiguang 2.0, Xuke 2.0, Pulse 2.0, Breath 2.0" width="100%"></p>

# Sola Apps · Android tools for foldables

**English** · [简体中文](README.md)　｜　[Website](https://513131lss.github.io/Sola-Apps/en/) · [Safety & privacy](https://513131lss.github.io/Sola-Apps/en/trust.html) · [Changelog](https://513131lss.github.io/Sola-Apps/en/updates.html) · [Roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Feedback](https://github.com/513131lss/Sola-Apps/issues/new/choose)

I wanted two photo frames on my home screen that could show different albums. I also wanted to know how long my battery would last if I kept using my phone the same way, and to give the cover screen and inner display different lighting effects. Later I added 余量查询 (Pulse) to keep Codex quotas and DeepSeek balance in one place. All four tools now share one Material 3 design language.

**All four install independently, are free to try, and need no root or Shizuku.** Shiguang, Xuke, Pulse and Breath are all at **2.0**: a four-tab Material 3 interface with bottom navigation on narrow screens, a side rail and two panes on wide ones, plus light, dark, OLED black and Android 12+ dynamic color.

## Material 3 · 2.0 design

Our redesign draws on Google Material 3 and Android adaptive layouts. Look for the same controls in familiar places, while each app keeps its own content. Every app still installs and runs independently, with no extra manager app.

| 2.0 app | What to try | Download | Minimum OS¹ |
| --- | --- | --- | --- |
| **Shiguang 2.0** 拾光相框 · Photo widgets | Overview, Frames, Studio and Settings tabs; multiple frames, per-photo crop, slideshows, tap zones and Duet manual sync, with photos kept on device. | [Shiguang-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/shiguang-2.0/Shiguang-2.0.apk) | Android 9 |
| **Xuke 2.0** 实时续航 · Battery monitor | Lime marks time remaining; plug in and it turns teal to estimate time to your charge target. Narrow windows lead with the estimate; unfold to see the current curve on the same page. | [Xuke-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/Xuke-2.0.apk) | Android 9 |
| **Pulse 2.0** 余量查询 · Codex quota & DeepSeek balance | Two equal account cards, per-account history, five display surfaces and dynamic color. Chinese UI only for now. | [Pulse-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/Pulse-2.0.apk) | Android 9 |
| **Breath 2.0** 屏幕呼吸 · Edge lighting | Eight effects and separate display plans; keeps the 1.6 sensitive-app guard and manual pause in the new four-tab layout. | [Breath-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/breath-2.0/Breath-2.0.apk) | Android 12 |

[Shiguang details](https://513131lss.github.io/Sola-Apps/en/apps/shiguang.html)　·　[Xuke details](https://513131lss.github.io/Sola-Apps/en/apps/xuke.html)　·　[Pulse docs (中文)](https://513131lss.github.io/Sola-Apps/apps/pulse.html)　·　[Breath details](https://513131lss.github.io/Sola-Apps/en/apps/breath.html)

Release notes: [Shiguang 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/shiguang-2.0)　·　[Xuke 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/preview-03)　·　[Pulse 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/pulse-2.0)　·　[Breath 2.0](https://github.com/513131lss/Sola-Apps/releases/tag/breath-2.0)

| Shiguang 2.0 · Overview | Xuke 2.0 · Overview | Pulse 2.0 · Overview | Breath 2.0 · Overview |
|:---:|:---:|:---:|:---:|
| ![Shiguang 2.0 wide native layout, sample photo](docs/assets/shiguang20-wide.jpg) | ![Xuke 2.0 wide native layout, sample readings](docs/assets/xuke20-wide.jpg) | ![Pulse 2.0 wide native layout, sample readings](docs/assets/pulse20-wide.jpg) | ![Breath 2.0 wide native layout, sample glow](docs/assets/breath20-wide.jpg) |
| **Shiguang 2.0 · Frames** | **Xuke 2.0 · Battery** | **Pulse 2.0 · Studio** | **Breath 2.0 · Effects** |
| ![Shiguang 2.0 Frames](docs/assets/shiguang20-frames.jpg) | ![Xuke 2.0 Battery](docs/assets/xuke20-battery.jpg) | ![Pulse 2.0 Studio](docs/assets/pulse20-studio.jpg) | ![Breath 2.0 Effects](docs/assets/breath20-studio.jpg) |

All four use native views rendered offscreen; the mountain photo, numbers and glows are samples, not device screenshots or benchmarks. See each app’s page for more previews.

Checksums: [Shiguang 2.0](https://github.com/513131lss/Sola-Apps/releases/download/shiguang-2.0/SHA256SUMS.txt)　·　[Xuke 2.0](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/SHA256SUMS.txt)　·　[Pulse 2.0](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/SHA256SUMS.txt)　·　[Breath 2.0](https://github.com/513131lss/Sola-Apps/releases/download/breath-2.0/SHA256SUMS.txt). Each app ships under its own release tag.

¹ Minimum versions come from the APK manifests, not a list of tested devices. I develop mainly on the OPPO Find N6 running ColorOS 17. Reports from other foldables and regular Android phones are welcome.

## Network use and permissions

| Current package | INTERNET permission | Account | Price |
| --- | --- | --- | --- |
| Shiguang 2.0 · `studio.sola.frame` | No | None | Free |
| Xuke 2.0 · `studio.sola.xuke` | No | None | Free |
| Breath 2.0 · `studio.sola.breath` | No | None | Free |
| Pulse 2.0 · `studio.sola.pulse` | Yes (official endpoints only) | Optional (Codex / DeepSeek) | Free |

Checked against each published APK’s AndroidManifest. Shiguang, Xuke and Breath declare no network permission. Pulse connects only to official OpenAI / ChatGPT and DeepSeek endpoints for accounts you connect yourself; credentials are encrypted with Android Keystore on your device and never pass through a Sola server. Android, photo pickers, browsers and GitHub can access the network separately. No ad SDKs or analytics.

- [Safety and privacy details](https://513131lss.github.io/Sola-Apps/en/trust.html)
- [Verify an APK in your browser](https://513131lss.github.io/Sola-Apps/en/trust.html#verify). Web Crypto calculates the hash locally; the file is not uploaded.
- [Full privacy notice](PRIVACY.en.md) · [中文](PRIVACY.md)
- Breath 2.0 keeps the optional usage access added in 1.6 to detect visible apps locally. It does not save usage history or read page content. Grant permissions only when you use a feature. Stop services in the app or revoke overlay, notification access and other permissions in Android settings. Read what sensitive permissions do before allowing them.

## First run

1. Download from the links above or the [website](https://513131lss.github.io/Sola-Apps/en/). Install only the apps you want. Expand **Assets** on a Release; GitHub’s **Source code** archives are not installers.
2. Compare the file’s SHA-256 with the checksum from the corresponding release. Only install files you trust. If needed, allow installation from your browser temporarily, then turn it off. Don’t bypass safety warnings.
3. **Shiguang:** tap **Add photos** in Overview, then add a Shiguang widget from your launcher; Frames, Studio and Settings are in the other tabs. **Xuke:** give it a few samples to calculate an estimate. **Breath:** check the live preview in Overview, then start the service; Effects, Rules and Settings are in the other tabs. Open **Sensitive apps → Enable usage access** for automatic avoidance. Until granted, global effects are paused by default; you can disable auto avoidance and pause manually instead. **Pulse:** connect Codex or DeepSeek and enable only the display surfaces you need.
4. Install updates over the existing app. If Android reports a signature mismatch, report it before uninstalling or clearing data.

## Compatibility and limits

- Your launcher and OS can limit widget sizes, slideshow updates, notifications and overlays. Background recovery is still being tested. Turn off on-demand refresh for Shiguang if widgets miss updates.
- Xuke uses battery readings supplied by Android. An estimate is not a guarantee. A charge target only changes the prediction and **does not stop charging**. Custom template text is preserved when you change languages.
- Continuous lighting and frequent sampling can use more power. Battery impact varies by device and usage.
- English layouts passed offline regression checks. Real-device typography, background behavior and battery use still need testing. Shiguang 2.0 and Breath 2.0 passed offscreen layout and logic tests; in-place updates, widgets, wallpaper and real lighting still need device testing.
- Pulse is not an official OpenAI or DeepSeek app. Quotas and balance come from official endpoints, are not official billing statements, and do not represent chat message counts. Its UI is Chinese-only for now.

## One maintained version per app

Personal use and public releases share the same signed APK and version line. The website and GitHub point to the same packages. Older releases remain available as history, not separately maintained editions.

[Current release registry (JSON)](docs/releases.json)

## Still making things

Current public maintenance focuses on the four 2.0 apps. Among the other ideas, Duet, Lulu, FoldLog, Prism, Liujian and Flow have working internal test builds but are not publicly released; the rest are still being explored. Internal builds are not distributed in this repository and no release dates are promised.

| Direction | Status |
| --- | --- |
| Shiguang 2.0 | Material 3 · Released (shiguang-2.0) |
| Xuke 2.0 | Material 3 · Released (preview-03) |
| Breath 2.0 | Material 3 · with sensitive-app avoidance (breath-2.0) |
| Pulse 2.0 | Material 3 · Released (Chinese UI, pulse-2.0) |
| Duet | Internal test build · not public (dual-screen photos & cover clock) |
| Lulu | Internal test build · not public (desktop pet & interactions) |
| FoldLog | Internal test build · not public (fold open/close log) |
| Prism | Internal test build · not public (foldable visuals) |
| Liujian | Internal test build · not public (clipboard history) |
| Flow | Internal test build · not public (lighter Douyin viewer) |
| Lingjing, Suijing, Fuyu, Maibo, Beimian, Lulu Universe | Exploring, may change |
| Local AI | Local experiment, not a standalone app |

[Full roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Discussions](https://github.com/513131lss/Sola-Apps/discussions)

## Tell me how it works on your phone

Does Shiguang 2.0 feel right for frames and widgets, and does the photo crop look correct? Does Xuke detect charging correctly? Do Breath 2.0’s lights, calibration and sensitive-app avoidance work on your device? [Open an issue](https://github.com/513131lss/Sola-Apps/issues/new/choose) with your device, OS, app version and steps to reproduce. You can also share ideas in [Discussions](https://github.com/513131lss/Sola-Apps/discussions). **These areas are public. Do not post private photos, notification text, accounts, keys or full logs.**

This repository distributes APKs and documentation and collects feedback. It does not contain the app source code. Free personal use does not grant an open-source license. Please share the [project page](https://github.com/513131lss/Sola-Apps) or website instead of rehosting files. Third-party materials belong to their respective owners.
