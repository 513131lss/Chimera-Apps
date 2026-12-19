# Permissions & privacy

[简体中文](PRIVACY.md) · [Back to the English guide](README.en.md)

This notice covers Shiguang 2.1, Xuke 2.2, Breath 2.2, Pulse (余量查询) 2.6, Liujian (留剪) 2.6, Neiwai Link (内外屏联动, formerly Duet) 2.6, Lulu (噜噜桌宠) 2.1, FoldLog (折记) 2.12 and Portal (任意门) 2.1. All apps except Portal ask for Internet and install-unknown-apps permissions, used only when you tap Check for updates to read the official version list (releases.json on the main site, with a Cloudflare Pages fallback) and download a new version; other features stay offline. Portal requests no internet permission at all. Pulse also goes online to query the Codex or DeepSeek accounts you connect yourself. Auto-record in Liujian 2.6 makes Shizuku optional; core dual display in Neiwai Link 2.6 requires Shizuku — without it dual display cannot start and the app is barely usable (see the Shizuku section below). This does not cover network activity by Android, photo providers, GitHub or other apps and Portal (任意门) 2.0.

## Shiguang · 拾光相框

Photos you select are used for local frames, widgets and wallpaper. Treat imported photos as copies: deleting the original may not remove the imported copy. Consider who can see your home screen. If you also use Neiwai Link, its outer-screen window can read frame content for display; recent versions can keep a separate copy through manual sync, and deleting a photo in Shiguang does not delete that copy.

## Xuke · 实时续航

Xuke estimates remaining time on your device using the battery level, current and charging status that Android reports. Notifications show background monitoring status. An optional overlay shows estimates over other apps. Whether a live-status notification appears is up to your system. You can also use the app without any of them.

## Breath · 屏幕呼吸

The overlay lets Breath draw along the screen edges. **Permission to read notifications is different from permission to send notifications.** The former can expose other apps’ notification content and is used for notification effects or related media events, so leave it off if you don’t need those features; you can revoke it in Android settings by searching for that name. Permission to send notifications only shows Breath’s own running status.

Breath 2.2 keeps the optional “usage access” (it tells the app which app is on screen). It is a special app access in Android, used only by the automatic sensitive-app avoidance that is on by default, and you must grant it yourself in Android settings. Breath only reads which app Android says is on screen and decides locally in memory whether a protected app is showing, removing the overlay entirely when needed. It does not save usage history, read page contents, take screenshots or go online; this feature stores only your avoidance list and pause settings. Detection stops when the device is locked, access is not granted, lighting is paused by hand or automatic mode is off. In automatic mode, global lighting pauses if access is missing, the current app is unknown or detection fails; the in-app preview still works.

If you prefer not to grant access, turn off automatic mode under sensitive-app avoidance in Breath and pause by hand instead. To revoke access, go to Android Settings → Apps → Special app access → Usage access, select Breath and turn it off (names vary by device; you can also search for it). Global lighting pauses after revocation if automatic mode stays on. Detection can be delayed or incomplete and cannot guarantee avoidance of every sensitive screen. Pause manually before sensitive account, sign-in or payment operations.

## Pulse · 余量查询

Pulse shows Codex usage and DeepSeek balance for accounts you connect. It needs network access for the accounts you connect and, when you tap Check for updates, to read the official version list and download a new version; it only talks to official services and the version list, never a server of ours, and has no ads or usage analytics. The Codex authorisation and DeepSeek key you enter are encrypted on your phone with the key held by Android, used only for those official requests; never share a key or a device code. Disconnecting an account deletes that account’s authorisation and cache from this device without revoking your official authorisation; usage history already recorded stays on the device. With only one account left, enabled notifications, overlays and widgets switch to show that account, so consider who might see your balance. History is a local record of successful queries kept long-term on the device, with an append-only local journal mirror in app-private storage used to restore it if the database is damaged; it is not an official billing statement and is only removed by the manual delete / clear actions in History settings. Re-authorising, replacing a key or switching accounts no longer resets history. Pulse is an unofficial tool; quotas, balance and reset times come from the official services.

## Liujian · 留剪 Clip

Liujian 2.6 records **text only** that you select or newly copy or cut in other apps (up to about 100,000 characters per entry); it does not collect images or files. Content copied before installing cannot be recovered. History is stored encrypted on your phone, with the key held by Android. Liujian stays offline except for Check for updates, does not collect or upload, and is not included in system backup. Uninstalling the app or clearing its data deletes all history, so keep anything important separately.

Liujian asks for nine permissions in total: the Shizuku grant (auto-record only), Internet and install-unknown-apps (Check for updates only), start-on-boot (only to restore a previously enabled floating panel or auto-record after boot or an update; can be turned off in Settings → Background & auto-start), the overlay (draw over other apps, used for the floating bubble and history panel), running in the background (while recording, a notice appears in the notification shade that you cannot swipe away), and sending notifications (permanent notification and recording status). It uses no accessibility service and stays offline except for Check for updates.

**Auto-record** reads new copies from the clipboard through Shizuku and only reacts to copies made after it is turned on; it needs permission to send notifications and to run in the background. After a device restart, a Shizuku restart or the system clearing it, turn it on again; very fast consecutive copies may be missed. Save current, history browsing and search, favorites, merging, the floating panel, the quick-settings tile, the permanent notification, the paste keyboard and theme settings all work without Shizuku.

**Liujian 2.6 adds no extra limits to what happens on your screen**: screenshots are allowed, verification codes, passwords and keys are not filtered, history is recorded and visible on the lock screen, and the paste keyboard shows history in every text field. Text copied on the lock screen, from a verification SMS or from a password manager can therefore be recorded and shown in the floating panel or keyboard. Where others can see your screen, decide for yourself whether to keep recording — stop recording before copying anything sensitive, and you can also stop recording or clear unfavorited or all records on the history page.

## Neiwai Link · 内外屏联动

Neiwai Link 2.6 (formerly Duet) stays offline except for Check for updates, and does not collect or upload. Outer-screen photo copies (synced manually from Shiguang or picked from the system album), studio handwritten signatures, text and layouts are stored only in the app’s own storage and are not backed up; uninstalling or clearing data deletes them, so keep your originals. Manual sync with Shiguang happens only when you trigger it and copies only frames and related settings; deleting on one side does not affect the other. Outer-screen text-board content only lasts until you close the app and is never written to storage.

Neiwai Link asks for nine permissions in total: Internet and install-unknown-apps (Check for updates only), the Shizuku grant (dual display only: lighting the outer screen, keeping the dual-screen session running and isolating outer-screen touches), running in the background (only during background hold, with a permanent notice in the notification shade), sending notifications (ongoing notification and Stop action during background hold), and keeping the screen on (only during a background-held dual-display session). Shizuku is required here: without it dual display cannot start and the app is barely usable.

**Accidental-touch protection** only isolates outer-screen touches during dual display; it does not power off hardware or read touch data, and releases on stop, lock or fold. **Outer-screen brightness** applies only to the outer-screen window and never changes system brightness settings.

## Lulu · 噜噜桌宠

Lulu 2.1 supports Android 11 or later and offers a partially translated English interface. It works offline without an account or Shizuku. The pet artwork you choose, rules, daily schedule and settings stay on your device.

The app asks for eight permissions: Internet and install-unknown-apps (Check for updates only), exact alarms (restore ~1.5 s after being swiped away), drawing over other apps (to show your pet), sending notifications (running status and a backup menu entry), running in the background, background running for this particular purpose (both keep the pet visible), and an optional check after restart.

There are also two independent, optional accessibility services that you must enable yourself in Android Settings. Neither is needed for ordinary pet play.

- **Full-colour touch-through:** The bar under Lulu is gone. Use the notification for the menu, or enable long press and single-touch replay in Schedule. The optional full-colour service can now perform gestures without reading or capturing the screen. Replay is off by default. When enabled, taps and swipes are replayed on release. Multi-touch is not forwarded. Replay can cause delays, unintended taps or interrupted gestures. Turn it off before sensitive tasks.

Media playback, battery level, temperature, shake and hinge angle can trigger reactions locally. Keyboard avoidance uses the position of the keyboard window. Artwork matching and companion statistics stay on the device.
- **Screen-aware responses:** only while enabled and in apps you have selected, reads visible text on screen and matches it to response rules on your device. It does not take screenshots, act on your behalf, store the original text it reads, or upload anything. Sensitive-screen detection is limited and cannot guarantee that sensitive content is avoided. Avoid selecting private apps such as messaging, password managers and payment apps; turn this feature off when not needed.

Revoke either grant separately under Android Settings → Accessibility → Installed services (names may vary by device). Ordinary pet play still works. See the [Lulu guide](https://513131lss.github.io/Chimera-Apps/en/apps/lulu.html).

## FoldLog · 折记

FoldLog 2.12 (`studio.sola.foldlog`) supports Android 9 or later. It does not need an account, storage permissions or accessibility services; the background-app list on the Apps page can optionally use Shizuku (logging and statistics work without it). It goes online only for Check for updates. It can optionally use Usage access: only when you choose to import system history will it read the usage summaries and recent events Android stores on this device, and it keeps only device-level durations and counts (interactive / non-interactive, locked / unlocked), never other app names or content. Logging works without the grant, and imported snapshots stay viewable and deletable after you revoke it. A battery-history summary file you pick through the system file picker can be imported as well. It can optionally use Usage access: only when you choose to import system history will it read the usage summaries and recent events Android stores on this device, and it keeps only device-level durations and counts (interactive / non-interactive, locked / unlocked), never other app names or content. Logging works without the grant, and imported snapshots stay viewable and deletable after you revoke it. A battery-history summary file you pick through the system file picker can be imported as well.

The app keeps display-state history recognised by Android on your device, along with related times, a manually entered activation date and any undated history. Display time means time recognised by Android, not actual hardware panel on-time; on unsupported devices the state is unknown. Startup has been verified, but Android may interrupt logging, and uninterrupted background operation or accuracy on every device cannot be guaranteed.

A foreground service is used while logging. Sending notifications shows its running status. The check after restart is optional and off by default. You can stop logging and turn the startup check off in the app; notification permission can be withdrawn in Android Settings.

JSON and CSV exports are only created when you choose to export, using a destination you select. These files can contain personal activity history; take care before sharing them. Clearing app data or uninstalling removes the app's local data, but exported copies must be managed separately. See the [FoldLog guide](https://513131lss.github.io/Chimera-Apps/en/apps/foldlog.html).

## Portal · 任意门

Portal 2.1 (`studio.sola.portal`) supports Android 9 or later, needs no account, requests **no internet permission** and collects or uploads nothing. It pins up to three apps you choose as always-on floating bubbles and reads only notifications from those pinned apps for badges and the preview panel; notification text is used in memory for display and never stored. Tapping an entry opens that app.

Permissions and optional grants: display over other apps (bubbles and panel), send notifications (service notice), foreground service (keeps the service running), start on boot and exact alarms (restores bubbles after boot, update or being killed; restore can be turned off and a manual Stop stays stopped), notification access (only for pinned apps, optional), usage access (only for “Hide while the app is open”, optional) and accessibility service (keyboard avoidance only: checks whether the soft keyboard is open and where, never reads or stores screen content; optional, sensitive). Floating windows and opening apps work without the optional grants. See the [Portal guide](https://513131lss.github.io/Chimera-Apps/en/apps/portal.html).

## Shizuku

Auto-record in Liujian 2.6 makes Shizuku optional (Shiguang, Xuke, Pulse, Breath, Lulu, FoldLog and Portal do not need it, and neither does the rest of Liujian). Core dual display in Neiwai Link 2.6 requires Shizuku: without it dual display cannot start, the outer screen cannot be lit and the app is barely usable. No root is required. Shizuku is a separate third-party open-source tool you authorise yourself to give an app more system access: start it over wireless debugging (Android 11 or later) or root and grant it app by app. Its scope is broader than a clipboard permission, so turn it on only if you trust the app. Revoke it in the authorised apps list inside Shizuku, or stop recording in Liujian; uninstalling Liujian removes its grant. Shizuku handles its own data; Liujian does not collect or upload anything through it. See the [Shizuku notes on the website](https://513131lss.github.io/Chimera-Apps/en/shizuku.html).

## Background activity and removal

Running in the background supports slideshows, battery monitoring, lighting, quota and balance sync, Liujian auto-record, Neiwai Link’s background-held dual display Lulu’s floating pet and FoldLog’s display logging. The check after a restart is optional and off by default. You can stop things in the app, turn off automatic recovery, or revoke permissions in Android settings. Clearing app data or uninstalling removes the app’s own data. Keep original photos and other important files separately. Copies already shared or saved elsewhere must be managed separately.

Feedback is voluntary. GitHub Issues are public and subject to [GitHub’s Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). Describe problems without posting sensitive information or personal history exports. You can also use Issues to ask about permissions.
