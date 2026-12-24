#!/usr/bin/env node
"use strict";

function usage() {
  console.log(`Usage: node cron-explain.js "<min> <hour> <dom> <month> <dow>"

Translate a standard 5-field cron expression into a concise English summary.`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h") || args.length === 0) {
  usage();
  process.exit(args.length === 0 ? 1 : 0);
}

const parts = args.join(" ").trim().split(/\s+/);
if (parts.length !== 5) {
  console.error("Expected exactly 5 cron fields.");
  process.exit(1);
}

const [min, hour, dom, mon, dow] = parts;
const describe = (val, unit) => {
  if (val === "*") return `every ${unit}`;
  if (val.startsWith("*/")) return `every ${val.slice(2)} ${unit}(s)`;
  return `${unit} ${val}`;
};

console.log([
  `Minute:       ${describe(min, "minute")}`,
  `Hour:         ${describe(hour, "hour")}`,
  `Day of month: ${describe(dom, "day")}`,
  `Month:        ${describe(mon, "month")}`,
  `Day of week:  ${describe(dow, "weekday")}`,
].join("\n"));
