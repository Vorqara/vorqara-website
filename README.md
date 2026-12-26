# Vorqara Technologies corporate website

Official corporate website for Vorqara Technologies Limited. Built with Next.js App Router, React, TypeScript and Tailwind CSS. Production domain: https://vorqara.com. Hosting is managed through Vercel, connected to this GitHub repository.

## Local development
Requirements: Node.js 20.9+ and npm.
```bash
npm ci
npm run dev
```
Open http://localhost:3000.

## Validation
```bash
npm run lint
npm run build
```

## Contact form
The contact form uses Resend. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified sender) and `CONTACT_TO_EMAIL` (destination mailbox) in Vercel and local `.env.local`. If absent, the form provides an email fallback. Never commit secrets. Add distributed rate limiting or bot protection before scaling campaigns.

## Routes
Home, Vorqara One, product portfolio and six product detail pages, solutions, enterprise, pricing, partners, MSP, Academy, resources, about, security, contact and legal notices. Legacy `/endpoint` and `/endpoint-beta` URLs redirect to `/products/flock`.

## Product and capability accuracy
Product pages describe product purpose and intended capability areas. They are not a warranty that every feature, integration or deployment model is currently available. Confirm implementation, supported versions, testing and release readiness before making customer commitments. Do not claim certifications, customer references or compliance assessments without evidence.

## Marketing operations
See [MARKETING-HANDOVER.md](./MARKETING-HANDOVER.md). The current site does not yet have a no-code CMS or marketing automation platform connected. Content edits are made through reviewed GitHub changes and deployed through Vercel until a CMS is selected and integrated.
