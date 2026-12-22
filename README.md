# Community & Student Affairs (CSA) Standard Operating Procedures

How the nine CSA departments of Grand Rapids Public Schools do their work.

**Live site:** https://melatkins2-ops.github.io/csa-operating-process-library/

> **Status:** nothing here is approved yet. The main list has three priority procedures for each department. Everything else is in the "In review" section.

## What's here

- `index.html`: the whole site
- `assets/procedures.js`: the procedures
- `assets/word.js`: builds the Word downloads (`docx-lib.js` and `jszip.min.js` are the libraries it uses)
- `sop.html`, `sop-library.html`, `sop-builder.html`: old addresses that send people to the new site

## Updating a procedure

Edit its entry in `assets/procedures.js`.

- Each step is one line: `who | what to do | when`.
- Remove `review: 1` and add the procedure to `GOAL` to move it to the main list.
- Add `approved: 1` when it is approved.

This site is public. Do not add scholar or family information, staff names, or links to private files.

## Publishing

Make changes on a branch and open a pull request. GitHub Pages publishes `main` a minute or two after a merge. Every pull request runs **Site check**, which looks for errors, missing files and sideways scrolling.

Maintained by GRPS Community & Student Affairs.
