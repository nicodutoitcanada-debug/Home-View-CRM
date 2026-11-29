// Home View CRM: safe, READ-ONLY Brevo connection check.
// No email sending, no contact creation, no campaign creation.
// The restricted BREVO_API_KEY lives only in Supabase Edge Function Secrets.
import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const allowedOrigins = new Set([
  "https://nicodutoitcanada-debug.github.io",
  "https://www.homeviewsolutions.com",
  "https://homeviewsolutions.com"
]);
const allowedHeaders = "authorization,apikey,x-client-info,content-type";

function response(status: number, data: Record<string, unknown>, origin: string | null): Response {
  const headers: Record<string,string> = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
    "Access-Control-Allow-Headers": allowedHeaders,
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };
  if (origin && allowedOrigins.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return new Response(JSON.stringify(data), { status, headers });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) return response(403,{ok:false,message:"Origin not allowed."},origin);
  if (req.method === "OPTIONS") return response(200,{ok:true},origin);
  if (req.method !== "POST") return response(405,{ok:false,message:"Method not allowed."},origin);

  const auth = req.headers.get("authorization") || "";
  const token = auth.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return response(401,{ok:false,message:"Sign in to the CRM first."},origin);

  const url = Deno.env.get("SUPABASE_URL");
  const publishable = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}")?.default
    || Deno.env.get("SUPABASE_ANON_KEY");
  if (!url || !publishable) return response(503,{ok:false,message:"CRM authentication is unavailable."},origin);

  // Authenticated user client, respecting existing CRM workspace row policies.
  const client = createClient(url,publishable,{
    global:{headers:{Authorization:"Bearer "+token}},
    auth:{persistSession:false,autoRefreshToken:false}
  });
  const verified = await client.auth.getUser(token);
  if (verified.error || !verified.data.user) return response(401,{ok:false,message:"CRM session expired. Please sign in again."},origin);

  // Provider checks are visible only to workspace admins (not ordinary sales reps).
  const membership = await client.from("workspace_members")
    .select("role")
    .eq("user_id",verified.data.user.id)
    .eq("role","admin")
    .limit(1)
    .maybeSingle();
  if (membership.error) return response(503,{ok:false,message:"CRM membership check failed."},origin);
  if (!membership.data) return response(403,{ok:false,message:"Only CRM administrators can check email integration."},origin);

  let body: {action?:unknown};
  try{body = await req.json();}catch{return response(400,{ok:false,message:"Invalid request."},origin);}
  if(body?.action!=="check") return response(400,{ok:false,message:"Only read-only connection checks are available."},origin);

  const brevoKey = Deno.env.get("BREVO_API_KEY");
  if(!brevoKey) return response(503,{ok:false,message:"Brevo API key has not been configured in Supabase."},origin);

  try{
    const timeout = AbortSignal.timeout(12000);
    // GET-only: verifies the key's Email campaigns permission. Creates/sends NOTHING.
    const checked = await fetch("https://api.brevo.com/v3/emailCampaigns?limit=1&offset=0",{
      method:"GET",
      headers:{"api-key":brevoKey,"Accept":"application/json"},
      signal:timeout
    });
    if (checked.ok) return response(200,{
      ok:true,
      provider:"Brevo",
      scope:"email_campaigns",
      sending_enabled:false,
      message:"Brevo campaign API access verified. Email sending is still disabled pending footer, unsubscribe and compliance checks."
    },origin);
    if (checked.status===401 || checked.status===403) return response(502,{
      ok:false,message:"Brevo rejected the API key or campaign permission. Check the restricted key permissions."
    },origin);
    if (checked.status===429) return response(503,{
      ok:false,message:"Brevo temporarily rate-limited connection checks. Try again later."
    },origin);
    return response(502,{ok:false,message:"Brevo connection check failed. Please check your Brevo account."},origin);
  }catch{
    return response(503,{ok:false,message:"Unable to reach Brevo. The CRM remains in draft-only mode."},origin);
  }
});
