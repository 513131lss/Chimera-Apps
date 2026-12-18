<p align="center"><img src="docs/assets/banner.jpg" alt="Sola Apps — Make Android yours." width="100%"></p>

# Sola Apps · Android tools for foldables

**English** · [简体中文](README.md)　｜　[Website](https://513131lss.github.io/Sola-Apps/en/) · [Safety & privacy](https://513131lss.github.io/Sola-Apps/en/trust.html) · [Changelog](https://513131lss.github.io/Sola-Apps/en/updates.html) · [Roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Feedback](https://github.com/513131lss/Sola-Apps/issues/new/choose)

I wanted two photo frames on my home screen that could show different albums. I also wanted to know how long my battery would last if I kept using my phone the same way, and to give the cover screen and inner display different lighting effects. So I built three small apps for my OPPO Find N6 with help from AI. Later I added 余量 (Pulse) to keep Codex quotas and DeepSeek balance in one place; its page is Chinese-only for now.

**Try any one of them for free. No root or Shizuku required.** Each app runs independently. Shiguang, Xuke and Breath follow your system language (Chinese or English). Pulse currently has a Chinese UI.

## Xuke 2.0 · Material 3 for a folding screen

Check time left on the cover screen. Unfold to see the estimate beside the last five minutes of battery current. Plug in and the lime card turns teal, switching from time remaining to time until your charge target.

[Download Xuke 2.0](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/Xuke-2.0.apk) · [Release notes](https://github.com/513131lss/Sola-Apps/releases/tag/preview-03) · [Guide and previews](https://513131lss.github.io/Sola-Apps/en/apps/xuke.html) · [Checksum](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/SHA256SUMS.txt)

![Xuke 2.0: wide and compact layouts with sample readings](docs/assets/xuke20-pair.jpg)

### One design language, independent apps

Our redesign draws on Google Material 3 and Android adaptive layouts. Look for the same controls in familiar places: bottom navigation on narrow windows, a side rail and two panes when space allows, and previews next to their controls in Studio. Each app still works on its own.

**Xuke 2.0 and Pulse 2.0 now use Material 3 styling.** The redesigns of Shiguang and Breath are in progress. Shiguang 1.11 and Breath 1.5 remain available.

## Current downloads

| App | What to try | Download | Minimum OS¹ |
| --- | --- | --- | --- |
| **Shiguang** 拾光 · Photo widgets | Set a different album, crop, tap actions and slideshow interval for each home screen widget. | [Shiguang-1.11.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Shiguang-1.11.apk) | Android 9 |
| **Xuke** 续刻 · Battery monitor | Estimate how long your battery will last at your current usage rate. Plug in to see the estimated time to your target charge. | [Xuke-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-03/Xuke-2.0.apk) | Android 9 |
| **Breath** 呼吸 · Edge lighting | Choose from eight effects and customize colors, corner radius, details and triggers for each display. | [Breath-1.5.apk](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Breath-1.5.apk) | Android 12 |
| **Pulse** 余量 · Codex quota & DeepSeek balance | Codex usage windows and DeepSeek API balance in one dashboard, with per-account history and widgets. Chinese UI only for now. | [Pulse-2.0.apk](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/Pulse-2.0.apk) | Android 9 |

[Shiguang details](https://513131lss.github.io/Sola-Apps/en/apps/shiguang.html)　·　[Xuke details](https://513131lss.github.io/Sola-Apps/en/apps/xuke.html)　·　[Breath details](https://513131lss.github.io/Sola-Apps/en/apps/breath.html)　·　[Pulse docs (中文)](https://513131lss.github.io/Sola-Apps/apps/pulse.html)　·　[Shiguang and Breath checksums](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/SHA256SUMS.txt)　·　[Pulse 2.0 checksums](https://github.com/513131lss/Sola-Apps/releases/download/pulse-2.0/SHA256SUMS.txt)

¹ Minimum versions come from the APK manifests, not a list of tested devices. I develop mainly on the OPPO Find N6 running ColorOS 17. Reports from other foldables and regular Android phones are welcome.

| Shiguang | Xuke | Breath | Pulse |
|:---:|:---:|:---:|:---:|
| ![Photo frame editor](images/shiguang.jpg) | ![Battery estimate and discharge curve](images/xuke.jpg) | ![Edge lighting controls](images/breath.jpg) | ![Pulse preview](images/pulse.jpg) |

Xuke 2.0 and Pulse 2.0 use native views rendered offscreen. The other images illustrate their respective layouts. All values are examples, not benchmarks.

## Network use and permissions

| Current package | INTERNET permission | Account | Price |
| --- | --- | --- | --- |
| Shiguang 1.11 · `studio.sola.frame` | No | None | Free |
| Xuke 2.0 · `studio.sola.xuke` | No | None | Free |
| Breath 1.5 · `studio.sola.breath` | No | None | Free |
| Pulse 2.0 · `studio.sola.pulse` | Yes (official endpoints only) | Optional (Codex / DeepSeek) | Free |

Checked against each published APK’s AndroidManifest. Shiguang, Xuke and Breath declare no network permission. Pulse connects only to official OpenAI / ChatGPT and DeepSeek endpoints for accounts you connect yourself; credentials are encrypted with Android Keystore on your device and never pass through a Sola server. Android, photo pickers, browsers and GitHub can access the network separately. No ad SDKs or analytics.

- [Safety and privacy details](https://513131lss.github.io/Sola-Apps/en/trust.html)
- [Verify an APK in your browser](https://513131lss.github.io/Sola-Apps/en/trust.html#verify). Web Crypto calculates the hash locally; the file is not uploaded.
- [Full privacy notice](PRIVACY.en.md) · [中文](PRIVACY.md)
- Grant permissions only when you use a feature. Stop services in the app or revoke overlay, notification access and other permissions in Android settings. Read what sensitive permissions do before allowing them.

## First run

1. Download from the links above or the [website](https://513131lss.github.io/Sola-Apps/en/). Install only the apps you want. Expand **Assets** on a Release; GitHub’s **Source code** archives are not installers.
2. Compare the file’s SHA-256 with the checksum from the corresponding release. Only install files you trust. If needed, allow installation from your browser temporarily, then turn it off. Don’t bypass safety warnings.
3. **Shiguang:** tap **Add photos**, then add a Shiguang widget from your launcher. **Xuke:** give it a few samples to calculate an estimate. **Breath:** try the in-app preview first, then grant only the permissions you need to start the service.
4. Install updates over the existing app. If Android reports a signature mismatch, report it before uninstalling or clearing data.

## Compatibility and limits

- Your launcher and OS can limit widget sizes, slideshow updates, notifications and overlays. Background recovery is still being tested. Turn off on-demand refresh for Shiguang if widgets miss updates.
- Xuke uses battery readings supplied by Android. An estimate is not a guarantee. A charge target only changes the prediction and **does not stop charging**. Custom template text is preserved when you change languages.
- Continuous lighting and frequent sampling can use more power. Battery impact varies by device and usage.
- English layouts passed offline regression checks. Real-device typography, background behavior and battery use still need testing.
- Pulse is not an official OpenAI or DeepSeek app. Quotas and balance come from official endpoints, are not official billing statements, and do not represent chat message counts. Its UI is Chinese-only for now.

## Still making things

Current releases focus on Shiguang, Xuke, Breath and Pulse. Other ideas in the series are in development or exploration at different stages, with no promised release dates.

| Direction | Status |
| --- | --- |
| Xuke 2.0 | Material 3 · Preview 03 |
| Shiguang 1.11 and Breath 1.5 | Preview 02 available · Redesign in progress |
| Pulse 余量 | Material 3 · 2.0 available (Chinese UI) |
| Duet, Lulu, FoldLog, Prism, Liujian | Planned, unreleased |
| Lingjing, Suijing, Fuyu, Maibo, Beimian, Lulu Universe, Local AI | Exploring, may change |

[Full roadmap](https://513131lss.github.io/Sola-Apps/en/roadmap.html) · [Discussions](https://github.com/513131lss/Sola-Apps/discussions)

## Tell me how it works on your phone

Does the photo crop look right? Does Xuke detect charging correctly? Does the light follow your display’s corners? [Open an issue](https://github.com/513131lss/Sola-Apps/issues/new/choose) with your device, OS, app version and steps to reproduce. You can also share ideas in [Discussions](https://github.com/513131lss/Sola-Apps/discussions). **These areas are public. Do not post private photos, notification text, accounts, keys or full logs.**

This repository distributes APKs and documentation and collects feedback. It does not contain the app source code. Free personal use does not grant an open-source license. Please share the [project page](https://github.com/513131lss/Sola-Apps) or website instead of rehosting files. Third-party materials belong to their respective owners.
