# Sola Apps · Android tools for foldables

[Download site](https://513131lss.github.io/Sola-Apps/en.html) · [简体中文](README.md) · **English**　｜　[Download APKs](https://github.com/513131lss/Sola-Apps/releases/tag/preview-02) · [Permissions & privacy](PRIVACY.en.md) · [Share feedback](https://github.com/513131lss/Sola-Apps/issues/new/choose)

I wanted two photo frames on my home screen that could show different albums. I also wanted to know how long my battery would last if I kept using my phone the same way, and to give the cover screen and inner display different lighting effects. So I built three small apps for my OPPO Find N6 with help from AI.

**Try any one of them for free. No root or Shizuku required.** The apps work independently. The apps follow the system language: Chinese for Chinese locales and English otherwise.

## Pick an app · Preview 02

| App | What to try | Download | Minimum OS |
| --- | --- | --- | --- |
| **Shiguang** 拾光 · Photo widgets | Set a different album, crop and slideshow interval for each home screen widget. | [1.11 APK](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Shiguang-1.11.apk) | Android 9 |
| **Xuke** 续刻 · Battery monitor | Estimate how long your battery will last at your current usage rate. Plug in to see the estimated time to your target charge. | [1.5 APK](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Xuke-1.5.apk) | Android 9 |
| **Breath** 呼吸 · Edge lighting | Choose from eight effects and customize colors, corner radius and triggers for the cover and inner displays separately. | [1.5 APK](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/Breath-1.5.apk) | Android 12 |

| Shiguang | Xuke | Breath |
|:---:|:---:|:---:|
| ![Photo frame editor](images/shiguang.jpg) | ![Battery estimate and discharge curve](images/xuke.jpg) | ![Edge lighting controls](images/breath.jpg) |

These earlier preview illustrations follow the app layouts in the code. The photos, times and readings are examples, not device screenshots or benchmark results.

## First run

1. Pick the `.apk` above or expand **Assets** on the [release page](https://github.com/513131lss/Sola-Apps/releases/tag/preview-02). GitHub’s **Source code** archives are not installers.
2. Compare the file’s SHA-256 hash with [SHA256SUMS.txt](https://github.com/513131lss/Sola-Apps/releases/download/preview-02/SHA256SUMS.txt). Only install files you trust. If needed, allow installation from your browser or file manager temporarily, then turn it off. Don’t bypass safety warnings.
3. **Shiguang:** tap **Add photos** to add photos. Long-press an empty area of your home screen and add a Shiguang widget. **Xuke:** give it a few samples to calculate an estimate. **Breath:** try the in-app preview first. Use the start button to start the service and grant only the permissions you need.
4. Install updates over the existing app. If Android reports a signature mismatch, please report it before uninstalling or clearing data.

## Compatibility and limits

The minimum versions above come from the APK manifests, not a list of tested devices. I develop primarily on the OPPO Find N6 running ColorOS 17. Reports from other foldables and regular Android phones are welcome.

- Your launcher and OS can limit widget sizes, slideshow updates, notifications and overlays. Background recovery is still being tested.
- Xuke depends on battery readings supplied by your device. An estimate is not a guarantee. A charge target only changes the estimate; it does **not** stop charging.
- Continuous lighting and frequent sampling can use more power. Battery impact varies by device and usage.

## Tell me how it works on your phone

Does the photo crop look right? Does Xuke detect charging correctly? Does the light follow your display’s corners? [Open an issue](https://github.com/513131lss/Sola-Apps/issues/new/choose) with your device, OS, app version and steps to reproduce. Issues are public. **Do not post private photos, notification text, account details or full logs.**

This repository distributes preview APKs and documentation and collects feedback. It does not contain the Android apps’ source code. Free personal use does not grant an open-source license. Please share the [project page](https://github.com/513131lss/Sola-Apps) rather than rehosting files. Third-party materials belong to their respective owners.
