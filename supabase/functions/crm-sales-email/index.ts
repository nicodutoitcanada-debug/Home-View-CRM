// @ts-nocheck
import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const SENDER = "sales@homeviewsolutions.com";
const PRESENTATION_URL = "https://www.homeviewsolutions.com/Presentation";
const PRESENTATION_BUTTON_IMAGE = "https://nicodutoitcanada-debug.github.io/Home-View-CRM/assets/view-presentation-v2.png";
const MS_TENANT_ID = "1550ac4d-9ce9-40d9-b627-c4787cb0834c";
const MS_CLIENT_ID = "01bcf18b-42b5-40e1-9218-6d629c5806f4";
// Bundled HTML is embedded at build/deploy time. No runtime filesystem dependency.
const SALES_FOOTER_HTML = "<!-- HOME VIEW SOLUTIONS — Sales Team signature.\n     Matches Marie's original black rounded Outlook design using her existing logo asset.\n     CRM email sending appends this signature server-side; the CRM blocks recorded unsubscribe requests before Microsoft 365 sends. -->\n<style type=\"text/css\">\n@media only screen and (max-width:520px){\n.hvs-logo{padding:27px 4px 27px 7px!important;}\n.hvs-details{padding:25px 5px 25px 9px!important;}\n.hvs-img{max-width:115px!important;}\n.hvs-title{font-size:17px!important;}\n.hvs-divider{height:130px!important;min-height:130px!important;}\n.hvs-contact,.hvs-contact a{font-size:10px!important;white-space:nowrap!important;letter-spacing:-.2px!important;}\n}\n@media only screen and (max-width:360px){\n.hvs-title{font-size:16px!important;}\n.hvs-contact,.hvs-contact a{font-size:9px!important;}\n}\n</style>\n<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" width=\"100%\" style=\"border-collapse:separate;border-spacing:0;width:100%;max-width:600px;margin:0;font-family:Arial,Helvetica,sans-serif;background:#ffffff;color:#121212;\">\n  <tr>\n    <td style=\"padding:0 0 17px 0;\">\n      <table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" width=\"100%\" class=\"hvs-dark-card\" bgcolor=\"#191919\" style=\"border-spacing:0;border-collapse:separate;width:100%;background-color:#191919;background-image:linear-gradient(#191919,#191919);border:4px solid #626262;border-radius:44px;\">\n        <tr>\n          <td class=\"hvs-logo\" width=\"40%\" valign=\"middle\" align=\"center\" style=\"width:40%;padding:34px 7px 33px 12px;text-align:center;vertical-align:middle;\">\n            <a href=\"https://www.homeviewsolutions.com/\" style=\"display:inline-block;text-decoration:none;border:0;color:#fefefe;-webkit-text-fill-color:#fefefe;\">\n              <img src=\"https://nicodutoitcanada-debug.github.io/footer/assets/logo.png\" alt=\"Home View Solutions emblem\" class=\"hvs-img\" width=\"142\" style=\"display:block;width:100%;max-width:142px;height:auto;margin:0 auto;border:0;outline:none;text-decoration:none;\">\n            </a>\n            \n          </td>\n          <td valign=\"middle\" width=\"3\" style=\"width:3px;vertical-align:middle;padding:0;\">\n            <div class=\"hvs-divider\" style=\"width:3px;height:155px;min-height:155px;background-color:#ff4b19;-webkit-text-fill-color:#ff4b19;background-image:linear-gradient(#ff4b19,#ff4b19);font-size:1px;line-height:1px;\">&nbsp;</div>\n          </td>\n          <td class=\"hvs-details\" width=\"60%\" valign=\"middle\" style=\"width:60%;padding:36px 8px 36px 22px;vertical-align:middle;text-align:left;font-family:Arial,Helvetica,sans-serif;color:#fefefe;-webkit-text-fill-color:#fefefe;\">\n            <div class=\"hvs-title\" style=\"font-size:20px;font-weight:700;line-height:1.12;letter-spacing:-0.45px;color:#fefefe;-webkit-text-fill-color:#fefefe;white-space:nowrap;\"><img src=\"https://nicodutoitcanada-debug.github.io/Home-View-CRM/assets/signature-sales-team.png\" width=\"133\" alt=\"SALES TEAM\" style=\"display:block;width:133px;max-width:100%;height:auto;border:0;outline:none;\"></div>\n            <div style=\"font-size:13px;font-style:italic;font-weight:700;line-height:1.3;color:#ff4b19;-webkit-text-fill-color:#ff4b19;padding:2px 0 15px 0;\">Sales Advisor</div>\n            <table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;color:#fefefe;-webkit-text-fill-color:#fefefe;font-family:Arial,Helvetica,sans-serif;\">\n              <tr>\n                <td valign=\"middle\" width=\"27\" style=\"width:27px;padding:0 8px 8px 0;vertical-align:middle;\">\n                  <img src=\"https://nicodutoitcanada-debug.github.io/footer/assets/phone.png\" alt=\"\" width=\"17\" height=\"17\" style=\"display:block;width:17px;height:17px;background:#ffffff;border-radius:50%;border:0;vertical-align:middle;\">\n                </td>\n                <td class=\"hvs-contact\" valign=\"middle\" style=\"padding:0 0 8px 0;font-size:12px;line-height:1.3;font-weight:600;vertical-align:middle;color:#fefefe;-webkit-text-fill-color:#fefefe;white-space:nowrap;\">\n                  <a href=\"tel:+18259634410\" style=\"color:#fefefe;-webkit-text-fill-color:#fefefe;text-decoration:none;\"><img src=\"https://nicodutoitcanada-debug.github.io/Home-View-CRM/assets/signature-phone-text.png\" width=\"86\" alt=\"(825) 963-4410\" style=\"display:block;width:86px;height:auto;border:0;outline:none;\"></a>\n                </td>\n              </tr>\n              <tr>\n                <td valign=\"middle\" width=\"27\" style=\"width:27px;padding:0 8px 8px 0;vertical-align:middle;\">\n                  <img src=\"https://nicodutoitcanada-debug.github.io/footer/assets/web.png\" alt=\"\" width=\"17\" height=\"17\" style=\"display:block;width:17px;height:17px;background:#ffffff;border-radius:50%;border:0;vertical-align:middle;\">\n                </td>\n                <td class=\"hvs-contact\" valign=\"middle\" style=\"padding:0 0 8px 0;font-size:12px;line-height:1.3;font-weight:600;vertical-align:middle;color:#fefefe;-webkit-text-fill-color:#fefefe;white-space:nowrap;\">\n                  <a href=\"https://www.homeviewsolutions.com/\" style=\"color:#fefefe;-webkit-text-fill-color:#fefefe;text-decoration:none;\"><img src=\"https://nicodutoitcanada-debug.github.io/Home-View-CRM/assets/signature-web-text.png\" width=\"175\" alt=\"www.homeviewsolutions.com\" style=\"display:block;width:175px;max-width:100%;height:auto;border:0;outline:none;\"></a>\n                </td>\n              </tr>\n              <tr>\n                <td valign=\"middle\" width=\"27\" style=\"width:27px;padding:0 8px 0 0;vertical-align:middle;\">\n                  <img src=\"https://nicodutoitcanada-debug.github.io/footer/assets/mail.png\" alt=\"\" width=\"17\" height=\"17\" style=\"display:block;width:17px;height:17px;background:#ffffff;border-radius:50%;border:0;vertical-align:middle;\">\n                </td>\n                <td class=\"hvs-contact\" valign=\"middle\" style=\"padding:0;font-size:11px;line-height:1.3;font-weight:600;vertical-align:middle;color:#fefefe;-webkit-text-fill-color:#fefefe;white-space:nowrap;\">\n                  <a href=\"mailto:sales@homeviewsolutions.com\" style=\"color:#fefefe;-webkit-text-fill-color:#fefefe;text-decoration:none;\"><img src=\"https://nicodutoitcanada-debug.github.io/Home-View-CRM/assets/signature-email-text.png\" width=\"170\" alt=\"sales@homeviewsolutions.com\" style=\"display:block;width:170px;max-width:100%;height:auto;border:0;outline:none;\"></a>\n                </td>\n              </tr>\n            </table>\n          </td>\n        </tr>\n      </table>\n    </td>\n  </tr>\n  <tr>\n    <td style=\"padding:0 2px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.35;color:#111111;\">\n      <strong style=\"font-size:12px;color:#111111;\">Home View Solutions</strong>\n      <div>4787 Kinney Rd SW</div>\n      <div>Edmonton, AB T6W 4K1</div>\n      <div>Canada</div>\n      <p style=\"font-family:Arial,Helvetica,sans-serif;color:#111111;font-size:12px;line-height:1.45;margin:18px 0 0;\">\n        To unsubscribe from future marketing emails from Home View Solutions, reply to this email with \"Unsubscribe\" or\n        <a href=\"mailto:sales@homeviewsolutions.com?subject=Unsubscribe\" style=\"color:#111111;text-decoration:underline;\">request to unsubscribe by email</a>.\n      </p>\n    </td>\n  </tr>\n</table>";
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
// A Brevo contact-list write can be accepted before the campaign recipient
// list is queryable. Read the actual list, not just the contact creation result.
const pause = ms => new Promise(resolve => setTimeout(resolve,ms));
async function waitForCampaignRecipient(listId,address,key) {
  const delays=[0,650,1400,2600,4200];
  const expected=String(address).trim().toLowerCase();
  for(let attempt=0;attempt<delays.length;attempt++){
    if(delays[attempt])await pause(delays[attempt]);
    const info=await brevo("/contacts/lists/"+listId+"/contacts?limit=50&offset=0","GET",undefined,key);
    const entry=(Array.isArray(info.contacts)?info.contacts:[]).find(
      contact=>String(contact.email||"").trim().toLowerCase()===expected
    );
    if(entry){
      if(entry.emailBlacklisted || (entry.listUnsubscribed||[]).some(id=>Number(id)===Number(listId)))
        throw new Error("Recipient is unsubscribed in Brevo. Nothing sent.");
      return true;
    }
  }
  throw new Error("Brevo has not confirmed the recipient in its campaign list. Nothing sent. Please create a new draft and try again later.");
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
    const added=await brevo("/contacts/lists/"+list.id+"/contacts/add","POST",{emails:[address]},key);
    // Brevo can return HTTP 201 with an address in its failure array.
    if(Array.isArray(added.failure) && added.failure.some(
      email=>String(email).trim().toLowerCase()===address.toLowerCase()
    ))throw new Error("Brevo could not add the recipient to the campaign list. Nothing sent.");
  }else{
    await brevo("/contacts","POST",{email:address,listIds:[list.id],updateEnabled:false},key);
  }
  await waitForCampaignRecipient(list.id,address,key);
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
    recipients:{listIds:[list.id]}
  },key);
  if(!Number.isInteger(campaign.id))throw new Error("Campaign creation failed.");
  // Retry only when Brevo explicitly rejects the send with "no contacts".
  // Never retry network timeouts or an ambiguous send response: those may
  // already have queued an email and retrying could send duplicates.
  const delays=[1800,3800,6200];
  for(let attempt=0;attempt<=delays.length;attempt++){
    try{
      await brevo("/emailCampaigns/"+campaign.id+"/sendNow","POST",undefined,key);
      return String(campaign.id);
    }catch(err){
      if(err.httpStatus!==400 ||
         !/no contacts associated with the given recipients info/i.test(String(err.message||"")) ||
         attempt===delays.length)throw err;
      await pause(delays[attempt]);
      await waitForCampaignRecipient(list.id,address,key);
    }
  }
}
async function microsoftGraphToken(clientSecret) {
  const body=new URLSearchParams({
    client_id:MS_CLIENT_ID,
    client_secret:clientSecret,
    scope:"https://graph.microsoft.com/.default",
    grant_type:"client_credentials"
  });
  const response=await fetch(
    "https://login.microsoftonline.com/"+encodeURIComponent(MS_TENANT_ID)+"/oauth2/v2.0/token",
    {
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},
      body:body.toString(),
      signal:AbortSignal.timeout(12000)
    }
  );
  const raw=await response.text();
  let data={};
  try{data=raw?JSON.parse(raw):{}}catch{}
  if(!response.ok||!data.access_token){
    const detail=String(data.error_description||data.error||"Microsoft authentication failed.")
      .replace(/[\r\n]+/g," ").slice(0,190);
    throw new Error("Microsoft 365 authentication failed: "+detail);
  }
  return String(data.access_token);
}
async function sendMicrosoft365(address,message,footer,clientSecret) {
  const token=await microsoftGraphToken(clientSecret);
  const correlationId=crypto.randomUUID();
  const presentation=message.include_presentation
    ? '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 26px;width:auto;"><tr><td>'+
      '<a href="'+PRESENTATION_URL+'" target="_blank" style="text-decoration:none;border:0;display:inline-block;">'+
      '<img src="'+PRESENTATION_BUTTON_IMAGE+'" width="320" alt="VIEW PRESENTATION" '+
      'style="display:block;width:320px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;border-radius:10px;">'+
      '</a></td></tr></table>'
    : '';
  const content='<html><head><meta charset="utf-8">'+
    '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">'+
    '<style>:root{color-scheme:light only;supported-color-schemes:light;}'+
    '.hvs-dark-card{background-color:#191919!important;background-image:linear-gradient(#191919,#191919)!important;}'+
    '.hvs-title,.hvs-contact,.hvs-contact a{color:#fefefe!important;-webkit-text-fill-color:#fefefe!important;}'+
    'u + .body .gmail-blend-screen{background:#000!important;mix-blend-mode:screen!important;}'+
    'u + .body .gmail-blend-difference{background:#000!important;mix-blend-mode:difference!important;}'+
    '</style></head><body class="body" style="margin:0;padding:0;">'+
    '<div style="max-width:630px;margin:0;font-family:Arial,Helvetica,sans-serif;">'+
    htmlBody(message.body)+presentation+'<div style="margin-top:24px;">'+footer+'</div>'+
    '</div></body></html>';

  // No automatic retries here: an ambiguous network failure could mean Exchange
  // already accepted the message, and retrying could create a duplicate.
  const response=await fetch(
    "https://graph.microsoft.com/v1.0/users/"+encodeURIComponent(SENDER)+"/sendMail",
    {
      method:"POST",
      headers:{
        "Authorization":"Bearer "+token,
        "Content-Type":"application/json",
        "Accept":"application/json",
        "client-request-id":correlationId,
        "return-client-request-id":"true"
      },
      body:JSON.stringify({
        message:{
          subject:String(message.subject||""),
          body:{contentType:"HTML",content},
          toRecipients:[{emailAddress:{address}}]
        },
        saveToSentItems:true
      }),
      signal:AbortSignal.timeout(15000)
    }
  );
  if(response.status!==202){
    const raw=await response.text();
    let data={};
    try{data=raw?JSON.parse(raw):{}}catch{}
    const graphMessage=String(data?.error?.message||raw||"Microsoft 365 rejected the request.")
      .replace(/[\r\n]+/g," ").slice(0,190);
    throw new Error("Microsoft 365 "+response.status+": "+graphMessage);
  }
  const requestId=response.headers.get("request-id")||correlationId;
  return "ms365:"+String(requestId).slice(0,80);
}
Deno.serve(async req => {
 const origin=req.headers.get("origin");
 if(origin&&!ALLOWED_ORIGINS.has(origin))return reply(403,{ok:false,message:"Origin not allowed."},origin);
 if(req.method==="OPTIONS")return reply(200,{ok:true},origin);
 if(req.method!=="POST")return reply(405,{ok:false,message:"Method not allowed."},origin);
 const jwt=req.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
 if(!jwt)return reply(401,{ok:false,message:"Sign in to your CRM first."},origin);
 const projectUrl=Deno.env.get("SUPABASE_URL");
 const anon=getKey("SUPABASE_ANON_KEY"),service=getKey("SUPABASE_SERVICE_ROLE_KEY"),apiKey=Deno.env.get("BREVO_API_KEY"),msClientSecret=Deno.env.get("MS_CLIENT_SECRET");
 if(!projectUrl||!anon||!service||!msClientSecret)return reply(503,{ok:false,message:"The Microsoft 365 email connection is not fully configured."},origin);
 const userClient=createClient(projectUrl,anon,{global:{headers:{Authorization:"Bearer "+jwt}},auth:{persistSession:false,autoRefreshToken:false}});
 const adminClient=createClient(projectUrl,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const verification=await userClient.auth.getUser(jwt);
 if(verification.error||!verification.data.user)return reply(401,{ok:false,message:"CRM sign-in expired."},origin);
 const userId=verification.data.user.id;
 let input;
 try{input=await req.json()}catch{return reply(400,{ok:false,message:"Invalid request."},origin);}
 if(!["send","delivery_status"].includes(input?.action)||! /^[a-f0-9-]{36}$/i.test(input?.email_id||""))
   return reply(400,{ok:false,message:"Unknown action or draft."},origin);
 const row=await userClient.from("email_messages").select("*").eq("id",input.email_id).maybeSingle();
 if(row.error||!row.data)return reply(404,{ok:false,message:"Draft not found in your workspace."},origin);
 const m=row.data;
 const member=await userClient.from("workspace_members").select("role").eq("workspace_id",m.workspace_id).eq("user_id",userId).maybeSingle();
 if(member.error||!member.data)return reply(403,{ok:false,message:"You do not have permission to send from this workspace."},origin);
 if(m.created_by!==userId && member.data.role!=="admin")
   return reply(403,{ok:false,message:"Only the draft author or administrator may send."},origin);
 // Read-only Brevo report for an email already submitted. This branch does
 // not add recipients, create campaigns, update records, or send any message.
 if(input.action==="delivery_status"){
   const campaignId=String(m.provider_message_id||"");
   if(m.status!=="sent" || !/^\\d{1,16}$/.test(campaignId))
     return reply(409,{ok:false,message:"This email has no confirmed Brevo campaign to check."},origin);
   if(!apiKey)return reply(503,{ok:false,message:"Legacy Brevo delivery reporting is unavailable."},origin);
   try{
     const campaign=await brevo("/emailCampaigns/"+campaignId+
       "?statistics=globalStats&excludeHtmlContent=true","GET",undefined,apiKey);
     const stats=campaign.statistics?.globalStats||{};
     const getCount=key=>{
       const raw=stats[key];
       const value=raw===undefined||raw===null?null:Number(raw);
       return value!==null && Number.isFinite(value) && value>=0 ? value : null;
     };
     const delivered=getCount("delivered"),sent=getCount("sent");
     const hardBounces=getCount("hardBounces"),softBounces=getCount("softBounces");
     const status=String(campaign.status||"unknown");
     let message;
     if(delivered!==null && delivered>0)
       message="Brevo reports delivery to the recipient's mail server. Check your Inbox, Junk and workplace quarantine; this does not confirm inbox placement.";
     else if((hardBounces||0)>0)
       message="Brevo reports a hard bounce: the receiving mail server rejected the message.";
     else if((softBounces||0)>0)
       message="Brevo reports a soft bounce: temporary delivery failure. The message may be delayed or rejected.";
     else
       message="Brevo campaign status: "+status+". Delivery to the recipient's mail server is not yet confirmed by these statistics.";
     return reply(200,{ok:true,mode:"delivery_status",status,
       delivered,sent,hard_bounces:hardBounces,soft_bounces:softBounces,message},origin);
   }catch(err){
     return reply(502,{ok:false,message:"Could not retrieve the Brevo delivery report: "+String(err.message||"Unknown error").slice(0,145)},origin);
   }
 }

 if(m.status!=="draft")return reply(409,{ok:false,message:"This email is no longer an unsent draft."},origin);
 if(!m.subject?.trim()||!m.body?.trim())return reply(400,{ok:false,message:"Email subject or body is missing."},origin);
 let to=String(m.to_email).trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)||to.length>320)return reply(400,{ok:false,message:"Recipient address is invalid."},origin);
 // Self-addressed internal emails are allowed for a verified, signed-in
 // workspace member. Do not require fictitious customer permission for these.
 // This equality is checked against verified Supabase Auth, not client input.
 const authEmail=String(verification.data.user.email||"").trim().toLowerCase();
 const sendingToSelf=Boolean(verification.data.user.email_confirmed_at)&&to===authEmail;
 if(!sendingToSelf &&
    (!["express_consent","customer_request"].includes(m.legal_basis)||
      String(m.basis_note||"").trim().length<6))
   return reply(409,{ok:false,message:"For customer emails, record their request or express consent, including a short note about how it was given. Sending to your own verified CRM address does not require customer permission."},origin);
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
   const footer=SALES_FOOTER_HTML;
   providerId=await sendMicrosoft365(to,m,footer,msClientSecret);
   if(claimed){
     const updated=await adminClient.from("email_messages").update({
       status:"sent",sent_at:new Date().toISOString(),provider_message_id:providerId,error_message:null,updated_at:new Date().toISOString()
     }).eq("id",m.id).eq("workspace_id",m.workspace_id).eq("status","sending");
     if(updated.error)throw new Error("Microsoft 365 accepted the email, but CRM could not record success. Do not resend; contact administrator.");
   }
   return reply(200,{ok:true,mode:input.action,recipient:to,message:"Email submitted through Microsoft 365.",provider_id:providerId},origin);
 }catch(err){
   if(claimed && !providerId){
      // A claimed draft is marked failed (never returned to editable draft) to prevent accidental duplicate sends.
      await adminClient.from("email_messages").update({status:"failed",error_message:String(err.message||"Provider error").slice(0,400),
        updated_at:new Date().toISOString()}).eq("id",m.id).eq("workspace_id",m.workspace_id).eq("status","sending");
   }
   return reply(502,{ok:false,message:String(err.message||"Sending failed; nothing confirmed.").slice(0,210)},origin);
 }
});
