# Rebook Lens + HomeRhythm | Urban Company independent case study
Static website, no API keys, no build command. Reconstructed from DOC 00–12 and the ten-slide reference. The source dataset and original model weights were not provided. The discovery dashboard displays the supplied 11 Dec 2026 snapshot, not newly collected data. Its interactive classifier is a demonstrative rule-based implementation; its source code is available. HomeRhythm is a newly implemented browser-only hybrid router; its local tests are separate from the original reported results. Research interviews and MVP user tests are AI-simulated, not real. The 24 golden labels are AI-prefilled and unverified.

## Run locally
`python -m http.server 8000` then open http://localhost:8000. For router checks: `node tests.cjs`.

## Deploy without terminal
1. Create a new public repository on GitHub named `uc-rebook-lens` (or another available name). Extract the ZIP and upload the contents of the folder, not the parent ZIP. Commit to main.
2. Vercel Dashboard > Add New > Project > Import the repository. Framework Preset: Other; Root Directory: repository root; Build Command empty; Output Directory `.` (or default static root); no environment variables.
3. Deploy. Check `/engine/`, `/app/`, `/evals/`, `/evidence-log/`, `/research/`, `/docs/` in an incognito window. Replace the reference URLs in the deck with your actual deployment URLs before submission.
4. Upload the AI Evidence Log to Google Docs (or use the created Doc if available), set General access to Anyone with the link > Viewer, then test incognito. Use the Google Doc URL as the evidence-log submission, not merely the website mirror.

## Ethics and scope
No booking, account actions, scraping of UC, offers or price quotes. Local storage only. Maintenance intervals are illustrative, not authoritative rules. Complete at least five real interviews and three real user tests, and manually review 24 golden labels before claiming human evidence. Source-reported model metrics are not independently reproduced. See evidence and research pages.

## Expanded research companion
The `/research/` page links to the 21-page AI-simulated interview and usability report, the 5-page blank fieldwork kit, and two blank CSVs. All role-play remains labeled. Actual research is pending.

## V3 — visual and logic upgrade
- Independent UC-inspired interface: shared branded header, active navigation, accessible sun/moon theme icon, system-font stack, responsive cards, favicon and English chat placeholder. `assets/uc-logo.svg` is a local approximation; original logo image is available from the official UC site at https://www.urbancompany.com/img/images/supply/partner-training/1628575858610-5b0ae4.png?bucket=urbanclap-prod&format=auto&quality=80 . Exact proprietary typography has not been verified. Do not represent this as an official UC product.
- HomeRhythm: persistent reminders with duplicate and three-reminder limit, individual removal, stable calendar UIDs, actual local date formatting, completed-job expiry, plan filters, service-specific aftercare, seasonal window selection, additional safety cues, executable heuristic guard checks. These checks do not guarantee safety. No customer account access or booking action.
- Rebook Lens: readable classification tags, limited negation/off-topic handling, free-text keyword retrieval against nine supplied snapshot topics and explicit unknown-data responses. No raw corpus, no new scraping, no original model recreation.
- Regression test result: 14/14 routing and 26/26 assertions. All seven HTML entry points inspected for local links and duplicate IDs; browser launch could not navigate due to environment policy, so V3 browser verification is pending on the user's PC. Run `node tests.cjs` to retest. Tests are development checks, not an independent evaluation.
- All supplied research PDFs and AI evidence limitations retained; real research records must be added only when collected. Deployment and final PDF hyperlinks not updated.
