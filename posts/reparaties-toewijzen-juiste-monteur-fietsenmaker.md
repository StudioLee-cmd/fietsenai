---
title: "Reparaties toewijzen aan de juiste monteur als fietsenmaker"
slug: reparaties-toewijzen-juiste-monteur-fietsenmaker
date: "2026-07-20"
excerpt: "Reparaties toewijzen aan de juiste monteur: een vaardighedenmatrix, labels op de werkbon en een planbord dat klussen verdeelt op kennis en drukte."
image: "/images/blog/reparaties-toewijzen-juiste-monteur-fietsenmaker.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Werkbon", "Planning", "Workflow"]
cluster: "automatisering"
updated: "2026-12-28"
---

Het is maandagochtend. Je kijkt naar de rij fietsen, kent je mensen en verdeelt de reparaties over je monteurs. Tot de e-bike met een motorfout bij de leerling belandt, de ervaren monteur een middag binnenbanden plakt en de klant met de racefiets voor de derde keer belt wanneer hij klaar is. Dan blijkt dat toewijzen op gevoel werkt zolang jij zelf in de werkplaats staat en alles in je hoofd hebt.

In een werkplaats met 2 tot 4 monteurs kun je die verdeling vastleggen in een paar eenvoudige regels: wie kan wat, welke soort klus is het, en hoe vol zit iedereen al. Als die regels op papier staan, kun je met je leverancier testen welke in software uitvoerbaar zijn. Dat is waar het automatiseren van de montage en de reparaties begint: niet bij een robot, maar bij een werkbon die vanaf de intake zegt wat voor klus het is. Hoe die opvolging verder loopt, van intake tot klaarmelding, zie je bij [workflow automatisering voor fietsenmakers](/automatisering).

**In het kort:**

- Maak een vaardighedenmatrix: per monteur per soort klus een niveau van 0 tot 3. Dat kost 1 avond en scheelt elke dag discussie.
- Label elke werkbon bij de intake met 1 soort klus en een geschatte tijd, zodat de verdeling niet pas aan de standaard gebeurt.
- Verdeel op 2 dingen tegelijk: wie de klus kan en wie nog ruimte heeft vandaag.
- Houd 1 vast blok per dag vrij voor spoed en uitloop, zodat een lekke band de planning niet omgooit.
- Leg per fiets vast wie er eerder aan werkte. Een terugkomer gaat bij voorkeur naar dezelfde monteur.

## Waarom toewijzen op gevoel misgaat

Toewijzen op gevoel werkt in een werkplaats met 1 monteur en een eigenaar die alles ziet. Zodra er 2 of 3 mensen sleutelen, iemand parttime werkt of jij zelf vaker aan de balie staat, schuift het. Drie dingen gaan dan steeds mis.

1. **De specialist doet routinewerk.** Je monteur die als enige e-bike-systemen uitleest, staat een ochtend banden te wisselen omdat die klussen bovenop de stapel lagen.
2. **De nieuwe monteur krijgt te zwaar werk.** Een klus die er eenvoudig uitzag, blijkt een hydraulische rem met lucht in het systeem. Halverwege moet iemand anders het overnemen.
3. **Niemand weet hoe vol de dag van een collega is.** De een heeft 6 klussen, de ander 2, en dat zie je pas om 15.00 uur.

### Voorbeeld: de maandagochtend

Stel: op maandag staan er 14 fietsen klaar. Er zijn 6 gewone beurten, 3 e-bikes met een foutmelding, 2 racefietsen voor afstellen, 2 lekke banden en 1 nieuwe fiets die gemonteerd moet worden. Je hebt 3 monteurs: Sanne doet e-bikes, Joost doet alles behalve elektronica, en Daan is net begonnen. Zonder regels pakt ieder de eerste fiets van de rij. Met regels gaan de 3 e-bikes naar Sanne, de racefietsen en de montage naar Joost, en krijgt Daan de beurten en banden die hij op niveau 1 beheerst, met een extra check door Joost. Zo blijft de diagnose bij de bevoegde monteur.

## Een vaardighedenmatrix voor je team

De basis van elke verdeling is een overzicht van wie wat kan. Dat hoeft geen HR-document te zijn. Een tabel met soorten klussen en per monteur een niveau is genoeg.

### Welke soorten klussen je onderscheidt

Houd het bij 6 tot 8 soorten. Meer maakt de matrix onleesbaar, minder maakt hem nutteloos. Een indeling die voor de meeste werkplaatsen werkt:

| Soort klus | Voorbeeld | Minimaal niveau |
|---|---|---|
| Band en binnenband | Lekke band, nieuwe band | 1 |
| Standaard beurt | Remmen, ketting, licht | 1 |
| Versnelling en naaf | Afstellen, naaf openen | 2 |
| Hydraulische remmen | Ontluchten, nieuwe leiding | 2 |
| E-bike diagnose | Foutcode, accu, sensor | 2 |
| Montage nieuwe fiets | Uitpakken, afstellen | 2 |
| Wielen | Spaken, wiel richten | 2 |

### Niveaus die iedereen begrijpt

Gebruik 4 niveaus en spreek af wat ze betekenen. Niveau 1: doet de eenvoudige varianten zelfstandig. Niveau 2: doet de klus volledig zelfstandig en controleert anderen. Niveau 3: is de persoon bij wie de rest met vragen terechtkomt. Zet per monteur bij elke soort klus een 0, 1, 2 of 3. Een 0 betekent: deze klus niet alleen.

### Leerlingen en nieuwe monteurs

Een nieuwe monteur begint met veel nullen en enen. Dat is precies waar de matrix voor dient: je ziet welke klussen iemand al alleen kan doen en waar de volgende stap ligt. Spreek elke 3 maanden af welke soort klus iemand erbij leert. Wie bij hydraulische remmen op 0 staat, doet de komende maand 4 keer mee met een collega en gaat daarna naar 1.

## De intake bepaalt de toewijzing

De verdeling begint niet aan de montagestandaard maar aan de balie of in het eerste bericht. Hoe beter de klacht bij binnenkomst is beschreven, hoe minder vaak een fiets bij de verkeerde monteur terechtkomt.

### Vijf vragen aan de balie

1. Wat merk je precies: geluid, foutcode, iets wat niet schakelt of iets wat niet remt?
2. Is het een e-bike, en zo ja: welk systeem en welke melding staat er op het display?
3. Wanneer begon het, en is er onlangs iets aan de fiets gedaan?
4. Moet de fiets vandaag of morgen terug, of is er geen haast?
5. Is deze fiets eerder bij ons geweest?

Vraag 2 en 5 zijn voor de toewijzing het belangrijkst. Plan een e-bike-foutcode bij een monteur met minstens niveau 2 voor diagnose. Bij een terugkerend probleem bekijk je eerst de oude werkbon.

### Online en 's avonds: laat de chatbot de vragen stellen

Veel aanvragen komen binnen buiten openingstijden, via je site of WhatsApp. Een [ai chatbot voor fietsenmakers](/chatbot) kan dezelfde 5 vragen stellen voordat de klant een tijd kiest. Denk aan een klant die om 21.30 uur schrijft dat de e-bike ‘Error 503’ geeft. De chatbot vraagt naar het merk van het systeem en de melding op het display. De volgende ochtend ligt er een aanvraag met een label e-bike diagnose, in plaats van een vaag bericht dat je eerst moet terugbellen.

## Labels op de werkbon

Als de intake klopt, zet je er een label op. Elke werkbon krijgt 3 velden die de toewijzing sturen:

1. **Soort klus**, uit dezelfde lijst als in je matrix.
2. **Geschatte tijd**, in blokken van 15 minuten.
3. **Gewenste klaar-datum**, zoals met de klant afgesproken.

Met die 3 velden kan iedereen in de werkplaats, en ook een systeem, zien waar de bon heen moet en wanneer. Werk je nog met papieren bonnen, dan is dit vaak het moment om over te stappen. Op papier kun je labels wel schrijven, maar niet sorteren of tellen. Hoe je die overstap in 30 dagen maakt, lees je bij [werkbonnen van papier naar digitaal](/blog/werkbon-administratie-fietswerkplaats-papier-naar-digitaal).

### Voorbeeld: drie bonnen met labels

Neem 3 bonnen van een dinsdag. Bon 1: standaard beurt, 60 minuten, klaar donderdag. Bon 2: e-bike diagnose, 45 minuten, klaar morgen. Bon 3: band en binnenband, 15 minuten, klant wacht. Zonder labels zie je 3 fietsen. Met labels zie je meteen dat bon 3 nu moet, bon 2 naar je e-bike-specialist gaat en bon 1 tot woensdag kan wachten.

## Van labels naar een planbord

Een label zegt wat voor klus het is. Een planbord zegt wie het vandaag doet. Zet per monteur een kolom en per dag het aantal beschikbare uren. Een monteur die 8 uur werkt, heeft bijvoorbeeld 6,5 uur voor klussen, de rest gaat op aan pauze, klantcontact en opruimen.

### De verdeelregel in 3 stappen

1. Filter op wie de soort klus minstens op het niveau uit de tabel heeft.
2. Kies uit die groep wie vandaag de meeste uren vrij heeft.
3. Is het een terugkomer, kies dan de monteur van de vorige keer als die ruimte heeft.

Volg die regel op het bord en test hem in software. Een fiets die op een besteld onderdeel wacht, bezet ruimte in je werkplaats, niet de tijd van een monteur. Laat bij gewone klussen het volgende vrije teamlid in de juiste categorie de bon pakken. Hoe zo'n bord eruitziet en hoe je het op een scherm in de werkplaats zet, lees je bij [een digitaal planbord voor je fietswerkplaats](/blog/digitaal-planbord-fietswerkplaats).

### Rekenvoorbeeld: drie monteurs, achttien klussen

Rekenvoorbeeld voor een werkplaats met 3 monteurs die elk 6,5 uur klustijd hebben, samen 19,5 uur. Op woensdag staan er 18 klussen voor in totaal 17 uur. Daarvan zijn 4 e-bike diagnoses van 45 minuten, samen 3 uur, die alleen Sanne kan doen. Sanne krijgt die 4 plus 2 standaard beurten van 1 uur, samen 5 uur, en houdt 1,5 uur over voor spoed. Joost en Daan verdelen de overige 12 klussen van samen 12 uur. Dan is er aan het eind van de dag nog 2,5 uur ruimte voor de klant die om 14.00 uur binnenloopt met een lekke band. Zonder die rekensom zie je pas om 16.00 uur dat Sanne nog 2 e-bikes heeft liggen.

## Wat je bij montage en reparaties kunt automatiseren

Automatiseren betekent hier niet dat een computer gaat sleutelen. Het betekent dat het papierwerk rond de klus vanzelf gaat: de bon komt binnen met een label, wordt voorgesteld aan de juiste monteur, en de klant krijgt bericht zodra de status verandert.

### Regels die een systeem kan volgen

- Een aanvraag met een foutcode of het woord ‘accu’ krijgt het label e-bike diagnose.
- Een nieuwe fiets uit de verkoop krijgt het label montage en een klaar-datum 2 werkdagen voor de afleverdatum.
- Een bon die langer dan 1 dag op ‘wacht op onderdeel’ staat, gaat terug naar de bak en de klant krijgt een bericht.
- Een klaar gemelde bon stuurt de klant een bericht dat de fiets opgehaald kan worden.

Spreek met je leverancier af welke regels een aangepaste workflow kan volgen. Controleer met proefbonnen of een statuswijziging ook het juiste klantbericht oplevert.

### Montage van nieuwe fietsen als eigen stroom

In het voorjaar komt er naast de reparaties een tweede stroom binnen: nieuwe fietsen die uitgepakt, gemonteerd en afgesteld moeten worden voor de klant ze ophaalt. Laat die stroom niet door de reparaties heen lopen. Geef elke verkochte fiets bij de verkoop al een montagebon met de afleverdatum, en zet die bon 2 werkdagen eerder op het planbord bij een monteur met niveau 2 op montage. Vraag je leverancier of dit als regel in jouw inrichting kan.

Stel: je verkoopt in maart 12 fietsen met een aflevering in dezelfde week. Met montage van 75 minuten per fiets is dat 15 uur werk. Zie je dat 1 week vooraf, dan verdeel je de 15 uur over 2 monteurs en 2 dagen, zodat de reparaties gewoon doorlopen. Zie je het pas op de dag zelf, dan schuiven er beurten door naar de week erna.

### Wat de monteur zelf beslist

Een systeem stelt voor, de werkplaats beslist. Spreek af dat een monteur een voorgestelde klus mag teruggeven met 1 zin uitleg, bijvoorbeeld ‘motor maakt geluid, eerst naar Sanne’. Die zinnen lees je aan het eind van de week terug. Komen er 3 keer dezelfde terug, dan klopt je label of je matrix niet en pas je hem aan.

## Notities en historie per fiets

Toewijzen wordt beter naarmate je meer weet over de fiets. Wie werkte er vorige keer aan, wat werd er vervangen, en wat zei de klant? Die informatie hoort niet in het hoofd van 1 monteur maar aan de fiets in je klantbestand. Vraag bij een [crm voor fietsenmakers](/crm) hoe je de eerdere werkbonnen en notities van iedere fiets terugvindt. Laat elke monteur een notitie toevoegen met naam en datum, zodat niemand de notitie van een collega overschrijft.

### Voorbeeld: de terugkomer

Stel: een klant komt na 3 weken terug omdat de achterderailleur weer overslaat. In de historie staat dat Joost toen de kabel verving en noteerde ‘pad licht verbogen, klant geadviseerd’. De bon gaat direct naar Joost, die meteen weet waar te kijken. Daan had eerst opnieuw kabel en afstelling gecontroleerd en was een half uur verder geweest voor hetzelfde inzicht. Daarom vraagt de balie bij elke terugkomer naar de eerdere bon, en laat de baliemedewerker de naam van de vorige monteur erbij noteren wanneer die in het klantoverzicht staat.

## Spoed en uitloop opvangen

Geen planning houdt een hele dag stand. Er komt altijd een lekke band van iemand die naar het werk moet, of een klus die 2 keer zo lang duurt als geschat. Plan daarom per dag 1 blok vrij, bijvoorbeeld 1 uur per monteur of 2 uur bij de monteur met de breedste matrix. Spoed gaat naar dat blok, niet naar wie toevallig het dichtst bij de deur staat.

Label een aanvraag daarom al bij de intake als spoed of standaard, dan weet de werkplaats meteen welke fiets naar het vrije blok gaat.

## Meten of de verdeling klopt

Na 4 weken met labels en een verdeelregel wil je weten of het beter loopt. Kijk elke vrijdag naar 3 cijfers:

1. **Aantal doorgeschoven bonnen.** Hoe vaak ging een klus halverwege naar een andere monteur?
2. **Verschil tussen geschatte en echte tijd per soort klus.** Zit je bij e-bike diagnoses structureel 20 minuten te laag, pas dan je standaardtijd aan.
3. **Uren per monteur.** Heeft 1 monteur elke dag 2 uur meer dan de rest, dan staan de anderen te laag in de matrix of krijgen ze te weinig kans om te leren.

## Veelgestelde vragen

### Moet ik software hebben om reparaties toe te wijzen?

Een whiteboard met kolommen per monteur is een begin. Met 3 monteurs of wanneer je zelf regelmatig buiten de werkplaats bent, kan het helpen de werkverdeling ook digitaal te lezen. Probeer eerst één week dezelfde labels op het bord.

### Wat als mijn monteurs het niet eens zijn met hun niveau?

Laat monteurs hun niveau zelf aangeven. Laat bij twijfel de monteur een proefklus uitvoeren naast een collega op niveau 2. Spreek samen af welke controle nodig was en pas dan de matrix aan.

### Hoe ga ik om met de montage van nieuwe fietsen in het voorjaar?

Behandel montage als eigen soort klus met een eigen klaar-datum, gekoppeld aan de afleverdatum. Zo verdringt een stapel nieuwe fietsen de reparaties niet, en zie je vooraf of je een dag extra montage moet inplannen.

### Krijgt dezelfde monteur dan altijd het saaie werk?

Alleen als je verdeelregel dat toelaat. Houd in je matrix bij wie wat wil leren, en plan oefenklussen van het volgende niveau onder toezicht van een bevoegde collega.

### Wat doe ik als mijn e-bike-specialist ziek is?

Dan zie je in je matrix wie nog meer op het minimale niveau voor e-bike-diagnose staat. Staat er niemand, dan weet je ook dat: bel de klanten met een e-bike-bon dezelfde ochtend en geef een nieuwe datum. Zet het opleiden van een tweede persoon op dit soort klus dan bovenaan je lijst.

## Zo begin je morgen

1. **Avond 1:** maak je matrix met 6 tot 8 soorten klussen en vul hem met je team in.
2. **Dag 1:** voeg op elke nieuwe werkbon het label soort klus en een geschatte tijd toe.
3. **Week 1:** verdeel elke ochtend met de regel in 3 stappen en houd 1 vrij blok per dag aan.
4. **Week 4:** bekijk je 3 cijfers en pas matrix en standaardtijden aan.

Jij repareert, wij regelen de rest. Komen klanten via je website binnen met een klusvraag? Wil je weten hoe die site ervoor staat, vraag dan een [gratis ai scan voor fietsenmakers](/gratis-scan) aan.
