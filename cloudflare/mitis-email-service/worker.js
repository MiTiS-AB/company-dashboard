/**
 * MiTiS Email Service
 * Cloudflare Worker – Gmail OAuth 2.0
 *
 * Endpoints:
 *   GET  /auth               Show a password-masked setup form
 *   POST /auth               Validate SETUP_KEY from the POST body and start OAuth
 *   GET  /oauth/callback     Google OAuth callback
 *   GET  /unread             Return only { unread: number }
 *
 * Required Worker secrets:
 *   GOOGLE_CLIENT_ID
 *   GOOGLE_CLIENT_SECRET
 *   SETUP_KEY
 *   DASHBOARD_ORIGIN
 *   ALLOWED_GMAIL
 *
 * Required KV binding:
 *   GMAIL_TOKENS
 */

const GMAIL_SCOPE = "https://www.googleapis.com/auth/gmail.metadata";
const TOKEN_KEY = "gmail_refresh_token";
const ACCESS_TOKEN_KEY = "gmail_access_token";
const STATE_PREFIX = "oauth_state:";

function json(data, status = 200, origin = "") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...(origin ? {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Vary": "Origin"
      } : {})
    }
  });
}

function html(message, status = 200) {
  return new Response(`<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>MiTiS e-post</title><body style="font:16px system-ui;max-width:620px;margin:12vh auto;padding:24px;color:#20343b"><h1>MiTiS e-post</h1><p>${message}</p></body></html>`, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
  });
}

function allowedOrigin(request, env) {
  return request.headers.get("Origin") === env.DASHBOARD_ORIGIN;
}

function setupPage() {
  return new Response(`<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta name="referrer" content="no-referrer">
  <title>MiTiS – Anslut Gmail</title>
  <style>
    body{font:16px system-ui;max-width:560px;margin:12vh auto;padding:24px;color:#20343b}
    label{display:block;margin:20px 0 8px}
    input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #8a9ba3;border-radius:8px;font:inherit}
    button{margin-top:16px;padding:11px 18px;border:0;border-radius:8px;background:#1769aa;color:#fff;font:inherit;cursor:pointer}
    p{line-height:1.5}
  </style>
</head>
<body>
  <h1>MiTiS – Anslut Gmail</h1>
  <p>Ange startnyckeln för att fortsätta till Googles inloggning. Nyckeln skickas i ett skyddat POST-anrop och visas inte i webbadressen.</p>
  <form method="post" action="/auth" autocomplete="off">
    <label for="key">Startnyckel</label>
    <input id="key" name="key" type="password" required autocomplete="new-password" spellcheck="false">
    <button type="submit">Fortsätt till Google</button>
  </form>
</body>
</html>`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"
    }
  });
}

function required(env, key) {
  const value = env[key];
  if (!value) throw new Error(`Worker-inställningen ${key} saknas.`);
  return value;
}

async function startAuth(request, env, url) {
  // Do not rely on the browser Origin header here: some browser/form
  // contexts send a different or opaque origin. The setup secret is
  // submitted only in the HTTPS POST body and is never placed in the URL.
  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/x-www-form-urlencoded")) {
    return html("Ogiltigt formulärformat.", 415);
  }

  const form = await request.formData();
  const suppliedKey = String(form.get("key") || "");
  const setupKey = required(env, "SETUP_KEY");
  if (!suppliedKey || suppliedKey !== setupKey) return html("Åtkomst nekad.", 403);

  const stateBytes = crypto.getRandomValues(new Uint8Array(32));
  const state = Array.from(stateBytes, b => b.toString(16).padStart(2, "0")).join("");
  await env.GMAIL_TOKENS.put(STATE_PREFIX + state, "1", { expirationTtl: 600 });

  const redirectUri = url.origin + "/oauth/callback";
  const google = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  google.search = new URLSearchParams({
    client_id: required(env, "GOOGLE_CLIENT_ID"),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email " + GMAIL_SCOPE,
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: "true",
    state
  }).toString();

  // Return a small navigation page instead of relying on the browser to
  // follow a 302 after a password-form POST. Keep a normal link as fallback.
  const authorizationUrl = google.toString();
  const scriptUrl = JSON.stringify(authorizationUrl).replace(/</g, "\\u003c");
  const linkUrl = authorizationUrl.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return new Response(`<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Cache-Control" content="no-store">
  <title>MiTiS – Öppnar Google</title>
  <style>
    body{font:16px system-ui;max-width:560px;margin:12vh auto;padding:24px;color:#20343b}
    a{display:inline-block;margin-top:12px;padding:11px 18px;border-radius:8px;background:#1769aa;color:#fff;text-decoration:none}
  </style>
</head>
<body>
  <h1>Öppnar Google…</h1>
  <p>Du skickas vidare till Googles säkra inloggning.</p>
  <p>Om sidan inte går vidare automatiskt väljer du knappen nedan.</p>
  <a href="${linkUrl}">Fortsätt till Google</a>
  <script>window.location.replace(${scriptUrl});</script>
</body>
</html>`, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'"
    }
  });
}

async function oauthCallback(request, env, url) {
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");
  if (error) return html("Google avbryter eller nekar åtkomsten. Du kan stänga fönstret.", 400);
  if (!code || !state) return html("OAuth-svaret saknar kod eller säkerhetsnyckel.", 400);

  const stateKey = STATE_PREFIX + state;
  const validState = await env.GMAIL_TOKENS.get(stateKey);
  if (!validState) return html("Inloggningen har gått ut eller är ogiltig. Starta anslutningen igen.", 400);
  await env.GMAIL_TOKENS.delete(stateKey);

  const redirectUri = url.origin + "/oauth/callback";
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: required(env, "GOOGLE_CLIENT_ID"),
      client_secret: required(env, "GOOGLE_CLIENT_SECRET"),
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    })
  });
  const tokens = await tokenResponse.json();
  if (!tokenResponse.ok || !tokens.access_token) {
    return html("Google kunde inte slutföra anslutningen. Kontrollera OAuth-inställningarna och försök igen.", 502);
  }

  const profileResponse = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/profile", {
    headers: { Authorization: "Bearer " + tokens.access_token }
  });
  const profile = await profileResponse.json();
  if (!profileResponse.ok || (profile.emailAddress || "").toLowerCase() !== required(env, "ALLOWED_GMAIL").toLowerCase()) {
    return html("Det Google-konto som anslöts är inte det tillåtna MiTiS-kontot.", 403);
  }

  const refreshToken = tokens.refresh_token || await env.GMAIL_TOKENS.get(TOKEN_KEY);
  if (!refreshToken) {
    return html("Google returnerade ingen förnyelsetoken. Ta bort tidigare åtkomst för MiTiS i Google-kontot och anslut igen med samtycke.", 400);
  }

  await env.GMAIL_TOKENS.put(TOKEN_KEY, refreshToken);
  return html("Gmail är anslutet till MiTiS. Endast antalet olästa meddelanden hämtas. Du kan stänga fönstret.");
}

async function getAccessToken(env) {
  // Återanvänd en giltig kortlivad åtkomsttoken. KV-posten får löpa ut
  // före Googles token så att vi inte använder en token nära utgångstid.
  const cached = await env.GMAIL_TOKENS.get(ACCESS_TOKEN_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (parsed.access_token && parsed.expires_at > Date.now() + 60_000) {
        return parsed.access_token;
      }
    } catch {
      // Ogiltig cachepost tas bort och ersätts genom normal förnyelse.
    }
    await env.GMAIL_TOKENS.delete(ACCESS_TOKEN_KEY);
  }

  const refreshToken = await env.GMAIL_TOKENS.get(TOKEN_KEY);
  if (!refreshToken) return null;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: required(env, "GOOGLE_CLIENT_ID"),
      client_secret: required(env, "GOOGLE_CLIENT_SECRET"),
      refresh_token: refreshToken,
      grant_type: "refresh_token"
    })
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error("Google kunde inte förnya åtkomsttoken. Anslut Gmail igen.");

  const expiresIn = Number(data.expires_in) || 3600;
  const cacheTtl = Math.max(60, Math.min(3300, expiresIn - 120));
  await env.GMAIL_TOKENS.put(ACCESS_TOKEN_KEY, JSON.stringify({
    access_token: data.access_token,
    expires_at: Date.now() + cacheTtl * 1000
  }), { expirationTtl: cacheTtl });

  return data.access_token;
}

async function unreadCount(request, env) {
  const origin = request.headers.get("Origin") || "";
  if (!allowedOrigin(request, env)) return json({ error: "Origin not allowed" }, 403);

  const accessToken = await getAccessToken(env);
  if (!accessToken) return json({ connected: false, error: "Gmail is not connected" }, 401, origin);

  // Hämta högst 26 meddelande-ID:n. Vi behöver bara skilja 0–25 från 26+.
  // Inga ämnesrader, avsändare eller meddelandetexter hämtas.
  const gmailUrl = new URL("https://gmail.googleapis.com/gmail/v1/users/me/messages");
  gmailUrl.searchParams.set("labelIds", "INBOX");
  gmailUrl.searchParams.append("labelIds", "UNREAD");
  gmailUrl.searchParams.set("maxResults", "26");

  const response = await fetch(gmailUrl, {
    headers: { Authorization: "Bearer " + accessToken }
  });
  const data = await response.json();
  if (!response.ok) return json({ error: "Gmail API request failed" }, 502, origin);

  const unread = Math.min(Array.isArray(data.messages) ? data.messages.length : 0, 26);
  return json({ connected: true, unread }, 200, origin);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (request.method === "OPTIONS") {
        const origin = request.headers.get("Origin") || "";
        if (origin !== env.DASHBOARD_ORIGIN) return new Response(null, { status: 403 });
        return new Response(null, {
          headers: {
            "Access-Control-Allow-Origin": origin,
            "Access-Control-Allow-Methods": "GET, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Max-Age": "86400",
            "Vary": "Origin"
          }
        });
      }
      if (url.pathname === "/auth" && request.method === "GET") return setupPage();
      if (url.pathname === "/auth" && request.method === "POST") return await startAuth(request, env, url);
      if (url.pathname === "/oauth/callback" && request.method === "GET") return await oauthCallback(request, env, url);
      if (url.pathname === "/unread" && request.method === "GET") return await unreadCount(request, env);
      if (request.method !== "GET") return new Response("Method not allowed", { status: 405 });
      return new Response("MiTiS Email Service", { status: 200 });
    } catch (error) {
      // Skriv inte ut tokenvärden eller andra hemligheter i loggar.
      return json({ error: error instanceof Error ? error.message : "Internal error" }, 500);
    }
  }
};
