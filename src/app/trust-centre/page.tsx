import Link from "next/link";
import {ArrowUpRight,ClipboardCheck,Database,FileShield,KeyRound,LockKeyhole,Network,ShieldCheck,Users} from "lucide-react";
import {PageFrame,PageIntro} from "@/components/site-shell";
import {pageMetadata} from "@/lib/metadata";

export const metadata=pageMetadata("Trust Centre","Learn about Vorqara's security principles, privacy approach, responsible disclosure and enterprise assurance information.","/trust-centre");

const principles=[
 {icon:ShieldCheck,title:"Secure engineering",text:"Security is considered across product design, implementation, testing, release and ongoing maintenance. Product-specific controls and evidence are validated with engineering before being represented as implemented."},
 {icon:Users,title:"Identity and access governance",text:"Access design is based on identifiable users and organisations, role-appropriate permissions, least privilege and accountable administration."},
 {icon:Database,title:"Data protection and minimisation",text:"Products are designed with attention to the data they need, how it is processed, where it is stored and the controls customers require over their information."},
 {icon:LockKeyhole,title:"Controlled administrative actions",text:"Sensitive operations should be authorised, appropriately approved, attributable and recorded. Human oversight remains important for consequential actions."},
 {icon:Network,title:"Customer separation",text:"Multi-organisation services must preserve tenant boundaries across identities, devices, entitlements, configuration and audit records."},
 {icon:KeyRound,title:"Deployment and customer control",text:"Deployment design considers customer infrastructure, data residency, connectivity, key management, resilience and operational responsibilities."},
 {icon:FileShield,title:"Responsible AI",text:"AI-assisted capabilities are designed around permission-aware context, evidence, data boundaries and human review. AI output should not be treated as an authoritative security decision."},
 {icon:ClipboardCheck,title:"Governance and assurance",text:"Security and compliance statements must be supported by current evidence. We do not imply independent certification, audit completion or regulatory compliance without documentary substantiation."}
];

export default function TrustCentre(){return <PageFrame>
 <PageIntro eyebrow="Vorqara Trust Centre" title={<>Security, transparency and <em>accountability.</em></>} description="This centre explains the principles that guide how Vorqara approaches product security, data protection, customer control and responsible operations. It is intended to help customers and partners begin an informed assurance conversation."/>
 <section className="vq-section"><div className="vq-container">
  <div className="vq-section-head"><span className="vq-kicker">Our security principles</span><h2>Trust is earned through clear engineering practices.</h2><p>These principles describe our design direction and governance expectations. They are not a representation that every control is already implemented across every product or deployment.</p></div>
  <div className="vq-grid-2">{principles.map(x=>{const Icon=x.icon;return <article className="vq-card" key={x.title}><div className="vq-card-icon"><Icon size={21}/></div><h3>{x.title}</h3><p>{x.text}</p></article>})}</div>
 </div></section>
 <section className="vq-section vq-section-alt"><div className="vq-container">
  <div className="vq-section-head"><span className="vq-kicker">Enterprise assurance</span><h2>Clear answers. Evidence-led discussions.</h2><p>Security reviews are product- and deployment-specific. During an enterprise evaluation, customers can raise questions about the relevant architecture, data flows, access model, hosting responsibilities, support processes and available documentation.</p></div>
  <div className="vq-grid-3"><article className="vq-card"><h3>Product and deployment scope</h3><p>Confirm the product, version, deployment model, integrations and operational boundaries being evaluated.</p></article><article className="vq-card"><h3>Data and access questions</h3><p>Discuss categories of information processed, access roles, retention expectations, customer responsibilities and data location.</p></article><article className="vq-card"><h3>Assurance evidence</h3><p>Request relevant documentation and clarify which statements are design principles, implemented controls or independently assessed outcomes.</p></article></div>
 </div></section>
 <section className="vq-section"><div className="vq-container">
  <div className="vq-grid-2"><article className="vq-card"><h3>Report a potential security issue</h3><p>If you believe you have identified a security issue affecting a Vorqara website or product, contact our team at <a href="mailto:security@vorqara.com">security@vorqara.com</a>. If that address is not yet operational, use <a href="mailto:info@vorqara.com">info@vorqara.com</a> with the subject “Responsible security disclosure”.</p><p className="vq-note">Share only the minimum information needed to describe the issue. Do not include live credentials, customer data or exploit material that could put systems or people at risk. Do not access, modify or disrupt data or services that are not yours.</p></article><article className="vq-card"><h3>Privacy and data protection enquiries</h3><p>For questions about personal information or privacy practices, contact <a href="mailto:info@vorqara.com">info@vorqara.com</a>. Please avoid sending sensitive personal information in an initial enquiry.</p><Link className="vq-card-link" href="/privacy">Read the Privacy Notice <ArrowUpRight size={16}/></Link></article></div>
  <div className="vq-callout" style={{marginTop:30}}><div><h2>Evaluating Vorqara for your organisation?</h2><p>Tell us which product and deployment you are considering so we can route your assurance questions appropriately.</p></div><Link className="vq-button-primary" href="/contact?enquiry=Enterprise%20product%20enquiry">Start an enterprise discussion <ArrowUpRight size={16}/></Link></div>
 </div></section>
 </PageFrame>}
