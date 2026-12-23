# Nepal Driving Academy · नेपाल ड्राइभिङ एकेडेमी

[Study online](https://ekataghimire.github.io/nepal-driving-academy/)

The site covers the shared 2082/83 written examination for **A (motorcycle, scooter, moped)** and **K (scooter, moped)**. Nepali appears first with English underneath. Learning, practice, revision and exams use the same 500 questions and 2,000 options. The app works without a translation service.

## Sources and scoring

[Department of Transport Management publication](https://dotm.gov.np/content/112/written-test-questions-2082-83-for--ak--class/) · [English PDF](https://giwmscdnone.gov.np/media/files/Category%20AK%202082-83%20English%20%281%29_jfsw4vq.pdf) · [Nepali PDF](https://giwmscdnone.gov.np/media/pdf_upload/Category%20AK%202083%20Ques%20Printable_ynjrqzy.pdf)

The English booklet supplies the wording, option order, printed keys and 85 sign images. Page numbers count from the PDF cover. Questions spanning two pages cite the first. The original English PDF has SHA-256 digest `e703880ec2022d3ae5e45b784334f08bb623196cf469cd374d06b2e296de6426`.

**Nepali is a study translation.** It was machine-assisted and edited for terminology and meaning. It has not been independently certified. For each question ID in `nepali.js`, the first string is the prompt followed by the four options in English source order. The English answer index in `questions.js` starts at zero.

The mock exam draws 6 operation, 5 law, 3 technical, 2 pollution, 3 accident and 6 sign questions. Each is worth four marks. The timer submits at 30 minutes. A score of 60/100 passes. Skipped questions count as missed. All missed questions are available for retry.

Progress stays in this browser under `nda-ak-stats-v1` and `nda-ak-journey-v1`. Two consecutive correct attempts mark a question as mastered. Older local records remain untouched and are excluded from this bank.

## Source issues

The printed keys have different tick positions for these IDs. Letters indicate positions only, since the two editions may differ in wording or order. The site retains the English ticks and flags these items after answering.

| Question | English | Nepali position |
|---|---|---|
|178|D|A|
|215|D|C|
|237|B|D|
|286|B|C|
|310|A|B|
|322|D|C|
|415|D|A|
|454|C|B|

Q286 attributes battery charging to the motor controller. Q310 says a fuse increases speed. These appear to be key errors. Q415 repeats Red. Q22 includes “Warships” in the emergency vehicle option, Q307 has an extra closing parenthesis and Q427 appears to truncate a beverage name. Check the official material and seek qualified instruction before relying on any disputed answer for riding.

## Run and validate

From the repository root with Node 20+ and Python 3 installed, run

```sh
node validate.js
python -m pip install playwright
python -m playwright install chromium
python -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/ or use a second terminal to run

```sh
python test_browser.py
python test_browser.py https://ekataghimire.github.io/nepal-driving-academy/
```

The validator checks all IDs, translations, numerical values, scripts and topic maps. A fixed checksum guards the complete English export including order, keys and pages. Recheck against DoTM before changing the checksum. The browser suite exercises every lesson at 375 and 1320 pixels, reload and resume, practice, revision, hidden exam answers, scoring, retries, time expiry and console errors.
