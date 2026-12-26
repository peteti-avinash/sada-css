// Opens tests/page.html in the browsers that are installed and checks where things are.
// `node tests/layout.mjs other.css` runs the same checks on another file.
import fs from "node:fs";
import puppeteer from "puppeteer-core";

const root = new URL("..", import.meta.url);
const css = fs.readFileSync(process.argv[2] ?? new URL("css/pico.css", root), "utf8");
const page = fs.readFileSync(new URL("tests/page.html", root), "utf8");

const browsers = {
  chrome: ["/usr/bin/google-chrome", "/usr/bin/chromium"],
  firefox: ["/usr/bin/firefox"],
};

// Runs in the browser. Returns the names of the checks that failed.
function check(rtl) {
  const $ = (id) => document.getElementById(id);
  const box = (id) => $(id).getBoundingClientRect();
  const style = (id, pseudo) => getComputedStyle($(id), pseudo);
  const near = (a, b, by = 1) => Math.abs(a - b) <= by;
  const [start, end] = rtl ? ["right", "left"] : ["left", "right"];
  const [first, last] = rtl ? ["Right", "Left"] : ["Left", "Right"];

  const checks = {
    "#701 #671 nav menu is below its button": () =>
      near(box("menu").right, box("menu-button").right) &&
      near(box("menu").left, box("menu-button").left),
    "#496 link buttons and buttons are on one line in nav": () =>
      near(box("nav-link-button").top, box("nav-button").top),
    "#699 groups line up with text in nav": () => {
      const middle = (id) => box(id).top + box(id).height / 2;
      return near(middle("nav-search"), middle("nav-text"));
    },
    "#734 one divider in breadcrumbs": () => style("crumb", "::after").content === "none",
    "#672 even space around nested lists": () => {
      const inside = box("nested-last").top - box("nested-first").bottom;
      return near(box("next").top - box("nested-last").bottom, inside);
    },
    "#700 #540 helper text is below the group": () =>
      box("group-small").top > box("group-input").bottom &&
      near(box("group-button")[end], box("group")[end], 2) &&
      style("last-button")[`borderTop${last}Radius`] !== "0px",
    "#411 #693 submit inputs show the spinner": () => style("busy").backgroundImage !== "none",
    "#591 search is round on the outside": () =>
      style("search")[`borderTop${first}Radius`] !== "0px" &&
      style("search")[`borderTop${last}Radius`] === "0px",
    "#736 hidden inputs do not change the corners": () =>
      style("after-hidden")[`borderTop${first}Radius`] !== "0px" &&
      style("before-hidden")[`borderTop${last}Radius`] !== "0px",
    "#733 date input fits in a group": () => {
      const group = box("date-group");
      const button = box("date-button");
      return button.right <= group.right + 1 && button.left >= group.left - 1;
    },
    "#616 dialog with a form has a header and footer": () =>
      style("dialog-header").borderBottomWidth !== "0px" &&
      style("dialog-footer").borderTopWidth !== "0px",
    "#661 close button is at the end": () =>
      Math.abs(box("dialog-close")[end] - box("dialog")[end]) < 60 &&
      Math.abs(box("dialog-close")[start] - box("dialog")[start]) > 60,
    "#661 space between dialog buttons": () =>
      Math.max(
        box("dialog-b").left - box("dialog-a").right,
        box("dialog-a").left - box("dialog-b").right,
      ) > 4,
    "#497 table cells have the color of their card": () =>
      style("cell").backgroundColor === style("dark-card").backgroundColor &&
      style("own-cell").backgroundColor === "rgb(1, 2, 3)",
    "#670 no shadow with a very wide blur": () =>
      style("card")
        .boxShadow.split(/,(?![^(]*\))/)
        .every((shadow) => parseFloat(shadow.match(/-?[\d.]+px/g)[2]) < 60),
  };
  return Object.entries(checks).map(([name, passed]) => [name, passed()]);
}

let failed = 0;
let ran = 0;
for (const [browser, paths] of Object.entries(browsers)) {
  const executablePath = paths.find((path) => fs.existsSync(path));
  if (!executablePath) {
    console.log(`${browser} is not installed, skipped`);
    continue;
  }
  const instance = await puppeteer.launch({
    browser,
    executablePath,
    args: browser === "chrome" ? ["--no-sandbox"] : [],
    defaultViewport: { width: 1100, height: 900 },
  });
  for (const rtl of [false, true]) {
    const tab = await instance.newPage();
    await tab.setContent(
      page
        .replace("<!-- css -->", () => `<style>${css}</style>`)
        .replace("<html", rtl ? '<html dir="rtl"' : "<html"),
    );
    for (const [name, passed] of await tab.evaluate(check, rtl)) {
      ran += 1;
      if (passed) continue;
      failed += 1;
      console.log(`failed: ${name} (${browser}${rtl ? ", right to left" : ""})`);
    }
    await tab.close();
  }
  await instance.close();
}
console.log(`${ran - failed} of ${ran} checks passed`);
process.exit(failed || !ran ? 1 : 0);
