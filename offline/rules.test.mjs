import test from "node:test";
import assert from "node:assert/strict";
import { rewrite, rewriteNew } from "./rules.js";

const AI = `Certainly! Here's a comprehensive guide:

## Overview
- **Speed:** It's crucial to leverage caching — it reduces latency by 40%.
- **Setup:** You'll need to run \`npm install\` and open https://example.com/docs?a=1.
- Use \`send_webhook_request\` in config.yaml; however, don't forget the API key!

Furthermore, I would like to emphasize that MySQL and Spring Boot work seamlessly together. I hope this helps!`;

test("keeps code, urls, files, identifiers and numbers exactly", () => {
  for (let a = 0; a < 8; a++) {
    const out = rewrite(AI, { attempt: a });
    for (const keep of ["`npm install`", "https://example.com/docs?a=1", "config.yaml", "`send_webhook_request`", "40%", "API"])
      assert.ok(out.includes(keep), `attempt ${a} lost ${keep}\n${out}`);
  }
});

test("no AI punctuation, markdown or politeness", () => {
  for (let a = 0; a < 8; a++) {
    const out = rewrite(AI, { attempt: a, typos: false });
    assert.doesNotMatch(out, /[—–;!"“”’]|\*\*|^#|^- /m);
    assert.doesNotMatch(out, /\b(crucial|leverage|seamlessly|furthermore|comprehensive|certainly|hope this helps|I)\b/);
    assert.doesNotMatch(out, /'/);
    assert.match(out, /\bdont\b/);
    assert.match(out, /\bi want to\b/);
    assert.match(out, /mysql and spring boot/);
    assert.doesNotMatch(out, /[.?]$/);
  }
});

test("same input and attempt is stable, rehumanize differs", () => {
  assert.equal(rewrite(AI, { attempt: 0 }), rewrite(AI, { attempt: 0 }));
  const prev = [];
  for (let i = 0; i < 5; i++) prev.push(rewriteNew(AI, prev));
  assert.equal(new Set(prev).size, 5);
});

test("short lines stay clean and short", () => {
  const out = rewrite("Could you please give me the Dockerfile for this project?", { attempt: 0 });
  assert.equal(out.toLowerCase(), "can you give me the dockerfile for this project");
});

test("typos never touch protected words", () => {
  const t = "The application configuration requires separately maintained environment variables. ".repeat(6) + "Run `deploy_production` now.";
  for (let a = 0; a < 10; a++) assert.ok(rewrite(t, { attempt: a }).includes("`deploy_production`"));
});
