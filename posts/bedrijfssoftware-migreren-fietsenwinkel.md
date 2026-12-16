---
title: "Bedrijfssoftware migreren als fietsenwinkel: 3 valkuilen"
slug: bedrijfssoftware-migreren-fietsenwinkel
date: "2026-07-06"
excerpt: "Overstappen naar nieuwe fietswerkplaats software? Welke 3 datasets mee moeten, de 3 valkuilen bij de migratie en een planning van 6 weken."
image: "/images/blog/bedrijfssoftware-migreren-fietsenwinkel.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Software", "Werkbon", "Voorraad"]
cluster: "automatisering"
updated: "2026-12-16"
---

Vraag drie systemen in je winkel hoeveel 28 inch binnenbanden er liggen en je krijgt drie antwoorden. De kassa zegt 12, de Excel van de werkplaats zegt 9 en in de ordner met werkbonnen staat nog een reparatie waar er 2 voor gereserveerd zijn. Op zo'n avond besluiten de meeste fietsenmakers dat er één pakket moet komen dat kassa, werkplaats en voorraad samen bijhoudt.

Dan komt de vraag waar het om draait: hoe krijg je jaren aan klanten, reparaties en voorraad heelhuids in je nieuwe fietswerkplaats software? Bij een fietsenwinkel verhuizen 3 datasets tegelijk. Wie er 1 vergeet, staat in september aan de balie uit te leggen waarom de servicegeschiedenis van een e-bike weg is. Wil je dat het nieuwe systeem daarna ook werk uit handen neemt, kijk dan hoe [workflow automatisering voor fietsenmakers](/automatisering) en een [crm voor fietsenmakers](/crm) samen het ene systeem vormen waar klant, fiets en werkbon bij elkaar staan.

**In het kort:**

- Er verhuizen 3 datasets: klanten met de historie per fiets, de werkplaatsagenda met werkbonnen en je voorraad met het artikelbestand.
- Valkuil 1: alleen de kassa-omzet exporteren en de reparatieregels per fiets vergeten.
- Stap niet over tussen maart en juni. Plan de migratie tussen oktober en februari en reken op 4 tot 6 weken.
- Een proefimport van 50 artikelen en 10 klanten laat zien of prijzen, btw en voorraad goed overkomen.
- Houd je oude pakket op alleen-lezen tot alle exports binnen zijn, en sluit met je nieuwe leverancier een verwerkersovereenkomst.

## De drie datasets die mee moeten

![De drie datasets die mee moeten](/images/blog/bedrijfssoftware-migreren-fietsenwinkel-2.jpg)

Een softwarewissel wordt overzichtelijk zodra je hem opknipt in de 3 soorten data die je winkel draaiend houden. Elke dataset heeft een eigen moment in de planning.

### 1. Klanten en de historie per fiets

Hier zit je omzet van volgend jaar. Niet alleen naam, telefoonnummer en e-mailadres, maar vooral: welke fiets rijdt deze klant, wat is het framenummer, wanneer was de laatste beurt en welke onderdelen zijn toen vervangen. Bij een e-bike komen daar de serienummers van accu en motor bij. Een gezin met 4 fietsen hoort 1 klantkaart te hebben met 4 fietsen eraan. Exporteer dus niet alleen je klantenlijst, maar ook de reparatiehistorie die eraan vastzit. Anders begin je met een adresboek in plaats van een klantenbestand.

### 2. De werkplaatsagenda en werkbonnen

Openstaande reparaties, geplande beurten, gereserveerde onderdelen en aanbetalingen. Deze dataset is klein maar verandert elke dag, daarom zet je hem als laatste over, 1 of 2 dagen voor de overstap. Werk je nog met papieren bonnen, dan is dit het moment om je [werkbonnen van papier naar digitaal](/blog/werkbon-administratie-fietswerkplaats-papier-naar-digitaal) te brengen. Zo begin je als fietsenmaker in je nieuwe reparatie software niet met twee soorten bonnen naast elkaar.

### 3. Voorraad en artikelbestand

Banden, kettingen, cassettes, remblokken en accessoires: je artikelbestand is het grootste bestand en vaak het rommeligste. Leveranciers wisselden, artikelnummers veranderden en ergens staan 3 regels voor dezelfde binnenband. Deze 6 velden heb je minimaal nodig: artikelnummer of EAN, omschrijving, inkoopprijs, verkoopprijs, btw-tarief en de getelde voorraad. Vraag je nieuwe leverancier om het importsjabloon voordat je exporteert, dan weet je welke kolommen je moet aanleveren.

Per dataset ziet de verdeling er zo uit:

| Dataset | Neem mee | Archief volstaat |
|---|---|---|
| Klanten | Contact, fietsen, framenummer | Oude mailinglijsten |
| Werkbonnen | Open bonnen, historie | Verlopen prijsopgaven |
| Voorraad | Getelde stand, prijs, btw | 2 jaar niet verkocht |
| Financieel | Open facturen | Omzet en grootboek |

## Valkuil 1: je exporteert alleen de kassa-omzet

De kassa is het zichtbaarste systeem, dus daar begint bijna iedereen. Maar omzetcijfers zijn het minst waardevol om over te zetten: ze staan ook in je boekhouding. Voor je basisgegevens, zoals grootboek, in- en verkoopadministratie en voorraadadministratie, geldt een [bewaarplicht van 7 jaar](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/ondernemen/administratie/hoelang-moet-u-gegevens-bewaren). Volgens [Ondernemersplein](https://ondernemersplein.overheid.nl/wetten-en-regels/administratie-bijhouden-en-bewaren/) geldt die plicht ook voor computerprogramma's en bestanden: ze moeten bij een controle bruikbaar zijn. Dat dek je af met een archiefexport als PDF en CSV die je ook zonder het oude pakket kunt openen. Laat je boekhouder bevestigen dat die export bij een controle volstaat, en spreek af wie het archief bewaart. Wat je na het opzeggen niet meer terugkrijgt, is de servicegeschiedenis per klant en per fiets.

### Vraag deze 4 exports op zolang je account actief is

1. Klantkaarten met alle fietsen en framenummers.
2. Reparatieregels per werkbon: datum, arbeid en onderdelen.
3. Het artikelbestand met leveranciersnummers en voorraadstand.
4. Openstaande werkbonnen, aanbetalingen en bestellingen bij leveranciers.

Check dit per pakket, of je nu van Lightspeed, CycleSoftware of een zelfgebouwde Excel komt: kun je naast verkoopregels ook klantkaarten en reparatieregels exporteren? Lukt dat niet via het menu, vraag je huidige leverancier dan om een volledige data-dump zolang je account nog actief is. Die regels horen straks aan de fiets in je klantbeheer te hangen.

### Voorbeeld: de e-bike zonder verleden

Stel: in september komt een vaste klant binnen met een e-bike die onderweg twee keer uitviel. In je oude systeem stond dat je 14 maanden geleden de motorsoftware hebt bijgewerkt, de ketting en cassette hebt vervangen en bij 2 eerdere beurten noteerde dat de accu afwijkend laadde. Zonder die 3 regels begin je opnieuw met de diagnose en vraagt de klant waarom je dat niet meer weet. Met de historie aan de fiets zie je bij het eerste telefoontje wat er speelt, nog voor de fiets op de standaard staat.

## Valkuil 2: je stapt over midden in het voorjaar

Van maart tot juni staat de werkplaats bij de meeste fietsenmakers vol. Wie dan van systeem wisselt, laat zijn monteurs een nieuw pakket leren terwijl de wachtrij groeit, en elke importfout raakt meteen een klant aan de balie. Plan de overstap in de stille maanden, oktober tot februari, en houd de weken van je eigen acties en de 2 weken rond de feestdagen vrij.

### Rekenvoorbeeld: zes weken van eerste export tot overstap

Rekenvoorbeeld voor een winkel met 2 monteurs en 1 kassa die begin februari wil overstappen. Je begint dan half december met de eerste export en slaat de 2 weken rond de feestdagen over:

| Week | Wat je doet |
|---|---|
| 1 | Exports en importsjabloon |
| 2 | Proef 50 artikelen, 10 klanten |
| 3 | Opschonen en tellen |
| 4 | Import klanten en artikelen |
| 5 | 2 avonden oefenen met het team |
| 6 | Werkbonnen over, harde overstap |

Loopt het uit tot half februari, dan heb je nog 2 weken speling voor de eerste drukte in maart.

### Bereikbaar blijven terwijl je inricht

In die 6 weken gaat de telefoon gewoon door, en juist dan zit je met je hoofd in een importbestand. Een [ai telefonist voor fietsenmakers](/voice-ai) neemt op terwijl jij artikelen koppelt, noteert de vraag en zet een terugbelverzoek klaar. Zo blijft een aanvraag voor een beurt niet liggen omdat jij om 21.00 uur nog btw-tarieven zat te controleren.

## Valkuil 3: je vervuilde artikelbestand gaat één-op-één mee

Tien jaar aan dubbele artikelnummers, oude leveranciers en spookvoorraad importeren betekent tien jaar ruis in je nieuwe systeem. Doe eerst een proefimport met 50 artikelen en 10 klanten en loop het resultaat na: kloppen prijzen, btw-tarieven en voorraadstanden, en hangen de fietsen aan de goede klant?

### Rekenvoorbeeld: wat opschonen oplevert

Neem een winkel met 4.000 artikelregels. Bij het opschonen blijken 300 regels dubbel, bijvoorbeeld dezelfde binnenband onder 3 leveranciersnummers, en zijn 900 artikelen al 2 jaar niet verkocht. Na samenvoegen en op inactief zetten blijven er 2.800 regels over. Dat zijn 1.200 regels minder om te importeren, te tellen en na te lopen.

### Zo schoon je op in drie avonden

1. Avond 1: voeg dubbelingen samen en kies per artikel 1 leveranciersnummer.
2. Avond 2: zet artikelen die 24 maanden niet verkocht zijn op inactief in plaats van ze mee te nemen.
3. Avond 3: tel de voorraad die je wel meeneemt, schap voor schap.

Ja, dat kost een paar avonden. Het is wel de enige kans om met een schoon bestand te starten, en alles wat je daarna wilt automatiseren werkt alleen als de data eronder klopt.

### Ook je klantenbestand mag kleiner

Voor persoonsgegevens staat in de wet geen vaste termijn, maar je mag ze volgens de [AVG-checklist voor ondernemers](https://ondernemersplein.overheid.nl/bedrijfsvoering/juridische-zaken/privacywetgeving-avg-checklist-voor-ondernemers/) niet langer bewaren dan nodig is. Stel: je oude kassa telt 3.500 klantkaarten, waarvan 1.100 zonder bezoek in de laatste 5 jaar. Overleg met je boekhouder wat er voor de administratie bewaard moet blijven, zet dat in het archief en neem de rest niet mee naar het nieuwe systeem.

## Contract en privacy: dit regel je vooraf

De techniek krijgt alle aandacht, maar een overstap loopt net zo goed vast op afspraken die te laat gemaakt zijn.

### Zeg je oude pakket niet te vroeg op

Je wilt na de overstap nog een paar weken kunnen terugkijken in het oude systeem. Stel: je stapt begin februari over en wilt 4 weken leestoegang houden. Dan moet het contract tot begin maart lopen. Met een opzegtermijn van 3 maanden zeg je dus begin december op, niet eerder. Vraag ook na of je account na de einddatum direct dicht gaat of nog een periode alleen-lezen blijft.

### Een verwerkersovereenkomst met je nieuwe leverancier

Je nieuwe leverancier bewaart straks namen, telefoonnummers en adressen van je klanten voor jou. Werk je met een bedrijf dat in jouw opdracht persoonsgegevens verwerkt, dan sluit je volgens de [AVG-checklist van Ondernemersplein](https://ondernemersplein.overheid.nl/bedrijfsvoering/juridische-zaken/privacywetgeving-avg-checklist-voor-ondernemers/) een verwerkersovereenkomst. Je blijft zelf verantwoordelijk voor wat je uitbesteedt. Regel die overeenkomst voor de proefimport, want ook 10 klanten in een testomgeving zijn persoonsgegevens.

### Koppelingen opnieuw aansluiten

Schrijf elke koppeling op die nu draait, bijvoorbeeld je webshop, de pinterminal, je boekhouding en het portaal van je leasemaatschappij. Spreek per koppeling af wie hem op de overstapdag omzet en hoe je test dat hij werkt. Draait je webshop mee, lees dan eerst hoe je [webshop en kassa gelijk houdt](/blog/webshop-kassa-synchroon-fietsenwinkel), zodat je op dag 1 geen fiets verkoopt die al weg is.

## Vragen voor je nieuwe leverancier van fietswerkplaats software

Leg deze 6 vragen voor voordat je tekent. Een leverancier die er 2 niet kan beantwoorden, maakt de migratie voor jou zwaarder.

1. Kan ik meerdere fietsen aan 1 klantkaart hangen, met framenummer en serienummers?
2. Welk importsjabloon gebruik je voor klanten, artikelen en werkbonnen?
3. Mag ik eerst een proefimport doen in een testomgeving?
4. Doe ik de import zelf, of doet jullie team de eerste import met mij?
5. Hoe krijg ik mijn data er later weer uit, en in welk formaat?
6. Kan ik vooraf een verwerkersovereenkomst tekenen?

Twijfel je nog welk pakket het wordt, lees dan eerst de [vergelijking van kassasystemen voor fietswinkels](/blog/beste-kassasysteem-fietswinkels-2026) en leg deze vragen naast de 2 of 3 pakketten die overblijven.

## Spreek af wanneer je de overstap uitstelt

Kies vóór de proef drie situaties die op de eerste ochtend moeten werken: een gewone verkoop aan de kassa, een terugbelverzoek bij een fiets in reparatie en een onderdeel dat al voor een klant is gereserveerd. Laat iemand van de balie en iemand uit de werkplaats samen door alle drie gaan. Een geslaagde import is pas bruikbaar als zij de gegevens aan dezelfde klant en dezelfde fiets kunnen terugvinden.

Maak op de laatste avond een lijst van de werkbonnen en bestellingen die nog open zijn. Vergelijk die aan beide kanten. Zie je verschil in aantal of ontbreekt de relatie met een aanbetaling, stel de overstap dan uit. Stel je uit, spreek dan af dat iedereen de volgende werkdag in het oude pakket blijft werken. Voert de een bonnen in het oude systeem in en de ander in het nieuwe, dan weet je later niet meer welke stand klopt.

## Zo pak je de overstap aan

1. **Kies je moment.** Tussen oktober en februari, buiten je actieweken, met 4 tot 6 weken doorlooptijd.
2. **Regel de afspraken.** Opzegdatum van het oude pakket, verwerkersovereenkomst met het nieuwe.
3. **Vraag de exports op** terwijl alles nog draait: klanten met historie, artikelbestand en openstaande werkbonnen.
4. **Draai een proefimport** met 50 artikelen en 10 klanten en controleer prijzen, btw en voorraad.
5. **Schoon op en importeer volledig.** Eerst klanten en artikelen, als laatste de werkplaatsagenda.
6. **Kies een harde overstapdatum.** Vanaf die dag werkt iedereen in het nieuwe systeem en staat het oude op alleen-lezen. Loop de eerste 2 weken elke vrijdag 10 werkbonnen en 10 artikelen na.

## Veelgestelde vragen

### Kan ik mijn voorraadtellingen zomaar meenemen?

Nee, neem alleen getelde voorraad mee. Een systeemstand die al jaren niet is nageteld importeer je niet. Combineer de overstap met een echte telling, dan start je nieuwe systeem met cijfers die kloppen.

### Wat doe ik met werkbonnen die openstaan tijdens de overstap?

Maak de lopende reparaties zoveel mogelijk af in het oude systeem en zet alleen de bonnen over die na de overstapdatum doorlopen. Zo voorkom je dat een reparatie half in het ene en half in het andere systeem staat.

### Hoe lang bewaar ik de gegevens uit mijn oude kassa?

Voor basisgegevens zoals je in- en verkoopadministratie en voorraadadministratie geldt een bewaarplicht van 7 jaar. De bestanden moeten bij een controle bruikbaar zijn, dus bewaar een export die je zonder het oude pakket kunt openen.

### Verlies ik mijn Google reviews als ik van software wissel?

Nee, Google reviews staan aan je Google Bedrijfsprofiel en hebben niets met je bedrijfssoftware te maken. Wat wel kan veranderen: een nieuw systeem kan na elke reparatie om een review vragen. Hoe dat werkt lees je bij [google reviews verzamelen als fietsenmaker](/reviews).

### Kan ik het oude en het nieuwe systeem naast elkaar laten draaien?

Alleen met het oude op alleen-lezen. Voer je 2 weken alles dubbel in, dan heb je na 1 week al 2 voorraadstanden die niet meer overeenkomen, precies het probleem waar je mee begon.

## Na de overstap: laat het nieuwe systeem werk doen

Bedrijfssoftware migreren als fietsenwinkel is vooral een dataklus. Wie de 3 datasets kent, de overstap buiten het seizoen plant, de afspraken vooraf regelt en het artikelbestand opschoont voor de import, staat in 6 weken in het nieuwe systeem met data waar je op kunt bouwen.

Daarna begint het leuke deel: klaarmeldingen, onderhoudsherinneringen en reviewverzoeken die vanzelf uitgaan omdat klant, fiets en werkbon eindelijk aan elkaar hangen. Jij repareert, wij regelen de rest. Wil je weten hoe je website er nu voor staat? Vraag een [gratis ai scan voor fietsenmakers](/gratis-scan) aan: je krijgt een cijfer op SEO en vindbaarheid, conversie, AI-vindbaarheid en de lokale signalen op je pagina, met de belangrijkste verbeterpunten.
