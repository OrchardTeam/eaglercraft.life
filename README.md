# eaglercraft.life

ALTERNATIVE: https://git.shadownetwork.shop/Eaglercraft.Life/Eaglercraft.Life

The source for https://eaglercraft.life, a site for playing and downloading Eaglercraft. It looks like the old minecraft.net and lets you pick the exact update, like 1.8.8 u19 or 1.5.2 22w43a.

It's plain HTML, CSS and JS.

## Versions

| Version | Updates |
| --- | --- |
| 1.8.8 | u0 to u53 |
| 1.12.2 | u0 to u3 |
| 1.5.2 | 21m12-17 to sp2.01 |
| Beta 1.3 | 22w22a and sp1 |

## Running it

Open `index.html` in your browser, or upload the whole folder to any static host (GitHub Pages, Cloudflare Pages, wtvr).

Download links only save the file when the site is hosted. If you open it straight from your computer they might just open the game.

## Adding the game files

The games aren't included. Put the offline HTML files in `versions`, one folder per version and one file per update:

```
versions/1.8.8/u53.html
versions/1.12.2/u3.html
versions/1.5.2/sp2.01.html
versions/beta-1.3/sp1.html
```

The file name has to match the update name in `js/config.js`. Play and Downloads both use the same files.

## Adding an update

Add a line to that version in `js/config.js`, newest at the top. The date is optional.

```js
{ name: "u54", date: "2026-01-01" },
```

It shows up on Home and Downloads by itself. The first one in the list is what the Download Newest button gives you.

## Home page video

Put a YouTube video ID in `youtubeId` in `js/config.js` and a play button shows up on the Home picture.

## Credits

- lax1dude and ayunami2000 for Eaglercraft
- PeytonPlayz585 for the 1.12.2 port

Not affiliated with Mojang or Microsoft.
