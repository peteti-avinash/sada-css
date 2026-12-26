# Sada CSS

[Pico CSS](https://picocss.com) 2.1.1 plus bug fixes. Pico is no longer maintained, so this fork picks up from its last version. File names, classes and `--pico-` variables are the same, and pages look the same apart from the fixes below.

**[See the difference](https://peteti-avinash.github.io/sada-css/)**

![A page with Pico CSS 2.1.1 on the left and Sada CSS on the right](docs/before-after.png)

## Use it

Change one line:

```diff
- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
+ <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/peteti-avinash/sada-css@2.1.3/css/pico.min.css">
```

With npm, this keeps your imports as they are:

```sh
npm install @picocss/pico@github:peteti-avinash/sada-css#2.1.3
```

Or [download the files](https://github.com/peteti-avinash/sada-css/releases/latest). The [Pico docs](https://picocss.com/docs) still apply.

## What is fixed

- Dropdown menus in a nav open below their button ([#701](https://github.com/picocss/pico/issues/701), [#671](https://github.com/picocss/pico/issues/671))
- Link buttons and buttons line up in a nav ([#496](https://github.com/picocss/pico/issues/496))
- Groups and search forms line up with the text in a nav ([#699](https://github.com/picocss/pico/issues/699))
- A hidden input, like a CSRF token, no longer cuts the round corners of a group ([#736](https://github.com/picocss/pico/issues/736))
- Tables in a card have the color of the card in dark mode ([#497](https://github.com/picocss/pico/issues/497))
- Helper text in a group goes below it ([#540](https://github.com/picocss/pico/issues/540), [#700](https://github.com/picocss/pico/issues/700))
- `aria-busy` shows the spinner on submit and reset inputs ([#411](https://github.com/picocss/pico/issues/411), [#693](https://github.com/picocss/pico/issues/693))
- A dialog can have a form around its header and footer ([#616](https://github.com/picocss/pico/issues/616))
- Dialogs fit the screen on phones ([#514](https://github.com/picocss/pico/issues/514))
- Date inputs stay inside their column ([#733](https://github.com/picocss/pico/issues/733))
- Nested lists have even spacing ([#672](https://github.com/picocss/pico/issues/672))
- Right to left: groups, dialogs and breadcrumbs ([#591](https://github.com/picocss/pico/issues/591), [#661](https://github.com/picocss/pico/issues/661), [#734](https://github.com/picocss/pico/issues/734))
- Pages with many small cards scroll faster ([#670](https://github.com/picocss/pico/issues/670))
- No warnings with the newest Sass ([#717](https://github.com/picocss/pico/issues/717))
- Conditional files: `reset` outline buttons have the right color, and nav lists outside `.pico` are left alone
- No editor warnings about `appearance` and `text-align` ([#728](https://github.com/picocss/pico/issues/728), [#721](https://github.com/picocss/pico/issues/721))
- The missing azure and classless conditional files are there ([#569](https://github.com/picocss/pico/issues/569), [#645](https://github.com/picocss/pico/issues/645), [#684](https://github.com/picocss/pico/issues/684))

Something else broken? [Open an issue](https://github.com/peteti-avinash/sada-css/issues).

## Build

```sh
npm install
npm run build
npm test
```

## License

[MIT](LICENSE.md). Pico CSS was made by [Lucas Larroche](https://lucaslarroche.com) and its contributors. Sada CSS is a separate project and not connected to them.
