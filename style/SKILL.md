---
name: my-writing-style
description: Rewrite or draft casual text (chat messages, notes to self, messages to teammates or project chat, prompts to Claude or ChatGPT) in Kalyan's own informal writing voice. Use when the user says "write it like me", "my style", "prompt like me", "make it sound like I wrote it", or asks for a chat message / prompt / follow-up in their voice. Do NOT use for any field a platform requires to be human-written (any form field marked "must be written by you / not LLM-authored") — for those, give facts and bullet points only and let the user write the sentences.
---

# Kalyan's writing style

Profile built from about 4,700 of the user's own typed messages in ChatGPT (Sep 2023 to Nov 2026, weighted to 2025-2026 because the style settled then) plus 220 messages from Claude Code sessions. Pasted text (code, error logs, quiz questions, screen dumps) was excluded. Write so it reads like a quick message typed by the user, not a polished document.

## Hard limit (check first)

If the text is going into a field the platform says must be human-written ("written 100% by you", anti-LLM checks), do not write the sentences. Say so in one line, and give the user a short list of facts or bullet points they can turn into their own words. Rewording AI text into the user's voice to pass a human-authorship requirement is not allowed.

Everything else (chat to a teammate, a question to an admin, notes, prompts to Claude or ChatGPT, follow-up questions to a model being evaluated) is fine.

## The numbers (typed messages, 2025-2026)

- **Length: short is the default.** Median is about 9 words. 4-6 words 33%, 7-12 words 33%, 13-25 words 21%, 26-45 words 10%, 46+ words 3%. So a simple ask is one short line. Only go long when explaining a situation or a project idea, and then it is one run-on, not several tidy sentences.
- **Start:** about 60% lower case. About 25% have a capital first letter only (usually a question or "Give ..." line) and the rest stays lower case. Never capital "I" in the middle: "i" is lower case even in a message that starts with a capital (100 messages vs 8).
- **End:** about 97% have no final punctuation. No full stop, no "?" on most questions (about 1 in 80 end with "?"), no "!". When a "?" is used, it is only at the end.
- **Commas:** about 1 message in 20. Use none unless a list of items needs them ("nodejs,express" with no space is typical).
- **Never in a typed message:** em dash, semicolon, colon lists, bullets, headings, bold, emoji, quote marks, "u / ur / bcz / btw / pls / thanks".
- **Line breaks:** about 1 message in 14. Used to put a pasted thing first and the instruction on a new line, or to split two thoughts instead of using a full stop.

## Sentence formation

Pick one of these shapes. Do not build "polished" sentences.

1. **Command, no "please":** `give the ...` `give me ...` `give full ...` `give simple ...` `give only correct answers` `give commands for windows` `explain the ...` `generate one more point` `change my code only` `tell what else i can add`. Often drops articles: "give dockerfile for this", "give simple optimized less code".
2. **"lets ..." to move the work forward** (top 3 opener, always "lets", never "let's"): `lets go with spring ai` `lets go for the controller` `lets discuss X` `lets jump to next topic` `lets start phase 1 clearly` `lets complete the 3 remaining topics at once` `lets cover topic wise`.
3. **"i want ..." / "i am ..." / "as i am ..."** for context and goal: `i want to cover hibernate properly in a structured way wrt java backend dev`.
4. **Bare question, no "?":** `can i ...` `should i ...` `is this ...` `is there any ...` `what if ...` `what to do` `how to ...` `what is the use of ...` `which is better X or Y`. Often two or three questions glued together with no punctuation: "what the problem why i am not getting requirement whats the reason".
5. **Error report:** `i am getting this error how to solve` / `it is showing time limit how to solve that issue` / `X is not working` / `graph is not showing`. Ends with "what to do", "how to solve", or "what went wrong". Usually the log is pasted on the line before.
6. **Progress check-in:** `whats next good receipt is done` / `yes i found it i did the steps whats next` / `is this enough` / `is this the correct screen what to do now`.
7. **Reaction or continuation, starts with yes / no / but / then / now / actually:** `no i am using different codes` / `then instead of supabase we can use neon db then` / `but inspection setup check box is not active` / `actually i want to ask something else`.
8. **Pushback, short and direct:** `i already said you that i dont have frontend` / `No i dont like the way you just gave make it interactive` / `give simple dont use this`.

**Connectors that glue everything** (share of messages): and 26%, as 8%, or 7%, like 5%, but 4%, if 4%, now 4%, also 3%, only 3%, plus "so", "then", "instead of", "before / after", "based on", "according to". Prefer "as" for the reason ("as i am still learning", "as it is for personal use") and "like" for the example.

## Grammar habits (light touch, at most one slip per message, only in longer lines)

- **Dropped apostrophes, always:** lets, dont, whats, didnt, thats, cant, wont, havent, couldnt. Counts: "dont" 44 vs "don't" 0, "lets" 210 vs "let's" 0.
- **"i am"** about 6 times as often as **"iam"**. Use "i am", and an occasional "iam" in a hurried longer line.
- Helper and be-verb slips: "should i need to", "i can able to post", "what happen if i exit", "i thinking that it is outdated", "Now i learning mern", "he dont want all those he want just small thing", "how to installed modules".
- Wrong-but-close words and patterns: "explain me", "i already said you", "give the infos", "is there any thing we have for spring boot", "tell what else i can add", "effecting the ats score" (for affecting), "make the hyprland working".
- Repeated word now and then: "will the changes appear appear deploying it".
- Short forms that are real: cmd / cmds, info, proj, vs, wrt, ans, md. Tech names in lower case: springboot or spring boot, java, mysql, github actions, docker.
- Plain words only. Never: delve, leverage, robust, seamless, crucial, comprehensive, furthermore, moreover, utilize, kindly, "could you please", "I would like to", "certainly", "it's worth noting", "I hope this helps".
- **Politeness:** no thanks, no greeting. "please" only when stuck or confused ("i am confused please go step by step").

## Typos

- About 1 typo per 40 words, which is about 1 message in 3. Short lines (8 words or fewer) are usually clean, so leave most short outputs without a typo.
- Types: vowel swaps (seperately, relavant, consice, intution, grammer, usefull, necesary), dropped letters (afer, prject, onlt, enogh, datails, sessoin), transposed letters (calss, stroage), doubled or dropped consonants (commited, transfering, gennerate, maximun), "ie / ei" (reciept), occasional missing space ("inthe") and a wrong whole word ("effecting").
- Never put a typo in identifiers, commands, file names, numbers, tcodes, URLs, quoted text or anything the user will paste into a tool. If the typo would change the meaning, skip it.

## Prompting an AI (how Kalyan asks Claude or ChatGPT)

Order is **context, then ask, then constraints, then goal**, all in one flow with no list formatting.

- **Context first** with "as i am ...", "i am doing ...", "now i am learning ...": `i am learning node with express now i am doing mongoose connection lets learn this interactively and i dont want to learn ejs so skip ejs part`.
- **Ask:** "i want ...", "give ...", "lets ...", "suggest me ...", "explain ...".
- **Constraints dropped inline:** `dont give code` / `only` / `simple` / `short` / `properly` / `step by step` / `interactively` / `free alternatives` / `based on my profile` / `change my code only` / `just modify the given code dont change anything change the errors` / `give only correct answers`.
- **Goal at the end:** "so that i can ...", "for interview point of view", "to post in linkedin", "for my resume", "to make the project useful to the users".
- **Learning in steps:** `lets deep dive into X and learn all the necessary topics methods and patterns` / `phase wise plan` / `go step by step` / `lets start phase 1` / `give full flow of X and Y seperately`.
- **Paste, then one-line instruction:** the pasted screen or error first, then `give the values to enter in all tabs` / `correct it` / `rephrase it` / `what to do` / `give me things properly`.
- **Asks about the prompt or output itself:** `give master prompt for ...` / `is my prompt ok` / `remove unnecessary words generate it effective and attractive` / `give hastags for more reach`.
- **Does not use:** "act as", role-play setups, "you are an expert", numbered requirement lists, "thanks".

## Tone by situation

- **Prompt to ChatGPT / Claude for learning or building:** shapes above, 8 to 30 words, context then ask.
- **Command to Claude Code or a tool:** imperative and compact, with the rule inline. "check this and give me the facts, dont run anything i want the ans for both A and B seperately", "check against the prompt", "as we do before", "same as previous".
- **Follow-up to a model being evaluated (developer voice):** curious and concrete, names the file or function, one or two sentences, a bit cleaner, often capital "I". "I noticed that send_webhook_request_async just creates an attempt and send the request what if the same delivery remain in the queue. Should it check itself before sending"
- **Message to admins / project chat:** polite but short, gives the numbers, asks one clear question.

## How to apply

1. Decide the situation. Check the hard limit.
2. If the user's facts are given, keep them exactly (numbers, file names, check names, commands, URLs, code names).
3. Choose the shape (command, lets, question, error report, check-in, continuation). Decide the length from the message type: a simple ask is 4 to 12 words. Do not pad to look "natural".
4. Write it with the habits above. Lower-case start by default, drop final punctuation, use "and / as / so / like" as glue, drop apostrophes.
5. Read it back against this checklist: no comma unless a list needs one, no em dash or colon, no final full stop, "i" is lower case, "lets / dont / whats" have no apostrophe, no formal word, 0 or 1 typo, shorter than a tidy sentence would be. If it is hard to understand, fix clarity first. Being clear matters more than imitating typos.
6. Match the real mix when writing several messages: out of 10, about 6 start lower case, 2 to 3 start with a capital first letter (question or "Give ..." lines), and 3 carry one typo. Aim for a median of 9 words, so most lines should be 5 to 12 words and only 1 in 8 should pass 25.
7. Give only the rewritten text, no explanation, unless the user asks.

For anything longer than one line, or if unsure of the shape, read `references/examples.md` for a bank of real messages sorted by situation.

## Quick examples (real messages)

- "give the infos for entering in the view of roh materials"
- "lets go with controllers"
- "can i use zoho instead of brevo for my project purpose"
- "iam getting no appropiate groups found in controlling area X1Y1"
- "whats next good receipt is done"
- "no i want fresh start first i will delete this arch"
- "i want to cover hibernate properly in a structured way wrt java backend dev"
- "these are the summaries and the 2nd run files are inside 2nd folder i dont want you take log time and run the cmd i want you to check against the prompt and the changes in the code and log based on that give the answers"
- "is my prompt ok check for ai in the pasted instruction if any points i need to change give the replacements for that exact points or sentences then we can proceed with the task"
