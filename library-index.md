# Sentence Quiz — library index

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

**Next one to add:** 13 — sentences 121–130

## Checklist for adding the next PDF (12, 13, …)

1. Add the new entry at the end of `LIBRARY` in `app.js` (name, `tr`, `sentences` – numbers continue from the last one).
2b. Put the original PDF in `pdf/` with the same number (`pdf/12.pdf`) so Mode → Original can open it, plus its page image(s) `pdf/12-1.png` (see the section at the bottom).
3. Add its row to the table above.
4. Bump `LIB_VERSION` in `app.js` (so old saved sessions are not resumed) and `VERSION` in `sw.js` (so phones fetch the new files).
5b. Add the 10 sentences' target words to `WORDS` in `app.js`: `NNN: ['word or phrase', 'Arabic meaning']` (used by Mode → Words). Take them from the PDF's word column; if it has no meaning, write a short one and say so.
6. Run `python3 check-words.py app.js`. It must print `ALL GOOD`: every sentence has a `WORDS` entry, every word has an Arabic meaning, counts match (sentences = translations), numbering continues. If it lists words, add them to `WORD_DICT` (and sentence-specific meanings to `CONTEXT_WORD_DICT`) in simple Egyptian Arabic, then run it again.
8. The "Last update" date on the home screen changes by itself after upload.

## Original PDFs inside the app (`pdf/NN.pdf`)

The original PDFs for 01–11 are stored (add pdf/12.pdf if missing) in the `pdf/` folder next to `app.js`, named by their number (`pdf/01.pdf` … `pdf/11.pdf`). Set Settings → Mode → **Original**, then tap a PDF in the list to open its original file inside the app.
Files uploaded for 01–03 and 10 had slightly different names than the first ones listed in the table above (`Everyday_Spoken_Routine___Part_1__Items_1_10_.pdf`, `…Part_2__Items_11_20_.pdf`, `…Part_3__Items_21_30_.pdf`, `10.pdf`); they are the same PDFs, now stored under the numbers.
For every new PDF, also save its original as `pdf/NN.pdf` (checklist step 2b).
The in-app viewer (zoom, Fit, Small, pinch) shows page images made from each PDF: `pdf/NN-1.png` (and `NN-2.png`, … for more pages), rendered at 200 dpi with `pdftoppm -r 200 -png -singlefile`. If the images are missing, the viewer falls back to showing the PDF file itself (no zoom buttons). Ask Claude to make the images together with the PDF.

## Voice

There are no recordings. Sentences and words are read by ElevenLabs (your key, or `voice-words.json`), otherwise by the phone voice. After adding a PDF, open App voice and make the voice file again.
