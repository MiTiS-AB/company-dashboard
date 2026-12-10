# Ändringslogg – MiTiS Dashboard

Här dokumenteras projektets utveckling. Varje version samlar närliggande ändringar i stället för att skapa en ny version för varje enskild justering.

## v0.1 – Den första dashboardversionen

- En dashboard byggdes som en egen HTML-fil.
- Dashboarden innehöll arbetsytor och widgets för bland annat anteckningar, medarbetarteam, utbildningar, prenumerationer, PT, projekt och organisationsöversikt.
- Medarbetarteamet hade individuella medarbetarprofiler.
- Den exporterade dashboardversionen används som underlag för denna tidiga historik.

*Obs: Den fullständiga ursprungliga utvecklingshistoriken finns inte tillgänglig i sin helhet. Den här posten beskriver därför den funktionalitet som kan beläggas i den exporterade versionen, inte en komplett lista över allt som byggdes från början.*

## v0.2 – Dashboarddata säkerhetskopierades och återställdes

- Dashboardens sparade webbläsardata exporterades till en säkerhetskopia.
- Säkerhetskopian innehöll 17 medarbetare.
- Profilerna för Ice, Leif, Mila, Paolo och Arnold innehöll redan mer utförlig information.
- Övriga medarbetare fanns med i listan, men flera profilfält var ännu tomma.
- Den sparade informationen importerades till GitHub-versionen.

## v0.3 – Importen gjordes säkrare

- Ett problem gjorde att den importerade arbetsytan kunde ersättas av en äldre standardlista med 12 medarbetare.
- En säkrare återställning lades till vid uppstart.
- Importerad data läses från en tillfällig sparad nyckel innan den vanliga arbetsytan startas.
- Ändringen genomfördes i commit `bf95bfd4`.

## v0.4 – 17 medarbetare blev standard

- De 17 återställda medarbetarna sattes som dashboardens standardteam.
- Standardteamet omfattar Ice, Leif, Mila, Paolo, Arnold, Logan, Stephen, Victor, Katie, Theo, John, Anders, Vila, Magnus, Julia, Göran och Björn.
- Medarbetarlistan sparas i webbläsarens lokala lagring så att den finns kvar när sidan laddas om.
- Ändringen genomfördes i commit `ab642f0a`.

## v1.0 – Dashboarden flyttades till GitHub

- Dashboardarbetet importerades till GitHub-repot `MiTiS-AB/company-dashboard`.
- Projektets filer och tillhörande resurser samlades i repot.
- En `index.html`-startsida lades till för att öppna dashboarden via projektets huvudadress.
- GitHub Pages aktiverades för publicering.
- Projektet kan versionshanteras och uppdateras via GitHub.

## v1.1 – Ändringsloggen skapades

- En svensk ändringslogg skapades i projektets rotmapp.
- Den första posten dokumenterade att dashboardarbetet hade flyttats till GitHub.

## v1.2 – E-posttjänsten skapades

- En separat Cloudflare Worker skapades för den planerade MiTiS-e-postintegrationen.
- Tjänsten fick namnet `mitis-email-service`.
- Workern publicerades på Cloudflare och testades med standardsvaret ”Hello World!”.
- Ingen Gmail-anslutning eller e-postläsning är ännu aktiverad. E-postintegrationen är därför inte färdig.

## v1.3 – Medarbetarprofiler utvecklades

- Profilernas innehåll och utbildningsunderlag för Leif och Ice fördjupades. Leifs profil inriktades bland annat på svensk bolagsrätt, lagtext, förarbeten och källunderbyggda slutsatser. Ice profil och utbildningsunderlag utvecklades vidare utifrån hans befintliga egenskaper.
- Paolo fick en stop-motion-inspirerad avatar med utgångspunkt i användarens önskemål om den svenske boxaren Paolo Roberto som visuell referens för dashboardens dietistprofil.
- Paolos profilbild och headerbild skapades och kopplades till profilen. Headerbilden ändrades senare från pastatema till en skrivbordsmiljö med lagbok, papper, penna och kaffefläck.
- Ramar runt avatarerna togs bort från karaktärsbladen.
- Profilformuläret gjordes om: namn visas i rubriken i stället för i ett separat fält, rollfältet placerades under avataren och övriga skrivfält staplades vertikalt.
- Profilens layout ändrades från en överlappande rutnätslösning till två tydliga kolumner: avatar och roll till vänster, skrivfält till höger.
- En kodkorrigering gjordes efter att dubbla deklarationer i profilernas startdata riskerat att hindra sidan från att laddas.

## v1.4 – Widgetsystem och gränssnitt förbättrades

- Nya widgets öppnas i ett kompakt, innehållsanpassat format. Bredden anpassas efter widgettypen och höjden efter innehållet.
- Widgetinnehåll, formulärutkast och ändringar autosparas så att innehållet bevaras när en widget stängs eller sidan lämnas.
- Stängda widgets kan öppnas igen från huvudmenyn. Innehåll och storlek bevaras.
- Chattfönstrets lagerordning justerades så att det öppnas ovanpå widgets och fortsätter ligga över dem även när användaren klickar på en widget.
- Avståndet mellan namn- och rollfälten i medarbetarformuläret och plusknappen förbättrades, även i smala widgetlägen.
- Prenumerationswidgetens namn ändrades till **Prenumerationer** i headern, widgetens titel och listan över stängda widgets.

## v1.5 – Organisationsschemat justerades

- Organisationsschemats nivåer flyttades upp så att den översta nivån ligger i linje med plusknappen.
- Plusknappen placerades fristående uppe till höger.
- När formuläret för att lägga till en person öppnas visas det ovanför schemat igen.
- Avståndet till plusknappen och placeringen av formuläret anpassades för ett tydligare gränssnitt.

## v1.6 – Den personliga arbetsytan byggdes ut

- Den personliga ytan byggdes ut med en översikt, anteckningar, bibliotek och en att göra-lista.
- Biblioteket fick stöd för mappar och uppladdning av filer.
- Filer kan hämtas och tas bort från biblioteket.
- Översikten visar bland annat antal filer, mappar och öppna uppgifter samt senast tillagda filer och öppna uppgifter.
- Anteckningar och filinnehåll krypteras lokalt i webbläsaren.
- Den personliga ytan är lösenordsskyddad. Lösenordet sparas inte av funktionen.
- Filerna lagras lokalt i webbläsarens filarkiv och har en storleksgräns på 25 MB per fil.
- Innehållet synkas inte automatiskt mellan enheter eller webbläsare.
- Funktionen bygger vidare på den befintliga personliga ytan och dess skydd i stället för att lägga filerna i en oskyddad lagringsyta.

## v1.7 – CRM-sida skapades

- En separat CRM-sida skapades och gjordes tillgänglig via **CRM** i dashboardens header.
- CRM-sidan innehåller kundkort, sökning, kontaktuppgifter, säljstatus, affärsvärde, uppföljning och samtalsnoteringar.
- Kunddata sparas lokalt i webbläsaren.
- Fält för intressen och födelsedag är frivilliga. Födelsedag är avsedd att sparas när kunden vill få en hälsning.
- Automatisk ifyllnad från säljsamtal är diskuterad men inte inkopplad.
- CRM-sidan sparar inte ljudfiler eller fullständiga samtalstranskript.
- Integritetsprincipen som diskuterades är att bara relevanta kunduppgifter ska noteras, att kunden ska informeras om behandlingen och att en människa ska granska automatiska förslag innan de sparas. Detta beskriver den planerade arbetsprincipen, inte en färdig automatisk samtalsfunktion.

## v1.8 – Ändringsloggen rensades och strukturerades om

- Ovidkommande verktygs- och teknikreferenser rensades bort från ändringsloggens text.
- Historiken från de sex tidigare MiTiS-chattarna behölls som tidigare genomförda ändringar.
- Dagens redigeringar av ändringsloggen placerades sist i historiken.
- Datumrader och avsnittet Dokumentationsnoteringar togs bort.
