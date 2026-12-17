# Content schema

Enforced by `src/content.config.ts`: a wrong or missing field fails `npm run check`.
Copy an existing file rather than starting from scratch.

## Writing: `src/content/writing/<slug>.md` → `/writing/<slug>/`

```yaml
---
title: "Required, ≤ 70 chars"
description: "Required, one sentence, ≤ 160 chars. Used in lists, meta tags and llms.txt."
date: 2026-11-22 # required, YYYY-MM-DD
type: post # post (full article) or note (3–5 sentence finding)
tags: [evals, rag] # optional, lowercase-kebab, reuse existing tags first
draft: true # new writing starts as a draft; drafts only show in `npm run dev`
featured: true # optional; featured posts fill the home page's Writing section (3 rows) before the newest others
badge: "Good read" # optional, ≤ 16 chars; a small green label next to the title in the home page's Writing rows
series: llms-by-hand # optional; posts in a series are listed together, in part order
part: 1 # required with series, never without it
---
```

Existing tags: `evals`, `rag`, `agents`, `healthcare`, `governance`, `security`, `llm-systems`.

The icon on a post's row comes from its `series`, else its first tag, else a document icon. The table is
`writingIcons` in `src/lib/content.ts`; reorder a post's tags to change its icon.

### Placeholders in drafts

Drafts can mark what only Neha can supply: `[PERSONAL EXAMPLE: …]` for a first-person story, `[GAP: …]` for a step
the explanation skips, and `TODO(Neha)` in HTML comments. They show as plain text in `npm run dev`, so they're easy
to spot. `npm run check` (`scripts/check-placeholders.mjs`) fails if any of them is left in published content: writing
with `draft: false`, projects, experience or `src/data/`. Fill them in or delete them before publishing.

### Interactive widgets in posts

The "LLMs by hand" posts embed widgets as raw HTML in the Markdown: `<attention-lab>`, `<scale-lab>`, `<gpt-shape>` and
`<serving-budget>`. Always put a static fallback inside, on one line with no blank lines, so the post still reads with
JS off:

```html
<gpt-shape>
  <div class="xp-fallback">
    <p>
      With JavaScript on, this is a parameter counter. For GPT-2 small it comes
      to 124,439,808.
    </p>
  </div>
</gpt-shape>
```

The RAG posts use `<abstain-lab>`, `<code-search>`, `<rule-of-two>`, `<poison-layers>` and `<attack-gap>` the same way.

Any number the text quotes must match what the widget computes; `tests/visual/explainers.spec.ts` and
`tests/visual/rag-explainers.spec.ts` check the main ones. Widget logic lives in `src/scripts/explainers.ts` and
`src/scripts/rag-explainers.ts` (shared helpers in `src/scripts/explainer-kit.ts`), styles in
`src/components/Explainers.astro`.

## Project: `src/content/projects/<slug>.md`

```yaml
---
title: "Vector Guard"
summary: "Defending RAG against poisoning" # ≤ 60 chars, shown under the name and in the drawer header
year: 2026
status: shipped # building → "Building" section (static row)
featured: true # true → "Featured" row that opens a drawer with the body below
icon: shield # one of the names in src/data/icons.ts
tech: [Python] # optional
links: # all optional; the drawer pill links to: published post ("Read"), else repo ("Code"), else demo ("Visit")
  repo: https://github.com/mallaneha/...
  demo: https://...
  post: writing-slug
order: 10 # lower shows first
---
```

## Experience: `src/content/experience/<slug>.md`

```yaml
---
company: "Autonomize AI"
role: "AI/ML Intern"
start: 2026
end: 2026 # omit if current
location: "Austin, TX" # optional, city only
summary: "AI/ML Intern" # role only, fits a half-width column; dates show in the drawer
icon: pulse # fallback when there's no logo
logo: /logos/autonomize-ai.png # optional, the company's logo under public/logos/ (square, ~80px)
logoFull: false # optional, true when the logo is a filled square that should cover the whole tile
url: https://... # optional, becomes the drawer's "Visit" pill
order: 10
---
```

## Education: `src/content/education/<slug>.md`

Shown in a column next to Experience on the home page. Same fields as experience, with `school` and `degree`
in place of `company` and `role`. The body (overview, relevant courses) is the drawer.

```yaml
---
school: "Carnegie Mellon University"
degree: "M.S. in AI Engineering (Information Security)" # full degree name, used in /llms.txt (the drawer header shows only the school)
start: 2025
end: 2026
location: "Pittsburgh, PA"
summary: "M.S. AI Engineering" # short degree, fits a half-width column
icon: school # fallback when there's no logo
logo: /logos/cmu-white.png
logoSize: 30 # optional, px inside the 40px tile (default 24)
logoAlt: /logos/cmu.png # optional, debug only: alternative logo the ?debug panel can swap in
logoAltSize: 30 # optional, px of logoAlt inside the tile (default 24)
logoAltFull: true # optional, logoAlt is a filled square that covers the whole tile
order: 10
---
```

## Drawer case study (body of featured projects, experience and education)

Modeled on ch.sh. Sections run top to bottom, separated automatically by `···`.

```md
## Overview

Two or three sentences: what it is and why it matters.

<!-- Experience and education: put the dates in the heading, not the sentence.
     `## Overview <span class="when">Aug 2017 – Mar 2022</span>` shows them right of the dotted line. -->

<div class="stats">
  <div><strong>59% → 3%</strong><span>attack success</span></div>
  <div><strong>1,063</strong><span>documents</span></div>
</div>

## Approach

### Context

The problem.

### Principles

- One line each

### Audience

Who it's for.

## <Feature or phase>

What I built, with one number.

<ol class="flow">
  <li>Step one</li>
  <li>Step two</li>
</ol>

## Takeaways

What changed, and what I learned.
```

- `##` starts a section, `###` is a small label. No `>` footnotes in drawers (removed 2026-11-23).
- `stats` (2–3 tiles) and `flow` (2–5 steps) are optional. Only use numbers from the resume or SPEC.
- Featured projects use a three-step `<figure class="story">` under the Overview paragraph instead of `stats`
  (problem → what it does → result, each card ending in its numbers). Markup: the existing projects; styles:
  `src/styles/story.css`. It breaks out of the text column (up to `--figure-wide`) and is hidden below 48rem,
  so any number that matters must also appear in the case-study text. Keep it one HTML block with no blank lines,
  and give it an `aria-label` that tells the whole story with every number. Sample text inside (questions,
  comments) is illustrative; numbers are not.

## Short copy

Name, tagline, intro, availability line, contact links, resume path and footer motto are in
`src/data/site.ts`.

### Resume

`site.resume` is `/neha-malla-resume.pdf`. The header link, Connect row and llms.txt line appear only once
`public/neha-malla-resume.pdf` exists. That PDF must have no phone number or street address (email,
city and LinkedIn are fine). `npm run check` runs `scripts/check-public-pii.mjs`, which fails on anything in
`public/` that looks like a phone number. Never copy `docs/reference/Neha_Malla_Resume.pdf` there: it has one.

## Slugs

lowercase-kebab-case, no dates, never renamed after publishing.
