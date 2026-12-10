# Lingua — personal multilingual reading app (v11)

Lingua is an iPhone-friendly Progressive Web App for reading graded stories in French, German, Italian, Spanish, Mandarin Chinese and Japanese. It is designed for one person, with local storage and no account, subscription, ads or backend.

## What's new in v11 — public-domain classics shelf\n- Added a dedicated Books tab with two public-domain classics: *Alice's Adventures in Wonderland* and *The Wonderful Wizard of Oz*.\n- Each book starts with an opening selection, includes a direct Project Gutenberg source link, and can be read in English, French, German, Italian, Spanish, Chinese or Japanese.\n- Non-English versions are generated on demand with MyMemory and cached locally; readers can show or hide the original English sentence alongside the translation.\n- Word tapping uses Lingua's existing dictionary and vocabulary tools. The current release includes opening selections, not the complete novels; the source links lead to the full books.\n\n## What's new in v10 — deeper Mandarin library
- **78 stories total:** 12 in French, German, Italian, Spanish and Japanese; 18 in Mandarin.
- **Six new original Mandarin stories:** three A2, two B1 and one B2, each with 17–24 aligned Chinese/English sentences.
- New stories explore everyday life, family memory, mountain communities, late-night travel, creative work and reconciliation.
- Existing reading, vocabulary, progress, backup/restore and language tools remain intact.

## What's new in v9 — story-first expansion
- **72 stories total:** 12 in each of the six supported languages.
- **18 new substantial stories:** three per language, each with 15 sentence-aligned source/English pairs (270 new translated sentence pairs).
- **Fixed the original prototypes:** all 30 original 2–3 sentence samples now have five additional sentences each (150 more aligned pairs), so the library no longer contains those tiny prototype fragments.
- **Classic fable retellings:** six original learner-friendly retellings inspired by traditional Aesop fable plots. These are not copied from modern books or translations.
- **Original narratives:** twelve new stories about community, travel, family history, nature, work and everyday life.
- **Story length is visible:** library cards and the reader show the sentence count.
- Existing vocabulary, review scheduling, reading progress, backup/restore and language tools are preserved.

### New v9 stories

| Language | New stories | Levels |
|---|---|---|
| French | *Le lion et la petite souris*; *La dernière lumière du phare*; *Le jardin derrière la gare* | A2, B1, A2 |
| German | *Der Hase und die Schildkröte*; *Der Brief im alten Koffer*; *Die Bäckerei am Morgen* | A2, B1, A2 |
| Italian | *Il vento e il sole*; *La biblioteca delle cose perdute*; *Il sentiero delle lucciole* | A2, B1, A2 |
| Spanish | *La gallina de los huevos de oro*; *La estación de las bicicletas*; *El mapa de la abuela* | A2, B1, A2 |
| Mandarin | *狐狸和葡萄*; *海边的旧灯塔*; *雨天的书店*; plus six v10 stories | A2–B2 |
| Japanese | *北風と太陽*; *小さな駅の忘れ物*; *森の図書館* | A2, B1, A2 |

## Existing features\n- Public-domain Books shelf with selectable reading language and optional English side-by-side
- Combined library with language and CEFR/band filters
- Tap-to-open word sheets, curated glosses, parts of speech, Mandarin pinyin and Japanese readings
- Sentence translations hidden until requested
- Device text-to-speech where supported
- Save and search vocabulary; export vocabulary as CSV
- Sentence analyzer for pasted text
- Language Engine v2: Unicode-aware segmentation, small offline lexicons, optional online Wiktionary/Jisho lookups, pinyin-pro readings, MyMemory translation, conservative inflection candidates and heuristic grammar hints
- Spaced repetition, learning dashboard, daily goals and continue reading
- Full JSON backup and restore for local learning data
- Local progress and lookup cache

## Run on a computer
Extract the ZIP. From the `polyglot_reader` folder run:

    python3 -m http.server 8000

Open `http://localhost:8000` in a browser. On Windows, `py -m http.server 8000` may be used if Python is installed. Opening `index.html` directly works for a preview, but service workers require localhost or HTTPS.

## Install on iPhone
The app must be served from an HTTPS website to install as a home-screen PWA. Open the HTTPS address in Safari, then Share → Add to Home Screen. A local computer's `localhost` address is not automatically accessible from the iPhone. The app is not a native App Store app.

## Data and privacy
Saved vocabulary, reading position, completed stories, review schedules, activity streaks and preferences stay in the browser's local storage/cache on that device. There is no cloud sync or account. Clearing Safari website data can erase this information. In Progress → Backup your Lingua data, export a full JSON backup to preserve your learning data, then restore that file on this or another device. Vocabulary can also be exported separately as CSV.

## Online language services
- Wiktionary REST API: definitions and parts of speech when entries are available.
- Jisho: Japanese readings and English definitions.
- pinyin-pro: Mandarin pinyin for unknown words.
- MyMemory: optional contextual translation.

These services are best-effort and may be unavailable, rate-limited, ambiguous or incomplete. The app does not claim full dictionary coverage or professional translation quality. Previously cached lookups may be available offline.

## Content and rights\nThe two Books shelf source texts are opening selections from Project Gutenberg eBooks #11 and #55, both identified by Project Gutenberg as public domain in the United States. The full source books are linked from their reading screens. Translations in the Books shelf are generated at runtime by MyMemory, cached on the device and are not professionally reviewed; translation availability depends on the online service. Public-domain status and translation rights can differ by country and edition.\n
The six fable stories are newly written learner-level retellings based on traditional Aesop plots; no modern copyrighted translation or contemporary children's book text has been copied into the app. The six v10 Mandarin stories, the other twelve v9 stories and the continuations of the original prototype stories are original Lingua practice narratives. Difficulty labels are editorial estimates, not formal CEFR certification. Public-domain status can differ by country and by translation/edition, so future source-text imports must be checked individually before reuse.

## Known limitations
- The library is now larger, but still a starter collection rather than a professionally edited commercial graded-reader catalogue.
- C1/C2 and B2 filters may have few or no stories.
- European inflection matching is conservative; it can miss irregular forms or propose candidates that do not match.
- Japanese word readings and Chinese segmentation can be ambiguous without full sentence-level morphological analysis.
- Grammar hints are lightweight heuristics, not a complete grammar parser.
- Story vocabulary and translations are manually authored but have not undergone professional human editorial review.
- Audio uses voices installed on the device/browser; voice quality and availability vary.
- Local-only data means there is no cross-device sync or automatic backup.

## Tests
From the project folder:

    node tests/engine-smoke-test.cjs
    node tests/learning-model-test.cjs
    node tests/story-data-test.cjs
