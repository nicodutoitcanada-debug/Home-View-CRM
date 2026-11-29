// @ts-nocheck
import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const SENDER = "sales@homeviewsolutions.com";
const ALLOWED_ORIGINS = new Set([
  "https://nicodutoitcanada-debug.github.io",
  "https://www.homeviewsolutions.com",
  "https://homeviewsolutions.com"
]);
function reply(status, payload, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
    "Access-Control-Allow-Headers": "authorization,apikey,x-client-info,content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };
  if(origin && ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"]=origin;
  return new Response(JSON.stringify(payload),{status,headers});
}
const esc = s => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
function htmlBody(text) {
  return String(text).trim().split(/\r?\n\r?\n+/).map(p=>
    '<p style="margin:0 0 15px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#253040;">'+
    esc(p).replace(/\r?\n/g,"<br>")+'</p>'
  ).join("");
}
function getKey(name) {
  if(name==="SUPABASE_SERVICE_ROLE_KEY"){
    try{
      const keys=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}");
      if(keys.default)return keys.default;
    }catch{}
  }
  if(name==="SUPABASE_ANON_KEY"){
    try{
      const keys=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}");
      if(keys.default)return keys.default;
    }catch{}
  }
  return Deno.env.get(name);
}
async function brevo(path,method,body,key) {
  const response=await fetch("https://api.brevo.com/v3"+path,{
    method,headers:{"api-key":key,"Accept":"application/json",...(body?{"Content-Type":"application/json"}:{})},
    body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(13000)
  });
  const raw=await response.text();
  let data={};
  try{data=raw?JSON.parse(raw):{}}catch{}
  if(!response.ok){
    const err=new Error("Brevo "+response.status+": "+String(data.message||data.code||"Provider rejected the request.").slice(0,180));
    err.httpStatus=response.status;
    throw err;
  }
  return data;
}
async function findListFolder(key) {
  const info=await brevo("/contacts/folders?limit=50&offset=0","GET",undefined,key);
  const first=(info.folders||[])[0];
  if(first && Number.isInteger(first.id))return first.id;
  const created=await brevo("/contacts/folders","POST",{name:"Home View CRM Follow-ups"},key);
  if(!Number.isInteger(created.id))throw new Error("Could not establish a Brevo contacts folder.");
  return created.id;
}
async function sendCampaign(address,message,footer,key) {
  // Respect a contact's existing Brevo suppression/unsubscribe before creating a campaign.
  let exists=false;
  try{
    const contact=await brevo("/contacts/"+encodeURIComponent(address),"GET",undefined,key);
    exists=true;
    if(contact.emailBlacklisted)throw new Error("Recipient is unsubscribed in Brevo. Sending blocked.");
  }catch(e){
    if(e.httpStatus!==404)throw e;
  }
  const folderId=await findListFolder(key);
  // Unique per-message list avoids accidentally emailing unrelated CRM contacts.
  const list=await brevo("/contacts/lists","POST",{
    folderId,name:"HVS CRM "+message.id.substring(0,8)+" "+Date.now().toString(36)
  },key);
  if(!Number.isInteger(list.id))throw new Error("Brevo recipient list creation was unsuccessful.");
  if(exists){
    await brevo("/contacts/lists/"+list.id+"/contacts/add","POST",{emails:[address]},key);
  }else{
    await brevo("/contacts","POST",{email:address,listIds:[list.id],updateEnabled:false},key);
  }
  const content='<html><head><meta charset="utf-8"></head><body>'+
    '<div style="max-width:630px;margin:0;font-family:Arial,Helvetica,sans-serif;">'+
    htmlBody(message.body)+'<div style="margin-top:24px;">'+footer+'</div>'+
    '<p style="font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:#5b6473;">'+
    '<a href="{{ unsubscribe }}" style="color:#bd3f26;">Unsubscribe online</a></p>'+
    '</div></body></html>';
  const campaign=await brevo("/emailCampaigns","POST",{
    name:"HVS CRM approved follow-up "+message.id,
    type:"classic",
    sender:{name:"Home View Solutions",email:SENDER},
    replyTo:SENDER,subject:message.subject,
    htmlContent:content,
    recipients:{listIds:[list.id]},
    tag:"HVS CRM"
  },key);
  if(!Number.isInteger(campaign.id))throw new Error("Campaign creation failed.");
  await brevo("/emailCampaigns/"+campaign.id+"/sendNow","POST",undefined,key);
  return String(campaign.id);
}
Deno.serve(async req => {
 const origin=req.headers.get("origin");
 if(origin&&!ALLOWED_ORIGINS.has(origin))return reply(403,{ok:false,message:"Origin not allowed."},origin);
 if(req.method==="OPTIONS")return reply(200,{ok:true},origin);
 if(req.method!=="POST")return reply(405,{ok:false,message:"Method not allowed."},origin);
 const jwt=req.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
 if(!jwt)return reply(401,{ok:false,message:"Sign in to your CRM first."},origin);
 const projectUrl=Deno.env.get("SUPABASE_URL");
 const anon=getKey("SUPABASE_ANON_KEY"),service=getKey("SUPABASE_SERVICE_ROLE_KEY"),apiKey=Deno.env.get("BREVO_API_KEY");
 if(!projectUrl||!anon||!service||!apiKey)return reply(503,{ok:false,message:"The server-side email connection is not fully configured."},origin);
 const userClient=createClient(projectUrl,anon,{global:{headers:{Authorization:"Bearer "+jwt}},auth:{persistSession:false,autoRefreshToken:false}});
 const adminClient=createClient(projectUrl,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const verification=await userClient.auth.getUser(jwt);
 if(verification.error||!verification.data.user)return reply(401,{ok:false,message:"CRM sign-in expired."},origin);
 const userId=verification.data.user.id;
 let input;
 try{input=await req.json()}catch{return reply(400,{ok:false,message:"Invalid request."},origin);}
 if(!["send","test"].includes(input?.action)||! /^[a-f0-9-]{36}$/i.test(input?.email_id||""))
   return reply(400,{ok:false,message:"Unknown action or draft."},origin);
 const row=await userClient.from("email_messages").select("*").eq("id",input.email_id).maybeSingle();
 if(row.error||!row.data)return reply(404,{ok:false,message:"Draft not found in your workspace."},origin);
 const m=row.data;
 const member=await userClient.from("workspace_members").select("role").eq("workspace_id",m.workspace_id).eq("user_id",userId).maybeSingle();
 if(member.error||!member.data)return reply(403,{ok:false,message:"You do not have permission to send from this workspace."},origin);
 if(input.action==="test" && member.data.role!=="admin")return reply(403,{ok:false,message:"Only administrators can send tests."},origin);
 if(input.action==="send" && m.created_by!==userId && member.data.role!=="admin")
   return reply(403,{ok:false,message:"Only the draft author or administrator may send."},origin);
 if(m.status!=="draft")return reply(409,{ok:false,message:"This email is no longer an unsent draft."},origin);
 if(!m.subject?.trim()||!m.body?.trim())return reply(400,{ok:false,message:"Email subject or body is missing."},origin);
 let to=String(input.action==="test" ? SENDER : m.to_email).trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)||to.length>320)return reply(400,{ok:false,message:"Recipient address is invalid."},origin);
 if(input.action==="send"){
   if(!["express_consent","customer_request"].includes(m.legal_basis)||String(m.basis_note||"").trim().length<18)
     return reply(409,{ok:false,message:"To send, record the customer's specific email request or express consent, including when and how it was given."},origin);
 }
 const blocked=await adminClient.from("email_opt_outs").select("email").eq("workspace_id",m.workspace_id).eq("email",to).maybeSingle();
 if(blocked.error)return reply(503,{ok:false,message:"Could not check the CRM unsubscribe list. Nothing sent."},origin);
 if(blocked.data)return reply(409,{ok:false,message:"This recipient has unsubscribed. Nothing sent."},origin);
 if(input.action==="send"){
  // Member-rate limit to reduce accidental unsolicited campaigns.
  const count=await adminClient.from("email_messages").select("id",{count:"exact",head:true})
    .eq("workspace_id",m.workspace_id).eq("created_by",userId).eq("status","sent")
    .gte("sent_at",new Date(Date.now()-86400000).toISOString());
  if(count.error)return reply(503,{ok:false,message:"Unable to enforce sending limit. Nothing sent."},origin);
  if((count.count||0)>=10)return reply(429,{ok:false,message:"Daily sending limit reached. Ask your administrator."},origin);
 }
 let claimed=false,providerId;
 if(input.action==="send"){
  const update=await adminClient.from("email_messages").update({status:"sending",updated_at:new Date().toISOString()})
    .eq("id",m.id).eq("workspace_id",m.workspace_id).eq("status","draft").select("id").maybeSingle();
  if(update.error||!update.data)return reply(409,{ok:false,message:"This draft is already being processed."},origin);
  claimed=true;
 }
 try{
   const footer=await Deno.readTextFile(new URL("./sales-footer.html",import.meta.url));
   providerId=await sendCampaign(to,m,footer,apiKey);
   if(claimed){
     const updated=await adminClient.from("email_messages").update({
       status:"sent",sent_at:new Date().toISOString(),provider_message_id:providerId,error_message:null,updated_at:new Date().toISOString()
     }).eq("id",m.id).eq("workspace_id",m.workspace_id).eq("status","sending");
     if(updated.error)throw new Error("Brevo accepted the email, but CRM could not record success. Do not resend; contact administrator.");
   }
   return reply(200,{ok:true,mode:input.action,recipient:input.action==="test"?"internal sales mailbox":to,message:input.action==="test"?"Internal test campaign submitted to Brevo.":"Email submitted to Brevo.",campaign_id:providerId},origin);
 }catch(err){
   if(claimed && !providerId){
      // A claimed draft is marked failed (never returned to editable draft) to prevent accidental duplicate sends.
      await adminClient.from("email_messages").update({status:"failed",error_message:String(err.message||"Provider error").slice(0,400),
        updated_at:new Date().toISOString()}).eq("id",m.id).eq("workspace_id",m.workspace_id).eq("status","sending");
   }
   return reply(502,{ok:false,message:String(err.message||"Sending failed; nothing confirmed.").slice(0,210)},origin);
 }
});
