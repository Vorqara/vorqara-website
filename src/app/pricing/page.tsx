import Link from "next/link";
import {ArrowUpRight,Layers3,LifeBuoy,Network,Server,GraduationCap,Building2,Handshake,BriefcaseBusiness} from "lucide-react";
import {PageFrame,PageIntro} from "@/components/site-shell";
import {pageMetadata} from "@/lib/metadata";

export const metadata=pageMetadata(
  "Pricing & licensing",
  "Understand the proposed product billing units, deployment considerations and commercial models across the Vorqara ecosystem.",
  "/pricing"
);

const productBilling = [
  {product:"Vorqara Flock",domain:"Endpoint security",primary:"Protected endpoint / device",counted:"Each unique, enrolled endpoint covered by an active Flock entitlement during the billing period.",secondary:"Optional device bands, server/workstation classes, fleet-size commitments and premium support.",note:"A device is the natural unit of protection. Do not charge per employee when one employee may use several devices or a device may be shared."},
  {product:"Vorqara Entry",domain:"Identity & access management",primary:"Managed active identity",counted:"Each unique human identity actively governed or authenticated by Entry within the agreed billing period.",secondary:"Separate allowances or pricing rules may apply to external identities, guests, service accounts, machine identities and advanced governance modules.",note:"Define exactly which identity types are billable and how inactive, suspended, duplicate and seasonal identities are treated."},
  {product:"Vorqara Keybox",domain:"Privileged access management",primary:"Managed privileged account",counted:"Each privileged account or credential object placed under Keybox control. A shared privileged account is counted once as an account, not once per person using it.",secondary:"Named administrator seats, managed systems, session volume or advanced recording/retention may be separately tiered where they drive cost.",note:"This avoids ambiguity between a person with privileged access and the privileged accounts that the PAM platform protects."},
  {product:"Vorqara Forge",domain:"Application & software security",primary:"Active developer seat",counted:"Each named developer using Forge during the agreed billing period, subject to a clearly defined seat assignment and reassignment policy.",secondary:"Include defined repository and scan allowances; offer capacity bands or metered add-ons for unusually high scan, build or repository volumes.",note:"A developer-seat basis is predictable for engineering teams. Repository and scan limits must be explicit so usage does not become an unexpected charge."},
  {product:"Vorqara Beacon",domain:"Threat detection & response",primary:"Monitored asset",counted:"Each in-scope asset actively monitored by Beacon, using a documented asset definition and deduplication rule.",secondary:"Event/data ingestion volume (for example GB per day), retention period, search/compute capacity and premium response features.",note:"Asset count gives customers a comprehensible baseline; ingestion and retention must also be bounded because they materially affect storage and compute cost."},
  {product:"Vorqara Spark",domain:"AI-powered security intelligence",primary:"AI usage credits",counted:"Metered AI consumption represented by published credits, mapped transparently to model inference, token usage or other compute-intensive operations.",secondary:"Subscription entitlement for Spark features, included monthly credit allowance, capacity bands, model choice and optional customer-provided model/API keys.",note:"Separate product access from consumption. For customer-hosted or BYOK deployments, state clearly which infrastructure and model-provider costs are paid directly by the customer."}
];

const initiativeBilling = [
  {initiative:"Vorqara One",role:"Central organisation, licensing and deployment portal",basis:"Core organisation and entitlement management should normally be included with a Vorqara product subscription. Additional organisation-wide seats or premium administration/support may be separately packaged if justified.",commercial:"Bundle the baseline portal; avoid charging customers twice for basic access needed to administer products."},
  {initiative:"MSP programme",role:"Multi-customer service delivery and delegated administration",basis:"Provider commercial commitment based on the number of managed customer organisations plus the aggregate licensed units of the underlying products.",commercial:"Use wholesale/volume bands, minimum commitments and customer-level usage reporting. Apply each product's own billing metric underneath the MSP agreement."},
  {initiative:"Partner programme",role:"Reseller, integrator and referral ecosystem",basis:"Partner level is earned through capability, training/certification, customer outcomes and commercial contribution—not a universal per-user software unit.",commercial:"Partner economics are expressed through agreed discounts, resale margins, deal registration and enablement terms. Charge separately for optional training or certification where applicable."},
  {initiative:"Vorqara Academy",role:"Product training, labs and professional certification",basis:"Per learner, course or learning path, with a separately defined examination/certification fee where appropriate.",commercial:"Offer individual enrolment, cohort packages and enterprise learning-seat commitments. Define exam retakes, lab consumption and certificate verification."},
  {initiative:"Professional services",role:"Implementation, integration, migration and advisory work",basis:"Scoped project or milestone fee; consultant-day or time-and-materials basis only where agreed in advance.",commercial:"Define deliverables, assumptions, acceptance criteria, travel/expenses and change control in the statement of work."}
];

export default function Pricing(){
  return <PageFrame>
    <PageIntro eyebrow="Pricing & licensing" title={<>Clear commercial models. <em>Built around real usage.</em></>} description="Vorqara's commercial framework uses a distinct billing basis for each product and initiative. The objective is predictable customer costs, transparent usage rules and sustainable delivery across cloud and customer-managed environments."/>
    <section className="vq-section">
      <div className="vq-container">
        <div className="vq-section-head">
          <span className="vq-kicker">Product billing architecture</span>
          <h2>One portfolio. Six product-appropriate billing units.</h2>
          <p>The table below is the recommended starting model for commercial validation. It distinguishes the primary unit from supplementary capacity measures and explains what is counted. These are proposed billing rules—not published prices or final contractual terms.</p>
        </div>
        <div className="vq-table-wrap" role="region" aria-label="Product billing units" tabIndex={0}>
          <table className="vq-table">
            <caption>Proposed product billing units — subject to customer, cost and market validation</caption>
            <thead><tr><th scope="col">Product</th><th scope="col">Primary billing unit</th><th scope="col">What is counted</th><th scope="col">Supplementary capacity / add-ons</th><th scope="col">Commercial definition</th></tr></thead>
            <tbody>{productBilling.map(row=><tr key={row.product}>
              <th scope="row"><strong>{row.product}</strong><span className="vq-table-sub">{row.domain}</span></th>
              <td><strong>{row.primary}</strong></td><td>{row.counted}</td><td>{row.secondary}</td><td>{row.note}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="vq-section vq-section-alt">
      <div className="vq-container">
        <div className="vq-section-head">
          <span className="vq-kicker">Ecosystem initiative billing</span>
          <h2>Commercial treatment for the wider ecosystem.</h2>
          <p>These initiatives support product adoption and service delivery. They are not additional cybersecurity products, and should not be confused with the product licence units above.</p>
        </div>
        <div className="vq-table-wrap" role="region" aria-label="Ecosystem initiative billing models" tabIndex={0}>
          <table className="vq-table">
            <caption>Proposed commercial basis for ecosystem initiatives</caption>
            <thead><tr><th scope="col">Initiative</th><th scope="col">Purpose</th><th scope="col">Recommended billing basis</th><th scope="col">Commercial treatment</th></tr></thead>
            <tbody>{initiativeBilling.map(row=><tr key={row.initiative}>
              <th scope="row"><strong>{row.initiative}</strong></th><td>{row.role}</td><td>{row.basis}</td><td>{row.commercial}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="vq-section">
      <div className="vq-container">
        <div className="vq-section-head">
          <span className="vq-kicker">Commercial structure</span>
          <h2>Consistent principles. Product-specific packaging.</h2>
          <p>Billing units define how usage is measured. Editions, entitlements and contract terms define what customers receive.</p>
        </div>
        <div className="vq-grid-2">
          <article className="vq-card"><div className="vq-card-icon"><Layers3 size={21}/></div><h3>Product editions & entitlements</h3><p>Define feature access, limits, included capacity, administrative controls and upgrade paths independently for each product. Any tier names remain subject to validation.</p></article>
          <article className="vq-card"><div className="vq-card-icon"><Server size={21}/></div><h3>Deployment and infrastructure</h3><p>SaaS, dedicated cloud, private cloud, on-premises and hybrid options have different hosting, support, upgrade and operating costs. Validate suitability and price impact product by product.</p></article>
          <article className="vq-card"><div className="vq-card-icon"><Network size={21}/></div><h3>Enterprise, volume & MSP terms</h3><p>Use transparent volume bands, annual or multi-year commitments, minimums and MSP wholesale schedules. Show the customer how provider-level usage maps to each customer account.</p></article>
          <article className="vq-card"><div className="vq-card-icon"><LifeBuoy size={21}/></div><h3>Support & professional services</h3><p>Define support hours, response targets, escalation, implementation, migration, training and premium services as explicit entitlements or scoped services.</p></article>
        </div>
        <div className="vq-callout" style={{marginTop:30}}>
          <div><h2>Request a commercial discussion.</h2><p>Tell us which products, deployment models and organisation scale you are considering. We will use the requirements to scope an appropriate commercial proposal.</p></div>
          <Link className="vq-button-primary" href="/contact?enquiry=Pricing%20and%20licensing%20enquiry">Request pricing <ArrowUpRight size={16}/></Link>
        </div>
      </div>
    </section>
  </PageFrame>
}
