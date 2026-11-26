# ThaiPath: Learn Thai (English & Tagalog)

ThaiPath is a Thai course for beginners through to near-fluent learners. Lessons are explained in English, Tagalog or both.
The lessons work fully offline. The **Talk** tab lets you practise real conversations with Ploy, an AI partner, by typing or by voice.

## Download

| Device | How |
|---|---|
| **Android** | Download **[ThaiPath.apk](https://github.com/macgonz/thaipath/raw/apk/ThaiPath.apk)**, open it and tap **Install**. If asked, allow "Install unknown apps". |
| **iPhone / iPad** | Open **https://macgonz.github.io/thaipath/** in **Safari**, tap **Share › Add to Home Screen**, then open it from the icon. It works offline after the first visit. |
| **Computer** | Open https://macgonz.github.io/thaipath/ in Chrome. |

Both download links always point to the latest build.

## What's inside (v2)

* **Course:** 6 levels and 60 units, with about 1,050 words and 187 example sentences. Every entry has Thai script, romanization, English and Tagalog.
  The levels are Foundations, The Thai Script, Elementary, Intermediate, Upper-Intermediate and Advanced/Expert. Advanced covers royal vocabulary, the Isan and Northern dialects, slang and proverbs.
* **Tone colours:** every romanized syllable is coloured by its tone (mid, low, falling, high, rising), with pitch-shape icons.
* **Exercises:** meaning ↔ Thai, listening, naming the tone, consonant class, working out a tone from the rules, building sentences and matching.
* **Progress:** you unlock the next unit by scoring 80% or more on its quiz. You can skip a whole level by scoring 85% or more on its level test.
* **Review:** spaced-repetition flashcards, a script trainer (44 consonants, vowels, tone-rule table, drills) and a searchable word list.
* **Talk with Ploy:** six situations (meeting people, the market, ordering food, taxi, work, free chat).
  * **Chat mode:** type in Thai or English, or use the small mic to dictate.
  * **Voice mode:** a two-way spoken conversation. Ploy speaks her replies, and hands-free mode listens again automatically after she finishes.
  * **Help while you talk:** gentle corrections, translations and suggested replies, all matched to your level.
* **Settings:** romanization shown automatically in Levels 1–2, then tap to see it (you can change this). Speech speed, dark mode, and a code to move your progress between devices.

### Talk needs internet and an AI key

Until a small server is set up, enter an Anthropic API key in **Settings › AI conversation**. You can create one at console.anthropic.com. The key is stored only on the device. Everything except Talk works without internet.

### Audio and voice input

ThaiPath uses the device's built-in Thai voice and speech recognition.

* **iPhone/iPad:** Settings › Accessibility › Spoken Content › Voices › Thai › download "Kanya".
* **Android:** Settings › Languages › Text-to-speech › Google › Install voice data › Thai. Also add Thai (ไทย) as a language for voice typing.

## How it's built

```
src/            source: index.html, styles.css, app.js, data/l1–l6.js (all course content)
build.py        builds www/ (offline web app + fonts) and dist/ThaiPath.html (single file)
test/smoke.js   checks the data and the exercise engine:  node test/smoke.js
signing/        fixed TEST signing key, so new APKs install over old ones (not for the Play Store)
.github/workflows/build-apk.yml   every push to main builds the APK (branch "apk") and the website (branch "gh-pages")
```

To edit lessons, change `src/data/lN.js` and push. GitHub rebuilds everything in about 5 minutes.
Each vocabulary line has this format: `Thai|romanization|English|Tagalog`. Sentences split words with `·` so the app can make word-order exercises.

## Before publishing to Google Play

1. Create a private **release** signing key and store it as GitHub secrets. Never commit it.
2. Build a signed `.aab` (release bundle) instead of the test APK.
3. Set up the Talk server, so learners don't need an API key.
4. In the Play Console, add the store listing, screenshots, a privacy policy, a content rating and the data-safety form.
