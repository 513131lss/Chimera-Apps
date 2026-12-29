# Permissions & privacy

[简体中文](PRIVACY.md) · [Back to the English guide](README.en.md)

Applies to PhotoFrame 3.0.6, BatteryTime 3.0.8, Breath 3.1.12, Pulse 3.0.9, ClipLog 3.0.6, DualView 3.0.8, PocketPet 3.0.8, FoldLog 3.0.9 and Portal 3.0.7. The declared permissions have been checked against these published APK manifests; intended use follows public app descriptions, not an independent audit of runtime behaviour. Breath connects for optional weather and updates. Six apps use the network for user-initiated update checks and downloads. Pulse also connects to official Codex and DeepSeek services for accounts you connect. Eight apps declare Internet and install-unknown-apps permissions; Portal declares no Internet permission. Android, photo providers, GitHub and other apps may use the network independently. Local storage is not a safety guarantee: information may be visible on screen or in exported files or backups.

## Wake-up and recommendations

Cross-app wake-up is off by default. Both apps must retain their original official signatures and select each other. On-demand checks send no user data and never bring the other app to the foreground. Native recommendations in Settings show app icons and the descriptions from this site. Tap to open an installed app or visit its download page.

## PhotoFrame · 拾光相框

Photos you select are used for local frames, widgets and wallpaper. Treat imported photos as copies: deleting the original may not remove the imported copy. Consider who can see your home screen. If you also use DualView, its outer-screen window can read frame content for display; recent versions can keep a separate copy through manual sync, and deleting a photo in PhotoFrame does not delete that copy.

## BatteryTime · 实时续航

A compatible local screen saver can read selected summary fields. The app checks its identity and signature. These reads do not start network queries.

BatteryTime estimates remaining time on your device using the battery level, current and charging status that Android reports. Notifications show background monitoring status. An optional overlay shows estimates over other apps. Whether a live-status notification appears is up to your system. You can also use the app without any of them.

## Breath · 屏幕呼吸

Only experimental brightness near the camera needs Shizuku 13+. It is off by default and requires a passing self-test. Only a dark/light result from a small area is returned, not images or text. Compatibility, real cross-app behavior and power use are not fully verified. Optional Accessibility for the always-on-top battery ring only draws the ring and percentage; it does not read screens, take screenshots or perform gestures.

The overlay lets Breath draw along the screen edges. **Permission to read notifications is different from permission to send notifications.** The former can expose other apps’ notification content and is used for notification effects or related media events, so leave it off if you don’t need those features; you can revoke it in Android settings by searching for that name. Permission to send notifications only shows Breath’s own running status.

Breath 3.1.12 keeps the optional “usage access” (it tells the app which app is on screen). It is a special app access in Android, used only by the automatic sensitive-app avoidance that is on by default, and you must grant it yourself in Android settings. Breath only reads which app Android says is on screen and decides locally in memory whether a protected app is showing, removing the overlay entirely when needed. It does not save usage history, read page contents, take screenshots or go online; this feature stores only your avoidance list and pause settings. Detection stops when the device is locked, access is not granted, lighting is paused by hand or automatic mode is off. In automatic mode, global lighting pauses if access is missing, the current app is unknown or detection fails; the in-app preview still works. Optional live weather sends city searches or the selected coordinates to Open-Meteo and caches results locally. Current location may request coarse or fine location. Search by city instead to avoid location permission. Core lighting works offline.

If you prefer not to grant access, turn off automatic mode under sensitive-app avoidance in Breath and pause by hand instead. To revoke access, go to Android Settings → Apps → Special app access → Usage access, select Breath and turn it off (names vary by device; you can also search for it). Global lighting pauses after revocation if automatic mode stays on. Detection can be delayed or incomplete and cannot guarantee avoidance of every sensitive screen. Pause manually before sensitive account, sign-in or payment operations.

Notification reactions require selected apps, notification access and known text patterns; recognition is not guaranteed and notification text is not saved. Charging ETA may use a configured BatteryTime notification template or system estimate; a milestone can optionally use FoldLog’s current-day count notification, not its history database.

## Pulse · 余量查询

Optional API reports require a trusted HTTPS gateway and a read-only token. The token goes to that gateway for organization usage reports. Never enter an admin key in the app. For a specific gateway, connection failures may trigger a Cloudflare DNS lookup. Hide sensitive details in screenshots, notifications and overlays. A compatible local screen saver can read selected summary fields. The app checks its identity and signature. These reads do not start network queries.

Pulse shows Codex usage and DeepSeek balance for accounts you connect. It needs network access to query the official account services you connect, and to read the official version list and download updates when requested. An optional gateway handles separate API usage reports; the published app design includes no ads or usage analytics. The Codex authorisation and DeepSeek key you enter are encrypted on your phone with the key held by Android, used only for those official requests; never share a key or a device code. Disconnecting an account deletes that account’s authorisation and cache from this device without revoking your official authorisation; usage history already recorded stays on the device. With only one account left, enabled notifications, overlays and widgets switch to show that account, so consider who might see your balance. History is a local record of successful queries kept long-term on the device, with an append-only local journal mirror in app-private storage used to restore it if the database is damaged; it is not an official billing statement and is only removed by the manual delete / clear actions in History settings. Re-authorising, replacing a key or switching accounts no longer resets history. Pulse is an unofficial tool; quotas, balance and reset times come from the official services.

Only the primary weekly window is used; invalid, missing or untrusted timing is not estimated. History does not bridge resets or long gaps, generate samples or make extra requests.

## ClipLog · 全局剪贴板

ClipLog has a separate, optional permission for Mnemo (知忆), off by default. Only with approval in both apps can Mnemo read non-sensitive text from ClipLog. This is separate from wake-up checks and does not filter local history. Mnemo is not part of this release.

ClipLog 3.0.6 records **text only** that you select or newly copy or cut in other apps (up to about 100,000 characters per entry); it does not collect images or files. Content copied before installing cannot be recovered. History is stored encrypted on your phone, with the key held by Android. Clipboard history is not uploaded according to the published app description; ClipLog uses the network for update checks and downloads, and opts out of Android app backup. Uninstalling the app or clearing its data deletes all history, so keep anything important separately.

ClipLog asks for nine permissions in total: the Shizuku grant (auto-record only), Internet and install-unknown-apps (Check for updates only), start-on-boot (only to restore a previously enabled floating panel or auto-record after boot or an update; can be turned off in Settings → Background & auto-start), the overlay (draw over other apps, used for the floating bubble and history panel), running in the background (while recording, a running-status notice is requested; Android controls its visibility and dismissal), and sending notifications (permanent notification and recording status). Auto-record does not use accessibility; the keyboard-avoidance accessibility service is optional. Using the paste keyboard requires enabling it as an input method in Android. An exact alarm is declared for recovery when enabled; the system can delay or prevent restoration.

**Auto-record** reads new copies from the clipboard through Shizuku and only reacts to copies made after it is turned on; it needs permission to send notifications and to run in the background. It may attempt auto-restore after reboot, app update or cleanup if enabled and Shizuku is ready; check the connection and recording status. Very fast consecutive copies may be missed. Save current, history browsing and search, favorites, merging, the floating panel, the quick-settings tile, the permanent notification, the paste keyboard and theme settings all work without Shizuku.

ClipLog asks Android to block screenshots of History and its floating history panel. Some sensitive previews are hidden, but entries may still contain passwords, codes or keys. Capture or display may continue while locked, and the paste keyboard may show history in sensitive fields. Stop capture before copying private text and remove unneeded entries.

## DualView · 内外屏联动

DualView 3.0.8 stays offline except for Check for updates; its locally stored content is not uploaded according to the published app description. Outer-screen photo copies (synced manually from PhotoFrame or picked from the system album), studio handwritten signatures, text and layouts are stored only in the app’s own storage and are not backed up; uninstalling or clearing data deletes them, so keep your originals. Manual sync with PhotoFrame happens only when you trigger it and copies only frames and related settings; deleting on one side does not affect the other. Outer-screen text-board content only lasts until you close the app and is never written to storage. Dual display requires model PLP120 and Shizuku.

DualView asks for nine permissions in total: Internet and install-unknown-apps (Check for updates only), the Shizuku grant (dual display only: lighting the outer screen, keeping the dual-screen session running and isolating outer-screen touches), running in the background (only during background hold, with a permanent notice in the notification shade), sending notifications (ongoing notification and Stop action during background hold), keeping the screen on (only during a background-held dual-display session), boot completion and exact alarms for attempted recovery. Shizuku is required here: without it dual display cannot start and the app is barely usable.

**Accidental-touch protection** only isolates outer-screen touches during dual display; it does not power off hardware or read touch data, and releases on stop, lock or fold. **Outer-screen brightness** applies only to the outer-screen window and never changes system brightness settings.

## PocketPet · 噜噜桌宠

PocketPet 3.0.8 supports Android 11 or later and offers Chinese and English main screens; some lines and settings are still Chinese. It works without an account or Shizuku and uses the network only for user-initiated updates. The pet artwork you choose, rules, daily schedule and settings stay on your device. Thermal and power-saving signals are processed on-device for adaptive rendering.

The app asks for eight permissions: Internet and install-unknown-apps (Check for updates only), exact alarms (attempted recovery after task removal), drawing over other apps (to show your pet), sending notifications (running status and a backup menu entry), running in the background, background running for this particular purpose (both keep the pet visible), and boot completion for automatic restore. Exact alarms are used for attempted recovery; timing and success depend on Android.

There are also two independent, optional accessibility services that you must enable yourself in Android Settings. Neither is needed for ordinary pet play.

- **Full-colour touch-through:** Keeps the pet’s original colors. Use the notification for the menu, or enable long press and single-touch replay in Schedule. The optional full-colour service can now perform gestures without reading or capturing the screen. Replay is off by default. When enabled, taps and swipes are replayed on release. Multi-touch is not forwarded. Replay can cause delays, unintended taps or interrupted gestures. Turn it off before sensitive tasks.

Media playback, battery level, temperature, shake and hinge angle can trigger reactions locally. Keyboard avoidance uses the position of the keyboard window. Artwork matching and companion statistics stay on the device.
- **Screen-aware responses:** only while enabled and in apps you have selected, reads visible text on screen and matches it to response rules on your device. It does not take screenshots, act on your behalf, store the original text it reads, or upload anything. Sensitive-screen detection is limited and cannot guarantee that sensitive content is avoided. Avoid selecting private apps such as messaging, password managers and payment apps; turn this feature off when not needed.

Revoke either grant separately under Android Settings → Accessibility → Installed services (names may vary by device). Ordinary pet play still works. See the [PocketPet guide](https://513131lss.github.io/Chimera-Apps/en/apps/pocketpet.html).

## FoldLog · 折叠屏统计

FoldLog 3.0.9 (`studio.sola.foldlog`) supports Android 9 or later. It does not need an account, storage permissions or accessibility services; the background-app list on the Apps page can optionally use Shizuku (logging and statistics work without it). It goes online only for Check for updates. It can optionally use Usage access: when importing history or reconciling screen time it reads the usage summaries and recent events Android stores on this device, and it keeps only device-level durations and counts (interactive / non-interactive, locked / unlocked), never other app names or content. Logging works without the grant, and imported snapshots stay viewable and deletable after you revoke it. A battery-history summary file you pick through the system file picker can be imported as well. Usage access supports history import and seven-day screen reconciliation. Optional Shizuku enables panel detection, app and memory queries and app management. Force stop, disable and background restrictions may interrupt services or notifications. Only the designated signed Ambient app under the same user can read fold and screen summaries, not raw logs.

The app keeps display-state history recognised by Android on your device, along with related times, a manually entered activation date and any undated history. Display time means time recognised by Android, not actual hardware panel on-time; on unsupported devices the state is unknown. Startup has been verified, but Android may interrupt logging, and uninterrupted background operation or accuracy on every device cannot be guaranteed.

A foreground service is used while logging. Sending notifications shows its running status. The check after restart is optional and off by default. You can stop logging and turn the startup check off in the app; notification permission can be withdrawn in Android Settings.

JSON and CSV exports are only created when you choose to export, using a destination you select. These files can contain personal activity history; take care before sharing them. Clearing app data or uninstalling removes the app's local data, but exported copies must be managed separately. See the [FoldLog guide](https://513131lss.github.io/Chimera-Apps/en/apps/foldlog.html).

Settings adds a widget refresh interval (60 minutes by default, presets or a custom 5–1440 minutes); inexact scheduling means Android may delay refreshes. No new permissions. The existing installed-app listing permission is used for the Apps page and status widget; optional Shizuku shows the background-app list and memory on-device.

The existing refresh interval defaults to 60 minutes, with presets or 5–1440 minute custom intervals. Optional Shizuku supplies the background-app and memory list; logging, statistics and backup do not require it. Actual scrolling and rendering depend on the device and widget host.

## Portal · 任意门

Portal 3.0.7 (`studio.sola.portal`) supports Android 9 or later, needs no account, requests **no internet permission**. It pins up to three apps you choose as always-on floating bubbles and reads only notifications from those pinned apps for badges and the preview panel; notification text is used in memory for display and not saved according to the app description. Tapping an entry opens that app. The system notification listener can access notifications from other apps; the described filtering is app behaviour, not an Android restriction on which notifications it can see. Disable access if previews are not needed. Portal allows Android backup of eligible app data; the system determines backup behaviour.

Permissions and optional grants: display over other apps (bubbles and panel), send notifications (service notice), foreground service (keeps the service running), start on boot and exact alarms (restores bubbles after boot, update or being killed; restore can be turned off and a manual Stop stays stopped), notification access (only for pinned apps, optional), and accessibility service (keyboard avoidance only: checks whether the soft keyboard is open and where, never reads or stores screen content; optional, sensitive). 2.4 removes Usage access and auto-hide inside apps; recovery checks are subject to Android limits and do not bypass force-stop. Reopen manually after force-stop. Floating windows and opening apps work without the optional grants. See the [Portal guide](https://513131lss.github.io/Chimera-Apps/en/apps/portal.html).

## Shizuku

Auto-record in ClipLog 3.0.6 makes Shizuku optional (PhotoFrame, BatteryTime, Pulse, PocketPet and Portal do not need it; only Breath’s experimental local brightness uses it; FoldLog optionally uses it for the background-app list, and neither does the rest of ClipLog). Core dual display in DualView 3.0.8 requires Shizuku: without it dual display cannot start, the outer screen cannot be lit and the app is barely usable. No root is required. Shizuku is a separate third-party open-source tool you authorise yourself to give an app more system access: start it over wireless debugging (Android 11 or later) or root and grant it app by app. Its scope is broader than a clipboard permission, so turn it on only if you trust the app. Stop the relevant feature in the app. To revoke access, switch off its individual grant in Shizuku’s authorised-app list; this applies to all three apps. Uninstalling removes the grant and app data. Shizuku handles its own data; ClipLog uses it to read newly copied text for local history according to the app description. See the [Shizuku notes on the website](https://513131lss.github.io/Chimera-Apps/en/shizuku.html).

## Background activity and removal

Background activity supports features such as photo rotation, battery monitoring, lighting, account refresh, clipboard recording, dual display, pets, display-time logging and floating shortcuts. Continuous operation can increase battery use; recovery is not guaranteed by the foreground-service or exact-alarm declarations. Android may interrupt services or restrict notification and accessibility access for sideloaded apps. Startup or recovery settings vary by app; turn off the feature and auto-restore if no longer needed. Search Android Settings for relevant special access and revoke it. Stopping a feature is not revoking its Shizuku or accessibility grant. Clearing data or uninstalling removes local app data; exported or shared copies and eligible system backups need separate management. See [installation, permissions and revocation](https://513131lss.github.io/Chimera-Apps/en/trust.html).

Feedback is voluntary. GitHub Issues are public and subject to [GitHub’s Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). Describe problems without posting sensitive information or personal history exports. You can also use Issues to ask about permissions.

## Overlays and voluntary feedback

Portal, ClipLog, BatteryTime, Pulse and PocketPet can hide their overlays based on their own window state. This option is off by default and adds no permissions to inspect other apps. If you contact the developer through WeChat, WeChat handles the messages. Do not send sensitive information.
