# Every book

A library that holds every possible page. Type a sentence and it takes you to the shelf where that sentence already is.

**[Open it in your browser](https://priyanshu-mishra.github.io/every-book/)**

![Every book](docs/screenshot.jpg)

## How to use it

- Type a few letters and fly to the page that holds them.
- Open a random book, or turn the pages.
- Copy the link to share the exact page.

## How it works

Each page is 40 lines of 80 symbols from a set of 29. A reversible sum turns a page into its address and an address back into its page, so nothing is stored and nothing is looked up. It is only arithmetic on a number with 4,680 digits. The hexagonal galleries are drawn with three.js, and every floor is the same floor.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- The idea is from Jorge Luis Borges, “The Library of Babel”.
- Set in IM Fell English, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
