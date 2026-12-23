const all = window.OFFICIAL_QUESTIONS,
  app = document.getElementById("app"),
  bounds = [0, 130, 220, 300, 330, 390, 500],
  names = [
    "Vehicle operation",
    "Vehicle acts and rules",
    "Technical and mechanical knowledge",
    "Environmental pollution",
    "Accident awareness",
    "Traffic signals",
  ];
let mode = "learn",
  cat = 0,
  topic = "",
  round = [],
  pos = 0,
  picks = {},
  stats = {};
try {
  stats = JSON.parse(localStorage.getItem("nda-ak-stats-v1") || "{}");
} catch (e) {}
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (x) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[x],
  );
const groups = [
  [
    "Number plates and registration",
    /number plate|registration|blue.?book|RFID/i,
  ],
  [
    "Transport offices and authorities",
    /which office|which authority|which body|department of transport|transport management office|authorized officer/i,
  ],
  [
    "Important dates and years",
    /when was|B\.S\.|established|how many years|how long|within how many days|renewal period|valid for/i,
  ],
  [
    "Fees, penalties and insurance",
    /fee|fine|penalty|insurance|compensation|punishment|tax/i,
  ],
  ["Road priority and pedestrians", /priority|give way|pedestrian|zebra/i],
  ["Overtaking and lanes", /overtak|lane|side of the road/i],
  ["Lights, signals and visibility", /light|signal|indicator|fog|horn|mirror/i],
  [
    "Brakes and vehicle control",
    /brake|skid|handlebar|gear|clutch|accelerator/i,
  ],
  [
    "Engine, oil and cooling",
    /engine|oil|radiator|carburetor|spark|fuel|choke/i,
  ],
  ["Electric vehicles and batteries", /electric|battery|charging|voltage/i],
  ["Tyres and maintenance", /tire|tyre|wheel|maintenance|inspect/i],
  ["Pollution and emissions", /pollution|emission|smoke|environment/i],
  ["Accidents and first aid", /accident|injur|first aid|crash|rescu/i],
  ["Licences and examination", /licen[cs]e|exam|practical|trial/i],
  ["Parking and stopping", /park|stop/i],
];
function label(q) {
  if (q.id >= 416)
    return q.id <= 435
      ? "Information signs and markings"
      : q.id <= 462
        ? "Regulatory and mandatory signs"
        : "Warning signs";
  return groups.find((g) => g[1].test(q.q))?.[0] || "Other essential questions";
}
function pool() {
  return all.slice(bounds[cat], bounds[cat + 1]);
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function save(q, i) {
  let s = stats[q.id] || { attempts: 0, correct: 0, streak: 0 };
  s.attempts++;
  if (i === q.answer) {
    s.correct++;
    s.streak++;
  } else s.streak = 0;
  stats[q.id] = s;
  try {
    localStorage.setItem("nda-ak-stats-v1", JSON.stringify(stats));
  } catch (e) {}
}
let journey = {};
try {
  journey = JSON.parse(localStorage.getItem("nda-ak-journey-v1") || "{}") || {};
} catch (e) {}
function persistJourney() {
  try {
    localStorage.setItem("nda-ak-journey-v1", JSON.stringify(journey));
  } catch (e) {}
}
function resume() {
  mode = "learn";
  if (journey.last) {
    cat = journey.last.cat;
    let labels = [...new Set(pool().map(label))],
      i = labels.indexOf(journey.last.topic);
    if (i >= 0) {
      let p = pool().filter((q) => label(q) === labels[i]);
      if (!p.every((q) => stats[q.id]?.attempts)) {
        openTopic(i);
        return;
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    cat = i;
    let labels = [...new Set(pool().map(label))],
      j = labels.findIndex((t) =>
        pool().some((q) => label(q) === t && !stats[q.id]?.attempts),
      );
    if (j >= 0) {
      openTopic(j);
      return;
    }
  }
  home("revise");
}
function openTopic(j) {
  topic = [...new Set(pool().map(label))][j];
  let key = cat + ":" + topic;
  picks = { ...(journey[key] || {}) };
  journey.last = { cat, topic };
  persistJourney();
  lesson();
  window.scrollTo(0, 0);
  let q = pool().find((q) => label(q) === topic && picks[q.id] === undefined);
  if (q && Object.keys(picks).length)
    document.getElementById("q" + q.id)?.scrollIntoView({ block: "start" });
}
function restartTopic() {
  picks = {};
  journey[cat + ":" + topic] = {};
  persistJourney();
  lesson();
  window.scrollTo(0, 0);
}
const categories = [
  "सवारी सञ्चालन",
  "सवारी ऐन र नियम",
  "प्राविधिक तथा यान्त्रिक ज्ञान",
  "वातावरण प्रदूषण",
  "दुर्घटना सचेतना",
  "ट्राफिक सङ्केत",
];
const ne = (n) => String(n).replace(/\d/g, (c) => "०१२३४५६७८९"[c]);
const bi = (n, e) =>
  '<span lang="ne">' + esc(n) + '</span><span lang="en">' + esc(e) + "</span>";
const title = (t) => bi(topicNe[t], t);
const button = (action, n, e, cls = "") =>
  `<button class="${cls}" onclick="${action}">${bi(n, e)}</button>`;
const topics = () => [...new Set(pool().map(label))];
const section = (i) => all.slice(bounds[i], bounds[i + 1]);
const weak = (q) => !(stats[q.id]?.streak >= 2);
const icon = (i) => '<span aria-hidden="true" class="icon">' + i + "</span>";
const examMix = [6, 5, 3, 2, 3, 6];
let timer,
  deadline,
  exam = false;
function display(html) {
  document
    .querySelectorAll("nav button")
    .forEach((el, i) =>
      el.setAttribute(
        "aria-current",
        String(["learn", "practice", "revise", "exam"][i] === mode),
      ),
    );
  app.innerHTML = html;
  window.scrollTo(0, 0);
}
function progress(p) {
  const n = p.filter((q) => stats[q.id]?.attempts).length,
    k = p.filter((q) => !weak(q)).length;
  return `<div class="progress"><progress value="${n}" max="${p.length}"></progress>${bi(ne(n) + "/" + ne(p.length) + " प्रयास · " + ne(k) + " मा लगातार दुई सही", n + "/" + p.length + " attempted · " + k + " mastered")}</div>`;
}
function leave() {
  if (
    exam &&
    !confirm(
      "परीक्षा छोड्ने? उत्तर सुरक्षित हुने छैनन्।\nLeave exam and discard answers?",
    )
  )
    return false;
  clearInterval(timer);
  exam = false;
  return true;
}
function home(m) {
  if (!leave()) return;
  mode = m;
  const labels = {
    learn: ["खण्ड छान्नुहोस्", "Choose a section"],
    practice: ["खण्डअनुसार अभ्यास", "Practice by section"],
    revise: ["पुनरावृत्ति", "Revision"],
  };
  const actions = {
    learn: button(
      "resume()",
      "सिकाइ जारी राख्नुहोस् →",
      "Continue learning",
      "primary",
    ),
    practice: button(
      "mock()",
      "नमुना परीक्षा दिनुहोस्",
      "Take a mock exam",
      "primary",
    ),
    revise: button(
      "start(window.OFFICIAL_QUESTIONS.filter(weak))",
      "नहेरेका र कमजोर प्रश्न",
      "Unseen and weak questions",
      "primary",
    ),
  };
  display(
    `<div class="row panel"><div><b>${bi("तपाईंको प्रगति", "Your progress")}</b></div>${progress(all)}${actions[m]}</div><h2>${bi(...labels[m])}</h2><div class="grid">${names.map((name, i) => `<button class="learning-card" onclick="category(${i})">${icon(categoryIcons[i])}<b>${bi(categories[i], name)}</b>${progress(section(i))}</button>`).join("")}</div>`,
  );
}
function category(i) {
  cat = i;
  if (mode !== "learn")
    return start(mode === "revise" ? pool().filter(weak) : pool());
  display(
    button("home('learn')", "← सबै खण्ड", "All sections") +
      "<h2>" +
      bi(categories[i], names[i]) +
      '</h2><div class="grid">' +
      topics()
        .map(
          (t, j) =>
            `<button class="learning-card" onclick="openTopic(${j})">${icon(topicIcons[t])}<b>${title(t)}</b>${progress(pool().filter((q) => label(q) === t))}</button>`,
        )
        .join("") +
      "</div>",
  );
}
function lesson() {
  const i = topics().indexOf(topic),
    p = pool().filter((q) => label(q) === topic);
  const controls = `<div class="row top">${button("category(cat)", "← विषयहरू", "Topics")}${button("restartTopic()", "फेरि सुरु", "Restart topic")}${i + 1 < topics().length ? button("openTopic(" + (i + 1) + ")", "अर्को विषय →", "Next topic") : button("home('learn')", "सबै खण्ड", "All sections")}</div>`;
  display(
    controls +
      "<h2>" +
      title(topic) +
      '</h2><div class="panel"><h3>' +
      bi("दृश्य सिकाइ नक्सा", "Visual learning map") +
      '</h3><div class="map">' +
      visualTopics[topic]
        .map(
          ([e, n, en, key, nt]) =>
            `<div class="tile"><svg viewBox="0 0 300 110" aria-hidden="true">${visualArt[key]}</svg><b>${bi(n, e)}</b><p>${bi(nt, en)}</p></div>`,
        )
        .join("") +
      '</div></div><div class="top" id="lessonProgress">' +
      progress(p) +
      "</div>" +
      p.map((q) => card(q, "learn")).join("") +
      controls,
  );
}
function card(q, type) {
  const { id, options, answer, page } = q,
    a = picks[id],
    nepali = window.OFFICIAL_NEPALI[id],
    j = id - 416;
  const reveal = type === "review" || (type !== "exam" && a !== undefined);
  let html = `<article id="q${id}"><small>${bi("प्रश्न " + ne(id) + " · नेपाली पुस्तिका पृष्ठ " + ne(window.NEPALI_PAGES[id]), "Q" + id + " · English PDF page " + page)}</small><h3>${bi(nepali[0], q.q)}</h3>`;
  if ([322, 453, 454].includes(id)) {
    html +=
      '<p class="edition-note">' +
      bi(
        "यी दुई पुस्तिकामा विकल्पको अर्थ फरक छ। अङ्कका लागि अङ्ग्रेजी विकल्प हेर्नुहोस्।",
        "Some choices differ in meaning between booklets. Use the English choices for scoring.",
      ) +
      "</p>";
  }
  if (j >= 0)
    html += `<div class="sign" role="img" aria-label="सङ्केत / Sign ${id}" style="background-position:-${(j % 10) * 100}px -${Math.floor(j / 10) * 100}px"></div>`;
  html += options
    .map((o, i) => {
      const cls = reveal
        ? i === answer
          ? "good"
          : i === a
            ? "bad"
            : ""
        : i === a
          ? "selected"
          : "";
      return `<button class="option ${cls}" aria-pressed="${a === i}" ${reveal ? "disabled" : `onclick="choose(${id},${i},'${type}')"`}><span class="letter">${bi("कखगघ"[i], "ABCD"[i])}</span><span>${bi(nepali[i + 1], o)}</span></button>`;
    })
    .join("");
  if (reveal) {
    const correct = a === answer;
    html +=
      '<div class="feedback" role="status">' +
      bi(
        (correct ? "सही" : a === undefined ? "अनुत्तरित" : "गलत") +
          " · सही उत्तर " +
          "कखगघ"[answer] +
          " — " +
          nepali[answer + 1],
        (correct ? "Correct" : a === undefined ? "Unanswered" : "Incorrect") +
          " · Answer " +
          "ABCD"[answer] +
          " — " +
          options[answer],
      ) +
      "</div>";
    if ([178, 215, 237, 286, 310, 322, 415, 454].includes(id))
      html +=
        "<p>" +
        bi(
          "दुई पुस्तिकामा उत्तरको स्थान फरक छ। अङ्ग्रेजी उत्तरकुञ्जी प्रयोग गरिएको छ।",
          "Printed answer positions differ between editions. English key used.",
        ) +
        "</p>";
  }
  return html + "</article>";
}
function choose(id, i, type) {
  const q = all[id - 1];
  if (type === "exam") {
    if (Date.now() >= deadline) return finish();
    picks[id] = i;
    return show();
  }
  if (picks[id] !== undefined) return;
  picks[id] = i;
  save(q, i);
  if (type === "learn") {
    journey[cat + ":" + topic] = { ...picks };
    persistJourney();
    document.getElementById("q" + id).outerHTML = card(q, type);
    document.getElementById("lessonProgress").innerHTML = progress(
      pool().filter((q) => label(q) === topic),
    );
  } else show();
}
function start(p, limit = 10) {
  round = shuffle(p).slice(0, limit);
  pos = 0;
  picks = {};
  show();
}
function mock() {
  if (!leave()) return;
  mode = "exam";
  display(
    '<div class="panel"><h2>' +
      bi("नमुना लिखित परीक्षा", "Mock written exam") +
      "</h2><p>" +
      bi(
        "३० मिनेट · २५ प्रश्न · प्रत्येक ४ अङ्क · उत्तीर्ण हुन ६०/१००",
        "30 minutes · 25 questions · 4 marks each · Pass at 60/100",
      ) +
      "</p>" +
      button("begin()", "परीक्षा सुरु गर्नुहोस्", "Start exam", "primary") +
      '</div><div class="grid">' +
      names
        .map(
          (name, i) =>
            '<div class="tile">' +
            bi(
              categories[i] + " · " + ne(examMix[i]) + " प्रश्न",
              name + " · " + examMix[i] + " questions",
            ) +
            "</div>",
        )
        .join("") +
      "</div>",
  );
}
function begin() {
  exam = true;
  deadline = Date.now() + 1800000;
  start(
    examMix.flatMap((n, i) => shuffle(section(i)).slice(0, n)),
    25,
  );
  timer = setInterval(tick, 250);
}
function tick() {
  const s = Math.ceil((deadline - Date.now()) / 1000);
  if (s <= 0) return finish();
  document.getElementById("clock").textContent =
    Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function show() {
  const q = round[pos],
    count = Object.keys(picks).length;
  if (!q)
    return display(
      "<h2>" +
        bi("बाँकी प्रश्न छैनन्।", "No questions remaining.") +
        "</h2>" +
        button("home('learn')", "गृहपृष्ठ", "Home"),
    );
  const counter = bi(
    "प्रश्न " +
      ne(pos + 1) +
      " / " +
      ne(round.length) +
      " · " +
      ne(count) +
      " उत्तर",
    "Question " +
      (pos + 1) +
      " / " +
      round.length +
      " · " +
      count +
      " answered",
  );
  let controls = "";
  if (exam) {
    if (pos) controls += button("pos--;show()", "← अघिल्लो", "Previous");
    if (pos < round.length - 1)
      controls += button("pos++;show()", "अर्को →", "Next", "primary");
    controls += button("submitExam()", "परीक्षा बुझाउनुहोस्", "Submit exam");
  } else if (picks[q.id] !== undefined)
    controls =
      pos + 1 < round.length
        ? button("pos++;show()", "अर्को →", "Next", "primary")
        : button("finish()", "नतिजा", "Results", "primary");
  display(
    '<div class="row panel"><b>' +
      counter +
      "</b>" +
      (exam
        ? "<div>" +
          bi("बाँकी समय", "Time left") +
          '<span id="clock"></span></div>'
        : "") +
      "</div>" +
      card(q, exam ? "exam" : "practice") +
      '<div class="row">' +
      controls +
      "</div>",
  );
  if (exam) tick();
}
function submitExam() {
  if (confirm("परीक्षा बुझाउने?\nSubmit exam?")) finish();
}
function finish() {
  const timed = exam;
  clearInterval(timer);
  exam = false;
  if (timed)
    round.forEach((q) => {
      if (picks[q.id] !== undefined) save(q, picks[q.id]);
    });
  const wrong = round.filter((q) => picks[q.id] !== q.answer);
  const n = round.length - wrong.length;
  const score = timed
    ? bi(
        (n >= 15 ? "उत्तीर्ण" : "अनुत्तीर्ण") + " · " + ne(n * 4) + "/१००",
        (n >= 15 ? "Pass" : "Fail") + " · " + n * 4 + "/100",
      )
    : bi("अभ्यासको नतिजा", "Practice results");
  display(
    '<div class="panel"><h2>' +
      score +
      "</h2><p>" +
      bi(
        ne(round.length) + " मध्ये " + ne(n) + " सही",
        n + " of " + round.length + " correct",
      ) +
      '</p><div class="row">' +
      (wrong.length
        ? button(
            "retry()",
            "गलत र छुटेका प्रश्न दोहोर्‍याउनुहोस्",
            "Retry incorrect and missed",
            "primary",
          )
        : "") +
      button("home('learn')", "गृहपृष्ठ", "Home") +
      "</div></div><h2>" +
      bi("उत्तर समीक्षा", "Answer review") +
      "</h2>" +
      round.map((q) => card(q, "review")).join(""),
  );
}
function retry() {
  mode = "revise";
  start(
    round.filter((q) => picks[q.id] !== q.answer),
    round.length,
  );
}
home("learn");
