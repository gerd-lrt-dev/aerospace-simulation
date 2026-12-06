# Maintaining the SDF Research section

Phase 1 is a static Docusaurus implementation. No forum backend or extra npm dependencies are required.

## Add a research question
1. Add a record to src/data/research.js with the actual SR identifier, unique lowercase slug, title, field, type, status, objective, questions, hypothesis, methodology, capabilities, limitations and related issue numbers. Set report and discussionUrl to null until available.
2. Add src/pages/research/questions/<slug>.js using sr01.js as the example, selecting the matching ID. The shared StudyDetail component renders the page. The overview and question index read the registry automatically.
3. Check all issue references and scope against the authoritative SDF research specification.

## Publish a reviewed report
Store a reviewed PDF under static/research/reports/<id>/ (or link a separately maintained publication). Set the study's report record only after approval. Fields supported by ReportCard:
- published: true; title; authors (array); date (ISO date); revision; sdfVersion; abstract; reviewStatus.
- pdfPath: site-relative path, e.g. /research/reports/sr01/report.pdf.
- Optional doiUrl, sourceUrl, dataUrl, referencesUrl (verified URLs only).
The library automatically lists published records. A report remains absent while report is null or published is false. Do not equate internal review with independent external peer review.

## Phase 2
Enable GitHub Discussions and configure the intended categories with repository administration access. Add verified discussionUrl values and optionally embed Giscus in the shared study/report components. The discussion landing page currently describes plans only.

## Local QA
Run npm ci, npm run build, npm run serve. Check navigation and all five research routes, mobile layout, external issue links, report empty state and unchanged existing pages. Do not deploy before build and visual review.
