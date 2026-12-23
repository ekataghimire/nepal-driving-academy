const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const read = (file) => fs.readFileSync(file, "utf8");
const digest = (file) =>
  require("node:crypto").createHash("sha256").update(read(file)).digest("hex");
assert.equal(
  digest("questions.js"),
  "6374b9db693ae52ec7570439e3c73fbfbdb5913fa71d0c7f6a3f26ba7250af9f",
  "DoTM A/K English export changed, including question, page, key or option order",
);
const context = vm.createContext({
  clearInterval,
  window: { scrollTo() {} },
  document: { getElementById: () => ({}), querySelectorAll: () => [] },
});
for (const [, src] of read("index.html").matchAll(/<script src="([^"]+)"/g))
  vm.runInContext(read(src), context, { filename: src });
const {
  OFFICIAL_QUESTIONS: bank,
  OFFICIAL_NEPALI: nepali,
  NEPALI_PAGES: pages,
} = context.window;
assert.equal(bank.length, 500);
assert.equal(Object.keys(nepali).length, 500);
const keys = [...read("nepali.js").matchAll(/^\s*(\d+):/gm)].map((m) => +m[1]);
assert.deepEqual(
  keys,
  Array.from({ length: 500 }, (_, i) => i + 1),
);
assert.equal(
  digest("nepali.js"),
  "9cdf28ff3e5d55ee0ff1073c927072315ac06a1083537725e46250277a223f40",
  "Nepali text, order or page changed. Reproduce from the DoTM PDF.",
);
assert.equal(pages.length, 501);
let latinOptions = 0;
for (const [i, { id, q, options, answer, page }] of bank.entries()) {
  assert.equal(id, i + 1);
  assert.equal(options.length, 4);
  assert.ok(
    Number.isInteger(answer) &&
      answer >= 0 &&
      answer < 4 &&
      page >= 4 &&
      page <= 58,
  );
  assert.equal(nepali[id].length, 5);
  assert.ok(pages[id] >= 4 && pages[id] <= 68 && pages[id] >= pages[id - 1]);
  for (const [j, s] of [q, ...options].entries()) {
    const t = nepali[id][j];
    assert.ok(
      s.trim() &&
        t.trim() &&
        /[\u0900-\u097fA-Za-z]/.test(t) &&
        !/(TODO|undefined|placeholder)/i.test(t),
      id + " field " + j,
    );
    if (!/[\u0900-\u097f]/.test(t)) {
      assert.ok(j > 0 && [73, 253, 329, 346, 361, 368].includes(id));
      latinOptions++;
    }
  }
}
assert.equal(latinOptions, 17);
vm.runInContext(
  `for(const q of all){
 const t=label(q)
 if(!topicNe[t]||!visualTopics[t].every(n=>n[4]&&visualArt[n[3]])||card(q,'exam').includes('undefined'))throw Error(t)
}`,
  context,
);
assert.ok(fs.existsSync("signs.webp"));
console.log(
  "PASS: 500 unique A/K IDs, 500 official Nepali prompts, 2000 printed options, original English export, topic maps and scripts",
);
