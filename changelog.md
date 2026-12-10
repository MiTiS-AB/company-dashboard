# Ändringslogg – MiTiS Dashboard

Här dokumenteras projektets utveckling. Varje version samlar närliggande ändringar i stället för att skapa en ny version för varje enskild justering.

## v0.1 – Den första dashboardversionen

- Dashboarden består av en egen HTML-fil.
- Dashboarden innehåller arbetsytor och widgets för bland annat anteckningar, medarbetarteam, utbildningar, prenumerationer, PT, projekt och organisationsöversikt.
- Medarbetarteamet har individuella medarbetarprofiler.
- Den exporterade dashboardversionen ligger till grund för denna del av historiken.

## v0.2 – Säkerhetskopiering och återställning av dashboarddata

- Dashboardens sparade webbläsardata finns i en säkerhetskopia.
- Säkerhetskopian innehåller 17 medarbetare.
- Profilerna för Ice, Leif, Mila, Paolo och Arnold innehåller mer utförlig information.
- Övriga medarbetare finns med i listan, men flera profilfält är tomma.
- Den sparade informationen finns även i GitHub-versionen.

## v0.3 – Säkrare dataimport

- Importen har ett skydd mot att den importerade arbetsytan ersätts av en äldre standardlista med 12 medarbetare.
- En säkrare återställning sker vid uppstart.
- Importerad data läses från en tillfällig sparad nyckel innan den vanliga arbetsytan startar.
- Lösningen finns i commit `bf95bfd4`.

## v0.4 – 17 medarbetare som standard

- Dashboardens standardteam består av de 17 medarbetarna Ice, Leif, Mila, Paolo, Arnold, Logan, Stephen, Victor, Katie, Theo, John, Anders, Vila, Magnus, Julia, Göran och Björn.
- Medarbetarlistan sparas i webbläsarens lokala lagring och finns kvar när sidan laddas om.
- Lösningen finns i commit `ab642f0a`.

## v1.0 – GitHub och publicering

- Dashboarden finns i GitHub-repot `MiTiS-AB/company-dashboard`.
- Projektets filer och tillhörande resurser finns samlade i repot.
- En `index.html`-startsida öppnar dashboarden via projektets huvudadress.
- GitHub Pages publicerar projektet.
- Projektet versionshanteras och uppdateras via GitHub.

## v1.1 – Ändringslogg

- En svensk ändringslogg finns i projektets rotmapp.
- Ändringsloggen dokumenterar projektets versioner och funktionella förändringar.

## v1.2 – E-posttjänst

- En separat Cloudflare Worker hanterar den planerade MiTiS-e-postintegrationen.
- Tjänsten heter `mitis-email-service`.
- Workern är publicerad på Cloudflare och svarar med ”Hello World!” vid test.
- Gmail-anslutning och e-postläsning är ännu inte aktiverade. E-postintegrationen är därför inte färdig.

## v1.3 – Medarbetarprofiler

- Leifs profil och utbildningsunderlag omfattar svensk bolagsrätt, lagtext, förarbeten och källunderbyggda slutsatser. Ice profil och utbildningsunderlag bygger vidare på hans befintliga egenskaper.
- Paolo har en stop-motion-inspirerad avatar med den svenske boxaren Paolo Roberto som visuell referens för dashboardens dietistprofil.
- Paolos profilbild och headerbild hör till profilen. Headerbilden visar en skrivbordsmiljö med lagbok, papper, penna och kaffefläck i stället för det tidigare pastatemat.
- Karaktärsbladen saknar ramar runt avatarerna.
- Profilformuläret visar namnet i rubriken i stället för i ett separat fält. Rollfältet ligger under avataren och övriga skrivfält ligger vertikalt.
- Profilens layout består av två tydliga kolumner: avatar och roll till vänster, skrivfält till höger.
- Profilernas startdata har enhetliga deklarationer som inte hindrar sidan från att laddas.

## v1.4 – Widgetsystem och gränssnitt

- Nya widgets öppnas i ett kompakt, innehållsanpassat format. Bredden anpassas efter widgettypen och höjden efter innehållet.
- Widgetinnehåll, formulärutkast och ändringar autosparas så att innehållet bevaras när en widget stängs eller sidan lämnas.
- Stängda widgets kan öppnas igen från huvudmenyn. Innehåll och storlek bevaras.
- Chattfönstret ligger ovanpå widgets, även när användaren klickar på en widget.
- Avståndet mellan namn- och rollfälten i medarbetarformuläret och plusknappen är anpassat även för smala widgetlägen.
- Prenumerationswidgeten heter **Prenumerationer** i headern, widgetens titel och listan över stängda widgets.

## v1.5 – Organisationsschema

- Organisationsschemats nivåer ligger så att den översta nivån är i linje med plusknappen.
- Plusknappen ligger fristående uppe till höger.
- Formuläret för att lägga till en person visas ovanför schemat när det öppnas.
- Avståndet till plusknappen och formulärets placering ger ett tydligare gränssnitt.

## v1.6 – Personlig arbetsyta

- Den personliga ytan innehåller en översikt, anteckningar, bibliotek och en att göra-lista.
- Biblioteket har stöd för mappar och uppladdning av filer.
- Filer kan hämtas och tas bort från biblioteket.
- Översikten visar bland annat antal filer, mappar och öppna uppgifter samt senast tillagda filer och öppna uppgifter.
- Anteckningar och filinnehåll krypteras lokalt i webbläsaren.
- Den personliga ytan är lösenordsskyddad. Funktionen sparar inte lösenordet.
- Filerna lagras lokalt i webbläsarens filarkiv och har en storleksgräns på 25 MB per fil.
- Innehållet synkas inte automatiskt mellan enheter eller webbläsare.
- Funktionen använder den personliga ytans befintliga skydd och placerar inte filerna i en oskyddad lagringsyta.

## v1.7 – CRM-sida

- En separat CRM-sida finns tillgänglig via **CRM** i dashboardens header.
- CRM-sidan innehåller kundkort, sökning, kontaktuppgifter, säljstatus, affärsvärde, uppföljning och samtalsnoteringar.
- Kunddata sparas lokalt i webbläsaren.
- Fält för intressen och födelsedag är frivilliga. Födelsedag kan sparas när kunden vill få en hälsning.
- Automatisk ifyllnad från säljsamtal är planerad men inte inkopplad.
- CRM-sidan sparar inte ljudfiler eller fullständiga samtalstranskript.
- Integritetsprincipen är att bara relevanta kunduppgifter noteras, att kunden informeras om behandlingen och att en människa granskar automatiska förslag innan de sparas. Automatisk samtalsfunktion ingår inte.

## v1.8 – Ändringsloggens struktur och innehåll

- Hänvisningar till verktyg och teknik som inte hör hemma i ändringsloggen saknas.
- Historiken från de sex tidigare MiTiS-chattarna ligger kvar som tidigare projektändringar.
- Dagens redigeringar av ändringsloggen ligger sist i historiken.
- Datumrader och avsnittet Dokumentationsnoteringar saknas.
