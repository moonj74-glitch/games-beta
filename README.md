# Game betas

Static test builds of six games, for public playtesting. Each folder is a finished build copied from its own private repository; there is no source code here.

| Folder | Built from |
| --- | --- |
| little-doctors | little-doctors, branch claude/little-doctors-dec10 (1f5f851), beta/ folder, plus a "beta, not medical advice" line on the start screen |
| little-mischief | little-mischief, branch claude/little-mischief-dec10 (05ac132), tools/build-beta.cjs (Chapter 2, draft lines and draft rehearsal off), then the Chapter 2 text, data and code paths cut out of game.js and world.js (the same cuts as Dec 8, re-applied). Title art left out and replaced with a plain colour background until its source is confirmed |
| atom-underground | atom-underground, branch claude/atom-underground-dec10 (649add3), atom-underground-site/ |
| squish-cosmos | squish-cosmos, branch claude/squish-cosmos-dec6 (c744c8b), squish-cosmos-site/ (v7.1 plus the Dec 6 key fixes). Moved here from squishcosmos.netlify.app |
| seedkeepers | seedkeepers, branch claude/seedkeepers-dec10 (7f31ea2), npm run build:garden (garden edition: characters, scenes and story cards off), then the character, scene and story-card text cut out of the files (the same cuts as Dec 8, re-applied) and the offline file list (sw.js) regenerated |
| runway-through-time | runway-through-time, branch claude/runway-beta-fixes-dec8 (eb111f9), site/ (v0.3.2), with the held-back third city (its briefs, items, cards, rules, stage and music) cut out and the offline file list regenerated |

Held-out material is not in these files at all, not just switched off; it stays only in the private repositories.

GitHub Pages does not read the `_headers` files, so on Pages the browser gets none of those response headers. Where a folder's `_headers` sets a Content-Security-Policy, the same policy is also in a `<meta http-equiv="Content-Security-Policy">` tag at the top of its pages (Little Doctors, Atom Underground, Seedkeepers, Runway Through Time), minus `frame-ancestors`, which a meta tag cannot carry. What Pages cannot enforce: `frame-ancestors` and X-Frame-Options (so any site could show these games in a frame), X-Content-Type-Options, Referrer-Policy (Atom Underground also sets it in a meta tag), Permissions-Policy, Strict-Transport-Security beyond what github.io already sends, and the Cache-Control lines.

Updates:
- Dec 11, 2026: Little Doctors, Little Mischief, Atom Underground and Seedkeepers rebuilt from their dec10 branches (commits in the table), with the Dec 8 cuts re-applied; Content-Security-Policy meta tags added for GitHub Pages. Runway Through Time and Squish Cosmos unchanged.

Not included: Game O'Gram Creator (needs a server).

To publish: make this repository public, then Settings > Pages > Deploy from a branch > main, / (root).
