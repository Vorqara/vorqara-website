# Vorqara corporate website — Marketing handover

## Brand foundation
Company: Vorqara Technologies Limited  
Positioning: Cybersecurity technology company building an integrated product ecosystem.  
Tagline: Security and infrastructure, connected.  
Vision: Build the products. Empower the enterprises. Certify the professionals. Enable the partners. Secure the ecosystem.

### Product family
| Product | Category | Short line |
|---|---|---|
| Vorqara Flock | Endpoint security | Secure every endpoint. |
| Vorqara Entry | Identity & access management | Identity. Access. Trust. |
| Vorqara Keybox | Privileged access management | Control privileged access. |
| Vorqara Forge | Application & software security | Build secure. Ship confidently. |
| Vorqara Beacon | Threat detection & response | See threats. Act faster. |
| Vorqara Spark | AI-powered security intelligence | Smarter security. Better decisions. |

Do not publish removed concepts Vorqara Shield, Vorqara Workspace or Vorqara Cloud. Complete trademark clearance for the six working names before filing or investing in extensive product collateral.

## Website map
Home; Vorqara One; six product pages; industry solutions; enterprise deployment; pricing and licensing; partner programme; MSP programme; Academy; expanded resources and insights hub; Trust Centre; about; contact; privacy, terms and cookies.

## Messaging and claims governance
1. Do not claim certification, independent audit, general availability or compliance with a named standard without documentary evidence.
2. Do not publish customer logos, testimonials, case studies, partner logos or performance statistics without written approval and evidence.
3. Product descriptions explain intended scope. Confirm implementation, supported versions, integrations and deployment readiness with product engineering before making customer commitments.
4. Do not promise every product supports every deployment model. Validate each product separately.
5. Do not publish final prices until cost, infrastructure, support, market positioning, willingness to pay and gross margin are validated.
6. Do not publish security architecture details, vulnerabilities, credentials or non-public roadmap material.
7. Use the exact product names Flock, Entry, Keybox, Forge, Beacon and Spark, prefixed by Vorqara.
8. Avoid absolute claims such as “unbreakable”, “100% secure” or unsupported “world-leading” statements.
9. Trust Centre content describes engineering principles and current disclosure practices. Do not imply independent assurance, certification, audited controls or regulatory compliance unless evidence is approved for publication.

## Lead workflow
The contact form submits to `/api/contact` and sends through Resend when the three required environment variables are configured. The form now captures enquiry type, product interest, approximate organisation size, preferred deployment model and approximate endpoints, identities or managed-customer scale, in addition to name, work email, organisation and message.
- Review enquiries every business day and acknowledge promptly.
- Record source, campaign, product interest, organisation, country, owner and next action in the company CRM.
- Route enterprise opportunities to business development and technical discovery.
- Route partner/MSP applications to channel management and training enquiries to Academy operations.
- Do not send marketing email without appropriate consent and unsubscribe handling.
- Do not treat form submissions as marketing consent.

## SEO and publishing checklist
For each new page/campaign: one clear H1; logical H2/H3; unique title and description; canonical URL; descriptive slug; internal links; image alt text; compressed images; mobile and keyboard checks; factual review; working CTA; sitemap update. Use UTM conventions for campaigns. Avoid duplicate or keyword-stuffed pages.

## Current publishing workflow
The website is connected to GitHub and Vercel. It does not currently include a no-code CMS or marketing automation integration.
1. Marketing prepares a content brief with copy, images, target audience, CTA and campaign objective.
2. A web editor makes changes on a feature branch in `Vorqara/vorqara-website`.
3. Marketing reviews language and links; product/engineering reviews technical claims.
4. Open a pull request and use the Vercel preview for review.
5. Test desktop, mobile, navigation, forms and SEO metadata.
6. Merge approved changes into the production branch and verify the live deployment.

Do not give an agency unrestricted production deployment or secret access. Use named accounts and least-privilege GitHub permissions.

## CMS recommendation
The resources page is now a curated knowledge-centre index linking to the product library, enterprise architecture, Trust Centre, solutions, Academy and partner programme. It is not a CMS or a regularly published editorial blog. Before the agency begins publishing frequently, select and integrate a headless CMS such as Sanity or another approved platform. Require role-based editors, drafts, approvals, scheduled publishing, reusable page sections, SEO fields, image management, redirects and audit history. Keep the CMS decision separate from the current website enhancements.

## Analytics and privacy
Do not add analytics or advertising pixels until the provider is selected, privacy impact reviewed and the Cookie Notice and any required consent controls updated. Avoid collecting sensitive personal data through marketing forms.

## Handover acceptance
Confirm production domain resolution, contact email delivery with a controlled test, legal notices reviewed by Nigerian counsel, approved brand assets, named agency accounts, content approval owners and monthly reporting. CMS, CRM and analytics should be separate approved workstreams.
