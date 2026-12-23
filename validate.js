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
const { OFFICIAL_QUESTIONS: bank, NEPALI_STUDY: study } = context.window;
assert.equal(bank.length, 500);
assert.equal(Object.keys(study).length, 500);
const keys = [...read("nepali.js").matchAll(/^\s*(\d+):/gm)].map((m) => +m[1]);
assert.deepEqual(
  keys,
  Array.from({ length: 500 }, (_, i) => i + 1),
);
const nums = (t) =>
  t.replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c)).match(/\d+/g);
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
  assert.equal(study[id].length, 5);
  for (const [j, s] of [q, ...options].entries()) {
    const t = study[id][j];
    assert.ok(
      s.trim() &&
        t.trim() &&
        /[\u0900-\u097f]/.test(t) &&
        !/(TODO|undefined|placeholder)/i.test(t),
      id + " field " + j,
    );
    assert.deepEqual(nums(s), nums(t), id + " numeric mismatch");
  }
}
vm.runInContext(
  `for(const q of all){
 const t=label(q)
 if(!topicNe[t]||!visualTopics[t].every(n=>n[4]&&visualArt[n[3]])||card(q,'exam').includes('undefined'))throw Error(t)
}`,
  context,
);
assert.ok(fs.existsSync("signs.webp"));
console.log(
  "PASS: 500 unique A/K IDs, 500 Nepali questions, 2000 Nepali options, original English export, topic maps and scripts",
);
