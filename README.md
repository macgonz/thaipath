# ThaiPath: Learn Thai (English & Tagalog)

**v2:** redesigned interface, tone-coloured romanization, and a **Talk** tab to practise conversation with Ploy (AI), by chat or by voice. Talk needs internet and an Anthropic API key in Settings › AI conversation; everything else works offline.

ThaiPath is an offline Thai course with 6 levels and 60 units. It goes from the 5 tones to royal vocabulary, dialects and proverbs.

* **Content:** about 1,050 words and 187 example sentences. Every entry has Thai script, romanization with tone marks, English and Tagalog.
* **Exercises:** meaning ↔ Thai, listening, tone ID, consonant class, tone-rule calculation, sentence building and matching.
* **Progress:** you unlock the next unit by scoring 80% or more on a unit quiz. You can skip a whole level by scoring 85% or more on its level test.
* **Review:** a spaced-repetition deck, a script trainer (44 consonants, vowels, tone-rule table and drills) and a searchable dictionary.
* **Romanization:** shown automatically in Levels 1–2. From Level 3 you tap to see it. You can change this in Settings or with the **Aa** button.
* **Moving progress:** Settings › *Move progress between devices* gives you a code to copy from one device and paste on another.

## Project layout

```
src/            source: index.html template, styles.css, app.js, data/l1–l6.js (all course content)
build.py        builds www/ (PWA + Capacitor web assets) and dist/ThaiPath.html (single file)
test/smoke.js   validates the data and runs the exercise engine:  node test/smoke.js
www/            build output (Capacitor webDir)
```

To edit lessons, change `src/data/lN.js` and run `python3 build.py`. Each vocabulary line has this format:
`Thai|romanization|English|Tagalog`. Sentences split words with `·` so the app can make word-order exercises.

## 1. Use it now

| Device | How |
|---|---|
| Android | Copy `dist/ThaiPath.html` to the phone and open it in Chrome. Or host `www/` (see below) and choose **Install app**. |
| iPhone / iPad | Host the `www/` folder once (see below), open it in Safari, then **Share › Add to Home Screen**. After the first visit it works offline. |

**Free hosting in 2 minutes:** go to https://app.netlify.com/drop and drag the `www` folder onto the page. You get an https link. GitHub Pages also works.

**Audio** uses the device's Thai voice:

* **iOS:** Settings › Accessibility › Spoken Content › Voices › Thai › download "Kanya".
* **Android:** Settings › Languages › Text-to-speech › Google › Install voice data › Thai.

## 2. Publish to Google Play (Capacitor, fully offline)

On a computer with Node 20+ and Android Studio:

```bash
npm install
npx cap add android
npx @capacitor/assets generate --iconBackgroundColor '#3b2a8a' --splashBackgroundColor '#f7f3ec'   # uses resources/icon.png
npm run android            # builds, syncs and opens Android Studio
```

In Android Studio, go to **Build › Generate Signed App Bundle** to get an `.aab` file. Upload it in the Play Console (one-time $25 developer fee).

* The app talks through the `@capacitor-community/text-to-speech` plugin. This is needed because Android WebView has no built-in speech.
* The Android back button already works.
* Before publishing, change `appId` in `capacitor.config.json` to your own reverse-domain ID (for example `com.yourname.thaipath`).

Play Store checklist:

* App name and descriptions in English (and optionally Filipino).
* At least 2 phone screenshots and a 512×512 icon (`www/icons/icon-512.png`).
* A privacy policy URL. The app collects no data, so a single page saying so is enough.
* Content rating questionnaire: Education, everyone.
* Data safety form: "No data collected".

**Alternative (no Android Studio):** host `www/`, then open https://www.pwabuilder.com, enter your URL and download the Android (TWA) package.

## 3. App Store (later)

Run `npx cap add ios && npm run ios`. This needs a Mac with Xcode and an Apple Developer account ($99/year). The same code runs on iPhone and iPad.
