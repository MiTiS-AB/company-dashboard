# Ändringslogg – MiTiS Dashboard

Här samlar vi ändringar som görs i projektet. Varje version beskriver kort vad som har lagts till eller ändrats.

## v0.1 – Första dashboardversionen byggdes i Codex
**Datum:** Före 2026-12-09 – exakt startdatum saknas i tillgänglig historik.

- En dashboard byggdes som en egen HTML-fil.
- Dashboarden innehöll bland annat arbetsytor för anteckningar, AI-team, utbildningar, prenumerationer, PT, projekt och organisationsöversikt.
- AI-teamet hade individuella medarbetarprofiler.
- Projektet hade separata filer för dashboarden och CRM samt bilder och andra resurser.

*Obs: Detta beskriver funktioner som fanns i den exporterade versionen. Den fullständiga Codex-historiken med datum för varje enskild funktion är inte tillgänglig här.*

## v0.2 – Dashboarddata säkerhetskopierades och återställdes
**Datum:** 2026-12-09

- Dashboardens sparade webbläsardata exporterades till en säkerhetskopia.
- Säkerhetskopian innehöll 17 AI-medarbetare.
- Profilerna för Ice, Leif, Mila, Paolo och Arnold innehöll redan mer utförlig information.
- Övriga medarbetare fanns med i listan, men flera profilfält var ännu tomma.
- Den sparade informationen importerades till GitHub-versionen.

## v0.3 – Importen gjordes säkrare
**Datum:** 2026-12-09

- Ett problem gjorde att den importerade arbetsytan kunde ersättas av den äldre standardlistan med 12 medarbetare.
- En säkrare återställning lades till vid uppstart.
- Importerad data läses nu från en tillfällig sparad nyckel innan den vanliga arbetsytan startas.
- Ändringen genomfördes i commit `bf95bfd4`.

## v0.4 – 17 AI-medarbetare blev standard
**Datum:** 2026-12-09

- De 17 återställda AI-medarbetarna sattes som dashboardens standardteam.
- Nya medarbetare sparas automatiskt tillsammans med namn, roll och profil.
- Medarbetarlistan ska finnas kvar när en widget stängs eller sidan laddas om, genom webbläsarens lokala lagring.
- Ändringen genomfördes i commit `ab642f0a`.

## v1.0 – Dashboarden flyttades till GitHub
**Datum:** 2026-12-09

- Dashboardarbetet importerades till GitHub.
- Projektets filer och tillhörande resurser samlades i repot.
- En startsida lades till så att dashboarden öppnas via projektets huvudadress.
- Projektet kan nu versionshanteras och uppdateras via GitHub.

## v1.1 – Ändringsloggen skapades
**Datum:** 2026-12-10

- En svensk ändringslogg skapades.
- Den första posten dokumenterade att dashboardarbetet hade flyttats till GitHub.

## v1.2 – E-posttjänsten skapades
**Datum:** 2026-12-10

- En separat Cloudflare Worker skapades för MiTiS e-postintegration.
- Tjänsten fick namnet `mitis-email-service`.
- Worker publicerades på Cloudflare och fick en egen adress.
- Ingen Gmail-anslutning eller e-postläsning är ännu aktiverad.

