## v1.55 – Refine bookshelf and book appearance
- Clipped the bookshelf image to the furniture silhouette to remove the rectangular dark backdrop.
- Tightened and realigned the book interaction/color/pattern overlay to the actual spine in the shelf image.
- Added a soft animated gold shimmer to the important-book bookmark, with reduced-motion support.

## v1.54 – Fix archive/restore action visibility
- Fixed the archive/restore button visibility so it reappears when a book is selected after opening the new-book form.
- The action now follows the same selection/current-book visibility state as the delete button.

## v1.53 – Enhetliga bokåtgärder och separerade urval

- En vald bok får åtgärderna Radera bok samt Arkivera bok eller Återställ bok, oavsett om den valts via kryssrutan eller genom att öppna boken.
- När flera böcker markeras byter åtgärderna namn till Radera markerade samt Arkivera markerade eller Återställ markerade.
- Den separata extraknappen för massradering har tagits bort.
- Urval kan endast göras i antingen bokhyllan eller arkivet åt gången. Den motsatta vyns kryssrutor gråmarkeras och inaktiveras tills urvalet avmarkeras.
- Att öppna en bok rensar tidigare kryssruteurval så att åtgärderna alltid gäller den öppnade boken.

## v1.52 – Samlad layout för bokinställningar

- Markeringen ”Markera som viktig” och knappen Skapa bok/Spara ändringar ligger på samma rad under brödtextfältet.
- Bokfärg och ryggmönster ligger centrerade sida vid sida på en gemensam rad direkt under åtgärdsraden.
- Inställningarna har flyttats upp och fått en mer kompakt layout även på smalare skärmar.

## v1.51 – Åtgärder för markerade böcker

- De tre åtgärderna i vänsterpanelen visas och fungerar även när böcker markeras via kryssrutorna.
- Radera bok raderar samtliga markerade böcker efter bekräftelse.
- Arkivera markerade flyttar aktiva böcker till arkivet; Återställ markerade flyttar arkiverade böcker tillbaka till hyllan.
- Blandade markeringar flyttar varje bok åt motsatt håll. Gränsen på 12 aktiva böcker kontrolleras även vid massåterställning.

## v1.50 – Bokåtgärder i vänsterpanelen

- Flyttat ”Radera bok” och ”Arkivera bok” från formulärets nederkant till vänsterpanelen, direkt under arkivlistan.
- Samma arkivknapp växlar automatiskt mellan ”Arkivera bok” och ”Återställ bok” beroende på vald bok.
- Åtgärderna visas bara när en bok är vald; bulk-radering av markerade böcker ligger kvar separat.

## v1.49 – Ryggmönster och tätare placering

- Flyttat upp färg- och mönstervalen ytterligare genom att minska mellanrum och övre marginal i bokredigeraren.
- Bytt namn på ”Mönster” till ”Ryggmönster”.

## v1.48 – Färg och mönster närmare brödtextrutan

- Minskat vertikala mellanrum i bokredigeraren så att färg- och mönstervalen ligger närmare brödtextrutan.
- Behållit centreringen och samtliga valmöjligheter.

# Changelog

## v1.40
- Restored the bookshelf hover glow in white, limited to the top and side edges with no bottom glow.

## v1.39
- Renamed the book pattern selector to “Mönster”.
- Reduced the book body field height and made the form scroll independently, keeping the create/save actions visible at the bottom.

## v1.38
- Removed the book spine text field and vertical spine lettering from the bookshelf.
- Books retain selectable colors and patterns, with the shimmering gold bookmark reserved for books marked as important.

## v1.37 – Interaktions- och formulärkontroll\n- Tangentbordsaktivering med Enter eller mellanslag öppnar nu även boken direkt från bokplatsen.\n- Bokmärket styrs enbart av markeringen ”Viktig bok”, utan motstridiga dolda attribut.\n- Standardmönstret återställs till blommor efter att en ny bok skapats, så nästa bok inte oavsiktligt ärver föregående val.\n\n## v1.36 – Ryggtext och guldbokmärke\n- Varje bok kan nu ha en separat ryggtext på högst åtta tecken; texten visas lodrätt på bokryggen och sparas tillsammans med bokens krypterade metadata.\n- Det guldfärgade bokmärket visas nu endast när boken markeras som viktig.\n- Hoverkortet har flyttats närmare bokplatsen för att göra pekarövergången stabilare.\n\n## v1.35 – Bokhylla med läsvy och ryggdesign\n- `bookshelf-1-wood.png` placeras i `assets/` och används som nivåbild när exakt en bok finns i hyllan.\n- Bokplatsen har en separat klickyta med hoverkort; klick öppnar boken direkt i en tvåsidig läsvy. Klick på övriga delar av bokhyllan öppnar fortsatt bokhanteringen.\n- Läsvyn visar titel, underrubrik och brödtext på pergamentliknande bokblad med föregående/nästa uppslag, stängning och genväg till redigering.\n- Bokformuläret har sex färgval och sex valbara ryggmönster. Valen sparas i den krypterade bokposten och återanvänds när boken visas.\n- Guldmärket visas endast när boken är markerad som viktig; annars döljs det visuellt.\n- Hoverkortet visar titel, sammanfattning och senaste öppning. Senaste öppning sparas i den krypterade personliga ytan.\n- Befintlig boklista, arkiv, radering, sessionshantering och skrivbordsdragning/ändring av storlek behålls. Mobilens befintliga kontorslayout lämnas oförändrad.\n\n## v1.33 – Interaktiv bokhylla och helskärmsredigerare
- Bokhyllan använder nu `assets/bookshelf-0-wood.png` som grundbild.
- Ett smalt vitt glow visas runt bokhyllan vid hover.
- Klick på bokhyllan öppnar en redigerare som täcker hela kontorscanvasen.
- Bokformuläret innehåller rubrik, underrubrik, brödtext, färgval och markering för viktig bok.
- Böcker kan skapas, redigeras, raderas och arkiveras. Arkiverade böcker visas i en separat lista och kan återställas.
- Bokdata fortsätter att sparas i den krypterade personliga ytan.
- Bildväxling för kommande bokhyllenivåer är förberedd med filnamnsmönstret `bookshelf-1-wood.png`, `bookshelf-2-wood.png` osv.; saknade nivåbilder faller tillbaka till nollbilden.
- Mobilens layout har inte ändrats.

## v1.32 – Behåll personligt kontor vid uppdatering
- Den aktiva ägarens personliga yta återställs efter omladdning i samma webbläsarflik.
- Efter uppdatering visas ägarens lösenordslås igen; krypteringsnyckeln och lösenordet sparas inte i webbläsarsessionen.
- Dörrknappen rensar återställningsmarkeringen och återgår till dashboarden som tidigare.

## v1.31 – Bokhyllan som interaktivt kontorsobjekt
- Bokhyllan flyttades in i kontorscanvasen på högersidan och placerades mot golvet/väggen.
- Bokhyllan är klickbar och öppnar bokskrivaren; befintlig bokräkning och nivåbilder återanvänds.
- Dörrknappen byttes från emoji till en klassisk öppen dörrikon med återgångspil.
- Det nya objektet visas endast i desktopvyn; mobilens layout lämnades oförändrad.

## v1.30 – Robustare öppning av personlig yta
- Lade till skydd mot saknad felmeddelandereferens i lösenordsrutan, så öppningsfunktionen inte avbryts av ett null-element.
- Ingen ändring av Niclas kontor eller mobilens layout.

## v1.27 – Fullskärmskontor med dörrknapp
- Lowes personliga yta öppnas nu över hela dashboardens viewport; kontorscanvasen fyller hela ytan utan panelmarginaler eller rundade ytterkanter.
- Texten ”Endast den här ägaren” och den separata rubrikraden tas bort från den öppnade kontorsytan.
- Anteckningar, bibliotek, uppgifter, bokhantering och övriga tidigare paneler visas inte längre i kontorsytan; deras befintliga krypterade lokala data raderas inte av denna visuella ändring.
- Den stora knappen ”Lås och tillbaka” ersätts av en liten dörrknapp i canvasens nedre högra hörn. Dörrknappen låser ytan och återgår till dashboarden.
- Gmail-avläsningen behålls och fortsätter att uppdatera det separata logiska objektet `ownerEmailObject`; ingen gammal mejlgrafik läggs på canvasen.

## v1.26 – Tom kontorscanvas och fristående e-postobjekt
- Lowes personliga kontorsvy använder den nya tomma canvasen via `assets/office-canvas.webp`.
- Den tidigare kompletta kontorsbilden, bokhyllan, skrivbordsinnehållet, pärmhyllorna, pappersfacket och den gamla mejlindikatorn visas inte längre i kontorsscenen.
- Gmail-avläsningen och 30-minutersintervallet behålls; olästa antal och nivå kopplas till det nya logiska objektet `ownerEmailObject` och publiceras via `mitis:owner-email-updated`.
- Anteckningar, bibliotek, uppgifter och den krypterade personliga datamodellen lämnas intakta.
- Den nya canvasfilen ska ligga i `assets/` med exakt filnamn `office-canvas.webp`.

## v1.25 – Korrekt bildproportion och bokikon
- Bokhyllans visningsyta anpassas till bildseriens stående proportion (375:488) så att hela bokhyllan visas utan att beskäras.
- Knappen för att skapa en bok får en tydlig bokikon.
- Bokhyllan fortsätter att växla mellan assets/bokhylla-0-tra.webp och assets/bokhylla-12-tra.webp utifrån antal sparade böcker.

## v1.24 – Bokräknare och referenslayout för bokhyllan
- Bokredigeraren visar en tydlig räknare, exempelvis 5/12, när en ny bok skapas.
- Räknaren visar aktuell bokhyllenivå vid redigering av en befintlig bok.
- Bokhyllans dekorationslayout fastställs enligt den godkända referensen: tre böcker behåller samtliga dekorationer, nivåerna 0–2 visar samma uppställning med färre böcker och från fyra böcker ersätts dekorationer stegvis.
- Nedersta hyllplanet ska alltid behålla sina dekorationer; böcker placeras endast på de två översta hyllplanen.
- Spindelnätet ska vara förankrat bakom växten i övre högra hörnet.

## v1.23 – Dynamisk stopmotionbokhylla och bokhantering
- Bokhyllan växlar mellan 13 bildnivåer beroende på antal böcker, från 0 till 12.
- Maxgränsen är 12 böcker per personlig bokhylla.
- Knappen **Skriv bok** får en bokikon i stället för plustecken.
- Markeringen **Viktig bok** placeras direkt intill kryssrutan.
- En knapp för att riva sönder och radera en bok läggs till när en befintlig bok öppnas.
- De 13 bildfilerna levereras separat som ett ZIP-arkiv och ska placeras i repo-mappen `assets/`.

## v1.22 – Stopmotionböcker och bokhylla
- Bokhyllan under skrivbordet görs mindre och får en mer handgjord stopmotionkaraktär.
- Böckerna placeras enbart i bokhyllans hyllplan; miniatyrböckerna på skrivbordet tas bort.
- Bokryggarna får lekfullare vertikal text som läses uppifrån och ned, med varierad höjd och bredd.
- Viktiga böcker får ett guldfärgat bokmärke som hänger från bokryggens överkant.
- Bokryggarnas färg, skuggning och små variationer anpassas för att smälta in i den handgjorda bokhyllan.

## v1.21 – Bokhylla och e-post i gemensam kontorslayout
- Bokhyllan och e-postindikatorn placeras bredvid varandra i Lowes personliga kontor.
- E-postindikatorn och knappen för att öppna e-post får en egen kolumn bredvid bokhyllan.
- Layouten växlar till en vertikal placering på smalare skärmar.

# Ändringslogg – MiTiS Dashboard

## v1.20 – Förfinade bokryggar och kontorsvisning

- Knappen **Skriv bok** får samma storlek, färgsättning och visuella utformning som knappen **Öppna e-post**.
- Viktiga böcker markeras med ett tydligt guldfärgat bokmärke på bokryggen.
- Boktitlar visas vertikalt med högst 12 tecken. Längre titlar kortas med ellips.
- De fyra senast tillagda böckerna visas även som miniatyrböcker på skrivbordet i kontorsvyn.

## v1.19 – Personlig bokhylla och bokskrivning

- En separat bokhylla visas under kontorsbilden. Bokryggar visas först när böcker skapas.
- **Skriv bok** öppnar ett formulär med överskrift, datum, färgval, markering för viktig bok och textinnehåll.
- Sparade böcker placeras automatiskt i bokhyllans tre hyllplan och kan öppnas igen genom att välja bokryggen.
- Bokuppgifter sparas tillsammans med den krypterade personliga arbetsytan.

## v1.18 – Anpassad storlek på e-postindikatorn

- E-postbilden i Lowes kontor visas i 25 procent av kontorsytans bredd, så att fyra bilder ryms sida vid sida inom samma bredd.
- Bildens proportioner bevaras och den tidigare separata storleksbegränsningen för mobilvy tas bort.

## v1.17 – Blå namnstandard för e-postindikatorn

- De fem e-postbilderna får filnamnen `assets/email-0-blue.webp` till `assets/email-4-blue.webp` för Lowes kontor.
- E-postindikatorn använder de nya blå bildnamnen för samtliga fem olästa-nivåer.
- Färgsuffixet skapar en tydlig namnstandard inför framtida kontorsvarianter med separata färgteman.

## v1.16 – Effektivare Gmail-avläsning

- E-postindikatorn kontrollerar antalet olästa meddelanden var 30:e minut i stället för varje minut.
- Cloudflare Worker återanvänder en giltig Gmail-åtkomsttoken som lagras tillfälligt i KV.
- Åtkomsttokenen får en begränsad livslängd och förnyas automatiskt innan den löper ut.
- Gmail-behörigheten förblir begränsad till metadata. Meddelandeinnehåll, ämnesrader och avsändare hämtas inte.

## v1.15 – Visuell e-postindikator i kontoret

- Kontoret visar en stopmotion-baserad indikator med fem visuella lägen för olästa mejl.
- Indikatorn hämtar endast antalet olästa meddelanden från MiTiS e-posttjänst och uppdateras automatiskt varje minut.
- Bildytan visar enbart pappersfacken utan antal, nivåtexter, biblioteksskylt eller informationsrutor.
- En separat **Öppna e-post**-knapp under indikatorn leder direkt till Gmail-inkorgen.
- De fem bildfilerna använder namnen `assets/email-0.webp` till `assets/email-4.webp`.

## v1.14 – Verifierad Gmail-anslutning

- OAuth-auktoriseringen slutförs med Google-kontot `mitis.central@gmail.com`.
- Cloudflare Worker tar emot Googles återkoppling och sparar förnyelsetoken i KV.
- E-posttjänstens `/unread`-endpoint verifieras från MiTiS Dashboard och returnerar `connected: true` samt korrekt antal olästa meddelanden.
- Direkt åtkomst till `/unread` från webbläsarens adressfält nekas när begäran saknar tillåten Origin-header. Anrop från dashboardens godkända ursprung används för test och drift.

## v1.13 – Tillförlitligare navigering till Google OAuth

- Efter godkänd `SETUP_KEY` visar Workern en mellanliggande sida som navigerar vidare till Googles OAuth-inloggning.
- Automatisk navigering använder `window.location.replace()` i stället för att enbart förlita sig på webbläsarens hantering av en HTTP 302 efter formulär-POST.
- En vanlig **Fortsätt till Google**-länk finns som reserv om automatisk navigering inte genomförs.
- Startnyckeln skickas fortsatt i HTTPS POST-body och visas inte i webbadressen.

## v1.12 – Konfiguration av Gmail OAuth och Cloudflare

- Google Cloud-projektet `MiTiS Gmail Integration` är skapat och Gmail API är aktiverat.
- Google Auth Platform använder målgruppen **External** och publiceringsstatusen **Testing**.
- `mitis.central@gmail.com` är tillagt som OAuth-testanvändare och som det tillåtna Gmail-kontot.
- En OAuth-klient av typen **Web application** använder Cloudflare Workers exakta återkopplingsadress `/oauth/callback`.
- Cloudflare Worker har KV-bindningen `GMAIL_TOKENS` kopplad till namespace `MITIS_GMAIL_TOKENS`.
- Worker-konfigurationen innehåller `DASHBOARD_ORIGIN` och `ALLOWED_GMAIL` som vanliga variabler samt `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` och `SETUP_KEY` som hemligheter.
- OAuth-hemligheter och tokenvärden lagras i Cloudflare och dokumenteras inte i GitHub.
- Gmail-anslutningen är ännu inte slutförd. OAuth-startformuläret behöver verifieras efter publicering av den senaste Worker-koden, och dashboardens e-postindikator är ännu inte inkopplad.

## v1.11 – Korrigering av OAuth-startformuläret

- OAuth-startformuläret accepterar HTTPS POST-begäran utan att blockera den på grund av en avvikande eller ogenomskinlig Origin-header.
- Startnyckeln skickas fortsatt endast i POST-begärans body och visas inte i webbadressen.
- Kontroll av startnyckeln och formulärformatet finns kvar.

## v1.10 – Säker start av Gmail-anslutningen

- Startnyckeln skickas inte längre som URL-parameter.
- `GET /auth` visar ett lösenordsskyddat formulär och `POST /auth` skickar nyckeln i begärans body över HTTPS.
- Workern kontrollerar begärans ursprung och formulärformat innan OAuth-flödet startar.
- Startnyckeln visas inte i webbadressen och exponeras därmed inte i vanliga URL-loggar.

## v1.9 – Ändringsloggens kronologi

- Ändringsloggen visar den senaste versionen överst och äldre versioner i fallande ordning.
- Varje ny arbetsomgång får en egen versionspost när en tidigare funktion eller ett tidigare område åter blir föremål för ändringar.
- Ändringar grupperas efter sammanhang inom respektive version, utan att senare arbete förs in i en äldre versionspost.

## v1.8 – E-postintegration och Gmail-konto

- Gmail-kontot för MiTiS e-postintegration är `mitis.central@gmail.com`.
- Worker-koden och installationsanvisningarna använder den nya adressen vid kontokontrollen.
- Gmail är ännu inte anslutet och dashboardens e-postindikator är ännu inte inkopplad.

## v1.7 – CRM-sida

- En separat CRM-sida finns tillgänglig via **CRM** i dashboardens header.
- CRM-sidan innehåller kundkort, sökning, kontaktuppgifter, säljstatus, affärsvärde, nästa steg, uppföljning och samtalsnoteringar.
- Kunddata sparas lokalt i webbläsaren.
- Fält för intressen och födelsedag är frivilliga. Födelsedag kan sparas när kunden vill få en hälsning.
- Automatisk ifyllnad från säljsamtal är planerad men inte inkopplad.
- CRM-sidan sparar inte ljudfiler eller fullständiga samtalstranskript.
- Integritetsprincipen är att bara relevanta kunduppgifter noteras, att kunden informeras om behandlingen och att en människa granskar automatiska förslag innan de sparas. Automatisk samtalsfunktion ingår inte.
## v1.6 – Personlig arbetsyta

- Den personliga ytan är en lokal arbetsyta med översikt, anteckningar, bibliotek, mappar, uppladdade filer och en egen att göra-lista.
- Översikten visar antal filer, mappar och öppna uppgifter samt nyligen tillagda filer och öppna uppgifter.
- Biblioteket har stöd för mappar och uppladdning av filer.
- Filer kan hämtas och tas bort från biblioteket.
- Översikten visar bland annat antal filer, mappar och öppna uppgifter samt senast tillagda filer och öppna uppgifter.
- Anteckningar och filinnehåll krypteras lokalt i webbläsaren med lösenordsbaserad nyckelhärledning och AES-GCM.
- Den personliga ytan är lösenordsskyddad. Funktionen sparar inte lösenordet; ett glömt lösenord kan inte återskapas.
- Filerna lagras lokalt i webbläsarens filarkiv och har en storleksgräns på 25 MB per fil.
- Innehållet synkas inte automatiskt mellan enheter eller webbläsare.
- Funktionen använder den personliga ytans befintliga skydd och placerar inte filerna i en oskyddad lagringsyta.

## v1.5 – Organisationsschema

- Organisationsschemats nivåer ligger så att den översta nivån är i linje med plusknappen.
- Plusknappen ligger fristående uppe till höger.
- Formuläret för att lägga till en person visas ovanför schemat när det öppnas.
- Avståndet till plusknappen och formulärets placering ger ett tydligare gränssnitt.

## v1.4 – Widgetsystem och gränssnitt

- Nya widgets öppnas i ett kompakt, innehållsanpassat format. Bredden anpassas efter widgettypen och höjden efter innehållet.
- Widgetinnehåll, formulärutkast och ändringar autosparas så att innehållet bevaras när en widget stängs eller sidan lämnas.
- Stängda widgets kan öppnas igen från huvudmenyn. Innehåll och storlek bevaras.
- Chattfönstret ligger ovanpå widgets, även när användaren klickar på en widget.
- Avståndet mellan namn- och rollfälten i medarbetarformuläret och plusknappen är anpassat även för smala widgetlägen.
- Prenumerationswidgeten heter **Prenumerationer** i headern, widgetens titel och listan över stängda widgets.

## v1.3 – Medarbetarprofiler

- Leifs profil och utbildningsunderlag omfattar svensk bolagsrätt, lagtext, förarbeten och källunderbyggda slutsatser. Ice profil och utbildningsunderlag bygger vidare på hans befintliga egenskaper.
- Paolo har en stop-motion-inspirerad avatar med den svenske boxaren Paolo Roberto som visuell referens för dashboardens dietistprofil.
- Paolos profilbild och headerbild hör till profilen. Headerbilden visar en skrivbordsmiljö med lagbok, papper, penna och kaffefläck i stället för det tidigare pastatemat.
- Karaktärsbladen saknar ramar runt avatarerna.
- Profilformuläret visar namnet i rubriken i stället för i ett separat fält. Rollfältet ligger under avataren och övriga skrivfält ligger vertikalt.
- Profilens layout består av två tydliga kolumner: avatar och roll till vänster, skrivfält till höger.
- Profilernas startdata använder enhetliga deklarationer så att sidan laddas korrekt.

## v1.2 – E-posttjänst

- En separat Cloudflare Worker hanterar MiTiS e-postintegration.
- Tjänsten heter `mitis-email-service`.
- Worker-koden för Gmail OAuth 2.0 finns i `cloudflare/mitis-email-service/worker.js`.
- OAuth-flödet använder en säker återkopplingsadress, tillfällig state-kontroll och en förnyelsetoken som lagras i Cloudflare KV.
- Gmail-behörigheten begränsas till metadata. Tjänsten hämtar endast olästa meddelande-ID:n i inkorgen och returnerar ett begränsat antal för dashboardens bildindikator.
- Client Secret, startnyckel och förnyelsetoken hanteras som hemliga värden i Cloudflare och placeras inte i dashboardens HTML eller GitHub.
- Anslutningen kräver att Worker-koden publiceras och att OAuth-klient, KV-bindning och hemliga variabler konfigureras.
- Det tillåtna Gmail-kontot för anslutningen är `mitis.central@gmail.com`.
- Gmail är ännu inte anslutet och dashboardens e-postindikator är ännu inte inkopplad.

## v1.1 – Ändringslogg

- En svensk ändringslogg finns i projektets rotmapp.
- Ändringsloggen dokumenterar projektets versioner och funktionella förändringar.

## v1.0 – GitHub och publicering

- Dashboarden ligger i GitHub-repot `MiTiS-AB/company-dashboard`.
- Projektets filer och tillhörande resurser finns samlade i repot.
- En `index.html`-startsida öppnar dashboarden via projektets huvudadress.
- GitHub Pages publicerar projektet.
- Projektet versionshanteras och uppdateras via GitHub.

## v0.12 – 17 medarbetare som standard

- De 17 AI-medarbetarna utgör dashboardens standardteam.
- Medarbetarlistan sparas i webbläsarens lokala lagring så att den finns kvar när sidan laddas om.
- Ändringen genomfördes i commit `ab642f0a`.

## v0.11 – Säkrare dataimport

- Importen kan annars ersätta arbetsytan med en äldre standardlista med 12 medarbetare.
- En säkrare återställning körs vid uppstart.
- Importerad data läses från en tillfällig sparad nyckel innan den vanliga arbetsytan startar.
- Ändringen genomfördes i commit `bf95bfd4`.

## v0.10 – Säkerhetskopiering och återställning av dashboarddata

- Dashboardens sparade webbläsardata finns i en säkerhetskopia.
- Säkerhetskopian innehöll 17 AI-medarbetare.
- Profilerna för Ice, Leif, Mila, Paolo och Arnold innehöll redan mer utförlig information.
- Övriga medarbetare fanns med i listan, men flera profilfält var ännu tomma.
- Den sparade informationen finns i dashboarden.

## v0.9 – Widgetarnas beteende och datalagring

- Nya widgets öppnas i ett kompakt, innehållsanpassat format utan onödiga rullister. Startbredden anpassas efter widgettypen och höjden efter innehållet.
- Tidigare manuellt valda widgetstorlekar bevaras i stället för att återställas till standardstorlek.
- Widgetinnehåll, oskickade formulärutkast och ändringar autosparas lokalt, även när en widget stängs eller sidan lämnas.
- Huvudmenyn öppnar åter stängda widgets i stället för att enbart fokusera dem och bevarar dess innehåll och storlek.
- Chattfönstrets lagerordning justerades så att chatten öppnas ovanpå alla widgets och fortsätter ligga över dem även när användaren aktiverar en annan widget.
- Prenumerationswidgeten heter **Prenumerationer** i headern, widgetens titel och listan över stängda widgets.

## v0.8 – Medarbetarformulär och organisationsschema förfinades

- Namnet visas i karaktärsbladets rubrik i stället för i ett separat skrivfält.
- Rollfältet placerades under avataren.
- Profilens layout består av två tydliga kolumner: avatar och roll till vänster, skrivfält till höger.
- Profilformuläret har en stabil tvåkolumnslayout: avatar och roll till vänster, skrivfälten till höger.
- Formuläret saknar ett separat namnfält eftersom namnet redan visas i karaktärsbladets rubrik. Rollfältet ligger under avataren.
- Skrivfälten ligger vertikalt för att undvika överlappning.
- Paolos avatar ligger i linje med det första namnfältet.
- Avståndet mellan namn- och rollfälten i AI Team-formuläret och plusknappen är anpassat, även i smala widgetlägen.
- Organisationsschemats översta nivå ligger i linje med plusknappen.
- Plusknappen ligger fristående uppe till höger, 10 px från högerkanten, med motsvarande marginal som i AI Team.
- Formuläret för att lägga till en person visas ovanför schemat när det öppnas.

## v0.7 – Dashboardens visuella detaljer och medarbetarnas bildmaterial

- Individuella avatarer och headerbilder används för att ge karaktärsbladen en tydligare visuell identitet.
- Paolo fick en stop-motion-inspirerad avatar med den svenske boxaren Paolo Roberto som visuell referens för dietistprofilen.
- Paolos headerbild visar en skrivbordsmiljö med mahognybord, lagbok, papper, penna, kaffefläck och skrynklade papper.
- Paolos bild ligger i linje med det första namnfältet.
- Karaktärsbladen saknar ramar runt avatarerna.
- Arnold har en avatar och en gymrelaterad headerbild. Mila har också eget bildmaterial.
- Den personliga arbetsytan har en egen stop-motion-inspirerad kontorsmiljö.

## v0.6 – AI-utbildning och individuella karaktärsblad

- En separat **AI-utbildning**-widget samlar för att samla utbildningsmoment.
- De individuella karaktärsbladen innehåller fält för personlighet, beteende, utbildning, färdigheter, uppdrag, instruktioner och övriga anteckningar.
- Ice och Leif har utförliga profiler och utbildningsunderlag.
- Leifs inriktning omfattar svensk företagsjuridik, bolagsrätt, lagtext, förarbeten och källunderbyggda slutsatser.
- Ice profil och utbildningsunderlag utvecklades vidare utifrån hans befintliga egenskaper.
- Profilerna utgör en grund för att ge medarbetarna tydligare ansvarsområden och arbetssätt.

## v0.5 – AI Team och de 17 medarbetarna

- En särskild **AI Team**-widget samlar för att samla dashboardens AI-medarbetare.
- Teamet består av 17 namngivna medarbetare och individuella roller: Ice (Controller), Leif (Jurist), Mila (Sekreterare), Paolo (Dietist), Arnold (PT), Logan (Brand Manager), Stephen (Research), Victor (Säljchef), Katie (Journalist), Theo (Ekonomiassistent), John (IT-Säkerhet), Anders (Drill Sergeant), Vila (Sömncoach), Magnus (GM), Julia (Projektledare), Göran (Redovisningsekonom) och Björn (Google Analytiker).
- Medarbetarna har individuella poster i teamet med namn, roll och aktiv/inaktiv status.
- Ett formulär gör det möjligt att lägga till medarbetare.
- Medarbetarlistan utgör grunden för de individuella karaktärsbladen och den fortsatta utbildningen av teamet.

## v0.4 – Planerings- och informationswidgets

- Dashboardens verktygsutbud omfattar flera fristående widgets.
- **Kalender** fungerar som planeringsyta.
- **Nyheter** samlar länkar och nyhetskällor i kategorier.
- **Säljsamtal** fungerar som stöd för försäljningsarbetet.
- **Prenumerationer** registrerar tjänster, perioder och kostnader.
- **PT** hanterar träningsplaner, pass och variationer.
- **Mötesinspelare** finns som en separat funktion i planeringsgruppen.
- Widgetarna nås via dashboardens header och kan öppnas var för sig på arbetsytan.

## v0.3 – Grundläggande widgets och arbetsflöden

- De centrala arbetsytorna finns som separata widgets i dashboarden.
- **Att göra** ger en enkel lista för uppgifter.
- **Anteckningar** ger en yta för löpande text och noteringar.
- **Projekt** samlar uppgifter, ansvarig person och status.
- **Organisationsschema** visar personer och roller i en hierarkisk struktur.
- Widgetarna har gemensamma grundelement: rubrikrad, innehållsyta, kontroller och möjlighet att flytta och ändra storlek.
- Formulär och listor använder samma färger, knappar, fält, ramar och mellanrum som övriga dashboarden.

## v0.2 – Dashboardens grundstruktur och navigering

- Dashboarden är en fristående HTML-baserad arbetsyta.
- En fast, horisontell header visar med MiTiS-varumärket och navigering till dashboardens funktioner.
- Arbetsytan är en fri yta där separata fönster kan öppnas, flyttas och placeras oberoende av varandra.
- Funktionerna är organiserade i grupper för arbetsyta, AI-team, planering och verktyg.
- Headern fungerar som gemensam ingång till widgets och externa verktyg.
- Gränssnittet har responsiv anpassning så att navigering och arbetsyta kan användas även på mindre skärmar.

## v0.1 – Dashboardens visuella grunddesign

- Dashboarden har en mörk, sammanhållen visuell identitet.
- Färgtemat utgår från mörk blågrå bakgrund (`#18272e`), mörka paneler (`#21373f` och `#294650`) och en dämpad blågrön accentfärg (`#85b7c5`).
- Textfärger, dämpad text, kantlinjer och skuggor är anpassade till mörkerläget för tydlig kontrast utan ett hårt eller ljust gränssnitt.
- Paneler och widgets har rundade hörn, diskreta ramar, transparenta ytor och skuggor som skiljer innehållet från arbetsytan.
- Arbetsytan har en diskret prickad bakgrund och en mjuk radial toning upptill.
- Systemtypsnitt, återhållsam typografi och konsekventa mellanrum ger för att hålla gränssnittet kompakt och lättöverskådligt.

## v1.29 – Återställd öppning av personlig yta
- Korrigerade ett JavaScript-fel efter att rubrikraden togs bort i helskärmskontoret. Öppningsfunktionen försökte fortfarande uppdatera ett borttaget rubrikelement, vilket stoppade öppningen.
- Personliga ytor kan nu öppnas utan att den borttagna rubriken behöver finnas. Ingen ändring av Niclas kontor eller mobilens utformning.

## v1.30 – Personligt bibliotek och bokhantering

- Arkivets rubrik förtydligar kopplingen till bokhyllans undre skåp.
- Böcker i både bokhyllan och arkivet kan markeras för samtidig radering.
- Radering använder en bekräftelsevy inne i bokfönstret i stället för webbläsarens standarddialog.
- Radering uppdaterar boklistorna direkt och sparar ändringen utan sidomladdning.
- Bokhyllan i det personliga kontoret har flyttats upp från golvlinjen och hover-/sväveffekten har tagits bort.

## v1.31 – Bekvämare återöppning av personlig yta

- Den personliga ytan kan automatiskt låsas upp igen efter omladdning i samma webbläsarflik.
- Lösenordet hålls endast i flikens `sessionStorage` och används för att återskapa den befintliga krypteringsnyckeln.
- Sessionsuppgiften rensas när användaren lämnar den personliga ytan via lås-/stängknappen.
- Lösenordet sparas inte i `localStorage` eller i den krypterade arbetsytans innehåll.
- Bekvämligheten innebär en säkerhetsavvägning: skript som körs på samma webbplatsorigin kan komma åt sessionsuppgiften under flikens livstid.

## v1.32 – Stabilare sessionsåterställning och bokhyllans placering

- Sessionsåterställningen dekrypterar nu arbetsytan direkt vid sidstart i stället för att simulera en formulärinskickning.
- Om sessionsuppgiften saknas eller inte kan verifieras visas lösenordsinloggningen i stället för att lämna arbetsytan i ett felaktigt läge.
- Bokhyllan har flyttats upp på väggen visuellt med en fast placering på desktop.
- Hover- och fokusanimationer som flyttade bokhyllan har neutraliserats.

## v1.33 – Korrigerad kontorsbakgrund och bokhylla

- Kontorsbildens hela bildyta visas igen med `object-fit: fill`, så golvet inte beskärs bort.
- Bokhyllan står nu med nederkanten mot golvlinjen och är placerad högre i bildens vägg-/golvkomposition genom justerad storlek, inte genom att lyftas från golvet.
- Korrigerande CSS har flyttats in i dokumentets `<head>` i stället för att ligga efter den avslutande HTML-taggen.
- Sessionsåterställning körs även vid `pageshow` och skyddas mot dubbla upplåsningar.

## v1.34 – Stabil upplåsning och bokhylla mot vägglisten

- Den personliga arbetsytans upplåsningsnyckel sparas som en icke-exporterbar CryptoKey i IndexedDB och återanvänds efter omladdning.
- Nyckeln skrivs färdigt innan upplåsningen betraktas som klar; tidigare lösenordsbaserad sessionsåterställning finns kvar som reserv.
- Nyckeln raderas när användaren aktivt låser och lämnar arbetsytan.
- Bokhyllans nederkant placeras mot den horisontella vägglisten i kontorsbilden (cirka 67,3 % från bildens överkant).
- Bokhyllans tidigare vita hover-glöd återställd utan att hyllan flyttas vid hovring.

## v1.41 – Kompaktare brödtextfält i bokredigeraren

- Brödtextfältet har minskats till en fast höjd på 64 px och fått intern rullning.
- Ändringen hindrar fältet från att växa och ta plats från bokredigerarens knappar.
- Mellanrummen i formuläret har minskats och knappområdet hålls synligt längst ned.

## v1.42 – Rensad layout i bokredigeraren

- Tog bort den mörka bakgrundsremsan bakom knappen Skapa bok.
- Minskar brödtextfältet ytterligare till 56 px med intern rullning.
- Lade till vänstermarginal och synlig overflow runt färgvalen så den första färgcirkeln och dess markeringsring inte kapas.
- Knappfältet ligger nu i formulärets normala flöde utan sticky bakgrundsremsa.

## v1.43 – Bättre balans mellan brödtext och knappar

- Brödtextfältet har ökats från 56 till 104 px.
- Bokformulärets innehåll har fått ett eget rullområde.
- Skapa-/spara-knappen och övriga åtgärdsknappar ligger nu utanför rullområdet och ska alltid vara synliga.
- Färgvalen har kvar extra marginal så markeringsringen inte kapas.

## v1.44 – Plusknapp för att skapa ny bok

- Lade till en tydlig plusknapp bredvid rubriken ”Böcker i hyllan”.
- Plusknappen öppnar ett tomt bokformulär även när en befintlig bok är vald för redigering.
- Befintlig maxgräns på 12 aktiva böcker gäller fortfarande.

## v1.45 – Större brödtextyta med skapa/spara direkt under

- Flyttade knappen Skapa bok/Spara ändringar direkt under brödtextfältet.
- Ökade brödtextfältet till responsiv höjd på 240–420 px, med möjlighet att ändra storlek.
- Övriga åtgärder för radera och arkivera ligger kvar i formulärets nedre knappområde.
