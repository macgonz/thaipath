# ThaiPath: Learn Thai (English & Filipino)

ThaiPath is a Thai course for beginners through to near-fluent learners. Lessons are explained in English, Filipino or both.
The lessons work fully offline. The **Talk** tab lets you practise real conversations with Ploy, an AI partner, by typing or by voice.

## Download

| Device | How |
|---|---|
| **Android** | Download **[ThaiPath.apk](https://github.com/macgonz/thaipath/raw/apk/ThaiPath.apk)**, open it and tap **Install**. If asked, allow "Install unknown apps". |
| **iPhone / iPad** | Open **https://macgonz.github.io/thaipath/** in **Safari**, tap **Share › Add to Home Screen**, then open it from the icon. It works offline after the first visit. |
| **Computer** | Open https://macgonz.github.io/thaipath/ in Chrome. |

Both download links always point to the latest build.

## What's inside (v2.1)

* **Course:** 6 levels and 60 units, with about 1,050 words and 187 example sentences. Every entry has Thai script, romanization, English and Filipino.
  The levels are Foundations, The Thai Script, Elementary, Intermediate, Upper-Intermediate and Advanced/Expert. Advanced covers royal vocabulary, the Isan and Northern dialects, slang and proverbs.
* **Tone colours:** every romanized syllable is coloured by its tone (mid, low, falling, high, rising), with pitch-shape icons.
* **Exercises:** meaning ↔ Thai, listening, naming the tone, consonant class, working out a tone from the rules, building sentences and matching.
* **Progress:** you unlock the next unit by scoring 80% or more on its quiz. You can skip a whole level by scoring 85% or more on its level test.
* **Review:** spaced-repetition flashcards, a script trainer (44 consonants, vowels, tone-rule table, drills) and a searchable word list.
* **Talk with Ploy:** six situations (meeting people, the market, ordering food, taxi, work, free chat). Talk runs through **your Claude account**, so in the APK or iPhone app it opens in Claude.
  * **Chat mode:** type in Thai or English and get gentle corrections, translations and suggested replies, matched to your level.
  * **Voice mode:** a two-way spoken conversation. It works where the browser allows the microphone, such as Chrome on a computer.
  * **Practise by voice in the Claude app:** ThaiPath copies Ploy's instructions for your level and situation. Paste them into a new Claude chat and use Claude's voice mode for hands-free speaking practice.
* **Backup and restore** (Settings):
  * automatic backups daily and after every passed quiz or level test;
  * safety backups before any restore, import or reset;
  * the newest 20 backups kept on the device;
  * "Save backup file" to keep a copy in Files, Google Drive or a chat app, and "Restore from file";
  * a backup log of every backup, restore and import.

  Backups kept on the device are deleted if you uninstall the app. Save a backup file to keep your progress safe.
* **Settings:** romanization shown automatically in Levels 1–2, then tap to see it (you can change this). Speech speed, dark mode, and a text code to move your progress.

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
Each vocabulary line has this format: `Thai|romanization|English|Filipino`. Sentences split words with `·` so the app can make word-order exercises.

## Before publishing to Google Play

1. Create a private **release** signing key and store it as GitHub secrets. Never commit it.
2. Build a signed `.aab` (release bundle) instead of the test APK.
3. Decide how other learners will reach Talk. Today it uses the owner's Claude account, so each learner needs their own Claude access, or a small server would be needed later.
4. In the Play Console, add the store listing, screenshots, a privacy policy, a content rating and the data-safety form.
