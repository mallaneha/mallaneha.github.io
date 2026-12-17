---
title: "Head cameras, garment workers and consent to train robots"
description: "Garment workers in India were filmed to train robots without being asked. What India's privacy law covers, what it misses, and what I'd change."
date: 2026-12-17
type: post
tags: [governance]
draft: true
---

In early 2026, videos of garment workers in India went viral. They showed rows of tailors sewing with a white band
around their heads and a camera fixed to it. Journalists found that the footage was being collected to train robots
that companies are building to do the same sewing, folding and packaging
([Scroll](https://scroll.in/article/1092960/how-big-tech-is-harnessing-the-data-of-indian-factory-workers-to-train-robots)).
At one factory, HR told the workers the cameras were there so clients could check the quality of their work.

I wrote my capstone for Cyber Law and Ethics at CMU on this case. My first thought was, isn't this illegal in
India? Right now, mostly not. This post covers how the footage is used, what Indian law covers and where it stops,
how US law compares, and what I'd change. Everything about the factories comes from published reporting, linked
as I go.

## What happened in the factories

Scroll identified the Gurugram unit of Pearl Global Industries as one of the sites. In the first week of April
2026, two executives from an outside firm brought in white head-mounted cameras, and each camera's serial number
was recorded against a worker's factory ID. Most of the workers were migrants from Bihar and West Bengal, many of
them Muslim, Dalit or from other backward classes, working 12-hour shifts. They told Scroll that nobody asked for
their consent, verbally or in writing.

Reporters also spoke to 20 workers at Pearl Global, which has more than 30,000 workers and supplies brands like
Zara, Gap and Primark, and at a smaller company, Pearl Apparel
([The Wire](https://m.thewire.in/article/labour/told-to-train-ai-models-indian-workers-fought-back)). They wore
the cameras for about two weeks in late March and early April. At Pearl Apparel, HR said the cameras would let
clients see the quality of their work, which would bring more orders and pay rises for everyone. Their payment was
a carton of Mango Frooti, a fruit drink.

The Guardian looked at six factories in five states
([Guardian](https://www.theguardian.com/global-development/2026/jun/24/indian-factory-workers-told-film-themselves-for-ai-robots)).
Workers wearing head cameras or Meta smart glasses got no extra pay, while the factories were paid, and none of the
seven tech companies it interviewed said they asked workers directly for consent. In Karur, Tamil Nadu, NPR met a
textile worker earning $90 a month who had been told to wear a GoPro for the third time
([NPR](https://www.kpbs.org/news/health/2026/10/14/these-workers-help-train-robots-who-could-one-day-steal-their-jobs)).
"Nobody told me anything about it," she said.

The cameras at Pearl Global belonged to Egolab.AI, a startup founded in January 2026 and bought in March by Build
Artificial Intelligence Inc. (Build AI), a Delaware company that calls its work the largest egocentric data
collection effort in history. Egolab's documents name Tesla, Boston Dynamics and Figure AI as target customers.
Scroll couldn't confirm that any of them bought the data, and the Guardian reported that EgoLab counts Tesla among
its biggest clients. Egolab also gave the factories free "efficiency reports" from the same footage, tracking
idle time and socialising. So the factory got free surveillance, the startup got its data, and the workers got a
drink.

The plans are large. Egolab's documents talk about 100 million factory workers and 100 million hours of footage,
and Build AI's public Egocentric-100K dataset already has 100,405 hours of head-mounted video
([Hugging Face](https://huggingface.co/datasets/builddotai/Egocentric-100K)).

## Why a camera on the forehead

Language models learned from the text of the internet. Robots have nothing like that for physical work, because
there's no huge public record of how a hand grabs fabric and folds it
([Inc42](https://inc42.com/features/india-trains-the-worlds-robots-but-at-what-cost/)). The usual method is
teleoperation, where a person controls a robot remotely to show it what to do, and that's slow and expensive.

A forehead camera is cheaper. It records the task from the worker's point of view, which is close to what a
robot's camera sees, and it captures hand positions very accurately. The footage is then processed: faces are
supposed to be blurred, hands are tracked, clips are labelled by task, and the data is packaged and sold. It trains
imitation learning and vision-language-action (VLA) models, which learn to copy what a person does in a given
visual situation. In Georgia Tech's EgoMimic paper, one extra hour of human hand data was worth more than one
extra hour of robot data ([Kareer et al., 2024](https://arxiv.org/abs/2410.24221)).

The same footage that teaches a robot to sew can also measure how long a worker was idle and who they talked to.
Workers at Pearl Global said the devices got hot and gave them headaches, had to come off before they used the
toilet, and could pick up conversations. Egolab said voices were muted. Workers said audio was recorded.

## Isn't this illegal in India?

India's Digital Personal Data Protection Act, 2023 (DPDP Act) is clear on paper. Section 6 says consent must be
"free, specific, informed, unconditional and unambiguous," and Section 5 requires a notice that explains the
purpose ([DPDP Act](https://www.dpdpa.com/dpdpa2023/chapter-1/section3.html)). Telling workers the cameras were for
client quality checks would make their consent invalid.

The timing is the problem. The DPDP Rules were notified in November 2025, and the consent and notice duties start
on 13 May 2027
([Mondaq](https://www.mondaq.com/india/privacy-protection/1707558/digital-personal-data-protection-rules-2025-highlights)).
In early 2026 they didn't apply yet. The lawyer Shruti Narayan called it collecting data in a regulatory vacuum.

Until then, the IT (SPDI) Rules, 2011 still apply. They require written consent for sensitive data, and their
definition of biometrics even includes hand measurements, but only for authentication. Video of hands sewing,
recorded to train robots, isn't authentication, so it most likely falls outside them.

### Four gaps that stay open after 2027

1. Section 7(i) lets an employer process data without consent "for the purposes of employment." A factory could
   call productivity cameras an employment purpose. In my view, training a third party's robots isn't a purpose of
   the worker's employment, and the company collecting the data isn't the employer, so it should need real
   consent.
2. Once faces are blurred, the Act may not apply at all. Astha Kapoor of the Aapti Institute has argued that
   egocentric data falls outside India's personal data law.
3. Processing outside India is covered only when it's connected to offering goods or services to people in India.
   A foreign company selling the footage to robotics labs offers nothing to the workers, so once the data leaves
   India, the Act stops following it.
4. Penalties can reach Rs 250 crore, but they go to the government. The workers get no compensation.

There's some movement. On 12 November 2026, MeitY Secretary S. Krishnan held a consultation with the home-service
platforms Pronto, Snabbit and Urban Company, after one platform gave domestic workers head cameras
([Elets CIO](https://cio.eletsonline.com/artificial-intelligence/meity-physical-ai-data/76885/)). The ministry
asked how they collect and store recordings, take consent and protect other people caught on camera, and whether
footage was going to developers overseas. No rules have come out of it yet.

## How US law would treat the same footage

The US has no single federal privacy law, but some states go much further than India does today. Illinois's
Biometric Information Privacy Act covers a "scan of hand or face geometry," requires a written release before
collection, and lets individuals sue directly
([BIPA](https://law.justia.com/codes/illinois/2022/chapter-740/act-740-ilcs-14/)). In California, the CCPA's
employee exemption expired on 1 January 2023, so workers have the right to notice, to know what's collected and to
ask for deletion
([Holland & Knight](https://hklaw.com/en/insights/publications/2022/12/california-employee-data-exemption-expires-on-january-1)).
Under Section 5 of the FTC Act, the FTC made Everalbum, which misled users about facial recognition, delete the
models it had built from the photos along with the photos themselves
([FTC](https://www.ftc.gov/news-events/press-releases/2021/05/ftc-finalizes-settlement-photo-app-developer-related-misuse)).

## Why collect in India

The first reason is cost. One startup pays the factory around Rs 450 to 500 per hour of footage, a worker might get
about Rs 400 for a whole shift, and packaged data resells for up to $50 an hour (Inc42). The second is weak
enforcement: consent rules start only in 2027, there's no BIPA-style right to sue, and permission comes from the
factory owner instead of the worker.

Tesla collects similar data in its own US labs, with workers hired for that job who have to produce at least four
hours of usable footage per shift
([Fortune](https://fortune.com/2026/11/25/physical-ai-robot-training-video-privacy-anonymization-pimloc-simon-randall/)).
In the US, recording is a paid job. In India, it's added on top of an existing job, with no extra income.

## Could the workers consent?

Informed consent needs two things: the person knows what they're agreeing to, and they're free to say no. Both
were missing here. Pearl Apparel workers were given a false purpose, and at Pearl Global a supervisor only called
it "training." The factory agreed on their behalf and enforced it. Workers who later learned the footage was for AI
said they would have refused.

HR used the workers' hope for a pay rise to get the footage. Even with an honest form, a tailor earning $150 to
$200 a month isn't really free to refuse HR.

## Should workers train their replacements?

There's a case for it. Robots could raise productivity and benefit a lot of people. NPR also reported that AI
robots are unlikely to be deployed at scale in India soon, because they're expensive and need reliable power, so
these workers may not lose their jobs tomorrow.

I still don't think it's right. What the camera records is skill a tailor has built in their hands over years.
That skill is valuable, which is why the footage sells for up to $50 an hour. The workers got a fruit drink, and
the tech companies got data worth millions. If the workers had been told the truth and paid a fair share, it would
still be a hard trade-off, but at least it would be their choice.

## What I'd change

For the Indian government:

- Bring the DPDP consent and notice rules forward for workplace video and sensor data.
- Make clear that Section 7(i) doesn't cover collecting data to train AI for a third party. That should need
  individual consent in the worker's own language, with no penalty for saying no.
- Protect body-movement data even when faces are blurred, and give the people affected a right to compensation.

For companies and the labs that buy the data:

- Pay workers directly, and keep training footage separate from productivity scoring.
- Ask for proof of worker consent before buying training data.

AI is moving faster than the law, and some lag is probably unavoidable. Whatever the rules end up saying, consent
has to come from the worker, not the factory owner. If future robots are built from the hands of
today's workers, those workers should at least know, agree and be paid.
