import Link from "next/link";
import {ArrowRight,ArrowUpRight,Eye,Globe2,Handshake,Lightbulb,Network,ShieldCheck,Users} from "lucide-react";
import {PageFrame,PageIntro} from "@/components/site-shell";
import {pageMetadata} from "@/lib/metadata";

export const metadata=pageMetadata("About Vorqara","Learn about Vorqara Technologies Limited, its purpose, values and connected cybersecurity product vision.","/about");

const values=[
 {icon:ShieldCheck,title:"Security by design",text:"Security considerations should shape architecture, engineering and operational decisions from the beginning."},
 {icon:Eye,title:"Clarity and accountability",text:"We aim to make important security information understandable, actionable and accountable to the people responsible for it."},
 {icon:Network,title:"Connected thinking",text:"Endpoints, identities, privileged access, applications and detection are connected parts of the same digital environment."},
 {icon:Lightbulb,title:"Practical innovation",text:"We prioritise disciplined engineering, responsible innovation and capabilities grounded in real operational needs."},
 {icon:Handshake,title:"Partnership and enablement",text:"Strong security outcomes depend on capable customers, skilled professionals and trusted delivery partners."},
 {icon:Globe2,title:"An African outlook",text:"We are building from Nigeria with the ambition to serve organisations and technology ecosystems across Africa and beyond."}
];
const portfolio=[
 ["Vorqara Flock","Endpoint security and endpoint protection management."],
 ["Vorqara Entry","Identity and access management for people, applications and organisations."],
 ["Vorqara Keybox","Privileged access management and control of sensitive accounts."],
 ["Vorqara Forge","Application and software security across development workflows."],
 ["Vorqara Beacon","Security detection, monitoring and operational visibility."],
 ["Vorqara Spark","AI capabilities and intelligence to support security and product workflows."]
];

export default function About(){return <PageFrame>
 <PageIntro eyebrow="About the company" title={<>Security and infrastructure, <em>connected.</em></>} description="Vorqara Technologies Limited is a cybersecurity technology company headquartered in Lagos, Nigeria. We are building a connected portfolio of security products and an ecosystem designed to help organisations strengthen the digital environments they depend on."/>
 <section className="vq-section"><div className="vq-container vq-about-intro">
  <div className="vq-about-copy"><span className="vq-kicker">Who we are</span><h2>Building for the security challenges organisations face every day.</h2><p className="vq-lead">Digital businesses rely on devices, identities, applications, privileged accounts and infrastructure that must work together. Security teams need tools that help them understand and manage these connected layers without creating unnecessary complexity.</p><p className="vq-body-copy">Vorqara is developing cybersecurity technology with that reality in mind. Our work combines product engineering, enterprise deployment thinking, professional enablement and partner collaboration. We are building for organisations at different stages of digital maturity, from growing businesses to complex enterprise environments.</p></div>
  <aside className="vq-about-statement"><span className="vq-kicker">Our ambition</span><h3>Build the products.<br/>Empower the enterprises.<br/>Certify the professionals.<br/>Enable the partners.<br/>Secure the ecosystem.</h3><div className="vq-about-rule"/><p>One connected vision for stronger digital trust.</p></aside>
 </div></section>
 <section className="vq-section vq-section-alt"><div className="vq-container"><div className="vq-section-head"><span className="vq-kicker">Purpose and direction</span><h2>A clear purpose. A long-term view.</h2></div><div className="vq-grid-2 vq-about-purpose">
  <article className="vq-card"><small>Our mission</small><h3>Make digital security more manageable and effective.</h3><p>Develop practical cybersecurity products and services that help organisations gain visibility, manage access, reduce exposure and make informed security decisions.</p></article>
  <article className="vq-card"><small>Our vision</small><h3>Contribute to a more secure and capable digital ecosystem.</h3><p>Build a trusted African cybersecurity technology company whose products, professionals and partners can support organisations across industries and markets.</p></article>
 </div></div></section>
 <section className="vq-section"><div className="vq-container"><div className="vq-section-head"><span className="vq-kicker">Our product portfolio</span><h2>Six connected security domains.</h2><p>Our portfolio is designed around complementary security needs. Each product has a distinct purpose while contributing to the wider Vorqara direction.</p></div><div className="vq-grid-3">{portfolio.map(([name,desc],i)=><article className="vq-card vq-about-product" key={name}><span className="vq-card-number">0{i+1} / PORTFOLIO</span><h3>{name}</h3><p>{desc}</p></article>)}</div><div className="vq-section-action"><Link className="vq-button-secondary" href="/products">Explore the product portfolio <ArrowRight size={16}/></Link></div></div></section>
 <section className="vq-section vq-section-alt"><div className="vq-container"><div className="vq-section-head"><span className="vq-kicker">What guides our work</span><h2>Principles behind the company.</h2><p>These principles guide how we approach product decisions, customer relationships and the ecosystem we are building.</p></div><div className="vq-grid-3">{values.map(v=>{const Icon=v.icon;return <article className="vq-card" key={v.title}><div className="vq-card-icon"><Icon size={21}/></div><h3>{v.title}</h3><p>{v.text}</p></article>})}</div></div></section>
 <section className="vq-section"><div className="vq-container"><div className="vq-about-ecosystem"><div><span className="vq-kicker">Beyond products</span><h2>Building capability around the technology.</h2><p>Our long-term direction includes a central customer and partner experience, practical training and certification, and delivery programmes that help customers and partners adopt technology responsibly. These initiatives are being developed as part of the wider Vorqara ecosystem.</p></div><div className="vq-about-links"><Link href="/ecosystem">Vorqara One <ArrowUpRight size={16}/></Link><Link href="/partners">Partner programme <ArrowUpRight size={16}/></Link><Link href="/msp">MSP programme <ArrowUpRight size={16}/></Link><Link href="/academy">Vorqara Academy <ArrowUpRight size={16}/></Link></div></div></div></section>
 <section className="vq-section vq-section-alt"><div className="vq-container"><div className="vq-callout"><div><h2>Connect with Vorqara.</h2><p>Discuss an organisation's security requirements, explore a partnership or learn about opportunities to work with us.</p></div><Link className="vq-button-primary" href="/contact">Contact the company <ArrowUpRight size={16}/></Link></div></div></section>
 </PageFrame>}
