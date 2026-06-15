# Scout — From Website to GTM World Model

**Scout is the AI Brain for revenue teams.** Give Scout a website and a revenue goal, and it
builds a company-specific **GTM World Model**, identifies early buying signals, ranks target
accounts, creates an **Agentic ABM workflow**, and learns from outcomes.

> This is not lead generation. This is a GTM decision system.

Lead gen gives you names. Scout gives you a living GTM decision system.
**From website to GTM World Model.**

---

## What it does

The winning demo arc:

```
Website + revenue goal
  → GTM World Model
  → early signal detection
  → prioritized accounts
  → Agentic ABM workflow
  → learning loop
```

Most GTM tools wait for instructions. **Scout starts with intent.**

---

## Demo flow

1. **Intake** — one website + one revenue goal (prefilled with the ScaleAgentic / Boston-healthcare demo).
2. **Brain activation** — a cinematic full-screen sequence lights up the GTM World Model across 9 stages
   (reading site → extracting context → ICP hypothesis → signal taxonomy → updating model → detecting
   signals → scoring accounts → designing the ABM workflow → creating the learning loop).
3. **GTM World Model dashboard** — the screenshot-worthy payload:
   - **GTM World Model brain** — the central neural graph (12 connected nodes) as the hero artifact.
   - **Company Understanding**, **Revenue Goal**, **Recommended GTM Motion**.
   - **ICP Hypothesis** — best-fit, personas, pain points, buying committee, disqualification.
   - **Expansion Thesis** — why Boston healthcare is the wedge.
   - **Signal Map** — 10 buying-trigger categories with confidence + recommended Scout actions.
   - **Prioritized Target Accounts** — 10 ranked Boston healthcare / healthtech / life-sciences accounts
     with fit + urgency + total scores, evidence, why-now, stakeholders, and per-account actions.
   - **Agentic ABM Workflow** — a 10-step human + agent collaboration motion.
   - **Learning Loop / Model Update Log** — give feedback on any account and watch the model rewrite
     itself live.

Final dashboard is reachable in **under 30 seconds**, and works even if **every external API fails**.

---

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

Stack: **Next.js (App Router) · React · TypeScript · Tailwind CSS · simple API routes · local fallback data.**

---

## Modes

### Demo Mode (default)
- Always works. No API keys required. No internet required at runtime.
- Uses a high-quality, prebuilt GTM World Model: Boston healthcare / healthtech / life-sciences dataset,
  signal evidence, account scores, ABM workflow, and learning loop.
- Carries a subtle badge: **"Demo Mode: live workflow simulation."**
- Non-live data is labeled honestly: *Demo signal*, *Simulated signal evidence*, *Example buying trigger*,
  *Modeled from ICP + signal taxonomy*.

### Live Mode (secondary)
- If LLM / search keys are present, Scout can enrich or regenerate parts of the model.
- On **any** failure it automatically falls back to Demo Mode. It never shows a broken or empty result.
- The core demo does **not** depend on Live Mode.

### Fallback guarantees
- App works with no API keys and no internet.
- No undefined / null fields render. No page crashes. No loading state gets stuck.
- Source labels distinguish demo dataset vs. modeled inference vs. live search.

---

## Environment variables

All optional — copy `.env.example` to `.env.local` only if you want to experiment with Live Mode.

| Variable | Purpose |
| --- | --- |
| `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` | LLM enrichment in Live Mode |
| `TAVILY_API_KEY` | Web search for signal discovery |
| `COMPOSIO_API_KEY` | Action orchestration across tools |
| `NEBIUS_API_KEY` | Inference layer |

Leaving them unset is fully supported — Demo Mode is the intended hackathon experience.

---

## API routes

| Route | Behavior |
| --- | --- |
| `POST /api/build-world-model` | Returns a `GTMWorldModel`. Demo → curated dataset instantly. Live → best-effort enrichment, falls back to demo on any error. Never throws. |
| `POST /api/apply-feedback` | Simulates a learning update: bumps confidence, re-weights signals, sets account status, appends to the model update log. |
| `POST /api/run-action` | Composio-style action placeholder (CRM task, draft email, Slack alert, account brief, …). Returns a simulated success. |

---

## Deployment (Vercel)

```bash
# from the project root
vercel        # preview
vercel --prod # production
```

Zero config required — no environment variables needed for the demo. The build is fully static for the
UI with serverless API routes for the three endpoints above.

---

## Hackathon pitch summary

> Scout is the AI Brain for revenue teams. Give Scout a website and revenue goal, and it builds a
> company-specific GTM World Model, identifies early buying signals, ranks target accounts, creates an
> Agentic ABM workflow, and learns from outcomes. **This is not lead generation. This is a GTM decision
> system.**

The emotional reaction we're going for: *"Oh — this is not another sales tool. This is the operating
brain for revenue."*

---

## Judging criteria alignment

| Criterion | How Scout delivers |
| --- | --- |
| **Novelty** | A GTM *decision system / World Model*, not another lead-gen or point tool. |
| **Usefulness** | Produces a real GTM work product: ICP, signal map, ranked accounts, ABM workflow, account briefs. |
| **User friendliness** | One website + one goal → full dashboard in under 30 seconds. |
| **Agentic behavior** | Scout decides the motion, scores accounts, drafts actions, and *learns* from feedback. |
| **Scale** | The same flow repeats across 1,000 companies / 1,000 motions from one input pair. |
| **Sponsor alignment** | Architecture cards for Tavily (search), Composio (actions), Nebius (inference). |

---

*Scout learns how this company wins. The front door into your GTM Brain.*
