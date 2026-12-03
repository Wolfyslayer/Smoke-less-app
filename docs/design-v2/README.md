# Smoke Less V2 · visuellt förslag

Underlag för godkännande före implementation i PR #184. Bilderna är statiska
Android-mockuper med exempeldata. Profilsidans godkända struktur ingår som
oförändrad referens för gruppering, navigering och kontoidentitet.

[Designkraven](../PROFILE_SETTINGS_REDESIGN.md) ·
[Publicerad webbplats](https://wolfyslayer.online/smoke-less/) ·
[Webbplatsens PR #59](https://github.com/Wolfyslayer/Smoke-less-website/pull/59)

## Hem

Framstegscirkeln ligger i samma rad som dagens värden eller avstämningsstatus
så att kortet blir lägre. I nedtrappning visar cirkeln hur många som är kvar.
Bredvid den visas registrerade cigaretter och dagens mål. I Sluta helt
visar cirkeln faktiskt antal, medan avstämningsstatus och knappen ligger
bredvid den. Samma layout visas automatiskt när en nedtrappningsplan
når noll som dagsmål. Planens valda metod behålls och en rökfri dag kräver
fortfarande en aktiv avstämning. Vid stor text eller på smala skärmar får innehållet
brytas till två rader. Registrera, SOS och tillämplig avstämning ligger
före de valfria översiktskorten.

<img src="home-reduce.png" alt="Hem i nedtrappningsläge med progresscirkel och två översiktskort" width="376">
<img src="home-quit-light.png" alt="Ljust Hem i Sluta helt med noll registrerade och knapp för rökfri avstämning" width="376">

## Plan

Dagens riktvärde och eventuellt valt stoppdatum har en gemensam yta. Nästa
delmål får en separat rad och kommande mål visas i tidsordning. Innehållet i
förklaringar och datumregler ligger i expanderbara detaljer. Siffrorna
beskriver planmål. Avstämningar fortsätter att spegla faktiska registreringar.

<img src="plan.png" alt="Plan med dagens mål, nästa delmål och kommande mål i tidsordning" width="376">

## Registrera

Rökfri avstämning har primärknappen i Sluta helt. Om cigaretter faktiskt har
registrerats visas den verkliga statusen. En bekräftad avstämning erbjuder
ångring. I nedtrappning är cigarettregistrering primär. SOS och full historik
är tillgängliga från båda lägena. Tomtillståndet visar varför listan är tom.

<img src="register-quit.png" alt="Registrera i Sluta helt med rökfri avstämning som primär handling" width="376">
<img src="register-reduce.png" alt="Registrera i nedtrappning med cigarettregistrering och dagens historik" width="376">

## Statistik

Periodvalen ligger först, därefter nyckeltal och diagram. Ekonomi, hälsa och
historik har tydliga ingångar. Befintliga statistiksektioner och beräkningar
finns inom dessa ytor. Diagrammet ska visa skala och värden tillgängligt.
En tom period får en tydlig tomtext. Noll registreringar och en bekräftad
rökfri dag har egen status.

<img src="stats.png" alt="Statistik med fyra periodfilter, två nyckeltal, veckodiagram och detaljingångar" width="376">

## Anpassa startsidan

En egensida har en förhandsvisning som uppdateras av utkastet, uppdelat i
kort och sektioner. Varje valfri rad visar synlighet, flytt upp/ned och storlek
när flera bredder stöds. Flyttkontroller får individuella skärmläsaretiketter.
Fast innehåll visas separat och saknar döljkontroll. Helbredd används när
halvbredd skulle klippa text eller instruktioner.

Spara gör en serialiserad skrivning för den identitet som öppnade utkastet.
Avbryt återställer den sparade layouten. Återställ laddar standardlayouten i
utkastet efter bekräftelse. Tillbaka varnar om osparade ändringar och ett
kontobyte stänger utkastet.

Den befintliga versionen sparar en ordnad lista med stabila kort-ID:n i
enhetens gäst- eller kontospecifika lagring. Förslaget är att läsa den gamla
listan vid första V2-läsningen, bevara ordning och synlighet för kända valfria
kort och flytta framstegscirkeln till den fasta delen. Den nya layouten sparas
med egen version. Ingen molnmigrering behövs för layoutpreferensen.

<img src="editor.png" alt="Layoutredigerare med utkast, fasta delar, synlighetskontroller och flytt upp eller ned" width="376">

## Native designriktning och kontroll

Gradientsättning, 18 dp kortytor, mintfärgade ikonplattor, horisontella
informationsrader och outline-knappar hämtar sin form från webbens
`smoke-hero-v2`, `smoke-features-v2`, `smoke-link-card` och
`smoke-page-heading`. Primärtext, hjälptext, kant och fokus använder appens
semantiska färger. Förslaget implementeras med återanvändbara React
Native-komponenter, befintliga ikoner och 48 dp tryckytor. Systemtemat
fortsätter välja mellan de två befintliga paletterna.

V2 **0/9 accepterade**. Kod, preferenslagring och publicerad webbplats är
inventerade. Android-förebilder för denna iteration saknas i den tillgängliga
miljön. De ska tas på den befintliga versionen före skärmändringarna och
jämföras med motsvarande efterbilder, med samma tema, skärmstorlek och
exempeldata. Förslagen väntar på ägarens visuella godkännande. Ingen
appimplementation eller publicering ingår i detta underlag.
