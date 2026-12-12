# Project memory

## Product intent & audience

- Portfolio site for Divya Andra, final-year B.Tech ECE student (Vignan's Lara Institute of Technology and Science, 2027, CGPA 8.9), targeting recruiters; sections: Home, About, Skills, Experience (SmartBridge AI/ML intern May–Jul 2026; Infotact Data Associate intern), Projects, Certifications & Coding Profiles, Achievements, Contact, Footer.
- Built with Vite + React, TypeScript, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); Framer Motion added for animations.
- Projects: TrustVault, MeshWeaver, ReviveOS, Smart Bus Tracking System, Credit Card Approval Prediction. Excluded: Baby Condition Detection, Stress Level Indicator.
- Strict no-fabrication policy: unavailable info is hidden entirely (no placeholders, dummy stats, or pending-info boxes); never invent responsibilities, achievements, or dates.

## Brand personality & voice

- "Midnight Graphite – Modern Tech Professional": premium, technically sophisticated, recruiter-friendly; mono uppercase labels ("HELLO, I'M"), oversized name heading, cyan-accented title "Software Developer & Full Stack Developer".
- Two-line hero intro emphasizing Java, Python, full-stack development, and AI/ML interests.
- Contact headline: "LET'S CONNECT AND BUILD SOMETHING MEANINGFUL."
- Logo mark: "DA".

## Visual design & UX direction

- Dark graphite palette (user-specified, replaced earlier light editorial theme): bg #11161D, secondary bg #171F29, cards #1C2632, primary accent cyan #28C7D9 (blue #668BFF sparingly), text #F4F7FA, secondary text #A5B0BE, borders #303C49.
- Typography: Space Grotesk headings + JetBrains Mono for labels; thin steel borders, subtle cyan hover glows.
- Hero: asymmetric two-column — left with label/heading/title/intro, Explore Projects + Download Resume buttons, GitHub/LinkedIn icons; right an animated developer visual (dashed orbit ring, terminal-style code card, floating tech chips, grid + glow background).
- Nav: floating pill bar, transparent→solid on scroll, sliding cyan active indicator, mobile menu, resume button, thin top scroll-progress bar.
- Skills: categorized cards (Programming, Frontend, Backend, Databases, AI/ML, Tools) with icons; no percentage bars/ratings.
- Experience: premium vertical timeline cards. Projects: editorial grid with custom line-art thumbnails, tech badges, detail modals; first three projects prominent (ReviveOS full-width feature). Coding profile cards (LeetCode, GfG, CodeChef, GitHub) are clickable.
- Framer Motion throughout: fade-up section entrances, text reveals, card hovers, button/nav transitions; respects reduced-motion. Fully responsive, no horizontal scroll.
- Avoid: purple gradients, glassmorphism, neon, floating icons, generic AI layouts, fake stat bars.

## Decisions, constraints & rationale

- User rejected both prior themes (dark purple/glass, then light editorial) — Midnight Graphite is now the mandated system; do not revert.
- Contact form saves to connected database with success/error feedback; functional only with a real service configured — fallback to direct email links (andradivya24@gmail.com).
- GitHub profile URL known: https://github.com/andradivya2402. Other links/buttons render only once real URLs exist — no greyed-out dummies.
- All editable content centralized in a single content data file; missing items are one-line edits there.
- Infotact internship duration hidden until confirmed.
- Achievements section restored as minimal three-card row (CGPA, buildathon participation, NCC) — verified items only.
- Build and TypeScript checks pass; SEO metadata and accessibility maintained.

## Open questions & assumptions

- Awaiting: LinkedIn URL, resume PDF, individual project repo/demo links, Infotact duration, individual (non-homepage) LeetCode/GfG/CodeChef profile URLs, verified certification dates/links beyond NPTEL Java, LinkedIn contact link.
- Assumption: hiding unavailable fields (rather than placeholders) remains the preferred pattern.
- Authentication credentials for secure features live in secure storage, never in code or memory.