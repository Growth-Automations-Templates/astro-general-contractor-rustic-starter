# General Contractor Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/general-contractor-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=general-contractor-launch-pack)

Built for local remodelers and custom builders to qualify project scope and investment range before driving out, nurture multi-week proposals calmly, and build portfolio proof and referrals on every build.

## The 4-Lane Playbook Map

### Customer Lane

- **Homeowner submits project scope, budget range, and timeline**
  - Why: Qualifies high-ticket remodels upfront and stops unpaid drives to mismatched jobs.
  - Uses: Remodel and build project inquiry, Quick remodel fit and timeline check
- **Homeowner books a 15-minute phone fit call first**
  - Why: Saves evenings by confirming budget and timeline fit before driving on site.
  - Uses: 15-minute remodel project fit call

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: Remodel and Build Projects
- **Three calm proposal check-ins run over 21 days**
  - Why: Respects longer household remodel decisions and stops immediately on reply.
  - Uses: Remodel proposal follow-up

### Owner & Team Lane

- **Send detailed proposal and move project to Proposal Sent**
  - Why: Starts respectful multi-week check-ins while your crew stays on active builds.
  - Uses: Moving a project to Proposal Sent starts nurture follow-up
- **Capture before/after photos, handoff review, and 30-day punch check**
  - Why: Builds portfolio proof and word-of-mouth referrals on every project.
  - Uses: Moving a project to Contract Signed starts build portfolio checklist, Build portfolio, handoff review, and 30-day check
- **Share project craftsmanship details and remodel planning tips weekly**
  - Why: Attracts homeowners quietly researching local builders months ahead.
  - Uses: Weekly posting times

## Forms

### Remodel and build project inquiry

Qualifies scope, approximate investment range, and timeline before driving out.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Project city or ZIP code | `city_or_zip` | text | Yes |
| Type of project | `project_type` | select | Yes |
| Approximate investment range | `budget_range` | select | Yes |
| Target start window | `target_timeline` | select | Yes |
| Brief overview of your project | `scope_notes` | textarea | Yes |

### Quick remodel fit and timeline check

Short phone-screen form for homeowners starting remodel planning.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Project city or ZIP code | `city_or_zip` | text | Yes |
| Main project | `project_focus` | select | No |

## Booking Types

- **15-minute remodel project fit call** (15 min) — A straightforward phone call to align on project scope, rough investment range, permit timeline, and whether an on-site walkthrough is the right next step.

## Pipelines & Stages

### Remodel and Build Projects

| Order | Stage | Probability |
|---|---|---|
| 1 | New Inquiry | 10% |
| 2 | Phone Screened | 25% |
| 3 | Site Walked | 45% |
| 4 | Proposal Sent | 65% |
| 5 | Contract Signed | 100% |

## Automated Follow-Up Emails

### Remodel proposal follow-up

Three calm check-ins across 3 weeks (Day 3, Day 10, Day 21), stopping on reply.

#### Email 1 — Day 3
**Subject:** Checking in on your remodel proposal — {{businessName}}

```text
Hi {{firstName|there}},

Just making sure the scope breakdown and proposal we sent came through clearly. Happy to hop on a quick call to walk through allowances, timeline phases, or scope options.

Reply here or call {{businessPhone}} anytime.

{{businessName}}
```

#### Email 2 — Day 10
**Subject:** Any questions on scope or start windows?

```text
Hi {{firstName|there}},

Checking in gently as you review options for your remodel. If you want to adjust the scope or look at upcoming build windows, reply here or call {{businessPhone}}.

{{businessName}}
```

#### Email 3 — Day 21
**Subject:** Wrapping up our check-in on your build

```text
Hi {{firstName|there}},

One last brief check-in from {{businessName}}. We know major projects take time — if your timing shifted or you went another direction, no worries at all. Keep {{businessPhone}} handy whenever you are ready.

{{businessName}}
```

## Stage Automations

- **Moving a project to Proposal Sent starts nurture follow-up:** At stage **Proposal Sent**, start **Remodel proposal follow-up**.
- **Moving a project to Contract Signed starts build portfolio checklist:** At stage **Contract Signed**, start **Build portfolio, handoff review, and 30-day check**.

## Team Checklists

### Build portfolio, handoff review, and 30-day check

| Day | Task | Details |
|---|---|---|
| Day 3 | Take crisp before-photos prior to demolition with homeowner permission | Before-and-after pairs are the strongest visual trust asset for remodelers. |
| Day 60 | At final walkthrough, capture finished photos and send Google review link | Documents real craftsmanship and captures excitement at project handoff. |
| Day 90 | Post-move-in courtesy check confirming doors, trim, and fixtures settled cleanly | Delivers standout service that generates neighbor and realtor referrals. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 08:30 | facebook, linkedin |
| Thursday | 12:00 | instagram, facebook |
| Saturday | 09:30 | instagram, facebook |

## Setup Details Needed Before Launch

- **What is your contracting or remodeling company called?** — Shown as the sender on your follow-up emails.
- **Best phone number for project inquiries** — Printed in your emails so customers can call instead of replying.
- **Office or mailing address** — Emails to customers must show a postal address.
- **Primary city or build region**
- **Standard office and consultation hours** — For example: Mon to Fri, 7 to 5.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **General Contractor Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=general-contractor-launch-pack).
