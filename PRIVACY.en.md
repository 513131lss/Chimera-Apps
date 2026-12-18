# Permissions & privacy · Public previews

[简体中文](PRIVACY.md) · [Back to the English guide](README.en.md)

This notice covers Shiguang 2.0, Xuke 2.0, Breath 2.0, Pulse (余量查询) 2.0, Liujian (留剪) 2.0 and Neiwai Link (内外屏联动, formerly Duet) 2.0. Shiguang, Xuke, Breath, Liujian and Neiwai Link declare no Android `INTERNET` permission; Pulse needs network access to query the Codex or DeepSeek accounts you connect yourself. Auto-record in Liujian 2.0 makes Shizuku optional; core dual display in Neiwai Link 2.0 requires Shizuku — without it dual display cannot start and the app is effectively unusable (see the Shizuku section below). This does not cover network activity by Android, photo providers, GitHub or other apps.

## Shiguang · 拾光相框

Photos you select are used for local frames, widgets and wallpaper. Treat imported photos as copies: deleting the original may not remove an imported copy. Consider who can see your home screen. If you separately install a compatible version of Duet (双映), that companion app can read frame content through the integration for display. Duet is not part of this release. Recent versions of Duet can keep a separate copy via manual sync. Deleting a photo in Shiguang does not delete a copy in Duet.

## Xuke · 实时续航

Xuke estimates remaining time on your device using Android’s battery level, current and charging status. Notifications display background monitoring status. An optional overlay shows estimates over other apps. Your system determines whether promoted notifications appear. You can also view estimates inside the app only.

## Breath · 屏幕呼吸

The overlay permission lets Breath draw along the screen edges. **Notification access is different from permission to send notifications.** Access can expose sensitive content from other apps and is used for notification effects or related media events. Leave it off if you don’t need those features. You can revoke it under Notification access in Android settings. Permission to send notifications is used to show Breath’s own service status.

Breath 2.0 keeps the optional Usage access added in 1.6 (`PACKAGE_USAGE_STATS`), an Android special app access permission used only for automatic avoidance of sensitive apps (enabled by default). You must grant it yourself in Android settings. Breath reads only recent Activity visibility states reported by Android, evaluating them locally in memory to determine whether protected apps are visible and completely remove the overlay when needed. It does not save app usage history, read page contents, take screenshots or access the network. This feature stores only your avoidance list and pause settings. Detection stops when the device is locked, access is not granted, lighting is manually paused or automatic mode is turned off. In automatic mode, global lighting is paused if access is missing, visibility is unknown or detection fails; the in-app preview remains available.

If you prefer not to grant access, turn off automatic mode under sensitive-app avoidance in Breath and use manual pause instead. To revoke access, go to Android Settings → Apps → Special app access → Usage access, select Breath and turn access off (names may vary by device; you can also search for “Usage access”). Global lighting pauses after revocation if automatic mode remains enabled. Detection can be delayed or incomplete and cannot guarantee avoidance of every sensitive screen. Manually pause lighting before sensitive account, sign-in or payment operations.

## Pulse · 余量查询

Pulse queries Codex usage and DeepSeek API account balance for accounts you connect. It needs network access, but only talks to official OpenAI / ChatGPT and DeepSeek endpoints — never a Chimera-operated server — and contains no ad SDK or analytics. Codex authorization tokens and DeepSeek API keys are encrypted with Android Keystore and stored only on your device, used solely for those official requests; never share an API key or device code. Disconnecting an account deletes that account’s credentials, cache and usage history from this device without revoking your official authorization; with only one account left, enabled notifications, overlays and widgets switch to show that account, so consider balance privacy. History is a local record of successful queries, not an official billing statement, and can be cleared per account. Re-authorizing or replacing a key may reset the related history. Pulse is an unofficial tool; quotas, balance and reset times come from official endpoints.

## Liujian · 留剪 Clip

Liujian 2.0 records **plain text only** that you select or newly copy or cut in other apps (up to 100,000 UTF-16 units per entry); it does not collect images or files. Clipboard content overwritten before installing cannot be recovered. History lives in local SQLite, text is encrypted with AES-256-GCM using Android Keystore and the dedup index uses HMAC-SHA256. Liujian declares no `INTERNET` permission: no network access, no collection, no upload, and no system backup. Uninstalling the app or clearing its data deletes all history, so keep anything important separately.

The public APK declares five permissions: `moe.shizuku.manager.permission.API_V23` (auto-record only), `SYSTEM_ALERT_WINDOW` (floating bubble and history panel), `FOREGROUND_SERVICE` and `FOREGROUND_SERVICE_SPECIAL_USE` (the auto-record foreground service), and `POST_NOTIFICATIONS` (ongoing notification and recording status). No accessibility service and no `INTERNET` permission.

**Auto-record** reads clipboard change events through a Shizuku user service (shell UID 2000) and only reacts to new copies made after it is turned on; it needs a foreground service and notification permission. After a device reboot, a Shizuku restart or the service being cleared by the system, turn it on again; very fast consecutive copies may be missed. Save current, history browsing and search, favorites, merging, the floating panel, the quick-settings tile, the ongoing notification, the paste keyboard and theme settings all work without Shizuku.

**The privacy limits are fully off at the user's request**: screenshots are allowed (windows carry no FLAG_SECURE), system-flagged sensitive text such as verification codes, passwords and keys is not filtered, history is recorded and visible on the lock screen and with the screen off, and the paste keyboard shows history in every text field. Text copied on the lock screen, from a verification SMS or from a password manager can therefore be recorded and shown in the floating panel or keyboard. Judge the risk wherever others can see your screen; stop recording in the History tab, or clear unfavorited or all records.

## Neiwai Link · 内外屏联动

Neiwai Link 2.0 (formerly Duet) declares no `INTERNET` permission and does not go online, collect or upload. Cover photo copies (synced manually from Shiguang or picked from the system album), studio handwritten signatures, text and layouts are stored only in private app storage and are not backed up; uninstalling or clearing data deletes them, so keep your originals. Manual sync with Shiguang happens only when you trigger it, after both sides verify signatures and protocol; deleting on one side does not affect the other. Cover text-board content stays in memory for the current process only.

The public APK declares 5 permissions: `moe.shizuku.manager.permission.API_V23` (dual display only: lighting the cover window, session heartbeat and the cover touch-guard helper), `FOREGROUND_SERVICE` and `FOREGROUND_SERVICE_SPECIAL_USE` (background hold only), `POST_NOTIFICATIONS` (ongoing notification and Stop action for background hold), and `WAKE_LOCK` (keeps the cover on only during a background-held session).

The **cover touch guard** starts a short-lived process through Shizuku during dual display and exclusively grabs only the cover finger touch node; it does not power off hardware or read touch data, and releases on stop, lock or fold. **Cover brightness** applies only to the cover window and never changes system brightness settings.

## Shizuku

Auto-record in Liujian 2.0 makes Shizuku optional (Shiguang, Xuke, Pulse and Breath do not need it, and neither does the rest of Liujian). Core dual display in Neiwai Link 2.0 requires Shizuku: without it dual display cannot start, the cover cannot be lit and the app is effectively unusable. No root is required. Shizuku is a third-party open-source tool started over wireless debugging (Android 11+) or root, granted separately per app. The grant is Shizuku's shell-level capability, which is broader than a clipboard permission, so allow it only if you trust this app. Revoke it in the authorized apps list of the Shizuku app, or stop recording in Liujian; uninstalling Liujian removes its Shizuku user service. Shizuku handles its own data; Liujian does not collect or upload anything through it. See the [Shizuku notes on the website](https://513131lss.github.io/Chimera-Apps/en/shizuku.html).

## Background activity and removal

Foreground services support slideshows, monitoring, lighting, quota and balance sync, Liujian auto-record and Neiwai Link’s background-held dual display. The optional startup check uses Android’s boot broadcast and is off by default. Stop services and disable recovery in the app, or revoke permissions in Android settings. Clearing app data or uninstalling removes private app data. Keep original photos and other important files separately. Copies already shared or saved elsewhere must be managed separately.

Feedback is voluntary. GitHub Issues are public and subject to [GitHub’s Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). Describe problems without posting sensitive information. You can also use Issues to ask about permissions.
