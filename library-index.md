# English Quiz — library index

Every PDF gets the next running number (01, 02, 03 ...), whatever its file name was. Its sentences continue the sentence count.

| No. | Name in the app | Sentences | Original PDF file |
|---|---|---|---|
| 01 | 01 · Everyday Spoken Routine – Part 1 (1–10) | 1–10 | 1-10.pdf |
| 02 | 02 · Everyday Spoken Routine – Part 2 (11–20) | 11–20 | 02.pdf |
| 03 | 03 · Everyday Spoken Routine – Part 3 (21–30) | 21–30 | Everyday_Spoken_Routine___Part_3__Items_21_30__2.pdf |
| 04 | 04 · California Life (31–40) | 31–40 | __أساسيات_الحياة_اليومية_في_كاليفورنيا___الجزء_الأول_.pdf |
| 05 | 05 · California Life (41–50) | 41–50 | __أساسيات_الحياة_اليومية_في_كاليفورنيا___الجزء_الثاني_.pdf |
| 06 | 06 · Day 2 – Shopping & Services (51–60) | 51–60 | Day2_Part1_1_to_10.pdf |
| 07 | 07 · Day 2 – Driving & Services (61–70) | 61–70 | Day2_Part2_11_to_20.pdf |
| 08 | 08 · Day 3 – Communication & Daily Operations (71–80) | 71–80 | Day3_Part1_1_to_10.pdf |
| 09 | 09 · Day 3 – Communication, Schedule & Daily Operations (81–90) | 81–90 | Day3_Part2_11_to_20.pdf |
| 10 | 10 · Day 4 – Workplace, Operations & Logistics (91–100) | 91–100 | 10-_Part_1__Sentences_1-10_.pdf |
| 11 | 11 · Day 4 – Workplace, Operations & Logistics – Part 2 (101–110) | 101–110 | 11.pdf |
| 12 | 12 · Day 5 – Finance, Transactions & Official Documentation (111–120) | 111–120 | 12.pdf |
| 13 | 13 · Day 5 – Finance, Transactions & Official Documentation – Part 2 (121–130) | 121–130 | 13.pdf |
| 14 | 14 · Day 6 – Maintenance, Road Safety & Emergencies (131–140) | 131–140 | 14.pdf |
| 15 | 15 · Day 6 – Maintenance, Road Safety & Emergencies – Part 2 (141–150) | 141–150 | 15.pdf |
| 16 | 16 · Day 7 – Essential Action Verbs & Weekly Application (151–160) | 151–160 | 16.pdf |
| 17 | 17 · Day 7 – Essential Action Verbs & Weekly Application – Part 2 (161–170) | 161–170 | 17.pdf |
| 18 | 18 · Day 8 – Banking, Documents & Administrative Tasks (171–180) | 171–180 | 18.pdf |
| 19 | 19 · Day 8 – Banking, Documents & Administrative Tasks – Part 2 (181–190) | 181–190 | 19.pdf |
| 20 | 20 · Day 9 – Support, Operations & Problem Resolution (191–200) | 191–200 | 20.pdf |
| 21 | 21 · Day 9 – Support, Operations & Problem Resolution – Part 2 (201–210) | 201–210 | 21.pdf |
| 22 | 22 · Day 10 – Technology, Apps & Navigation (211–220) | 211–220 | 22.pdf |
| 23 | 23 · Day 10 – Technology, Apps & Navigation – Part 2 (221–230) | 221–230 | 23.pdf |
| 24 | 24 · Day 11 – Housing, Streets & Daily Errands – Part 1 (231–240) | 231–240 | 24.pdf |
| 25 | 25 · Day 11 – Housing, Streets & Daily Errands – Part 2 (241–250) | 241–250 | 25.pdf |
| 26 | 26 · Day 12 – Dining, Retail & Personal Services – Part 1 (251–260) | 251–260 | 26.pdf |
| 27 | 27 · Day 12 – Dining, Retail & Personal Services – Part 2 (261–270) | 261–270 | 27.pdf |
| 28 | 28 · Day 13 – Clinics, Health Insurance & Pharmacy – Part 1 (271–280) | 271–280 | 28.pdf |
| 29 | 29 · Day 13 – Clinics, Health Insurance & Pharmacy – Part 2 (281–290) | 281–290 | 29.pdf |
| 30 | 30 · Day 14 – Government, Mail & Civic Life – Part 1 (291–300) | 291–300 | 30.pdf |
| 31 | 31 · Day 14 – Government, Mail & Civic Life – Part 2 (301–310) | 301–310 | 31.pdf |
| 32 | 32 · Day 15 – Taxes, Credit & Billing – Part 1 (311–320) | 311–320 | 32.pdf |
| 33 | 33 · Day 15 – Taxes, Credit & Billing – Part 2 (321–330) | 321–330 | 33.pdf |

**Next one to add:** 34 — sentences 331–340

Content (`LIBRARY`, `WORDS`, dictionaries) is in `data.js`; the code and versions are in `app.js`. Listen mode is in `listen.js`.

## Checklist for adding the next PDF

There are **no recordings** in this app. Never add an `audio` field or an `audio/` folder.

1. Add the new entry at the end of `LIBRARY` in `data.js` (`name`, `tr`, `sentences`; numbers continue from the last one).
2. Add each sentence's target word to `WORDS`: `NNN: ['word or phrase', 'Arabic meaning']`. Take it from the PDF's word column; if there is no meaning, write a short one and say so.
   - **No repeated key words:** a single word may be a key word only once in the whole app (phrases of two words or more may repeat). If a new one repeats, keep the older one and pick another word from the new sentence, keep the sentence, write its Arabic meaning, apply the same change to the word column of the new PDF and its page image, and list every change to the owner.
   - First run `python3 filter-pdf.py NEW.pdf NN` (keep NEW.pdf outside `pdf/`): it replaces repeated key words and writes `pdf/NN.pdf`, the page image and `new-words-NN.txt`. Use those words in `WORDS`. Review each choice; override with `ROW=Word:meaning`.
3. Save the original PDF as `pdf/NN.pdf` and its page image(s) as `pdf/NN-1.png`, `NN-2.png`, …
4. Add the row to the table above and update **Next one to add**.
5. Bump `LIB_VERSION` in `app.js` and `VERSION` in `sw.js`.
- **Version:** raise `APP_VERSION` and `APP_DATE` in `app.js` (same number as `VERSION` in `sw.js`, e.g. v60 and sq-app-60), and tell the owner the new version.
6. Run `python3 check-words.py` until it prints `ALL GOOD`. Missing words go in `WORD_DICT` (sentence-specific meanings in `CONTEXT_WORD_DICT`) in simple Egyptian Arabic. Notes about PDFs missing from your local copy are expected for old files.
- **How to use:** if an update changes how the app looks or works, update How to use (`showGuide` and `GUIDE_MORE` in `app.js`) in both English and Arabic.
7. Do not change `dialogs.js`, the Black Stone logo and footer, or the copyright lines.

## Original PDFs inside the app (`pdf/NN.pdf`)

The original PDFs are stored in the `pdf/` folder next to `app.js`, named by their number (`pdf/01.pdf`, `pdf/02.pdf`, …). Set Settings → Mode → **Original**, then tap a PDF in the list to open its original file inside the app.
Files uploaded for 01–03 and 10 had slightly different names than the first ones listed in the table above (`Everyday_Spoken_Routine___Part_1__Items_1_10_.pdf`, `…Part_2__Items_11_20_.pdf`, `…Part_3__Items_21_30_.pdf`, `10.pdf`); they are the same PDFs, now stored under the numbers.
For every new PDF, also save its original as `pdf/NN.pdf` (checklist step 3).
The in-app viewer (zoom, Fit, Small, pinch) shows page images made from each PDF: `pdf/NN-1.png` (and `NN-2.png`, … for more pages), rendered at 200 dpi with `pdftoppm -r 200 -png -singlefile`. If the images are missing, the viewer falls back to showing the PDF file itself (no zoom buttons). Ask Claude to make the images together with the PDF.

## Voice

There are no recordings. Sentences, words and dialogues are read by ElevenLabs (your key, or the three published files `voice-words.json`, `voice-dialog.json`, `voice-tap.json`), otherwise by the phone voice. After adding a PDF or changing a dialogue, open App voice, tap Make voice file, and upload every file it gives you, one at a time (big files are split into numbered parts). Only new items cost credit.
