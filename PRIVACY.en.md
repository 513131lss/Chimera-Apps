# Permissions & privacy · Preview 02

[简体中文](PRIVACY.md) · [Back to the English guide](README.en.md)

This notice covers Shiguang 1.11, Xuke 1.5 and Breath 1.5. None of these APKs declares Android’s `INTERNET` permission. This does not cover network activity by Android, photo providers, GitHub or other apps.

## Shiguang · 拾光

Photos you select are used for local frames, widgets and wallpaper. Treat imported photos as copies: deleting the original may not remove an imported copy. Consider who can see your home screen. If you separately install a compatible version of Duet (双映), that companion app can read frame content through the integration for display. Duet is not part of this release. Recent versions of Duet can keep a separate copy via manual sync. Deleting a photo in Shiguang does not delete a copy in Duet.

## Xuke · 续刻

Xuke estimates remaining time on your device using Android’s battery level, current and charging status. Notifications display background monitoring status. An optional overlay shows estimates over other apps. Your system determines whether promoted notifications appear. You can also view estimates inside the app only.

## Breath · 呼吸

The overlay permission lets Breath draw along the screen edges. **Notification access is different from permission to send notifications.** Access can expose sensitive content from other apps and is used for notification effects or related media events. Leave it off if you don’t need those features. You can revoke it under Notification access in Android settings. Permission to send notifications is used to show Breath’s own service status.

## Background activity and removal

Foreground services support slideshows, monitoring or lighting. The optional startup check uses Android’s boot broadcast and is off by default. Stop services and disable recovery in the app, or revoke permissions in Android settings. Clearing app data or uninstalling removes private app data. Keep original photos and other important files separately. Copies already shared or saved elsewhere must be managed separately.

Feedback is voluntary. GitHub Issues are public and subject to [GitHub’s Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). Describe problems without posting sensitive information. You can also use Issues to ask about permissions.
