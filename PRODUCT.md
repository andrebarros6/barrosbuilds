# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people deciding whether to hire André Barros to build an AI or data product for them: founders, small-business owners and team leads with a problem worth a product. They arrive from LinkedIn or a shared link, often on a phone, and need to judge quickly whether he can scope and ship something real.

Secondary (confirmed, not the design target): LinkedIn peers following the build-in-public journey, Learning Log readers, and users of individual products.

## Product Purpose

barrosbuilds.com is André's studio site. It proves he ships AI and data products end to end, and turns a convinced visitor into a conversation. Success: a qualified visitor uses the contact form.

## Positioning

He shipped 10 real, public AI and data products in one year (2026), each with a live URL, and documented every step in public. He pairs that with 8+ years on a manufacturing floor at TE Connectivity turning operational data into decisions. A visitor can open and use the work instead of reading claims about it.

## Operating Context

- Traffic comes mainly from LinkedIn posts; product links in posts carry UTM tags (`?utm_source=linkedin&utm_medium=post&utm_campaign=<product>-<yyyy-mm-dd>`).
- Timeline: the 2026 challenge closes at the end of December 2026 (Achievable Goals is product 10, launching the last week of December). From January 2027 the story is "grow what works": fewer launches, more depth, with Crafted, EMCA Configurator, Achievable Goals and the Learning Log as focus products. No 2027 challenge is defined; do not invent one.
- Visitors may also land on `/log` (Learning Log sign-up page), `/privacy`, `/terms`.

## Capabilities and Constraints

- Next.js 16 App Router, TypeScript, Tailwind CSS 4, deployed on Vercel. Product data lives in `lib/products.ts` (single source of truth); stats in the same file.
- Offer: building AI/data products for clients (freelance or contract). Not offered on the site: analytics/BI contracting, full-time roles, workshops.
- Contact: a short contact form that emails André via Resend (already configured for the Learning Log). His email address must never appear on the page.
- The Learning Log waitlist (`/api/waitlist`, Supabase) stays functional on the live site.
- Terminology: "Learning Log" is never called a "newsletter" in user-facing copy; it is "a public build log".
- Open decisions: pricing, engagement shape (fixed scope vs retainer), availability dates, and a 2027 challenge are all undecided. Do not state them.
- Launch requirement: a contact form collects personal data, so the Privacy Policy must cover it before the form goes live.

## Brand Commitments

- Name: Barros Builds (wordmark "barrosbuilds"). A logo set is in progress in a separate change (`public/logo/`).
- Voice: direct, self-aware, builder-focused. Never promotional or hype-driven. Honest about struggles without being apologetic. Treats the reader as a peer. Short sentences.
- Visual identity: open for this redesign (the user granted total freedom). The current dark, terracotta look is evidence, not a constraint.

## Evidence on Hand

- 10 products with names, descriptions, launch months, statuses and live URLs in `lib/products.ts`: Painel dos Recibos, OUT, Crafted, Petit Coeur, Bitcoin PT, Learning Log, EMCA Configurator, AI Wrapped, Uberman (live), Achievable Goals (in progress, December 2026).
- 121 users across products (manually counted; 101 of them Crafted).
- TE Connectivity results: first to bring Power BI to the lines; 70% faster changeovers, 40% more output, 80% fewer defects.
- Public profiles: LinkedIn (linkedin.com/in/andrebarros-data/), GitHub (github.com/andrebarros6/).
- Absent, do not fabricate: client testimonials, client logos, case-study metrics beyond the above, pricing, revenue figures, press.

## Product Principles

1. Show, don't claim: every capability is backed by a product a visitor can open.
2. Honest numbers: small real figures beat impressive invented ones.
3. One clear next step: everything leads to the contact form; other links are secondary.
4. Builder, not agency: one person who scopes and ships, spoken to as a peer.

## Accessibility & Inclusion

WCAG 2.1 AA: text contrast at least 4.5:1 (3:1 for large text), no functional text under 11px, logical heading order, full keyboard access to the contact form.
