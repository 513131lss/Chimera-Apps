# Permissions & privacy · Public previews

[简体中文](PRIVACY.md) · [Back to the English guide](README.en.md)

This notice covers Shiguang 2.0, Xuke 2.0, Breath 2.0 and Pulse (余量查询) 2.0. Shiguang, Xuke and Breath declare no Android `INTERNET` permission; Pulse needs network access to query the Codex or DeepSeek accounts you connect yourself. This does not cover network activity by Android, photo providers, GitHub or other apps.

## Shiguang · 拾光相框

Photos you select are used for local frames, widgets and wallpaper. Treat imported photos as copies: deleting the original may not remove an imported copy. Consider who can see your home screen. If you separately install a compatible version of Duet (双映), that companion app can read frame content through the integration for display. Duet is not part of this release. Recent versions of Duet can keep a separate copy via manual sync. Deleting a photo in Shiguang does not delete a copy in Duet.

## Xuke · 实时续航

Xuke estimates remaining time on your device using Android’s battery level, current and charging status. Notifications display background monitoring status. An optional overlay shows estimates over other apps. Your system determines whether promoted notifications appear. You can also view estimates inside the app only.

## Breath · 屏幕呼吸

The overlay permission lets Breath draw along the screen edges. **Notification access is different from permission to send notifications.** Access can expose sensitive content from other apps and is used for notification effects or related media events. Leave it off if you don’t need those features. You can revoke it under Notification access in Android settings. Permission to send notifications is used to show Breath’s own service status.

Breath 2.0 keeps the optional Usage access added in 1.6 (`PACKAGE_USAGE_STATS`), an Android special app access permission used only for automatic avoidance of sensitive apps (enabled by default). You must grant it yourself in Android settings. Breath reads only recent Activity visibility states reported by Android, evaluating them locally in memory to determine whether protected apps are visible and completely remove the overlay when needed. It does not save app usage history, read page contents, take screenshots or access the network. This feature stores only your avoidance list and pause settings. Detection stops when the device is locked, access is not granted, lighting is manually paused or automatic mode is turned off. In automatic mode, global lighting is paused if access is missing, visibility is unknown or detection fails; the in-app preview remains available.

If you prefer not to grant access, turn off automatic mode under sensitive-app avoidance in Breath and use manual pause instead. To revoke access, go to Android Settings → Apps → Special app access → Usage access, select Breath and turn access off (names may vary by device; you can also search for “Usage access”). Global lighting pauses after revocation if automatic mode remains enabled. Detection can be delayed or incomplete and cannot guarantee avoidance of every sensitive screen. Manually pause lighting before sensitive account, sign-in or payment operations.

## Pulse · 余量查询

Pulse queries Codex usage and DeepSeek API account balance for accounts you connect. It needs network access, but only talks to official OpenAI / ChatGPT and DeepSeek endpoints — never a Sola-operated server — and contains no ad SDK or analytics. Codex authorization tokens and DeepSeek API keys are encrypted with Android Keystore and stored only on your device, used solely for those official requests; never share an API key or device code. Disconnecting an account deletes that account’s credentials, cache and usage history from this device without revoking your official authorization; with only one account left, enabled notifications, overlays and widgets switch to show that account, so consider balance privacy. History is a local record of successful queries, not an official billing statement, and can be cleared per account. Re-authorizing or replacing a key may reset the related history. Pulse is an unofficial tool; quotas, balance and reset times come from official endpoints.

## Background activity and removal

Foreground services support slideshows, monitoring, lighting or quota and balance sync. The optional startup check uses Android’s boot broadcast and is off by default. Stop services and disable recovery in the app, or revoke permissions in Android settings. Clearing app data or uninstalling removes private app data. Keep original photos and other important files separately. Copies already shared or saved elsewhere must be managed separately.

Feedback is voluntary. GitHub Issues are public and subject to [GitHub’s Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). Describe problems without posting sensitive information. You can also use Issues to ask about permissions.
