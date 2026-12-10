# Ändringslogg – MiTiS Dashboard

Här dokumenteras projektets utveckling i kronologisk ordning. Grundläggande design och funktioner kommer först, följt av vidareutveckling och teknisk publicering.

## v0.1 – Dashboardens visuella grunddesign

- En mörk, sammanhållen visuell identitet etablerades för dashboarden.
- Färgtemat byggdes kring mörk blågrå bakgrund (`#18272e`), mörka paneler (`#21373f` och `#294650`) och en dämpad blågrön accentfärg (`#85b7c5`).
- Textfärger, dämpad text, kantlinjer och skuggor anpassades till mörkerläget för tydlig kontrast utan ett hårt eller ljust gränssnitt.
- Paneler och widgets fick rundade hörn, diskreta ramar, transparenta ytor och skuggor som skiljer innehållet från arbetsytan.
- Arbetsytan fick en diskret prickad bakgrund och en mjuk radial toning upptill.
- Systemtypsnitt, återhållsam typografi och konsekventa mellanrum användes för att hålla gränssnittet kompakt och lättöverskådligt.

## v0.2 – Dashboardens grundstruktur och navigering

- Dashboarden byggdes som en fristående HTML-baserad arbetsyta.
- En fast, horisontell header skapades med MiTiS-varumärket och navigering till dashboardens funktioner.
- Arbetsytan utformades som en fri yta där separata fönster kan öppnas, flyttas och placeras oberoende av varandra.
- Funktionerna organiserades i grupper för arbetsyta, AI-team, planering och verktyg.
- Headern blev den gemensamma ingången till widgets och externa verktyg.
- Gränssnittet fick stöd för responsiv anpassning så att navigering och arbetsyta kan användas även på mindre skärmar.

## v0.3 – Grundläggande widgets och arbetsflöden

- De första centrala arbetsytorna byggdes som separata widgets i dashboarden.
- **Att göra** ger en enkel lista för uppgifter.
- **Anteckningar** ger en yta för löpande text och noteringar.
- **Projekt** samlar uppgifter, ansvarig person och status.
- **Organisationsschema** visar personer och roller i en hierarkisk struktur.
- Widgetarna fick gemensamma grundelement: rubrikrad, innehållsyta, kontroller och möjlighet att flytta och ändra storlek.
- Formulär och listor utformades med samma färger, knappar, fält, ramar och mellanrum som övriga dashboarden.

## v0.4 – Planerings- och informationswidgets

- Dashboardens verktygsutbud byggdes ut med fler fristående widgets.
- **Kalender** lades till som planeringsyta.
- **Nyheter** lades till för att samla länkar och nyhetskällor i kategorier.
- **Säljsamtal** lades till som stöd för försäljningsarbetet.
- **Prenumerationer** lades till för att registrera tjänster, perioder och kostnader.
- **PT** lades till för träningsplaner, pass och variationer.
- **Mötesinspelare** lades till som en separat funktion i planeringsgruppen.
- Widgetarna nås via dashboardens header och kan öppnas var för sig på arbetsytan.

## v0.5 – AI Team och de 17 medarbetarna

- En särskild **AI Team**-widget skapades för att samla dashboardens AI-medarbetare.
- Teamet byggdes upp med 17 namngivna medarbetare och individuella roller: Ice (Controller), Leif (Jurist), Mila (Sekreterare), Paolo (Dietist), Arnold (PT), Logan (Brand Manager), Stephen (Research), Victor (Säljchef), Katie (Journalist), Theo (Ekonomiassistent), John (IT-Säkerhet), Anders (Drill Sergeant), Vila (Sömncoach), Magnus (GM), Julia (Projektledare), Göran (Redovisningsekonom) och Björn (Google Analytiker).
- Medarbetarna fick individuella poster i teamet med namn, roll och aktiv/inaktiv status.
- Ett formulär skapades för att lägga till medarbetare.
- Medarbetarlistan blev grunden för de individuella karaktärsbladen och den fortsatta utbildningen av teamet.

## v0.6 – AI-utbildning och individuella karaktärsblad

- En separat **AI-utbildning**-widget lades till för att samla utbildningsmoment.
- De individuella karaktärsbladen byggdes ut med fält för personlighet, beteende, utbildning, färdigheter, uppdrag, instruktioner och övriga anteckningar.
- Ice och Leif fick mer utförliga profiler och utbildningsunderlag.
- Leifs inriktning omfattar svensk företagsjuridik, bolagsrätt, lagtext, förarbeten och källunderbyggda slutsatser.
- Ice profil och utbildningsunderlag utvecklades vidare utifrån hans befintliga egenskaper.
- Profilerna blev en grund för att ge medarbetarna tydligare ansvarsområden och arbetssätt.

## v0.7 – Dashboardens visuella detaljer och medarbetarnas bildmaterial

- Individuella avatarer och headerbilder började användas för att ge karaktärsbladen en tydligare visuell identitet.
- Paolo fick en stop-motion-inspirerad avatar med den svenske boxaren Paolo Roberto som visuell referens för dietistprofilen.
- Paolos första headerbild hade ett pastatema med pasta, köttbullar och sås. Den ersattes senare av en skrivbordsmiljö med mahognybord, lagbok, papper, penna, kaffefläck och skrynklade papper.
- Paolos bild flyttades så att den började i linje med det första namnfältet.
- Ramar runt avatarerna togs bort från karaktärsbladen.
- Arnold fick avatar och gymrelaterad headerbild. Mila fick också eget bildmaterial.
- Den personliga arbetsytan fick en egen stop-motion-inspirerad kontorsmiljö.

## v0.8 – Medarbetarformulär och organisationsschema förfinades

- Namnet visas i karaktärsbladets rubrik i stället för i ett separat skrivfält.
- Rollfältet placerades under avataren.
- Profilens layout ändrades till två tydliga kolumner: avatar och roll till vänster, skrivfält till höger.
- Formulärens fält staplades vertikalt för att undvika överlappning.
- Avståndet mellan namn- och rollfälten i AI Team-formuläret och plusknappen förbättrades, även i smala widgetlägen.
- Organisationsschemats översta nivå flyttades upp så att den ligger i linje med plusknappen.
- Plusknappen placerades fristående uppe till höger med motsvarande marginal som i AI Team.
- Formuläret för att lägga till en person visas ovanför schemat när det öppnas.

## v0.9 – Widgetarnas beteende och datalagring

- Nya widgets öppnas i ett kompakt, innehållsanpassat format. Bredden anpassas efter widgettypen och höjden efter innehållet.
- Widgetar kan flyttas och storleksändras på arbetsytan.
- Widgetinnehåll, formulärutkast och ändringar autosparas lokalt så att informationen bevaras när en widget stängs eller sidan lämnas.
- Stängda widgets kan öppnas igen från huvudmenyn. Innehåll och storlek bevaras.
- En särskild lista över stängda widgets gör det möjligt att hitta och återöppna dem.
- Chattfönstret ligger ovanpå widgets, även när användaren klickar på en widget.
- Prenumerationswidgeten fick namnet **Prenumerationer** i headern, widgetens titel och listan över stängda widgets.

## v0.10 – Säkerhetskopiering och återställning av dashboarddata

- Dashboardens sparade webbläsardata exporterades till en säkerhetskopia.
- Säkerhetskopian innehöll 17 AI-medarbetare.
- Profilerna för Ice, Leif, Mila, Paolo och Arnold innehöll redan mer utförlig information.
- Övriga medarbetare fanns med i listan, men flera profilfält var ännu tomma.
- Den sparade informationen importerades till den fortsatta dashboardversionen.

## v0.11 – Säkrare dataimport

- Ett problem gjorde att den importerade arbetsytan kunde ersättas av en äldre standardlista med 12 medarbetare.
- En säkrare återställning lades till vid uppstart.
- Importerad data läses från en tillfällig sparad nyckel innan den vanliga arbetsytan startar.
- Ändringen genomfördes i commit `bf95bfd4`.

## v0.12 – 17 medarbetare som standard

- De 17 återställda AI-medarbetarna sattes som dashboardens standardteam.
- Medarbetarlistan sparas i webbläsarens lokala lagring så att den finns kvar när sidan laddas om.
- Ändringen genomfördes i commit `ab642f0a`.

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
