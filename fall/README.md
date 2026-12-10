# The September site's questions (Forms A, B, C), kept for the Teacher Dashboard

The Place Value site was rebuilt on 12/10/2026 as Warm Up · Practice · Test A · Test B, and its new
data/form_a.js and data/form_b.js hold NEW questions. Students' September rows (game keys
pvfiaba-review, pvfiabb-review, pvfiabc-review) still name the old questions by id (A05, C12 …).

The dashboard's answer-choice panel loads a site's question file by (site, form letter). These three
files are byte-identical copies of the September site's data/form_{a,b,c}.js (main before the rebuild),
and the dashboard's three September entries point at site "sbac-place-value-fiab-review/fall", so a
September row always shows September's question and choices. The new page never loads this folder.

Do not edit these files.
