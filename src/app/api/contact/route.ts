import {Resend} from "resend";import {NextResponse} from "next/server";
const allowed=["General enquiry","Enterprise product enquiry","Enterprise deployment enquiry","Pricing and licensing enquiry","Partner programme enquiry","MSP programme enquiry","Academy and certification enquiry","Product information request","Technology partnership","Other"];
type Payload={name?:unknown;email?:unknown;organisation?:unknown;enquiry?:unknown;product?:unknown;deployment?:unknown;organisationSize?:unknown;managedScale?:unknown;message?:unknown;website?:unknown};
const str=(v:unknown):v is string=>typeof v==="string";
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]??c));
export async function POST(req:Request){try{
 if(!(req.headers.get("content-type")??"").includes("application/json"))return NextResponse.json({error:"Invalid request format."},{status:415});
 const len=Number(req.headers.get("content-length")??0);if(len>16384)return NextResponse.json({error:"Submission too large."},{status:413});
 const raw=await req.text();if(new TextEncoder().encode(raw).byteLength>16384)return NextResponse.json({error:"Submission too large."},{status:413});
 let value:unknown;try{value=JSON.parse(raw)}catch{return NextResponse.json({error:"Invalid JSON."},{status:400})}
 if(!value||typeof value!=="object"||Array.isArray(value))return NextResponse.json({error:"Invalid request."},{status:400});
 const b=value as Payload;if(str(b.website)&&b.website.trim())return NextResponse.json({success:true});
 const name=str(b.name)?b.name.trim():"",email=str(b.email)?b.email.trim():"",organisation=str(b.organisation)?b.organisation.trim():"",enquiry=str(b.enquiry)?b.enquiry.trim():"",product=str(b.product)?b.product.trim():"Not provided",deployment=str(b.deployment)?b.deployment.trim():"Not provided",organisationSize=str(b.organisationSize)?b.organisationSize.trim():"Not provided",managedScale=str(b.managedScale)?b.managedScale.trim():"Not provided",message=str(b.message)?b.message.trim():"";
 if(!name||name.length>120||!email||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||organisation.length>160||!allowed.includes(enquiry)||product.length>80||deployment.length>80||organisationSize.length>80||managedScale.length>120||message.length<10||message.length>5000)return NextResponse.json({error:"Please check your details and message."},{status:400});
 const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM_EMAIL,to=process.env.CONTACT_TO_EMAIL;if(!key||!from||!to){console.error("Contact email configuration is incomplete.");return NextResponse.json({error:"The contact service is temporarily unavailable. Please email info@vorqara.com."},{status:503})}
 const fields=[["Name",name],["Email",email],["Organisation",organisation||"Not provided"],["Enquiry",enquiry],["Product of interest",product],["Organisation size",organisationSize],["Preferred deployment",deployment],["Approximate scale",managedScale],["Message",message]];
 const safe=fields.map(([label,value])=>[label,esc(value)]);
 const result=await new Resend(key).emails.send({from,to:[to],replyTo:email,subject:`Website enquiry - ${enquiry}`,text:fields.map(([label,value])=>`${label}: ${value}`).join("\n\n"),html:`<h2>New Vorqara website enquiry</h2>${safe.slice(0,-1).map(([label,value])=>`<p><b>${label}:</b> ${value}</p>`).join("")}<p><b>Message:</b><br/>${safe[safe.length-1][1].replace(/\n/g,"<br/>")}</p>`});
 if(result.error){console.error("Resend rejected enquiry:",result.error.name);return NextResponse.json({error:"We could not send your enquiry. Please email info@vorqara.com."},{status:502})}
 return NextResponse.json({success:true});
 }catch{return NextResponse.json({error:"We could not process your enquiry. Please try again or email info@vorqara.com."},{status:500})}}
