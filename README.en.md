<p align="center"><img src="docs/assets/banner.jpg" alt="Sola Apps — Make Android yours." width="100%"></p>

# Sola Apps · Android tools for foldables

**English** · [简体中文](README.md)　｜　[Website](https://513131lss.github.io/Sola-Apps/en/) · [Safety & privacy](https://513131lss.github.io/Sola-Apps/en/trust.html) · [Changelog](https://513131lss.github.io/Sola-Apps/en/updates.html) · [Roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Feedback](https://github.com/513131lss/Sola-Apps/issues/new/choose)

I wanted two photo frames on my home screen that could show different albums. I also wanted to know how long my battery would last if I kept using my phone the same way, and to give the cover screen and inner display different lighting effects. So I built three small apps for my OPPO Find N6 with help from AI. Later I added 余量 (Pulse) to keep Codex quotas and DeepSeek balance in one place; its page is Chinese-only for now.

**Try any one of them for free. No root or Shizuku required.** The apps work independently and follow the system language: Chinese for Chinese locales and English otherwise.

## Pick an app · Preview 02

| App | What to try | Download | Minimum OS¹ |
| --- | --- | --- | --- |
| **Shiguang** 拾光 · Photo widgets | Set a different album, crop, tap actions and slideshow interval for each home screen widget. | [Shiguang-1.11.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Shiguang-1.11.apk) | Android 9 |
| **Xuke** 续刻 · Battery monitor | Estimate how long your battery will last at your current usage rate. Plug in to see the estimated time to your target charge. | [Xuke-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Xuke-1.5.apk) | Android 9 |
| **Breath** 呼吸 · Edge lighting | Choose from eight effects and customize colors, corner radius, details and triggers for each display. | [Breath-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Breath-1.5.apk) | Android 12 |
| **Pulse** 余量 · Codex quota & DeepSeek balance | Codex usage windows and DeepSeek API balance in one dashboard, with per-account history and widgets. Chinese UI only for now. | [Pulse-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/Pulse-2.0.apk) | Android 9 |

[Shiguang details](https://513131lss.github.io/Sola-Apps/en/apps/shiguang.html)　·　[Xuke details](https://513131lss.github.io/Sola-Apps/en/apps/xuke.html)　·　[Breath details](https://513131lss.github.io/Sola-Apps/en/apps/breath.html)　·　[Pulse docs (中文)](https://513131lss.github.io/Sola-Apps/apps/pulse.html)　·　[Preview 02 checksums](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/SHA256SUMS.txt)　·　[Pulse 2.0 checksums](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/SHA256SUMS.txt)

¹ Minimum versions come from the APK manifests, not a list of tested devices. I develop mainly on the OPPO Find N6 running ColorOS 17. Reports from other foldables and regular Android phones are welcome.

| Shiguang | Xuke | Breath |
|:---:|:---:|:---:|
| ![Photo frame editor](images/shiguang.jpg) | ![Battery estimate and discharge curve](images/xuke.jpg) | ![Edge lighting controls](images/breath.jpg) |

These earlier illustrations follow source layouts from previous previews. Photos, times and readings are examples, not device screenshots or benchmarks. See the website for current notes.

## Network use and permissions

| Current package | INTERNET permission | Account | Price |
| --- | --- | --- | --- |
| Shiguang 1.11 · `studio.sola.frame` | No | None | Free |
| Xuke 1.5 · `studio.sola.xuke` | No | None | Free |
| Breath 1.5 · `studio.sola.breath` | No | None | Free |
| Pulse 2.0 · `studio.sola.pulse` | Yes (official endpoints only) | Optional (Codex / DeepSeek) | Free |

Checked against each published APK’s AndroidManifest. Shiguang, Xuke and Breath declare no network permission. Pulse connects only to official OpenAI / ChatGPT and DeepSeek endpoints for accounts you connect yourself; credentials are encrypted with Android Keystore on your device and never pass through a Sola server. Android, photo pickers, browsers and GitHub can access the network separately. No ad SDKs or analytics.

- [Safety and privacy details](https://513131lss.github.io/Sola-Apps/en/trust.html)
- [Verify an APK in your browser](https://513131lss.github.io/Sola-Apps/en/trust.html#verify). Web Crypto calculates the hash locally; the file is not uploaded.
- [Full privacy notice](PRIVACY.en.md) · [中文](PRIVACY.md)
- Grant permissions only when you use a feature. Stop services in the app or revoke overlay, notification access and other permissions in Android settings. Read what sensitive permissions do before allowing them.

## First run

1. Download from the links above or the [website](https://513131lss.github.io/Sola-Apps/en/). Install only the apps you want. Expand **Assets** on a Release; GitHub’s **Source code** archives are not installers.
2. Compare the file’s SHA-256 with [SHA256SUMS.txt](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/SHA256SUMS.txt). Only install files you trust. If needed, allow installation from your browser temporarily, then turn it off. Don’t bypass safety warnings.
3. **Shiguang:** tap **Add photos**, then add a Shiguang widget from your launcher. **Xuke:** give it a few samples to calculate an estimate. **Breath:** try the in-app preview first, then grant only the permissions you need to start the service.
4. Install updates over the existing app. If Android reports a signature mismatch, report it before uninstalling or clearing data.

## Compatibility and limits

- Your launcher and OS can limit widget sizes, slideshow updates, notifications and overlays. Background recovery is still being tested. Turn off on-demand refresh for Shiguang if widgets miss updates.
- Xuke uses battery readings supplied by Android. An estimate is not a guarantee. A charge target only changes the prediction and **does not stop charging**. Custom template text is preserved when you change languages.
- Continuous lighting and frequent sampling can use more power. Battery impact varies by device and usage.
- English layouts passed offline regression checks. Real-device typography, background behavior and battery use still need testing.
- Pulse is not an official OpenAI or DeepSeek app. Quotas and balance come from official endpoints, are not official billing statements, and do not represent chat message counts. Its UI is Chinese-only for now.

## Still making things

Current releases focus on Shiguang, Xuke and Breath. Other ideas in the series are in development or exploration at different stages, with no promised release dates.

| Direction | Status |
| --- | --- |
| Shiguang · Xuke · Breath | ✅ Available in Preview 02 |
| Pulse 余量 | ✅ Available in 2.0 (Chinese UI) |
| Duet, Lulu, FoldLog, Prism, Liujian | Planned, unreleased |
| Lingjing, Suijing, Fuyu, Maibo, Beimian, Lulu Universe, Local AI | Exploring, may change |

[Full roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Discussions](https://github.com/513131lss/Sola-Apps/discussions)

## Tell me how it works on your phone

Does the photo crop look right? Does Xuke detect charging correctly? Does the light follow your display’s corners? [Open an issue](https://github.com/513131lss/Sola-Apps/issues/new/choose) with your device, OS, app version and steps to reproduce. You can also share ideas in [Discussions](https://github.com/513131lss/Sola-Apps/discussions). **These areas are public. Do not post private photos, notification text, accounts, keys or full logs.**

This repository distributes APKs and documentation and collects feedback. It does not contain the app source code. Free personal use does not grant an open-source license. Please share the [project page](https://github.com/513131lss/Sola-Apps) or website instead of rehosting files. Third-party materials belong to their respective owners.
