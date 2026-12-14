# My Study App

A mobile-friendly offline study dashboard built with plain HTML, CSS, and JavaScript.

## Features

- Daily study goal
- Subject overview
- Eight subject categories
- Create subjects with your own names and colors, add flashcards, and remove cards you do not need
- Filter subjects, select individual cards, and study only your selection
- Searchable flashcards
- Add new cards
- Flashcard study and quick review modes
- Local progress saved in the browser
- English and Bengali interface languages
- Light/dark themes and four accent colors
- Daily Android study reminders with selectable device-default or gentle-chime ringtone
- Import an audio ringtone from the Android device picker for study reminders
- Test notifications to verify notification permissions and sound
- Capacitor configuration for Android

## Run locally

Open `www/index.html` directly, or serve the `www` directory with any static server:

```sh
npx serve www
```

## Android

Install dependencies and add or sync the Android platform:

```sh
npm install
npx cap add android
node scripts/configure-android-build.js
npx cap sync android
npx cap open android
```

The Android build requests notification access when a reminder is enabled and
Android's exact-alarm access when needed. Reminder delivery is subject to the
device's notification and alarm permissions. Use **Send test notification** in
Settings to verify notification delivery and the selected ringtone. The gentle
chime is generated into Android's raw resources during the build.
Imported ringtones are selected through Android's document picker and stored as
notification-channel sounds; choose the imported tone in Settings and save to
apply it to the daily reminder.
