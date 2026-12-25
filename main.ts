const fs = require("fs");

const name = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + name, "utf8");
const lines = input ? input.split("\n") : [];

if (lines.length && lines[lines.length - 1] === "") {
  lines.pop();
}

const output = lines
  .map((line) => Array.from(line).reverse().join(""))
  .join("\n") + (lines.length ? "\n" : "");

fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
