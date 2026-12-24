import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const text = fs.readFileSync(input + "/" + name, "utf8");
let result = text.split("\n").map((line) => [...line].reverse().join("")).join("\n");
if (text && !text.endsWith("\n")) result += "\n";
fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", result);
