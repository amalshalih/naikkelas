# Inisiator — Ruang Belajar dan Berkarya ASIB

Static landing page for ASIB's initial learning initiative for teenagers. It emphasizes attendance, practice, responsibility, and tangible progress. It is an inquiry page—not an admissions system or outcome promise.

## Preview
Open `index.html` directly or serve the repository root with a static file server and visit `/inisiator/`. No framework, dependencies, backend, or database are needed.

## Structure
`index.html` is the public page; `assets/css/style.css` provides responsive styling; `assets/js/main.js` handles the mobile menu and generic WhatsApp inquiry. References are relative for the `/naikkelas/inisiator/` project path.

## Deploy
The repository workflow `.github/workflows/deploy-pages.yml` publishes only `inisiator/` to `_site/inisiator/` on pushes to `main` and manual dispatch. In Settings → Pages select GitHub Actions. Share the target URL only after a successful Actions deployment and direct browser check: https://amalshalih.github.io/naikkelas/inisiator/

## ASIB confirmations required
Verify the administrator WhatsApp number in `assets/js/main.js` (draft value `6282138007102`) before publication. Confirm full venue address, Friday start/end and duration, laptop requirements, cohort capacity/process, additional costs, guardian communication and consent. Do not infer the ambiguous earlier time. Confirm safeguarding and any photo/video consent before intake.

No approved campaign image or favicon is assumed. The page has no data storage, backend, tracking, cookies, analytics, or advertising pixels. WhatsApp inquiry is generic; visitors review and send it themselves. Inquiry is not acceptance.
