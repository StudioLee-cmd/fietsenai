---
title: "Schema markup voor je fietsenwinkel in zoekresultaten"
slug: schema-markup-fietsenwinkel-bikestore-zoekresultaten
date: "2026-11-26"
excerpt: "Schema markup vertelt Google wie je bent, waar je zit en wanneer je open bent. Zo zet je BikeStore-markup met openingstijden en diensten op je eigen site."
image: "/images/blog/schema-markup-fietsenwinkel-bikestore-zoekresultaten.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Lokale SEO", "Website"]
cluster: "vindbaarheid"
---

Iemand in jouw stad zoekt op zijn telefoon naar een fietsenmaker die zaterdag open is. Google laat een paar zaken zien, met adres, openingstijden en een knop om te bellen. Of jouw werkplaats daarbij staat, hangt van veel dingen af: je Bedrijfsprofiel, je reviews, de afstand. Maar één ding kun je op je eigen site regelen, en veel fietsenwinkels laten het liggen: schema markup.

Schema markup is een klein stukje code op je website dat in een vaste taal vertelt wie je bent, waar je zit, wanneer je open bent en wat je doet. Een bezoeker ziet het niet. Google en andere systemen die je site lezen wel. In plaats van te raden of "ma-vr 8.30 tot 18.00" onderaan je pagina je openingstijden zijn, leest Google het in een vorm die het niet hoeft te raden. En er is zelfs een eigen type voor jouw zaak: BikeStore.

Dit artikel is de uitvoering, niet de brede gids. In het overzicht over [online vindbaarheid voor fietswinkels](/blog/vindbaarheid-fietswinkel-online-klanten-trekken) kwam gestructureerde data al kort voorbij; hier zet je het echt op je eigen site. Het hoort bij de technische basis van [lokale seo voor fietsenmakers](/seo), naast je Bedrijfsprofiel en je reviews.

**In het kort:**

- Schema markup staat op je eigen site; je Google Bedrijfsprofiel is iets anders en heb je er gewoon naast nodig.
- Gebruik het type BikeStore, het meest specifieke type voor een fietsenwinkel.
- Verplicht zijn alleen naam en adres; zet er openingstijden, telefoon, website en coördinaten bij.
- Sterren uit je eigen reviews krijg je via markup niet in beeld: Google sluit dat uit voor bedrijven die hun eigen reviews tonen.
- Test elke wijziging met de Rich Results Test voordat je hem live zet.

## Wat schema markup is, en wat het niet is

Schema markup is een afspraak tussen websites en zoekmachines over hoe je gegevens opschrijft. De woorden komen van schema.org, een gezamenlijke woordenlijst. Daarin staat bijvoorbeeld dat een winkel een `address` heeft, dat dat adres een straat, een postcode en een plaats heeft, en dat je openingstijden per dag kunt opgeven.

Wat het niet is: een knop waarmee je hoger komt. Markup zorgt dat Google je gegevens goed begrijpt. Of en hoe Google ze laat zien, beslist Google zelf. Het is ook geen vervanging van je Bedrijfsprofiel. Dat profiel is wat je in Maps en in het kaartblok ziet. De markup op je eigen site vertelt hetzelfde verhaal vanaf jouw kant, zodat beide bronnen elkaar bevestigen. Hoe je het profiel zelf inricht, staat in het artikel over het [Google Bedrijfsprofiel voor fietswinkels](/blog/google-bedrijfsprofiel-fietswinkel).

## Wat Google ermee doet

Google schrijft in zijn eigen documentatie dat wie naar bedrijven zoekt in Search of Maps een knowledge panel met bedrijfsgegevens kan zien, en dat je met LocalBusiness-markup onder meer je openingstijden aan Google kunt vertellen. Let op het woord "kan": Google belooft niets over de weergave.

Wat je er in de praktijk mee wint, zijn drie dingen:

1. **Duidelijkheid.** Je naam, adres en telefoonnummer staan in één vaste vorm, dezelfde als in je profiel.
2. **Openingstijden die kloppen.** Ook afwijkende tijden rond feestdagen kun je opgeven, met een begin- en einddatum.
3. **Je diensten op een rij.** Je kunt vastleggen dat je reparaties, onderhoud en e-bike-service doet, zodat dat niet alleen in lopende tekst staat.

## Welke gegevens een fietsenwinkel opneemt

![Welke gegevens een fietsenwinkel opneemt](/images/blog/schema-markup-fietsenwinkel-bikestore-zoekresultaten-2.jpg)

Je hoeft niet alles in te vullen wat schema.org kent. Begin met wat Google noemt en wat voor een klant ertoe doet.

### Verplicht: naam en adres

Google noemt voor een lokaal bedrijf maar twee verplichte gegevens: de naam van het bedrijf en het adres. Gebruik dezelfde naam als op je gevel en in je Bedrijfsprofiel, en schrijf het adres volledig uit met straat, huisnummer, postcode, plaats en land. Google vraagt daarnaast het meest specifieke type te kiezen. Voor jou is dat `BikeStore`, een type dat onder LocalBusiness en Store valt.

### Aanbevolen: wat je erbij zet

Dit zijn de gegevens die het verschil maken voor iemand die je zoekt:

- `telephone`: je telefoonnummer met landcode
- `url`: het adres van je website
- `openingHoursSpecification`: je openingstijden per dag
- `geo`: je coördinaten, met minstens 5 decimalen
- `image`: een foto van je winkel of werkplaats
- `priceRange`: een grove aanduiding van je prijsniveau

Heb je twee vestigingen, maak dan per vestiging een eigen blok, elk op de pagina van die vestiging.

## Voorbeeld: de markup voor een fietsenwinkel

Hieronder een ingekort voorbeeld voor een verzonnen zaak. Vervang naam, adres en tijden door die van jou. Dit blok hoort in de code van je pagina, binnen een script-blok van het type `application/ld+json`.

```json
{
  "@context": "https://schema.org",
  "@type": "BikeStore",
  "name": "Fietsenwinkel Voorbeeld",
  "telephone": "+31-30-0000000",
  "url": "https://www.voorbeeld.nl",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Voorbeeldstraat 12",
    "postalCode": "1234 AB",
    "addressLocality": "Voorbeeldstad",
    "addressCountry": "NL"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Tuesday", "Wednesday",
      "Thursday", "Friday"],
    "opens": "08:30",
    "closes": "18:00"
  }, {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Saturday",
    "opens": "09:00",
    "closes": "16:00"
  }]
}
```

In dit voorbeeld is de zaak op maandag en zondag dicht: die dagen staan er simpelweg niet in. Gebruik in de code de Engelse dagnamen; dat is hoe schema.org en Google ze lezen.

## Reparatiediensten en speciale openingstijden

Twee onderdelen worden vaak vergeten, terwijl ze voor een werkplaats juist belangrijk zijn.

### Je diensten als aanbod

Met `makesOffer` of een lijst met diensten kun je vastleggen wat je doet: reparaties, onderhoudsbeurten, e-bike-service, een ophaalservice. Houd het bij wat je echt aanbiedt en wat ook op je site staat. Markup die iets anders zegt dan je pagina, helpt niemand. Zet de diensten bij voorkeur ook als gewone tekst op je pagina, met per dienst een korte uitleg.

### Afwijkende openingstijden met een datum

Rond de kerstdagen of in je zomersluiting wijken je tijden af. In de markup voeg je dan een extra blok toe met `validFrom` en `validThrough`, de begin- en einddatum van die afwijking. Zonder die twee datums gelden de tijden het hele jaar. Zet dezelfde afwijking ook in je Bedrijfsprofiel, zodat beide bronnen hetzelfde zeggen.

## Sterren in de zoekresultaten: wat wel en niet kan

Veel fietsenmakers hopen met markup sterren onder hun site in Google te krijgen. Dat werkt niet zo. Google schrijft dat pagina's met LocalBusiness- of Organization-markup niet in aanmerking komen voor sterren als het bedrijf de reviews over zichzelf beheert. Ook een widget met je Google-reviews op je eigen site telt als zo'n review over jezelf.

Dat betekent niet dat reviews er niet toe doen, integendeel. De sterren die mensen zien bij een zoekopdracht naar een fietsenmaker komen uit je Google Bedrijfsprofiel. Meer en recentere reviews daar is wat telt. Hoe je dat structureel regelt, zonder er na elke reparatie zelf aan te denken, zie je bij [google reviews verzamelen als fietsenmaker](/reviews). Zet dus geen `aggregateRating` met je eigen reviews in je markup: het levert geen sterren op en kan als misleidend worden gezien.

## Zo zet je het op je site en test je het

1. **Kies één pagina.** Meestal je homepage of je contactpagina, de plek waar je adres en openingstijden al staan.
2. **Vul het voorbeeld in.** Naam, adres, telefoon, website, openingstijden en coördinaten. Controleer dat alles letterlijk overeenkomt met je Bedrijfsprofiel.
3. **Test met de Rich Results Test.** Plak de code of het adres van je pagina erin. Los alle kritieke fouten op; waarschuwingen mag je daarna bekijken.
4. **Zet het live en vraag een nieuwe controle aan.** Met de URL-inspectie in Search Console zie je hoe Google de pagina leest.
5. **Plan een vaste controle.** Elke keer dat je openingstijden of telefoonnummer veranderen, pas je ook de markup aan. Zet het op je lijst voor de kerstdagen en de zomer.

Werk je met een website waar je niet zelf in de code kunt? Vraag het dan je bouwer, of kies een site waarop de markup al is ingebouwd. Laat je een [gratis website voor fietsenmakers](/gratis-website) maken, vraag dan bij de oplevering of dit BikeStore-blok erin staat.

## Veelgestelde vragen

### Moet ik BikeStore of LocalBusiness gebruiken?

BikeStore. Google vraagt het meest specifieke type te kiezen, en BikeStore valt onder LocalBusiness. Daarmee is ook duidelijk dat je een lokaal bedrijf bent.

### Heb ik schema markup nog nodig als mijn Bedrijfsprofiel goed is?

Ja, het zijn twee kanten van hetzelfde verhaal. Het profiel is wat Google van jou in Maps toont; de markup is hoe je eigen site dezelfde gegevens vertelt. Als beide hetzelfde zeggen, hoeft Google niet te twijfelen.

### Kan ik de markup op elke pagina zetten?

Het kan, maar het is niet nodig. Google zegt dat het logischer is om het te plaatsen op een pagina met informatie over je bedrijf. Eén goed blok op je homepage of contactpagina is genoeg.

### Wat gebeurt er als ik een fout maak?

Een fout in de markup zorgt er meestal voor dat Google het blok negeert. Je site blijft gewoon werken. Daarom test je eerst met de Rich Results Test en controleer je na het live zetten of alles goed is gelezen.

## Conclusie: een kwartier werk dat elk jaar meegaat

Schema markup is een van de weinige stukken vindbaarheid die je in één keer goed zet. Kies BikeStore, vul naam, adres, openingstijden, telefoon en coördinaten in, test het en houd het gelijk met je Bedrijfsprofiel. Verwacht er geen sterren van, wel een site die Google precies vertelt wie je bent en wanneer je open bent.

Wil je weten of jouw site dit al goed doet, en wat er verder aan je vindbaarheid te winnen is? Vraag een [gratis ai scan voor fietsenmakers](/gratis-scan) aan.
