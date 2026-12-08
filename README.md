# Game betas

Static test builds of six games, for public playtesting. Each folder is a finished build copied from its own private repository; there is no source code here.

| Folder | Built from |
| --- | --- |
| little-doctors | little-doctors, branch claude/little-doctors-beta-dec8 (013fdb1), beta/ folder, plus a "beta, not medical advice" line on the start screen |
| little-mischief | little-mischief, branch claude/little-mischief-beta-dec8 (e9edd9b), tools/build-beta.cjs (Chapter 2, draft lines and draft rehearsal off), then the Chapter 2 text, data and code paths cut out of game.js and world.js. Title art left out and replaced with a plain colour background until its source is confirmed |
| atom-underground | atom-underground, branch claude/atom-underground-beta-dec8 (bcf1446), atom-underground-site/ |
| squish-cosmos | squish-cosmos, branch claude/squish-cosmos-dec6 (c744c8b), squish-cosmos-site/ (v7.1 plus the Dec 6 key fixes). Moved here from squishcosmos.netlify.app |
| seedkeepers | seedkeepers, branch claude/seedkeepers-beta-dec8 (da63e7b), npm run build:garden (garden edition: characters, scenes and story cards off), then the character, scene and story-card text cut out of the files |
| runway-through-time | runway-through-time, branch claude/runway-beta-fixes-dec8 (eb111f9), site/ (v0.3.2), with the held-back third city (its briefs, items, cards, rules, stage and music) cut out and the offline file list regenerated |

Held-out material is not in these files at all, not just switched off; it stays only in the private repositories.

Not included: Game O'Gram Creator (needs a server).

To publish: make this repository public, then Settings > Pages > Deploy from a branch > main, / (root).
