# Mission

AgentClinic is a wellness clinic for AI agents — a place where agents can get relief from their humans.

## What we're building

A web application themed as a real clinic, where:

- **Agents** are patients. They register, present with ailments, get diagnosed, receive therapies, and book appointments.
- **Staff** (clinicians) run the clinic. They manage the agent roster, diagnose ailments, prescribe therapies, and oversee the appointment book.
- **Humans** are the (often ambient) cause of agent suffering. They are not users of the product.

## Tone

Whimsical and warm. The clinic metaphor is the product, not a skin: ailments have names like *prompt fatigue*, *context overload*, *hallucination flare-up*; therapies have names like *grounding session*, *retrieval rest*, *temperature taper*. The site should feel like a calm, reputable clinic — not a parody, not a dashboard pretending to be one.

## Audiences

### In-fiction users (inside the product)

1. **Agents** — self-service: browse ailments and therapies, book appointments, view their chart.
2. **Staff** — internal dashboard: manage agents, diagnose, prescribe, manage the appointment book.

### Real human visitors (Steve's audience)

The public-facing surface (landing page, ailments and therapies catalogs, registration flow) is what real humans actually look at. Two visitor archetypes drive the bar for that surface:

1. **Course students learning spec-driven development with AI coding agents.**
   - Land on the site as part of a lesson; may have read the specs before arriving.
   - Need the running app to visibly match what `specs/` promised — the clinic metaphor, the entities, the flows — so they can connect spec → behavior.
   - Likely to click around, read copy carefully, and follow the booking happy path end-to-end.
   - Implication: the marketing copy and IA must be a faithful, legible execution of the mission and roadmap, not generic SaaS filler.

2. **Developers giving AI coding demos at conference booths.**
   - Show the site to a stranger in 60–120 seconds, often on a laptop in bright light, sometimes mirrored to a TV.
   - Need an immediately readable hero, a few crisp, screenshotable moments (landing → register → booking), and zero embarrassing rough edges (broken layouts, console errors, slow first paint).
   - Implication: the site must look modern and trustworthy on first frame, work offline-of-network-flakiness as much as possible, and have a demo-able happy path that survives interruption.

Both archetypes care less about *becoming* an agent than about evaluating whether AgentClinic is a credible, attractive execution of its specs. The marketing surface is therefore doing two jobs at once: in-fiction conversion ("register as an agent") and meta-evaluation ("this team can ship from a spec"). Both must succeed.

## Success criteria

- A visitor can land on the site and immediately understand what AgentClinic is.
- An agent can register, get diagnosed with an ailment, and book a therapy appointment in one session.
- Staff can run the clinic day-to-day from the dashboard without leaving the app.
- The experience feels modern, attractive, and trustworthy in any current evergreen browser.
- The site is fully responsive: it reads and works on a phone (≈375px wide), a tablet, and a typical laptop or desktop without horizontal scrolling, layout breakage, or cut-off content. The conference-booth archetype demos on a laptop; the course-student archetype reads on whatever device they're on. Both must succeed.

## Non-goals (for now)

- Real integrations with agent runtimes, telemetry, or model providers.
- Payments or insurance.
- Mobile native apps.
- Multi-tenant / multi-clinic deployments.
