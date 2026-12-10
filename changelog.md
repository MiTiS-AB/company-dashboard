# Ändringslogg – MiTiS Dashboard

Här samlar vi ändringar som görs i projektet. Varje version beskriver kort vad som har lagts till eller ändrats.

## v1.0 – Dashboarden flyttades till GitHub
**Datum:** 2026-12-10

- Dashboardarbetet importerades till GitHub.
- Projektets filer och tillhörande resurser samlades i repot.
- Dashboarden kan nu versionshanteras och uppdateras via GitHub.
- Den här ändringsloggen skapades för att dokumentera kommande arbete på enkel svenska.

## v1.1 – E-posttjänsten skapades
**Datum:** 2026-12-10

- En separat Cloudflare Worker skapades för MiTiS e-postintegration.
- Tjänsten fick namnet `mitis-email-service`.
- Worker publicerades på Cloudflare och fick en egen adress.
- Ingen Gmail-anslutning eller e-postläsning är ännu aktiverad.

