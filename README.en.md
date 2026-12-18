<p align="center"><img src="docs/assets/banner-m3.jpg" alt="Sola Design · Material 3 — Xuke 2.0 · Pulse 2.0" width="100%"></p>

# Sola Apps · Android tools for foldables

**English** · [简体中文](README.md)　｜　[Website](https://513131lss.github.io/Sola-Apps/en/) · [Safety & privacy](https://513131lss.github.io/Sola-Apps/en/trust.html) · [Changelog](https://513131lss.github.io/Sola-Apps/en/updates.html) · [Roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Feedback](https://github.com/513131lss/Sola-Apps/issues/new/choose)

I wanted two photo frames on my home screen that could show different albums. I also wanted to know how long my battery would last if I kept using my phone the same way, and to give the cover screen and inner display different lighting effects. So I built three small apps for my OPPO Find N6 with help from AI. Later I added 余量 (Pulse) to keep Codex quotas and DeepSeek balance in one place; its page is Chinese-only for now.

**All four install independently, are free to try, and need no root or Shizuku.** Downloads are grouped by interface: **Xuke 2.0 and Pulse 2.0** use the new Material 3 design; **Shiguang 1.11 and Breath 1.6** keep the classic interface while their redesign is in progress.

## Material 3 · 2.0 redesign

Our redesign draws on Google Material 3 and Android adaptive layouts. Look for the same controls in familiar places: bottom navigation on narrow windows, a side rail and two panes when space allows, and previews next to their controls in Studio. Each app still installs and runs on its own.

| 2.0 app | What to try | Download | Minimum OS¹ |
| --- | --- | --- | --- |
| **Xuke 2.0** 续刻 · Battery monitor | Lime marks time remaining; plug in and it turns teal to estimate time to your charge target. Narrow windows lead with the estimate; unfold to see the current curve on the same page. | [Xuke-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/Xuke-2.0.apk) | Android 9 |
| **Pulse 2.0** 余量 · Codex quota & DeepSeek balance | Two equal account cards, per-account history, five display surfaces and dynamic color. Chinese UI only for now. | [Pulse-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/Pulse-2.0.apk) | Android 9 |

[Xuke details](https://513131lss.github.io/Sola-Apps/en/apps/xuke.html)　·　[Pulse docs (中文)](https://513131lss.github.io/Sola-Apps/apps/pulse.html)　·　[Xuke 2.0 release notes](https://github.com/513131lss/Sola-Apps/releases/tag/preview-03)　·　[Pulse 2.0 release notes](https://github.com/513131lss/Sola-Apps/releases/tag/pulse-2.0)

| Xuke 2.0 | Pulse 2.0 |
|:---:|:---:|
| ![Xuke 2.0 wide layout, sample readings](docs/assets/xuke20-wide.jpg) | ![Pulse 2.0 wide layout, sample readings](docs/assets/pulse20-wide.jpg) |

Xuke 2.0 and Pulse 2.0 use native views rendered offscreen. Readings are examples, not device screenshots or benchmarks. See each app’s page for more previews.

Checksums: [Xuke 2.0 (preview-03)](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/SHA256SUMS.txt)　·　[Pulse 2.0 (pulse-2.0)](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/SHA256SUMS.txt). Each app ships under its own release tag.

## Classic versions · Shiguang & Breath

Shiguang and Breath are being adapted to the same Material 3 design. Until that is ready, their current preview releases remain available. Breath 1.6 adds sensitive-app avoidance without changing the existing lighting controls.

| App | What to try | Download | Minimum OS¹ |
| --- | --- | --- | --- |
| **Shiguang 1.11** 拾光 · Photo widgets | Set a different album, crop, tap actions and slideshow interval for each home screen widget. | [Shiguang-1.11.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Shiguang-1.11.apk) | Android 9 |
| **Breath 1.6** 呼吸 · Edge lighting | Eight effects, per-screen tuning, and optional automatic avoidance of Google and other sensitive apps. | [Breath-1.6.apk](https://github.com/513131lss/Sola-Apps/releases/download/breath-1.6/Breath-1.6.apk) | Android 12 |

[Shiguang details](https://513131lss.github.io/Sola-Apps/en/apps/shiguang.html)　·　[Breath details](https://513131lss.github.io/Sola-Apps/en/apps/breath.html)　·　[Shiguang checksums](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/SHA256SUMS.txt)　·　[Breath 1.6 checksums](https://github.com/513131lss/Sola-Apps/releases/download/breath-1.6/SHA256SUMS.txt)　·　[Release notes](https://github.com/513131lss/Sola-Apps/releases/tag/breath-1.6)

> Breath 1.6 removes its overlay when a protected app is detected. Automatic detection uses optional usage access, can be delayed, and is not yet verified on all sensitive screens. Pause manually before sensitive actions if needed.

| Shiguang 1.11 | Breath 1.6 |
|:---:|:---:|
| ![Photo frame editor](images/shiguang.jpg) | ![Edge lighting controls](images/breath.jpg) |

Shiguang and Breath illustrations show the classic interfaces (the Breath illustration predates the new 1.6 avoidance settings). Times, colors and readings are examples, not device screenshots or benchmarks.

¹ Minimum versions come from the APK manifests, not a list of tested devices. I develop mainly on the OPPO Find N6 running ColorOS 17. Reports from other foldables and regular Android phones are welcome.

## Network use and permissions

| Current package | INTERNET permission | Account | Price |
| --- | --- | --- | --- |
| Shiguang 1.11 · `studio.sola.frame` | No | None | Free |
| Xuke 2.0 · `studio.sola.xuke` | No | None | Free |
| Breath 1.6 · `studio.sola.breath` | No | None | Free |
| Pulse 2.0 · `studio.sola.pulse` | Yes (official endpoints only) | Optional (Codex / DeepSeek) | Free |

Checked against each published APK’s AndroidManifest. Shiguang, Xuke and Breath declare no network permission. Pulse connects only to official OpenAI / ChatGPT and DeepSeek endpoints for accounts you connect yourself; credentials are encrypted with Android Keystore on your device and never pass through a Sola server. Android, photo pickers, browsers and GitHub can access the network separately. No ad SDKs or analytics.

- [Safety and privacy details](https://513131lss.github.io/Sola-Apps/en/trust.html)
- [Verify an APK in your browser](https://513131lss.github.io/Sola-Apps/en/trust.html#verify). Web Crypto calculates the hash locally; the file is not uploaded.
- [Full privacy notice](PRIVACY.en.md) · [中文](PRIVACY.md)
- Breath 1.6 optionally uses Android usage access to detect visible apps locally. It does not save usage history or read page content. Grant permissions only when you use a feature. Stop services in the app or revoke overlay, notification access and other permissions in Android settings. Read what sensitive permissions do before allowing them.

## First run

1. Download from the links above or the [website](https://513131lss.github.io/Sola-Apps/en/). Install only the apps you want. Expand **Assets** on a Release; GitHub’s **Source code** archives are not installers.
2. Compare the file’s SHA-256 with the checksum from the corresponding release. Only install files you trust. If needed, allow installation from your browser temporarily, then turn it off. Don’t bypass safety warnings.
3. **Shiguang:** tap **Add photos**, then add a Shiguang widget from your launcher. **Xuke:** give it a few samples to calculate an estimate. **Breath:** try the in-app preview first, then start the service. Open **Sensitive apps → Enable usage access** for automatic avoidance. Until granted, global effects are paused by default; you can disable auto avoidance and pause manually instead. **Pulse:** connect Codex or DeepSeek and enable only the display surfaces you need.
4. Install updates over the existing app. If Android reports a signature mismatch, report it before uninstalling or clearing data.

## Compatibility and limits

- Your launcher and OS can limit widget sizes, slideshow updates, notifications and overlays. Background recovery is still being tested. Turn off on-demand refresh for Shiguang if widgets miss updates.
- Xuke uses battery readings supplied by Android. An estimate is not a guarantee. A charge target only changes the prediction and **does not stop charging**. Custom template text is preserved when you change languages.
- Continuous lighting and frequent sampling can use more power. Battery impact varies by device and usage.
- English layouts passed offline regression checks. Real-device typography, background behavior and battery use still need testing.
- Pulse is not an official OpenAI or DeepSeek app. Quotas and balance come from official endpoints, are not official billing statements, and do not represent chat message counts. Its UI is Chinese-only for now.

## One maintained version per app

Personal use and public releases share the same signed APK and version line. The website and GitHub point to the same packages. Older releases remain available as history, not separately maintained editions.

[Current release registry (JSON)](docs/releases.json)

## Still making things

Current releases focus on Shiguang, Xuke, Breath and Pulse. Other ideas in the series are in development or exploration at different stages, with no promised release dates.

| Direction | Status |
| --- | --- |
| Xuke 2.0 | Material 3 · Preview 03 |
| Shiguang 1.11 | Preview 02 · Redesign in progress |
| Breath 1.6 | Sensitive-app avoidance · Redesign in progress |
| Pulse 余量 | Material 3 · 2.0 available (Chinese UI) |
| Duet, Lulu, FoldLog, Prism, Liujian | Planned, unreleased |
| Lingjing, Suijing, Fuyu, Maibo, Beimian, Lulu Universe, Local AI | Exploring, may change |

[Full roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Discussions](https://github.com/513131lss/Sola-Apps/discussions)

## Tell me how it works on your phone

Does the photo crop look right? Does Xuke detect charging correctly? Does the light follow your display’s corners? [Open an issue](https://github.com/513131lss/Sola-Apps/issues/new/choose) with your device, OS, app version and steps to reproduce. You can also share ideas in [Discussions](https://github.com/513131lss/Sola-Apps/discussions). **These areas are public. Do not post private photos, notification text, accounts, keys or full logs.**

This repository distributes APKs and documentation and collects feedback. It does not contain the app source code. Free personal use does not grant an open-source license. Please share the [project page](https://github.com/513131lss/Sola-Apps) or website instead of rehosting files. Third-party materials belong to their respective owners.
