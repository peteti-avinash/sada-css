// Every file has a .min.css, and all variants exist for every colour.
import assert from "node:assert/strict";
import fs from "node:fs";

const files = new Set(fs.readdirSync(new URL("../css", import.meta.url)));
const { version } = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url)));
const colours =
  "amber azure blue cyan fuchsia green grey indigo jade lime orange pink pumpkin purple red sand slate violet yellow zinc";
const variants = [
  "pico",
  "pico.classless",
  "pico.fluid.classless",
  "pico.conditional",
  "pico.classless.conditional",
  "pico.fluid.classless.conditional",
];

for (const name of [
  "pico.colors",
  ...variants,
  ...variants.flatMap((variant) => colours.split(" ").map((colour) => `${variant}.${colour}`)),
]) {
  for (const file of [`${name}.css`, `${name}.min.css`]) {
    assert.ok(files.has(file), `css/${file} is missing`);
    const css = fs.readFileSync(new URL(`../css/${file}`, import.meta.url), "utf8");
    assert.ok(css.includes(`Sada CSS v${version} `), `css/${file} is not from version ${version}`);
  }
}
console.log(`${files.size - 1} files are there`);
