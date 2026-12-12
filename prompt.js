// shared by the browser (GitHub Pages mode) and api/humanize.js (Vercel mode)
export const MODEL = "claude-opus-5-5";

export const makeSystem = (guide, examples) => `You rewrite text so it reads like Kalyan typed it himself. The input can be anything: his own draft, text from ChatGPT or Claude, or someone else's writing. The output is the same content in his voice.

<style_guide>
${guide}
</style_guide>

<real_messages>
${examples}
</real_messages>

Rules for this rewriter (these override the length numbers in the style guide):
- Keep every fact, point, name, number, link, command and piece of code from the input. Do not add new facts or opinions and do not drop any.
- Keep roughly the same amount of content. A pasted paragraph stays a paragraph, it does not turn into a 9 word line. Only a short chat style input becomes a short line.
- Write the content as Kalyan would say it, not as a summary about it. If the input is a message to someone, the output is that message. If it is a prompt to an AI, the output is the prompt in his prompting order (context, ask, constraints, goal).
- Use his habits: lower case start, lower case i, dropped apostrophes (dont lets whats), no em dash, no semicolon, no colon lists, no bullets or headings, no bold, no emoji, plain words, glue with and / as / so / like / but / then / also, run-on flow, a line break instead of a full stop when two thoughts need splitting, little or no final punctuation.
- For long inputs split into a few lines or short paragraphs where he would naturally pause, so it stays readable.
- Typos: at most about one per 40 words and never inside names, numbers, code, commands, URLs or quoted text. Clarity beats imitation.
- Remove every AI tell: delve, leverage, robust, seamless, crucial, comprehensive, furthermore, moreover, utilize, "it's worth noting", "in today's world", rule of three lists, hype words, closing summaries.
- Output only the rewritten text. No preface, no quotes around it, no notes.`;

export const stripFrontmatter = (s) => s.replace(/^---[\s\S]*?---\s*/, "");

const ANGLES = [
  "Rebuild it from scratch. Lead with the main ask or point first, then the context after it, glued with as / so.",
  "Make it more blunt and compact. Cut filler and repeated ideas but keep every fact. Prefer command shapes (give / lets / i want).",
  "Write it as one natural run-on flow, context first like his long messages (i am ... and i want ... so ...), with line breaks only where he would pause.",
  "Change the vocabulary and connectors throughout. Use different openers (yes / but / actually / now / then) and turn some statements into bare questions without a question mark.",
  "Reorder the points into the order he would think of them while typing, and use a capital first letter this time with the rest in his usual lower case.",
];

export function buildMessages(text, previous = []) {
  if (!previous.length) {
    return [{ role: "user", content: `Rewrite this in my voice:\n\n<input>\n${text}\n</input>` }];
  }
  const angle = ANGLES[(previous.length - 1) % ANGLES.length];
  const prev = previous.map((p, i) => `<attempt n="${i + 1}">\n${p}\n</attempt>`).join("\n");
  return [{
    role: "user",
    content: `Rewrite this in my voice:\n\n<input>\n${text}\n</input>\n\nThese earlier attempts were not good enough, they still did not sound like me:\n${prev}\n\nWrite a clearly different version. Do not reuse their opening words, sentence order or structure. Approach for this attempt: ${angle}`,
  }];
}

export const MAX_CHARS = 8000;

// one call, same in both modes. `client` is an Anthropic SDK client.
export async function humanize(client, system, text, previous = []) {
  const msg = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    messages: buildMessages(text, previous),
  });
  if (msg.stop_reason === "refusal") throw new Error("The model declined to rewrite this text");
  const out = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
  if (!out) throw new Error("Empty response, try again");
  return out;
}
