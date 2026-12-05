# Inisiator — Ruang Belajar dan Berkarya ASIB

Static landing page for ASIB's initial learning initiative for teenagers. It emphasizes showing up, practice, responsibility, and tangible progress. It is an information and inquiry page, not an admissions system or a promise of outcomes.

## Target URL

<https://amalshalih.github.io/naikkelas/inisiator/>

The URL is not live until GitHub Pages is enabled for this repository and its deployment workflow succeeds.

## Planned structure

```text
.
├── .github/workflows/deploy-pages.yml
├── inisiator/
│   ├── index.html
│   ├── assets/css/style.css
│   ├── assets/js/main.js
│   └── README.md
└── README.md
```

Only `inisiator/` will be included in the Pages artifact, at `_site/inisiator/`. The page uses relative resource paths and has no backend, package dependencies, tracking scripts, or data storage.

## Local preview

Open `inisiator/index.html` in a browser, or use any static file server from the repository root and visit `/inisiator/`.

## Deployment

The planned Actions workflow deploys on pushes to `main` and supports manual dispatch. Set repository **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Verify a successful Actions run and the `github-pages` environment before sharing the URL.

## Configuration and items ASIB must confirm

The WhatsApp destination should be configured once in `inisiator/assets/js/main.js`. The draft number from the source material is `6282138007102` and must be verified by ASIB before publication. The inquiry message should contain no participant or guardian personal details.

ASIB must confirm the complete venue address, Friday start/end time and duration, laptop requirements, cohort capacity/process, additional costs or requirements, and communication/consent process for minors. The website must not imply that an inquiry is admission. Confirm safeguarding and any photo/video consent process before participant intake.

No approved campaign image or favicon is assumed. The page should not add analytics, ads, or third-party tracking by default.
