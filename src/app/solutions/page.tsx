import Link from "next/link";
import {ArrowUpRight,Building2,Landmark,RadioTower,BriefcaseBusiness,Network,ShieldCheck,Users,Code2} from "lucide-react";
import {PageFrame,PageIntro} from "@/components/site-shell";
import {pageMetadata} from "@/lib/metadata";

export const metadata=pageMetadata("Solutions","Cybersecurity product capabilities for financial services, fintech, telecoms, government, enterprises, SMEs and MSPs.","/solutions");
const items=[
 {icon:Landmark,title:"Banking & financial services",text:"Identity assurance, privileged access governance, endpoint protection and security operations for sensitive financial environments."},
 {icon:Building2,title:"Fintech & payments",text:"Security foundations for digital platforms, transaction environments, engineering teams and growing infrastructure."},
 {icon:RadioTower,title:"Telecommunications",text:"Visibility and control across distributed endpoints, identities, infrastructure and service operations."},
 {icon:BriefcaseBusiness,title:"Government & public sector",text:"Customer-controlled deployment, access governance and security architecture that considers data sovereignty."},
 {icon:Users,title:"Enterprises & SMEs",text:"A connected product approach aligned to organisational scale, security maturity and operating model."},
 {icon:Network,title:"MSPs & IT service providers",text:"Multi-customer service delivery with explicit delegation, customer separation and partner enablement."},
 {icon:Code2,title:"Software & technology companies",text:"Application security and software supply-chain capabilities designed for engineering workflows."},
 {icon:ShieldCheck,title:"Security operations teams",text:"Detection, investigation, endpoint and identity context across the environments they protect."}
];
const alignments=[
 {title:"Banking & financial services",description:"Potential focus areas include workforce identity, privileged account governance, endpoint posture, application risk and security operations.",products:[["Entry","entry"],["Keybox","keybox"],["Flock","flock"],["Forge","forge"],["Beacon","beacon"]]},
 {title:"Fintech & digital businesses",description:"Connect identity controls, endpoint visibility, secure engineering and operational detection as digital services scale.",products:[["Entry","entry"],["Flock","flock"],["Forge","forge"],["Beacon","beacon"],["Spark","spark"]]},
 {title:"Telecommunications & infrastructure",description:"Consider distributed endpoint management, privileged administration, identity governance and monitoring across complex environments.",products:[["Flock","flock"],["Entry","entry"],["Keybox","keybox"],["Beacon","beacon"]]},
 {title:"Government & public sector",description:"Explore identity, endpoint, privileged access and detection capabilities alongside customer data-residency and deployment requirements.",products:[["Entry","entry"],["Flock","flock"],["Keybox","keybox"],["Beacon","beacon"]]},
 {title:"Software & technology companies",description:"Bring security closer to engineering workflows while maintaining visibility into workforce identities, endpoints and operational signals.",products:[["Forge","forge"],["Flock","flock"],["Entry","entry"],["Beacon","beacon"],["Spark","spark"]]},
 {title:"MSPs & managed security providers",description:"Build service offerings around supported product capabilities, customer-authorised delegation and clear separation between customer environments.",products:[["Flock","flock"],["Entry","entry"],["Keybox","keybox"],["Beacon","beacon"]]}
];
export default function Solutions(){return <PageFrame>
 <PageIntro eyebrow="Industries & use cases" title={<>Security for the systems <em>organisations depend on.</em></>} description="Vorqara's product ecosystem addresses connected security needs across regulated institutions, digital businesses, public-sector organisations, technology teams and service providers."/>
 <section className="vq-section"><div className="vq-container">
  <div className="vq-grid-2">{items.map(x=>{const Icon=x.icon;return <article className="vq-card" key={x.title}><div className="vq-card-icon"><Icon size={21}/></div><h3>{x.title}</h3><p>{x.text}</p></article>})}</div>
 </div></section>
 <section className="vq-section vq-section-alt"><div className="vq-container">
  <div className="vq-section-head"><span className="vq-kicker">Solutions by industry</span><h2>Connect business needs to relevant product capabilities.</h2><p>These are starting points for discovery, not fixed bundles or a promise that every capability is available in every deployment. Final scope, product readiness, integrations and deployment suitability are confirmed with the customer.</p></div>
  <div className="vq-grid-2">{alignments.map(x=><article className="vq-card" key={x.title}><h3>{x.title}</h3><p>{x.description}</p><div className="vq-panel-line"/><span className="vq-note">Potential product alignment</span><div className="vq-product-links">{x.products.map(([name,slug])=><Link className="vq-card-link" key={slug} href={`/products/${slug}`}>Vorqara {name} <ArrowUpRight size={14}/></Link>)}</div></article>)}</div>
 </div></section>
 <section className="vq-section"><div className="vq-container">
  <div className="vq-section-head"><span className="vq-kicker">Solution design</span><h2>Start with the operating environment.</h2><p>We consider business requirements, infrastructure, data residency, security ownership, integrations, deployment constraints and support expectations before recommending an architecture.</p></div>
  <div className="vq-grid-3"><article className="vq-card"><h3>Understand the risk</h3><p>Identify the systems, users, devices, applications and operational processes that matter most.</p></article><article className="vq-card"><h3>Design the deployment</h3><p>Evaluate SaaS, dedicated cloud, private cloud, on-premises and hybrid models where technically appropriate.</p></article><article className="vq-card"><h3>Build a practical roadmap</h3><p>Prioritise capabilities, integration needs, implementation sequence and commercial requirements.</p></article></div>
  <div className="vq-callout" style={{marginTop:30}}><div><h2>Discuss your environment with Vorqara.</h2><p>Share your organisation type, requirements and deployment preferences.</p></div><Link className="vq-button-primary" href="/contact?enquiry=Enterprise%20product%20enquiry">Talk to our team <ArrowUpRight size={16}/></Link></div>
 </div></section>
 </PageFrame>}
