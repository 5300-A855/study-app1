# My Study App

A mobile-friendly offline study dashboard built with plain HTML, CSS, and JavaScript.

## Features

- Daily study goal
- Subject overview
- Eight subject categories
- Searchable flashcards
- Add new cards
- Flashcard study and quick review modes
- Local progress saved in the browser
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
npx capacitor add android
npx capacitor sync android
npx capacitor open android
```