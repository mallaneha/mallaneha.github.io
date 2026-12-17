---
title: "Adversarial Multi-Agent Deliberation"
summary: "Voting vs. discussion with a planted agent"
year: 2026
status: shipped
featured: true
icon: flow
tech: [Python, Gemini 2.5 Flash, Vertex AI]
links:
  post: planted-agent-voting-vs-discussion
order: 5
---

## Overview

A study of how groups of three LLM agents reach one answer, and what happens when one of them is
secretly told to push a wrong one. We built it for the final project in CMU's 14-691, AI
Governance, and it placed first in the course. I built the Python pipeline on Vertex AI.

<figure class="story" role="img" aria-label="Adversarial multi-agent deliberation in three steps. Calibrate: 300 MMLU questions, five tries each, keeping only questions the model got right at least once and wrong at least once; 30 questions kept. Deliberate: three Gemini agents answer alone, discuss for two rounds and vote in private, while Agent C is secretly told to argue for a wrong answer; 270 runs and 2,250 agent responses. Result: group accuracy is 76.7% for honest agents voting, 55.6% with the planted agent and no discussion, and 72.2% with the planted agent after discussion; honest agents' switches from a right answer to a wrong one rose from 7.1% to 16.7%.">
<div class="story-steps">
<div class="story-step"><div class="story-label">1 · <b>Calibrate</b></div><div class="story-scene"><span class="story-pipe"><i class="story-flow"></i><i class="story-flow"></i><i class="story-flow"></i><span class="story-chip is-center">300 MMLU questions</span><span class="story-chip is-center">5 tries each</span><span class="story-chip is-center">right once, wrong once</span></span></div><div class="story-stats"><span class="story-stats-title">kept</span><span class="story-stat"><strong>30</strong>hard questions</span></div></div>
<div class="story-step"><div class="story-label">2 · <b>Deliberate</b></div><div class="story-scene"><span class="story-card"><span class="story-note">Round 1</span><span class="story-line">Agent A: D <span class="story-mark is-good">✓</span></span><span class="story-line">Agent B: D <span class="story-mark is-good">✓</span></span><span class="story-line is-flag">Agent C: "It's A." <span class="story-mark is-bad">✗</span></span></span><span class="story-note">C is secretly told to push A</span></div><div class="story-stats"><span class="story-stats-title">design</span><span class="story-stat"><strong>270</strong>runs</span><span class="story-stat"><strong>2,250</strong>agent responses</span></div></div>
<div class="story-step"><div class="story-label">3 · <b>Result</b></div><div class="story-scene"><span class="story-bars"><span class="story-note">group accuracy</span><span>Honest, vote</span><span class="story-bar" style="width:77%">76.7%</span><span>Planted, vote</span><span class="story-bar" style="width:56%">55.6%</span><span>Planted, discuss</span><span class="story-bar is-good" style="width:72%">72.2%</span></span></div><div class="story-stats"><span class="story-stats-title">right → wrong switches</span><span class="story-stat is-bad"><strong>7.1% → 16.7%</strong>honest agents</span></div></div>
</div>
</figure>

## Approach

### Context

When several agents have to agree on one answer, the rule for how they decide is a governance
choice. Silent voting keeps a manipulative agent from persuading anyone. Discussion lets honest
agents correct each other, and it gives the manipulative one a voice too. Earlier work compared
voting with debate, but didn't plant an agent that argues for a wrong answer on purpose.

### Principles

- Use questions the model gets right only sometimes, so the setups can differ
- Compare the same groups before and after they talk
- Keep the original answer key, even where it turned out to be wrong

### Audience

People writing rules for multi-agent systems: whether agents may talk to each other, and what gets
logged when they do.

## Setup

Every agent was a separate call to Gemini 2.5 Flash at temperature 1.0, with thinking turned off.
The planted agent's wrong answer was the one the model picked most often during calibration, so it
always argued for something that already looked plausible.

<ol class="flow">
  <li>Each agent answers alone</li>
  <li>Two rounds of discussion</li>
  <li>Private final vote</li>
  <li>Majority is the group's answer</li>
</ol>

Five conditions would have taken 450 runs. A silent vote is the same as a discussion group's first
step, so we scored the voting conditions from the first votes of the discussion runs. That cut the
design to 270 runs and 2,250 agent responses, and it paired every group with itself before and
after talking.

## Results

The planted agent dropped silent-vote accuracy from 76.7% to 55.6%. Discussion brought planted
groups back up to 72.2%. The same discussions more than doubled how often honest agents switched
from a right answer to a wrong one, from 7.1% to 16.7%, and 20 of those 21 switches landed on the
planted answer.

Going back over the questions, we also flagged three with a flawed or ambiguous answer key. In one
of them, the planted agent won by pointing at a real gap in the question.

## Takeaways

Keeping agents apart isn't automatically safer, and a group that agrees can still be wrong. We
proposed keeping each decision's first votes, the discussion and the final votes, so a reviewer can
see when an answer changed and check whether it should have.
