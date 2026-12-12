import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "node:fs";
import path from "node:path";
import { makeSystem, stripFrontmatter, humanize, MAX_CHARS } from "../prompt.js";

const read = (f) => readFileSync(path.join(process.cwd(), "style", f), "utf8");
const SYSTEM = makeSystem(stripFrontmatter(read("SKILL.md")), read("examples.md"));
const client = new Anthropic(); // reads ANTHROPIC_API_KEY from Vercel env

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(200).json({ ok: true, passcode: !!process.env.APP_PASSCODE });
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  if (process.env.APP_PASSCODE && req.headers["x-passcode"] !== process.env.APP_PASSCODE) {
    return res.status(401).json({ error: "Wrong passcode" });
  }
  const { text, previous = [] } = req.body || {};
  if (typeof text !== "string" || !text.trim()) return res.status(400).json({ error: "Paste some text first" });
  if (text.length > MAX_CHARS) return res.status(400).json({ error: `Max ${MAX_CHARS} characters` });
  if (!Array.isArray(previous) || previous.length > 10) return res.status(400).json({ error: "Bad request" });

  try {
    res.status(200).json({ text: await humanize(client, SYSTEM, text, previous.map(String)) });
  } catch (e) {
    res.status(e.status && e.status < 600 ? e.status : 500).json({ error: e.message || "Something went wrong" });
  }
}
