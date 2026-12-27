import {Activity,ArrowDownRight,ArrowUpRight,CheckCircle2,Clock3,LockKeyhole,ShieldCheck} from "lucide-react";
import type {Product} from "@/lib/products";

const metricSets:Record<string,[string,string,string][]> = {
  flock:[["Managed devices","Fleet inventory"],["Posture overview","Device health"],["Policy coverage","Fleet controls"]],
  entry:[["Identity directory","People & services"],["Access policies","Authentication"],["Lifecycle activity","Governance"]],
  keybox:[["Privileged accounts","Credential vault"],["Access requests","Approval queue"],["Session oversight","Audit activity"]],
  forge:[["Repository coverage","Code security"],["Dependency findings","Supply chain"],["Pipeline checks","Developer workflow"]],
  beacon:[["Security signals","Event visibility"],["Open investigations","Analyst workflow"],["Detection coverage","Monitoring"]],
  spark:[["Security context","AI assistant"],["Evidence summaries","Investigation aid"],["Governance controls","Human oversight"]],
};
const workflowLabels:Record<string,string[]> = {
  flock:["Discover devices","Enrol securely","Assess posture","Manage with policy"],
  entry:["Establish identity","Authenticate access","Apply policy","Review lifecycle"],
  keybox:["Register privileged assets","Request elevated access","Approve and grant","Review activity"],
  forge:["Connect code sources","Analyse changes","Prioritise findings","Guide remediation"],
  beacon:["Collect authorised signals","Correlate activity","Investigate alerts","Coordinate response"],
  spark:["Ask a security question","Retrieve permitted evidence","Explain context","Keep decisions human-led"],
};

export function ProductConsolePreview({product}:{product:Product}){
  const metrics=metricSets[product.slug]??metricSets.flock;
  const workflow=workflowLabels[product.slug]??workflowLabels.flock;
  return <div className="vq-console-wrap" aria-label={`Illustrative Vorqara ${product.name} product interface concept`}>
    <div className="vq-console-top"><div className="vq-console-brand"><img src="/brand/vorqara-symbol.svg" alt="Vorqara" /><span>VORQARA <b>{product.name.toUpperCase()}</b></span></div><span className="vq-console-demo"><i/>Illustrative interface concept</span></div>
    <div className="vq-console-body">
      <aside className="vq-console-sidebar"><div className="vq-console-side-mark"/><span className="active">Overview</span><span>Assets & activity</span><span>Policies</span><span>Reports</span><span>Administration</span><div className="vq-console-side-foot"><LockKeyhole size={13}/> Organisation workspace</div></aside>
      <div className="vq-console-main"><div className="vq-console-heading"><div><small>ORGANISATION WORKSPACE / {product.name.toUpperCase()}</small><h3>{product.name} overview</h3><p>Illustrative product workspace · Sample layout, not live customer data</p></div><span className="vq-console-date"><Clock3 size={12}/> Overview</span></div>
        <div className="vq-console-metrics">{metrics.map(([title,sub],i)=><div className="vq-console-metric" key={title}><small>{title}</small><strong>{["01","02","03"][i]}</strong><span>{sub}</span><div className="vq-console-meter"><i style={{width:[ "76%","58%","88%"][i]}}/></div></div>)}</div>
        <div className="vq-console-lower"><div className="vq-console-chart"><div className="vq-console-card-head"><b>Operational overview</b><span>Illustrative</span></div><div className="vq-console-bars">{[38,58,45,72,56,84,63,92,68,78,53,88].map((n,i)=><i key={i} style={{height:n+"%"}}/>)}</div><div className="vq-console-chart-foot"><span>Activity & policy context</span><span><Activity size={12}/> Product workflow</span></div></div>
        <div className="vq-console-insight"><div className="vq-console-card-head"><b>Security context</b><ShieldCheck size={15}/></div><div className="vq-console-insight-icon"><CheckCircle2 size={17}/></div><strong>Designed for controlled operations</strong><p>Role-aware access, traceable workflows and security context.</p><span>Illustrative content</span></div></div>
      </div>
    </div>
    <div className="vq-console-watermark"><span>VORQARA</span><span>SECURITY AND INFRASTRUCTURE, CONNECTED.</span></div>
  </div>
}
