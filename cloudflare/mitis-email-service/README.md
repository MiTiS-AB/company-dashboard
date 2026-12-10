# MiTiS Email Service – OAuth 2.0

Den här mappen innehåller vår egen Cloudflare Worker-kod för Gmail-anslutningen. Ingen Google Cloud-server, databas eller annan driftmiljö används. Google används endast för OAuth-identitet och Gmail API.

## Funktion

- `GET /auth` visar ett formulär med maskerat lösenordsfält för startnyckeln. `POST /auth` tar emot nyckeln i begärans body och startar Googles inloggning vid korrekt nyckel.
- `/oauth/callback` tar emot Googles svar, verifierar kontot och sparar förnyelsetoken i Cloudflare KV.
- `/unread` hämtar högst 26 olästa meddelande-ID:n i inkorgen och returnerar endast `{ "connected": true, "unread": 0 }`.
- Inga mejltexter, ämnesrader eller avsändare hämtas.
- Behörigheten är `gmail.metadata`, inte behörighet att läsa meddelandeinnehåll.

## Cloudflare-inställningar

1. Öppna den befintliga Worker-tjänsten `mitis-email-service`.
2. Ersätt testkoden med innehållet i `worker.js`.
3. Skapa ett KV-namespace, exempelvis `MITIS_GMAIL_TOKENS`.
4. Lägg till en KV-bindning med variabelnamnet `GMAIL_TOKENS` och välj namespace:t.
5. Lägg till följande Worker-secrets/variabler:
   - `GOOGLE_CLIENT_ID`: OAuth Client ID från Google.
   - `GOOGLE_CLIENT_SECRET`: OAuth Client Secret från Google.
   - `SETUP_KEY`: en egen lång, slumpmässig engångsnyckel för att starta anslutningen.
   - `DASHBOARD_ORIGIN`: `https://mitis-ab.github.io`
   - `ALLOWED_GMAIL`: `mitis.central@gmail.com`

## Google OAuth-konfiguration

1. Skapa ett OAuth-klient-ID av typen **Web application**.
2. Aktivera Gmail API för projektet.
3. Lägg till Worker-adressen följt av `/oauth/callback` som exakt auktoriserad omdirigerings-URI.
4. Lägg till Gmail-behörigheten `https://www.googleapis.com/auth/gmail.metadata`.
5. Om OAuth-samtycket är i testläge ska Gmail-kontot läggas till som testanvändare. Googles testläge kan begränsa hur länge förnyelsetoken fungerar. För permanent användning kan Googles verifieringskrav behöva hanteras.

## Första anslutningen

Öppna Worker-adressen följt av `/auth` i webbläsaren:

`https://DIN-WORKER-ADRESS/auth`

Skriv in SETUP_KEY i lösenordsfältet och välj **Fortsätt till Google**. Formuläret skickar nyckeln i en HTTPS POST-begärans body, inte i URL:en. Webbläsarens adressfält och vanliga URL-loggar får därmed inte nyckeln. Startflödet förlitar sig inte på webbläsarens Origin-header; skyddet bygger på HTTPS och den hemliga nyckeln i POST-body. Worker kontrollerar att kontot är `mitis.central@gmail.com` innan förnyelsetoken sparas i KV. Dela eller logga aldrig formulärets innehåll eller POST-body.

## API-svar

- Ansluten: `{ "connected": true, "unread": 4 }`
- Inte ansluten: HTTP 401 med `connected: false`.
- Antalet begränsas till 26 eftersom dashboardens bildskala endast behöver skilja 0, 1–5, 6–10, 11–25 och 26+.

## Viktigt

- Lägg aldrig Client Secret, SETUP_KEY eller refresh token i dashboardens HTML eller i GitHub.
- SETUP_KEY skickas endast via HTTPS POST-body från formuläret på `/auth`, aldrig som URL-parameter.
- KV-bindningen måste vara privat för Workern.
- OAuth callback-URL måste matcha Googles registrerade URI exakt.
- Den här koden behöver publiceras i Cloudflare och OAuth-inställningarna behöver fyllas i innan Gmail kan anslutas.


### Navigering till Google efter startformuläret

Efter att SETUP_KEY har godkänts returnerar Worker en mellanliggande HTML-sida som navigerar till Googles OAuth-sida med `window.location.replace()`. Sidan innehåller även en vanlig **Fortsätt till Google**-länk som reserv om automatisk navigering blockeras. OAuth-adressen och state-värdet visas inte i Worker-formulärets webbadress.
