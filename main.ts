import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "utf8");
const result = text.split("\n").map(line => [...line].reverse().join("")).join("\n") + (text && !text.endsWith("\n") ? "\n" : "");
writeFileSync(output + "/" + name.slice(0, -3) + ".out", result);
