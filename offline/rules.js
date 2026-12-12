// Rule-based rewriter: no AI, no network. Turns AI-ish text into Kalyan's casual voice
// using the habits from style/SKILL.md. Randomness is seeded, so the same seed gives the
// same output and a new seed (Rehumanize) gives a different one.

// ---------- seeded random ----------
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// ---------- word lists ----------
// phrases first (longest first), then single words. Arrays mean "pick one".
const PHRASES = [
  [/\b(it is|it's|it’s) (worth noting|important to note|worth mentioning|crucial to note) that\s*/gi, ""],
  [/\bit should be noted that\s*/gi, ""],
  [/\bneedless to say,?\s*/gi, ""],
  [/\bin today['’]?s ((fast-paced|digital|modern|ever-changing|rapidly evolving|competitive|tech-driven),? )+(world|age|landscape|era),?\s*/gi, ""],
  [/\bin the ever-evolving (world|landscape|field) of\b/gi, "in"],
  [/\bat the end of the day,?\s*/gi, ""],
  [/\bwhen it comes to\b/gi, ["for", "wrt"]],
  [/\b(with regard to|with respect to|in regards to|in regard to)\b/gi, ["wrt", "about"]],
  [/\bin terms of\b/gi, ["for", "wrt"]],
  [/\bdue to the fact that\b/gi, "as"],
  [/\bbecause of the fact that\b/gi, "as"],
  [/\bin the event that\b/gi, "if"],
  [/\bat this point in time\b/gi, "now"],
  [/\bin order to\b/gi, "to"],
  [/\bprior to\b/gi, "before"],
  [/\b(a plethora of|a myriad of|a multitude of)\b/gi, ["lots of", "many"]],
  [/\b(a wide range of|a wide variety of|a variety of|a range of)\b/gi, ["different", "many"]],
  [/\bplays? a (crucial|vital|pivotal|key|significant|important) role in\b/gi, ["matters a lot for", "is important for"]],
  [/\bnavigate the complexities of\b/gi, "handle"],
  [/\bembark on\b/gi, "start"],
  [/\bdelve (deeper )?into\b/gi, ["go into", "deep dive into", "look into"]],
  [/\bdelving (deeper )?into\b/gi, ["going into", "looking into"]],
  [/\b(a testament to)\b/gi, "proof of"],
  [/\bstate[- ]of[- ]the[- ]art\b/gi, "latest"],
  [/\bcutting[- ]edge\b/gi, "latest"],
  [/\bgame[- ]changer\b/gi, "big thing"],
  [/\bI would like to\b/gi, "i want to"],
  [/\bI['’]d like to\b/gi, "i want to"],
  [/\b(could|would|can) you (please|kindly)\b/gi, "can you"],
  [/\bwould you\b/gi, "can you"],
  [/\bI would (recommend|suggest)\b/gi, "i suggest"],
  [/\bfeel free to\b/gi, "you can"],
  [/\bmake sure to\b/gi, "make sure you"],
  [/\byou(['’]ll| will) need to\b/gi, "you need to"],
  [/,?\s*\b(please|kindly)\b,?/gi, ""],
  [/\b(do not)\b/gi, "dont"],
  [/\b(does not)\b/gi, "doesnt"],
  [/\b(did not)\b/gi, "didnt"],
  [/\b(cannot|can not)\b/gi, "cant"],
  [/\b(will not)\b/gi, "wont"],
  [/\b(have not)\b/gi, "havent"],
  [/\b(could not)\b/gi, "couldnt"],
  [/\b(let us)\b/gi, "lets"],
];

const WORDS = {
  utilize: "use", utilise: "use", utilizes: "uses", utilized: "used", utilizing: "using",
  leverage: "use", leverages: "uses", leveraged: "used", leveraging: "using",
  robust: ["solid", "strong"], seamless: "smooth", seamlessly: "smoothly",
  crucial: "important", vital: "important", pivotal: "main", paramount: "most important", essential: "important",
  comprehensive: ["full", "complete"], facilitate: "help", facilitates: "helps",
  enhance: "improve", enhances: "improves", enhanced: "improved", enhancing: "improving",
  optimal: "best", numerous: "many", various: "different", myriad: "many",
  assist: "help", assists: "helps", assistance: "help", commence: "start", endeavor: "try",
  approximately: "around", obtain: "get", acquire: "get", require: "need", requires: "needs", required: "needed",
  demonstrate: "show", demonstrates: "shows", showcase: "show", showcases: "shows", showcasing: "showing",
  sufficient: "enough", subsequently: "after that", foster: "build", fosters: "builds",
  streamline: "simplify", streamlines: "simplifies", innovative: "new", empower: "help", empowers: "helps",
  realm: "area", tapestry: "mix", boasts: "has", elevate: "improve", elevates: "improves",
  harness: "use", unlock: "get", invaluable: "very useful", meticulous: "careful", meticulously: "carefully",
  intricate: "complex", nuanced: "detailed", holistic: "overall", synergy: "teamwork", paradigm: "way",
  underscore: "show", underscores: "shows", aforementioned: "above", whilst: "while", amongst: "among",
  upon: "on", ensure: "make sure", ensures: "makes sure", ensuring: "making sure",
  additionally: "also", moreover: "also", furthermore: "also", therefore: "so", thus: "so", hence: "so",
  however: "but", nevertheless: "but", nonetheless: "but", consequently: "so", regarding: ["about", "wrt"],
  purchase: "buy", individuals: "people", commonly: "mostly", frequently: "often", utmost: "most",
};

// leading transition words -> what he'd say instead ("" = just drop it)
const OPENERS = [
  [/^(additionally|furthermore|moreover|in addition|plus|also)\b,?\s*/i, ["also", "and"]],
  [/^(however|that said|nevertheless|nonetheless|on the other hand|yet)\b,?\s*/i, ["but"]],
  [/^(therefore|thus|hence|consequently|as a result|accordingly|so)\b,?\s*/i, ["so"]],
  [/^(for example|for instance|e\.g\.)\b,?\s*/i, ["like"]],
  [/^(firstly|first of all|to begin with|first)\b,?\s*/i, ["first"]],
  [/^(secondly|next|subsequently|after that|then|thirdly)\b,?\s*/i, ["then", "next"]],
  [/^(finally|lastly|last but not least)\b,?\s*/i, ["finally", "then"]],
  [/^(in conclusion|overall|in summary|to summarize|to sum up|ultimately|all in all|essentially|basically|importantly|notably|interestingly|indeed|of course|certainly|absolutely|sure|great|honestly|simply put|in short|in essence)\b[,!]?\s*/i, [""]],
];

// whole sentences that are just AI politeness
const PLEASANTRY = /^(i hope (this|that) helps|hope (this|that) helps|let me know if|if you have any (other |more |further )?questions|happy to help|great question|good question|thanks?( you)?\b|thank you|you['’]?re welcome|i['’]?m here to help|here['’]?s (a|an|the|what|how)\b.*:$|here (is|are) (a|an|the|what|how|some)\b.*:$|sure[,!]? here|certainly[,!]|absolutely[,!])/i;

// real typos from his messages, used first; others get a small letter swap
const KNOWN_TYPOS = {
  separately: "seperately", relevant: "relavant", concise: "consice", grammar: "grammer", useful: "usefull",
  necessary: "necesary", after: "afer", project: "prject", only: "onlt", enough: "enogh", details: "datails",
  session: "sessoin", class: "calss", storage: "stroage", committed: "commited", transferring: "transfering",
  generate: "gennerate", maximum: "maximun", receipt: "reciept", affecting: "effecting", appropriate: "appropiate",
  better: "btter", intuition: "intution", feature: "afeature", definitely: "definately", environment: "enviroment",
  receive: "recieve", until: "untill", which: "wich", because: "becuase", different: "diffrent",
};

const TECH = /\b(java|javascript|typescript|python|spring boot|springboot|spring|hibernate|mysql|postgresql|postgres|mongodb|mongoose|node\.?js|node|express|react|next\.?js|angular|vue|docker|kubernetes|github|git|linux|ubuntu|arch|kafka|redis|tailwind|vercel|netlify|supabase|firebase|linkedin|chatgpt|claude)\b/gi;

const CONNECT = /^(and|but|so|also|then|like|as|now|actually|first|finally|next|or|if|because)\b/i;

// ---------- protect things that must never change ----------
function protect(text) {
  const saved = [];
  const keep = (m) => `⟦${saved.push(m) - 1}⟧`;
  const patterns = [
    /```[\s\S]*?```/g,                                    // code blocks
    /`[^`\n]+`/g,                                         // inline code
    /\bhttps?:\/\/[^\s)<>]*[^\s)<>.,!?;:'"]/g,           // urls
    /\bwww\.[^\s)<>]*[^\s)<>.,!?;:'"]/g,
    /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g,                      // emails
    /\b[\w./-]*\w\.(js|ts|jsx|tsx|py|java|md|json|html|css|ya?ml|sh|txt|go|rb|php|xml|env|sql|csv|pdf|png|jpg)\b/g, // files
    /\b\w*[a-z][A-Z]\w*\b/g,                              // camelCase
    /\b\w+_\w+\b/g,                                       // snake_case
    /\b[A-Z][A-Z0-9]{1,}s?\b/g,                           // acronyms API AWS S3
    /\bv?\d[\d.,:/%x-]*\d%?\b|\b\d\b/g,                   // numbers, times, versions
  ];
  const all = new RegExp(patterns.map((p) => `(?:${p.source})`).join("|"), "g");
  text = text.replace(all, keep);                         // one pass, so placeholders are never re-matched
  return { text, restore: (s) => s.replace(/⟦(\d+)⟧/g, (_, i) => saved[+i]) };
}

// ---------- helpers ----------
const words = (s) => s.trim().split(/\s+/).filter(Boolean);

function swapWords(s, rnd) {
  const pick = (v) => (Array.isArray(v) ? v[Math.floor(rnd() * v.length)] : v);
  for (const [re, rep] of PHRASES) s = s.replace(re, () => pick(rep));
  s = s.replace(/\b[A-Za-z]+\b/g, (w) => {
    const r = WORDS[w.toLowerCase()];
    return r === undefined ? w : pick(r);
  });
  return s;
}

function fixApostrophes(s) {
  const full = { "i'm": "i am", "i've": "i have", "i'll": "i will", "i'd": "i would", "we're": "we are",
    "we'll": "we will", "he'll": "he will", "she'll": "she will", "it'll": "it will", "we'd": "we would",
    "he'd": "he would", "she'd": "she would", "you'll": "you will", "they'll": "they will", "you'd": "you would" };
  s = s.replace(/\b(\w+)['’](\w+)\b/g, (m, a, b) => full[`${a}'${b}`.toLowerCase()] ?? a + b);
  s = s.replace(/\b(\w+s)['’](?=\s|$)/g, "$1");   // users' -> users
  return s.replace(/["“”‘’']/g, "");              // leftover quotes
}

function fixCommas(s) {
  const parts = s.split(/,\s+/);
  if (parts.length >= 3 && parts.slice(1, -1).every((p) => words(p).length <= 4)) {
    parts[parts.length - 1] = parts[parts.length - 1].replace(/^(and|or)\s+/i, "");
    const last = parts.pop();
    return `${parts.join(", ")} and ${last}`;     // keep a real list, drop the oxford comma
  }
  return s.replace(/\s*,\s*/g, " ");
}

function lowerFirst(s) {
  return s.replace(/^(\s*)([A-Z])(?![A-Z])/, (_, sp, c) => sp + c.toLowerCase());
}

function cleanSentence(s, rnd) {
  s = s.trim();
  if (!s || PLEASANTRY.test(s)) return null;
  let lead = "";
  for (const [re, opts] of OPENERS) {
    if (re.test(s)) { lead = opts[Math.floor(rnd() * opts.length)]; s = s.replace(re, ""); break; }
  }
  s = s.replace(/[.!?]+$/g, "").replace(/!/g, "");
  s = fixCommas(s);
  s = lowerFirst(s);
  if (!s.trim()) return null;
  return (lead ? `${lead} ${s}` : s).replace(/\s+/g, " ").trim();
}

function splitSentences(p) {
  return p.split(/(?<=[.!?;])\s+(?=\S)/).flatMap((x) => x.split(/;\s*/));
}

// styles rotate on each Rehumanize so the versions really differ
const STYLES = [
  { join: { space: 0.45, and: 0.25, line: 0.3 }, maxRun: 28, cap: 0.2 },   // mixed
  { join: { space: 0.75, and: 0.15, line: 0.1 }, maxRun: 45, cap: 0.1 },   // long run-ons
  { join: { space: 0.25, and: 0.15, line: 0.6 }, maxRun: 16, cap: 0.35 },  // short lines
  { join: { space: 0.3, and: 0.5, line: 0.2 }, maxRun: 30, cap: 0.6 },     // "and" glue, capital start
];

function joinSentences(sents, rnd, style) {
  let out = "", run = 0;
  sents.forEach((s, i) => {
    if (i === 0) { out = s; run = words(s).length; return; }
    const n = words(s).length;
    let sep;
    if (run + n > style.maxRun) sep = "\n";
    else if (CONNECT.test(s)) sep = rnd() < 0.8 ? " " : "\n";
    else {
      const r = rnd(), j = style.join;
      sep = r < j.space ? " " : r < j.space + j.and ? " and " : "\n";
    }
    out += sep + s;
    run = sep === "\n" ? n : run + n;
  });
  return out;
}

function addTypos(s, rnd, rate) {
  const tokens = s.split(/(\s+)/);
  const idx = tokens.map((t, i) => (/^[a-z]{5,}$/.test(t) ? i : -1)).filter((i) => i >= 0);
  const total = words(s).length;
  let n = Math.floor((total * rate) / 40 + rnd() * 0.6);
  if (total < 12) n = 0;                                   // short lines stay clean
  const known = idx.filter((i) => KNOWN_TYPOS[tokens[i]]);
  while (n-- > 0 && idx.length) {
    const pool = known.length && rnd() < 0.7 ? known : idx;
    const i = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
    idx.splice(idx.indexOf(i), 1);
    const w = tokens[i];
    if (KNOWN_TYPOS[w]) { tokens[i] = KNOWN_TYPOS[w]; continue; }
    const k = 1 + Math.floor(rnd() * (w.length - 3));     // swap two inner letters
    tokens[i] = w.slice(0, k) + w[k + 1] + w[k] + w.slice(k + 2);
  }
  return tokens.join("");
}

// ---------- main ----------
export function rewrite(input, { attempt = 0, typos = true } = {}) {
  const rnd = mulberry32(hash(input) + attempt * 7919);
  const style = STYLES[attempt % STYLES.length];
  const prepped = input.replace(/\r\n/g, "\n")
    .replace(/^[ \t]*((sure|certainly|absolutely|great|of course)[!,.]?[ \t]*)?here(['’]s| is| are)\b[^\n]*:[ \t]*$/gim, "") // "Here's an overview:" lead-ins
    .replace(TECH, (m) => m.toLowerCase());                         // he types tech names in lower case
  const { text, restore } = protect(prepped);

  let t = text
    .replace(/[\p{Extended_Pictographic}️‍]/gu, "")       // emoji
    .replace(/\*\*|__/g, "").replace(/(^|\s)[*_](\S[^*_\n]*?)[*_](?=\s|$|[.,!?])/g, "$1$2")
    .replace(/\be\.g\.,?/gi, "like").replace(/\bi\.e\.,?/gi, "means").replace(/\betc\./gi, "etc")
    .replace(/\bvs\./gi, "vs").replace(/\.{3}|…/g, " ");

  // "- **Speed:** It loads fast" -> drop the label when a full sentence follows it
  t = t.replace(/^(\s*(?:[-*•+]|\d+[.)])\s+)([^:\n]{1,30}):\s+(.+)$/gm,
    (m, b, label, rest) => (words(rest).length >= 4 ? b + rest : `${b}${label} ${rest}`));

  t = swapWords(t, rnd);
  t = fixApostrophes(t);
  t = t.replace(/[ \t]*[—–][ \t]*|[ \t]+-[ \t]+/g, " ")                // dashes (never across lines)
    .replace(/[()]/g, "")
    .replace(/:\s*$/gm, "").replace(/:\s+/g, " ");                     // colons

  // blocks: keep code blocks, turn lists into lines, drop headings
  const out = [];
  for (const raw of t.split(/\n/)) {
    let line = raw.trim();
    if (!line || /^#{1,6}\s/.test(line) || /^[-=*_]{3,}$/.test(line)) continue;
    if (/^⟦\d+⟧$/.test(line)) { out.push({ code: line }); continue; }
    const item = /^([-*•+]|\d+[.)])\s+/.test(line);
    line = line.replace(/^([-*•+]|\d+[.)])\s+/, "");
    const sents = splitSentences(line).map((s) => cleanSentence(s, rnd)).filter(Boolean);
    if (sents.length) out.push({ sents, item, short: item && words(line).length <= 4 });
  }

  // merge runs of short list items into one line: "a, b and c"
  const blocks = [];
  for (const b of out) {
    const prev = blocks[blocks.length - 1];
    if (b.short && prev && prev.shortList) prev.items.push(b.sents.join(" "));
    else if (b.short) blocks.push({ shortList: true, items: [b.sents.join(" ")] });
    else blocks.push(b);
  }

  const lines = blocks.map((b) => {
    if (b.code) return b.code;
    if (b.shortList) {
      const it = b.items;
      return it.length === 1 ? it[0] : `${it.slice(0, -1).join(", ")} and ${it[it.length - 1]}`;
    }
    return joinSentences(b.sents, rnd, style);
  });

  let s = lines.join("\n").replace(/\n{2,}/g, "\n");
  s = s.replace(/\bI\b/g, "i")
    .replace(/\bi am\b/g, (m) => (rnd() < 0.12 ? "iam" : m))
    .replace(/\bwhat is\b/gi, (m) => (rnd() < 0.6 ? "whats" : m))
    .replace(/\bthat is\b/gi, (m) => (rnd() < 0.4 ? "thats" : m))
    .replace(/[ \t]+/g, " ").replace(/ +\n|\n +/g, "\n").trim();

  if (typos) s = addTypos(s, rnd, 1);
  s = restore(s);
  if (rnd() < style.cap) s = s.replace(/^[a-z]/, (c) => c.toUpperCase());
  return s;
}

// Rehumanize: keep trying new seeds until the result differs from every earlier one
export function rewriteNew(input, previous = [], opts = {}) {
  for (let a = previous.length; a < previous.length + 25; a++) {
    const r = rewrite(input, { ...opts, attempt: a });
    if (!previous.includes(r)) return r;
  }
  return rewrite(input, { ...opts, attempt: previous.length });
}
