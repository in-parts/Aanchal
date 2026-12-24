# Contributing to Aanchal

Aanchal is a student-led clothing donation awareness prototype. It is not a registered NGO, a collection service, or an operational donation platform. Contributions should make it easier for people to find reliable information and organize dignified drives.

## Getting started

1. Fork this repository and clone your fork.
2. Create a branch for one focused change.
3. From the repository root, run `python -m http.server 8000` (or `python3 -m http.server 8000`).
4. Visit http://localhost:8000 in your browser.

No npm installation or frontend build is required.

## Useful contributions

- Improve keyboard navigation, focus management, form labels, contrast, and screen-reader usability.
- Fix mobile layouts and broken internal links.
- Improve the printable drive checklist and announcement templates.
- Report outdated directory records with links to official public sources.
- Improve tests, documentation, and reproducible bug reports.

Before making a substantial change, open or find an issue and discuss the scope. Do not publish private information or alter real-world directory facts without evidence.

## Directory records and safety

When proposing changes to `data/initiatives.js`, provide a link to the organization's official public channel and explain which fields the source supports. Note the date you checked it. Keep demonstration records clearly marked as samples. Do not imply that a listing is an endorsement or formal partnership. Do not include personal contact information, identifiable beneficiary details, or unverified claims.

## Before opening a pull request

- Reproduce the issue first and describe the expected outcome.
- Test affected pages on desktop and at a narrow mobile viewport.
- Check browser console errors, keyboard navigation, and relevant forms or print views.
- Include screenshots or before/after details for visual changes; avoid identifiable personal data.
- Explain what changed, how it was tested, and any remaining limitations. Disclose relevant AI assistance and verify the changes yourself.
- Keep the change focused and avoid unrelated formatting.

Please be respectful of other contributors and the communities this project aims to serve. The repository's existing attribution and usage terms apply; ask before reusing material beyond those terms.
