"use client";
import Image from "next/image";
import Link from "next/link";
import {useState} from "react";
import {ArrowUpRight,ChevronDown,Menu,X} from "lucide-react";

const groups=[
 {label:"Platform",items:[["Vorqara One","/ecosystem"],["Enterprise deployment","/enterprise"],["Pricing & licensing","/pricing"]]},
 {label:"Products",items:[["Vorqara Flock","/products/flock"],["Vorqara Entry","/products/entry"],["Vorqara Keybox","/products/keybox"],["Vorqara Forge","/products/forge"],["Vorqara Beacon","/products/beacon"],["Vorqara Spark","/products/spark"],["All products","/products"]]},
 {label:"Solutions",items:[["Solutions overview","/solutions"],["Enterprise solutions","/enterprise"],["Partner network","/partners"],["Managed service providers","/msp"]]},
 {label:"Company",items:[["About Vorqara","/about"],["Careers","/careers"],["Trust Centre","/trust-centre"],["Contact","/contact"]]},
 {label:"Resources",items:[["Knowledge centre","/resources"],["Vorqara Academy","/academy"]]}
];

export function SiteHeader(){const[open,setOpen]=useState(false);const[activeGroup,setActiveGroup]=useState<string|null>(null);return <header className="vq-header"><div className="vq-container vq-header-inner"><Link href="/" className="vq-brand" aria-label="Vorqara Technologies home"><Image src="/brand/vorqara-logo-horizontal-dark.svg" alt="Vorqara Technologies" width={470} height={108} priority/></Link><nav className="vq-nav" aria-label="Main navigation">{groups.map(group=><div className="vq-nav-group" key={group.label} data-open={activeGroup===group.label}><button className="vq-nav-trigger" type="button" aria-haspopup="true" aria-expanded={activeGroup===group.label} aria-controls={"vq-dropdown-"+group.label.toLowerCase()} onClick={()=>setActiveGroup(activeGroup===group.label?null:group.label)}>{group.label}<ChevronDown size={13}/></button><div className="vq-dropdown" id={"vq-dropdown-"+group.label.toLowerCase()}>{group.items.map(([label,href])=><Link href={href} key={href}>{label}<ArrowUpRight size={13}/></Link>)}</div></div>)}</nav><Link href="/contact" className="vq-header-cta">Talk to Vorqara <ArrowUpRight size={16}/></Link><button className="vq-menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="vq-mobile-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav id="vq-mobile-nav" className="vq-mobile-nav" aria-label="Mobile navigation">{groups.map(group=><details className="vq-mobile-group" key={group.label}><summary>{group.label}<ChevronDown size={15}/></summary><div>{group.items.map(([label,href])=><Link href={href} key={href} onClick={()=>setOpen(false)}>{label}<ArrowUpRight size={14}/></Link>)}</div></details>)}<Link href="/contact" onClick={()=>setOpen(false)}>Talk to Vorqara <ArrowUpRight size={16}/></Link></nav>}</header>}
