import type { Dict } from "./en";

const fi: Dict = {
  pages: {
    technology: {
      metaTitle: "Tinnituksen arvioinnin ohjelmisto: näin se toimii",
      eyebrow: "Teknologia",
      title: "Näin HermoHealthin on tarkoitus toimia.",
      description: "Miten HermoHealthin on tarkoitus koota tinnituksen arviointi, äänisuunnitelma ja seuranta, ja mitä meidän on vielä testattava.",
      intro: "Kehitämme ohjelmistoa, joka pitää arvioinnin tiedot, äänisuunnitelman ja seurantamerkinnät yhdessä paikassa. Kuulonhuollon ammattilainen tarkistaa jokaisen vaiheen.",
      sections: [
        {
          kind: "steps",
          title: "Näin tiedon on tarkoitus kulkea",
          items: [
            {
              title: "Tieto kootaan",
              body: "Ammattilaisen havainnot, henkilön oma kuvaus ja kyselyjen vastaukset tallennetaan samaan jäsenneltyyn kirjaukseen."
            },
            {
              title: "Ammattilainen käy tiedot läpi",
              body: "Kuulonhuollon ammattilainen tarkistaa kirjauksen, täydentää sitä ja päättää, mikä on olennaista."
            },
            {
              title: "Äänisuunnitelmasta keskustellaan",
              body: "Mahdolliset äänivaihtoehdot kirjataan yhdessä valintojen perustelujen kanssa."
            },
            {
              title: "Kirjaus täydentyy ajan myötä",
              body: "Jokainen seurantakäynti lisätään samaan kirjaukseen, joten aiemmat päätökset löytyvät helposti."
            }
          ]
        },
        {
          kind: "cards",
          title: "Mitä meidän on vielä testattava",
          items: [
            {
              title: "Mittaaminen",
              body: "Vastaavatko toistetut mittaukset toisiaan ja hyväksyttyä vertailumenetelmää?"
            },
            {
              title: "Käytettävyys",
              body: "Löytävätkö ammattilaiset tarvitsemansa tiedot tavallisen vastaanoton aikana?"
            },
            {
              title: "Turvallisuus ja tietosuoja",
              body: "Mitä suojatoimia äänenvoimakkuus, henkilötiedot ja käyttöoikeudet vaativat?"
            }
          ]
        }
      ],
      cta: {
        label: "Pyydä esittely",
        href: "/contact#demo"
      }
    },
    "care-program": {
      metaTitle: "Tinnituksen hoitopolku arvioinnista seurantaan",
      eyebrow: "Hoitopolku",
      title: "Arvioinnista seurantaan.",
      description: "Ehdottamamme tinnituksen hoitopolku ensimmäisestä arvioinnista seurantaan, ammattilaisen johdolla.",
      intro: "Ehdotamme hoitopolkua, jossa ammattilainen ja potilas voivat jatkaa keskustelua siitä, mihin viimeksi jäätiin. Se ei ole hoito-ohjelma eikä korvaa lääketieteellistä hoitoa.",
      sections: [
        {
          kind: "steps",
          title: "Neljä vaihetta, yksi yhteinen kirjaus",
          items: [
            {
              title: "Arviointi",
              body: "Ammattilainen kokoaa havainnot ja kirjaa, miten henkilö kuvaa tinnitustaan."
            },
            {
              title: "Läpikäynti ja suunnittelu",
              body: "Henkilö ja ammattilainen keskustelevat sopivista vaihtoehdoista. Perustelut kirjataan suunnitelman yhteyteen."
            },
            {
              title: "Arki ammattilaisen ohjauksessa",
              body: "Henkilö noudattaa oman terveydenhuollon ammattilaisensa ohjeita."
            },
            {
              title: "Seuranta",
              body: "He katsovat, mikä on muuttunut, ja päättävät yhdessä, miten jatketaan."
            }
          ]
        },
        {
          kind: "cards",
          title: "Kuka tekee mitäkin",
          items: [
            {
              title: "Henkilö, jolla on tinnitus",
              body: "Kertoo arjestaan, esittää kysymyksiä ja osallistuu päätöksiin."
            },
            {
              title: "Ammattilainen",
              body: "Arvioi, selittää ja vastaa kliinisistä päätöksistä."
            },
            {
              title: "HermoHealth",
              body: "Pitää tiedot järjestyksessä. Hoitopäätöksiä se ei tee."
            }
          ]
        }
      ],
      cta: {
        label: "Tutustu ammattilaisen työnkulkuun",
        href: "/clinicians"
      }
    },
    clinicians: {
      metaTitle: "Tinnitustyötila kuulonhuollon ammattilaisille",
      eyebrow: "Ammattilaisille",
      title: "Työtila kuulonhuollon ammattilaisille.",
      description: "Kehitteillä oleva tinnitustyötila kuulonhuollon ammattilaisille. Pyydä prototyypin esittely tai keskustele pilotista.",
      intro: "Haluamme pitää arvioinnin kirjaukset, hyväksymäsi suunnitelman ja seurannan yhdessä. Ensin meidän on opittava, missä nykyinen työtapa vie aikaasi.",
      sections: [
        {
          kind: "cards",
          title: "Missä siitä on tarkoitus olla apua",
          items: [
            {
              title: "Ennen vastaanottoa",
              body: "Aiemmat kirjaukset ja avoimet kysymykset näkyvät yhdessä paikassa."
            },
            {
              title: "Vastaanoton aikana",
              body: "Voit verrata viime kerralla sanottua siihen, mikä on muuttunut."
            },
            {
              title: "Vastaanoton jälkeen",
              body: "Suunnitelma ja sen perustelut säilyvät yhdessä seuraavaa käyntiä varten."
            }
          ]
        },
        {
          kind: "steps",
          title: "Näin pilotti voisi edetä",
          items: [
            {
              title: "Keskustelu",
              body: "Tutustumme klinikkaasi, potilaisiisi ja nykyiseen työnkulkuusi."
            },
            {
              title: "Toteutettavuus",
              body: "Selvitämme yhdessä, sopiiko konsepti teille ja mitä pitäisi muuttaa."
            },
            {
              title: "Sovittu tutkimussuunnitelma",
              body: "Roolit, tietosuoja, eettiset kysymykset ja luvat sovitaan ennen kuin mitään aloitetaan."
            },
            {
              title: "Arviointi",
              body: "Tulokset käydään läpi avoimesti, myös se, mikä ei toiminut."
            }
          ]
        }
      ],
      cta: {
        label: "Keskustele pilotista",
        href: "/contact#pilot"
      }
    },
    evidence: {
      metaTitle: "Tinnitustutkimus ja mitä vielä testaamme",
      eyebrow: "Tiede ja näyttö",
      title: "Mitä on testattu ja mitä ei.",
      description: "Mitä tinnitustutkimus kertoo ja mitkä HermoHealthia koskevat kysymykset ovat vielä auki.",
      intro: "Tinnitusta ja sen hoitoa on tutkittu vuosikymmeniä. Yksikään näistä tutkimuksista ei osoita, että HermoHealth toimii. Se meidän on vielä testattava.",
      sections: [
        {
          kind: "table",
          title: "Missä HermoHealth on nyt",
          head: [
            "Kysymys",
            "Tilanne nyt",
            "Seuraava askel"
          ],
          rows: [
            [
              "Vastaavatko toistetut mittaukset toisiaan?",
              "Ei osoitettu",
              "Toistomittaustutkimus vertailumenetelmää vasten"
            ],
            [
              "Voivatko ammattilaiset käyttää sitä päivittäisessä työssä?",
              "Ei osoitettu",
              "Käytettävyystestit kuvitteellisilla kirjauksilla"
            ],
            [
              "Onko se turvallinen, ja ovatko tiedot suojassa?",
              "Suunnitteilla",
              "Riskien ja tietosuojan arviointi ennen pilottia"
            ],
            [
              "Hyötyvätkö potilaat siitä?",
              "Ei osoitettu",
              "Soveltuva kliininen tutkimus, jolla on tarvittavat luvat"
            ]
          ]
        },
        {
          kind: "cards",
          title: "Mitä yleinen tutkimus kertoo",
          items: [
            {
              title: "Tinnitus on yleinen",
              body: "Vuoden 2022 katsauksen arvion mukaan noin 14 prosentilla aikuisista on jonkinasteinen tinnitus ja noin 2 prosentilla vaikea tinnitus."
            },
            {
              title: "Tuesta voi olla apua",
              body: "Terveysviranomaiset mainitsevat tinnituksen hallinnan keinoina neuvonnan, kognitiivisen käyttäytymisterapian, kuulokojeet ja ääniterapian."
            },
            {
              title: "Varmaa parannuskeinoa ei ole",
              body: "Mitään lääkettä ei ole hyväksytty nimenomaan tinnituksen hoitoon. Suhtaudu varoen tuotteisiin, jotka lupaavat parantumista."
            }
          ]
        },
        {
          kind: "sources",
          title: "Lähteet",
          body: [
            "Nämä julkaisut käsittelevät tinnitusta yleisesti. Yksikään niistä ei arvioi HermoHealthia. Vanhempi neuvonantajamme tohtori Hamid Jalilvand on yksi vuoden 2024 artikkelin kirjoittajista."
          ]
        }
      ],
      cta: {
        label: "Keskustele tutkimusyhteistyöstä",
        href: "/contact#research"
      }
    },
    patients: {
      metaTitle: "Apua tinnitukseen: valmistaudu vastaanotolle",
      eyebrow: "Potilaille",
      title: "Apua tinnitukseen.",
      description: "Miten valmistaudut tinnitusvastaanotolle ja mitä HermoHealth voi ja ei voi tehdä nyt.",
      intro: "Tinnitus vaikuttaa ihmisiin eri tavoin. HermoHealthia kehitetään ammattilaisen johtaman hoidon tueksi. Tällä verkkosivustolla ei voi diagnosoida tinnitusta eikä saada henkilökohtaisia hoito-ohjeita.",
      sections: [
        {
          kind: "steps",
          title: "Valmistaudu vastaanotolle",
          items: [
            {
              title: "Huomaa, milloin se häiritsee",
              body: "Mieti paikkoja ja hetkiä: työssä, illalla tai kun yrität nukahtaa."
            },
            {
              title: "Kirjoita kysymyksesi muistiin",
              body: "Lyhyt lista auttaa muistamaan, mitä haluat kysyä."
            },
            {
              title: "Ota mukaan, mitä sinulla jo on",
              body: "Aiemmista kuulontutkimuksista ja lääkelistasta voi olla ammattilaiselle hyötyä."
            },
            {
              title: "Sovi seuraavasta askeleesta",
              body: "Kysy, mitä seuraavaksi tapahtuu ja milloin sinun pitäisi tulla uudelleen."
            }
          ]
        },
        {
          kind: "notice",
          title: "Pidä terveystietosi yksityisinä",
          body: [
            "Älä lähetä meille tietoja oireista, potilasasiakirjoja tai muita terveystietoja."
          ]
        }
      ],
      cta: {
        label: "Lue lisää tinnituksesta",
        href: "/tinnitus"
      }
    },
    tinnitus: {
      metaTitle: "Tinnitus: syyt, hoito ja milloin hakea apua",
      eyebrow: "Tietoa tinnituksesta",
      title: "Ääni, jonka vain sinä kuulet.",
      description: "Mitä tinnitus on, mistä se voi johtua, miten sitä hallitaan ja milloin on hakeuduttava hoitoon.",
      intro: "Tinnitus tarkoittaa, että kuulet esimerkiksi soimista, surinaa tai sihinää, vaikka äänelle ei ole ulkoista lähdettä. Tämän sivun yleistieto perustuu julkisiin terveyslähteisiin.",
      sections: [
        {
          kind: "cards",
          title: "Perusasiat",
          items: [
            {
              title: "Miltä se kuulostaa",
              body: "Ääntä kuvataan soimiseksi, huminaksi, vinkunaksi, kohinaksi tai sihinäksi. Se voi kuulua toisessa korvassa, molemmissa korvissa tai päässä, ja se voi tulla ja mennä."
            },
            {
              title: "Mistä se voi johtua",
              body: "Kuulon heikkeneminen ja kova melu ovat yleisiä syitä. Myös korvavaha, korvatulehdukset, jotkin lääkkeet sekä pään tai niskan vammat voivat vaikuttaa. Joskus syytä ei löydy."
            },
            {
              title: "Miten sitä hallitaan",
              body: "Jos taustalla on hoidettava syy, sen hoitaminen voi auttaa. Muuten yleisiä keinoja ovat neuvonta, kognitiivinen käyttäytymisterapia, kuulokojeet ja ääniterapia."
            },
            {
              title: "Miten suojaat kuuloasi",
              body: "Pienennä äänenvoimakkuutta, pidä taukoja kovasta äänestä ja käytä kuulonsuojaimia meluisissa paikoissa."
            }
          ]
        },
        {
          kind: "notice",
          title: "Hakeudu kiireelliseen hoitoon",
          body: [
            "Soita 112 tai mene päivystykseen, jos tinnitus alkaa päävamman jälkeen tai siihen liittyy äkillinen kuulon menetys, kasvojen lihasheikkous tai kiertohuimaus."
          ]
        },
        {
          kind: "text",
          title: "Milloin varata aika",
          body: [
            "Hakeudu lääkäriin, jos tinnitus kestää yli kolme kuukautta, pahenee, sykkii pulssin tahdissa tai vaikuttaa uneen, mielialaan tai keskittymiseen."
          ]
        },
        {
          kind: "sources",
          title: "Lähteet",
          body: [
            "Tämä sivu on yleistä tietoa. Se ei korvaa terveydenhuollon ammattilaisen neuvoja."
          ]
        }
      ],
      cta: {
        label: "Tietoa potilaille",
        href: "/patients"
      }
    },
    about: {
      eyebrow: "Tietoa HermoHealthista",
      title: "Teemme tinnituksen hoidosta helpommin ymmärrettävää ja seurattavaa.",
      description: "Keitä olemme, miksi teemme työtä tinnituksen hoidon parissa ja miksi aloitamme Suomesta.",
      intro: "Teemme ammattilaisille ohjelmistoa, joka pitää arvioinnin, äänisuunnitelman ja seurannan yhdessä.",
      sections: [
        {
          kind: "cards",
          title: "Mitä arvostamme",
          items: [
            {
              title: "Kliininen vastuu",
              body: "Hoitopäätökset kuuluvat ammattilaiselle. Ohjelmistomme on hänen tukenaan."
            },
            {
              title: "Selkeä näyttö",
              body: "Kerromme, mitä on testattu ja mitä ei."
            },
            {
              title: "Kaikkien saavutettavissa",
              body: "Kirjoitamme selkeästi ja neljällä kielellä."
            },
            {
              title: "Yhteistyö",
              body: "Haluamme oppia ammattilaisilta, tutkijoilta ja ihmisiltä, jotka elävät tinnituksen kanssa."
            }
          ]
        },
        {
          kind: "text",
          title: "Miksi Suomi",
          body: [
            "Kolme perustajaa on perustamassa HermoHealthia uudeksi startupiksi Suomeen. Suomi on suunniteltu ensimmäinen markkinamme ja paikka, jossa haluamme validoida työmme.",
            "Haluamme oppia suomalaisilta kuulonhuollon ammattilaisilta ja tutkimusorganisaatioilta ennen kuin kasvamme laajemmin."
          ]
        }
      ],
      cta: {
        label: "Tutustu tiimiin",
        href: "/team"
      }
    },
    research: {
      eyebrow: "Tutkimus ja kumppanuudet",
      title: "Otetaan selvää, mikä toimii.",
      description: "Mitä haluamme tutkia tinnituksen hoidon ohjelmistoista ja miten tutkijat ja klinikat voivat tehdä yhteistyötä kanssamme.",
      intro: "Keskustelemme mielellämme kuulonhuollon ammattilaisten, tutkijoiden ja terveysteknologian testiympäristöjen kanssa.",
      sections: [
        {
          kind: "cards",
          title: "Kysymyksiä, joita haluamme tutkia",
          items: [
            {
              title: "Toistettavuus",
              body: "Antaisiko toinen mittaus saman tuloksen kuin ensimmäinen?"
            },
            {
              title: "Käytettävyys",
              body: "Löytääkö ammattilainen suunnitelman perustelut?"
            },
            {
              title: "Kliininen merkitys",
              body: "Mitkä muutokset ovat tärkeitä hoitoa saavalle ihmiselle?"
            }
          ]
        },
        {
          kind: "steps",
          title: "Kysymyksestä tutkimussuunnitelmaan",
          items: [
            {
              title: "Yhteinen kysymys",
              body: "Sovimme yhdestä kysymyksestä, johon kannattaa etsiä vastaus."
            },
            {
              title: "Toteutettavuuden arviointi",
              body: "Arvioimme aikataulun, tekijät, aineiston ja riskit."
            },
            {
              title: "Tutkimussuunnitelma",
              body: "Turvallisuutta, etiikkaa ja sääntelyä koskevat vaatimukset kirjataan ja hyväksytään."
            },
            {
              title: "Avoin arviointi",
              body: "Tuloksista keskustellaan kaikkien osallistuneiden kanssa."
            }
          ]
        }
      ],
      cta: {
        label: "Keskustele tutkimusyhteistyöstä",
        href: "/contact#research"
      }
    },
    roadmap: {
      eyebrow: "Kehityssuunnitelma",
      title: "Mitä aiomme tehdä ja missä järjestyksessä.",
      description: "HermoHealthin suunnitellut kehitysvaiheet konseptista laajempaan käyttöön.",
      intro: "Tässä järjestyksessä aiomme edetä. Jokainen vaihe riippuu siitä, mitä opimme edellisessä, joten emme lupaa päivämääriä.",
      sections: [
        {
          kind: "steps",
          title: "Suunnitellut vaiheet",
          items: [
            {
              tag: "Nyt",
              title: "Konsepti ja prototyyppi",
              body: "Suunnittelemme työnkulun ja esittelemme sitä kuvitteellisilla kirjauksilla."
            },
            {
              tag: "Seuraavaksi",
              title: "Palaute ammattilaisilta",
              body: "Kuulonhuollon ammattilaiset kokeilevat konseptia ja kertovat, mikä ei toimi."
            },
            {
              tag: "Seuraavaksi",
              title: "Mittausten tarkistus",
              body: "Vertaamme toistettuja mittauksia toisiinsa ja vertailumenetelmään."
            },
            {
              tag: "Myöhemmin",
              title: "Pilotti Suomessa",
              body: "Pieni pilotti klinikan kanssa, kun tarvittavat luvat ja sopimukset ovat kunnossa."
            },
            {
              tag: "Myöhemmin",
              title: "Laajempi käyttö",
              body: "Vain jos näyttö tukee sitä ja sääntelyn vaatimukset täyttyvät."
            }
          ]
        }
      ],
      cta: {
        label: "Osallistu pilottiin",
        href: "/contact#pilot"
      }
    },
    faq: {
      eyebrow: "Kysymyksiä ja vastauksia",
      title: "Kysymyksiä ja lyhyitä vastauksia.",
      description: "Lyhyitä vastauksia HermoHealthista, sen vaiheesta, tietosuojasta ja yhteistyöstä.",
      intro: "Mitä HermoHealth on nyt ja mitä se ei ole.",
      sections: [
        {
          kind: "faq",
          items: [
            {
              title: "Mikä HermoHealth on?",
              body: "Kehitteillä oleva digitaalinen työtila. Sen on tarkoitus auttaa kuulonhuollon ammattilaisia tinnituksen arvioinnin, suunnitelman ja seurannan jäsentämisessä."
            },
            {
              title: "Onko se jo saatavilla?",
              body: "Ei. Esittelemme konseptia kuvitteellisilla esimerkeillä ja etsimme ammattilaisia ja tutkijoita, jotka haluavat keskustella siitä."
            },
            {
              title: "Hoitaako tai parantaako HermoHealth tinnitusta?",
              body: "Ei. Emme esitä hoitoväittämiä. Kliininen hyöty on ensin tutkittava."
            },
            {
              title: "Onko se hyväksytty lääkinnällinen laite?",
              body: "Ei. Sovellettavat säännöt riippuvat lopullisesta käyttötarkoituksesta, ja asia arvioidaan ennen kliinistä käyttöä."
            },
            {
              title: "Kuka tekee hoitoa koskevat päätökset?",
              body: "Pätevä ammattilainen yhdessä potilaan kanssa. Ohjelmiston on tarkoitus tukea tätä keskustelua."
            },
            {
              title: "Ovatko sivuston kirjaukset aitoja?",
              body: "Eivät. Kaikki täällä näytettävät tapaukset ovat kuvitteellisia, eivätkä ne sisällä potilastietoja."
            },
            {
              title: "Mitä kieliä tuette?",
              body: "Tämä verkkosivusto on saatavilla englanniksi, suomeksi, ruotsiksi ja saksaksi. Alustan kielistä päätetään kehitystyön aikana."
            },
            {
              title: "Miten klinikkani tai tutkimusryhmäni voi osallistua?",
              body: "Ota yhteyttä yhteystietosivun kautta ja kerro lyhyesti organisaatiostasi ja kysymyksestäsi."
            }
          ]
        }
      ],
      cta: {
        label: "Ota yhteyttä",
        href: "/contact"
      }
    },
    contact: {
      eyebrow: "Yhteys HermoHealthiin",
      title: "Ota yhteyttä.",
      description: "Ota yhteyttä HermoHealthiin, jos asiasi koskee esittelyä, klinikkapilottia, tutkimusta tai yhteistyötä.",
      intro: "Kerro meille, jos sinua kiinnostaa esittely, klinikkapilotti, tutkimus tai muu yhteistyö.",
      sections: [
        {
          kind: "cards",
          title: "Mitä meille kannattaa kertoa",
          items: [
            {
              tag: "demo",
              title: "Pyydä esittely",
              body: "Roolisi, organisaatiosi ja mitä haluaisit nähdä."
            },
            {
              tag: "pilot",
              title: "Keskustele pilotista",
              body: "Klinikkasi tyyppi, nykyinen työnkulku ja ongelma, jonka haluat ratkaista."
            },
            {
              tag: "research",
              title: "Tutkimusyhteistyö",
              body: "Alasi, tutkimuskysymyksesi ja millaista yhteistyötä ajattelet."
            },
            {
              tag: "general",
              title: "Yleiset kysymykset",
              body: "Liiketoimintaan, mediaan ja muuhun ammatilliseen yhteistyöhön liittyvät kysymykset."
            }
          ]
        },
        {
          kind: "notice",
          title: "Tämä ei ole terveydenhuollon palvelu",
          body: [
            "Älä lähetä tietoja oireista, diagnooseja, potilasasiakirjoja tai muita terveystietoja. Soita hätätilanteessa numeroon 112."
          ]
        }
      ]
    },
    privacy: {
      eyebrow: "Tietosuoja",
      title: "Tietosuojaseloste.",
      description: "Miten HermoHealthin verkkosivustolla käsitellään henkilötietoja.",
      intro: "Tämä verkkosivusto on tehty keräämään mahdollisimman vähän tietoa. Sivustolla ei ole käyttäjätilejä, lomakkeita, mainoksia eikä kävijäseurantaa.",
      sections: [
        {
          kind: "text",
          title: "Kuka ylläpitää sivustoa",
          body: [
            "Sivustoa ylläpitää HermoHealthin perustajatiimi. HermoHealthia ollaan perustamassa yritykseksi Suomeen. Lisäämme tähän rekisteröidyn nimen, Y-tunnuksen ja osoitteen, kun ne ovat saatavilla."
          ]
        },
        {
          kind: "text",
          title: "Mitä emme kerää",
          body: [
            "Emme aseta evästeitä emmekä käytä seurantatyökaluja. Fontit ja kuvat ladataan omalta sivustoltamme."
          ]
        },
        {
          kind: "text",
          title: "Tekniset tiedot",
          body: [
            "Kun avaat sivun, palveluntarjoajamme Railway käsittelee teknisiä tietoja, kuten IP-osoitteesi, ajankohdan, pyydetyn sivun ja selaimesi tyypin. Tätä tarvitaan sivuston toimittamiseen ja suojaamiseen. Oikeusperusteena on oikeutettu etumme ylläpitää turvallista verkkosivustoa.",
            "Sivusto toimii Euroopan unionissa sijaitsevilla palvelimilla. Railway on yhdysvaltalainen yritys, joten joitakin teknisiä tietoja voidaan käsitellä Yhdysvalloissa. Tietoja säilytetään vain rajoitetun ajan."
          ]
        },
        {
          kind: "text",
          title: "Jos otat meihin yhteyttä",
          body: [
            "Käytämme lähettämiäsi tietoja vastataksemme sinulle. Jos kirjoitat meille LinkedInissä, sovelletaan myös LinkedInin omaa tietosuojakäytäntöä. Meille lähetetyt sähköpostit välittää yhdysvaltalainen yritys Cloudflare. Älä lähetä terveystietoja."
          ]
        },
        {
          kind: "text",
          title: "Oikeutesi",
          body: [
            "Voit pyytää pääsyä henkilötietoihisi sekä niiden oikaisua, poistamista tai käsittelyn rajoittamista. Voit myös vastustaa niiden käyttöä. Kirjoita silloin osoitteeseen admin@hermohealth.com.",
            "Voit tehdä valituksen tietosuojaviranomaiselle. Suomessa se on tietosuojavaltuutetun toimisto (tietosuoja.fi)."
          ]
        },
        {
          kind: "text",
          title: "Muutokset",
          body: [
            "Päivitämme tätä selostetta, jos sivusto muuttuu, esimerkiksi jos lisäämme yhteydenottolomakkeen. Päivitetty viimeksi 29.12.2026."
          ]
        }
      ]
    },
    legal: {
      eyebrow: "Oikeudellinen huomautus",
      title: "Tietoa kehitteillä olevasta tuotteesta.",
      description: "HermoHealthin verkkosivuston käyttöehdot ja terveystietoa koskeva huomautus.",
      intro: "Käyttämällä sivustoa hyväksyt, että se tarjoaa vain yleistä tietoa.",
      sections: [
        {
          kind: "text",
          title: "Ei lääketieteellistä neuvontaa",
          body: [
            "Tämä sivusto ei tarjoa lääketieteellistä neuvontaa, diagnooseja eikä hoitoa. Keskustele omasta terveydestäsi pätevän terveydenhuollon ammattilaisen kanssa."
          ]
        },
        {
          kind: "text",
          title: "Tuotteen vaihe",
          body: [
            "HermoHealth on kehitteillä. Se ei ole myynnissä eikä saatavilla kliiniseen käyttöön. Ominaisuudet, suunnitelmat ja käyttötarkoitus voivat muuttua."
          ]
        },
        {
          kind: "text",
          title: "Esimerkit ja kuvat",
          body: [
            "Kaikki näytetyt kirjaukset ja tapaukset ovat kuvitteellisia. Sivuston tilannekuvat ovat kuvituskuvia. Tiimisivun henkilökuvia lukuun ottamatta ne eivät esitä todellisia potilaita, klinikoita tai kumppaneita."
          ]
        },
        {
          kind: "text",
          title: "Sisältö ja tekijänoikeus",
          body: [
            "Sivuston tekstit, kuvat ja brändi kuuluvat HermoHealthille tai niitä käytetään luvalla. Kysy meiltä ennen kuin käytät niitä uudelleen. Verkkosivuston on tehnyt Ashavid."
          ]
        },
        {
          kind: "text",
          title: "Linkit",
          body: [
            "Linkitämme muille sivustoille lisätietojen saamiseksi. Emme vastaa niiden sisällöstä."
          ]
        },
        {
          kind: "text",
          title: "Yrityksen tiedot",
          body: [
            "HermoHealthia ollaan perustamassa yritykseksi Suomeen. Rekisteritiedot julkaistaan tässä, kun ne ovat saatavilla. Tavoitat meidät osoitteesta admin@hermohealth.com. Päivitetty viimeksi 29.12.2026."
          ]
        }
      ]
    },
    accessibility: {
      eyebrow: "Saavutettavuus",
      title: "Verkkosivusto, jota useampi voi käyttää.",
      description: "HermoHealthin verkkosivuston saavutettavuustyö ja nykytilanne.",
      intro: "Tavoitteemme on noudattaa verkkosisällön saavutettavuusohjeita (WCAG) 2.2, taso AA.",
      sections: [
        {
          kind: "text",
          title: "Mitä olemme tehneet",
          body: [
            "Sivustoa voi käyttää näppäimistöllä. Tekstiä voi suurentaa, ja asettelu mukautuu pienille näytöille. Animaatiot pysähtyvät, jos laitteesi on asetettu vähentämään liikettä. Sivustolla ei ole ääntä."
          ]
        },
        {
          kind: "text",
          title: "Mitä olemme tarkistaneet",
          body: [
            "Teemme automaattiset saavutettavuustestit jokaiselle sivulle jokaisella kielellä. Täyttä arviointia avustavan teknologian käyttäjien kanssa ei ole vielä tehty, joten emme väitä sivuston täyttävän kaikkia vaatimuksia."
          ]
        },
        {
          kind: "text",
          title: "Kerro ongelmasta",
          body: [
            "Jos jokin ei toimi, kerro siitä yhteystietosivun kautta. Mainitse, mikä sivu oli kyseessä ja mitä tapahtui."
          ]
        }
      ],
      cta: {
        label: "Ota yhteyttä",
        href: "/contact"
      }
    }
  },
  meta: {
    title: "HermoHealth: selkeyttä tinnituksen hoitoon",
    description: "HermoHealth kehittää ohjelmistoa, jolla kuulonhuollon ammattilaiset voivat pitää tinnituksen arvioinnin, äänisuunnitelman ja seurannan yhdessä."
  },
  common: {
    skip: "Siirry sisältöön",
    home: "HermoHealthin etusivu",
    primaryNav: "Päävalikko",
    mobileNav: "Mobiilivalikko",
    openMenu: "Avaa valikko",
    closeMenu: "Sulje valikko",
    backToTop: "Takaisin ylös",
    getInTouch: "Ota yhteyttä",
    requestDemo: "Pyydä esittely",
    language: "Kieli",
    platform: "Ohjelmisto kuulonhuollon ammattilaisille, nyt kehitteillä.",
    product: "Tuote",
    audiences: "Kenelle",
    company: "Yritys",
    information: "Tietoa sivustosta",
    
    madeBy: "Verkkosivuston on tehnyt",
    newTab: "avautuu uuteen välilehteen",
    sampleTitle: "Tutustu esimerkkikirjaukseen",
    sampleText: "Vaihda käynnistä toiseen ja katso, miten ammattilainen voisi jäljittää päätöksen aiempaan keskusteluun. Valitse ”Näytä tausta”, niin näet kunkin merkinnän perustelun.",
    notFoundEyebrow: "Sivua ei löytynyt",
    notFoundTitle: "Emme löytäneet tätä sivua.",
    notFoundText: "Sivu on voinut siirtyä, tai osoite voi olla puutteellinen.",
    goHome: "Etusivulle",
    founders: "Ota yhteyttä tiimiin",
    foundersText: "Tavoitat toimitusjohtajamme ja johtavan tutkijamme suoraan LinkedInissä.",
    emailText: "Voit kirjoittaa meille myös sähköpostitse."
  },
  labels: {
    articles: "Artikkelit", technology: "Teknologia",
    "care-program": "Hoitopolku",
    evidence: "Näyttö",
    clinicians: "Ammattilaisille",
    patients: "Potilaille",
    tinnitus: "Tietoa tinnituksesta",
    about: "Meistä",
    team: "Tiimi",
    research: "Tutkimus",
    roadmap: "Kehityssuunnitelma",
    faq: "Usein kysyttyä",
    contact: "Yhteystiedot",
    privacy: "Tietosuoja",
    legal: "Oikeudellinen huomautus",
    accessibility: "Saavutettavuus"
  },
  team: {
    meet: "Tutustu tiimiin",
    eyebrow: "Tiimimme",
    title: "Ihmiset HermoHealthin takana.",
    description: "Tutustu perustajiin ja vanhempaan neuvonantajaan, jotka kehittävät HermoHealthia, tinnituksen hoidon ohjelmistoa.",
    intro: "Kolme perustajaa, joiden tausta on digitaalisessa terveydessä, lääkinnällisissä laitteissa sekä mielenterveydessä ja hyvinvoinnissa. Heitä ohjaa kokenut audiologian tutkija. Jokainen on työskennellyt tässä hankkeessa yli kaksi vuotta.",
    portrait: "Henkilökuva:",
    linkedin: "LinkedInissä",
    cta: "Tietoa HermoHealthista",
    advisor: {
      line: "Audiologi ja tohtori. Ensimmäinen kirjoittaja pitkäaikaisessa tinnitustutkimuksessa, johon osallistui 974 potilasta.",
      label: "Tieteellinen neuvonanto",
      role: "Vanhempi neuvonantaja ja johtava tutkija",
      bio: [
        "Audiologi ja tohtori, joka on erikoistunut tinnitukseen ja kuulokojeisiin. Ohjaa HermoHealthin taustalla olevaa tutkimusta.",
        "Toiminut audiologian apulaisprofessorina Shahid Beheshtin lääketieteellisessä yliopistossa Teheranissa ja työskennellyt 14 vuotta sellaisten veteraanien parissa, joilla on kuulon heikkenemistä ja tinnitusta. Ensimmäinen kirjoittaja pitkäaikaisessa tinnitustutkimuksessa, johon osallistui 974 potilasta."
      ],
      publications: "Valikoituja julkaisuja",
      note: "Nämä julkaisut ovat HermoHealthista riippumattomia, eivätkä ne arvioi sitä.",
      more: "Lue koko esittely"
    },
    people: [
      {
        role: "Perustaja ja toimitusjohtaja",
        bio: "Johtaa HermoHealthia. Työskentelee digitaalisen terveyden, etälääketieteen ja lääkinnällisten laitteiden parissa."
      },
      {
        role: "Perustajajäsen ja markkinointijohtaja",
        bio: "Johtaa markkinointia. 3–5 vuoden kokemus mielenterveyden ja hyvinvoinnin alalta."
      },
      {
        role: "Perustajajäsen ja operatiivinen johtaja",
        bio: "Johtaa operatiivista toimintaa. Yli 10 vuoden kokemus digitaalisesta terveydestä, etälääketieteestä ja lääkinnällisistä laitteista."
      }
    ]
  },
  product: {
    label: "Tuote",
    title: ["Mittaa tinnitus.", "Muotoile ääni."],
    text: "Neljä toisiinsa liittyvää näkymää vie klinikan ensimmäisestä kuulontutkimuksesta äänisuunnitelmaan. Jokainen vaihe on suunniteltu jatkamaan siitä, mihin edellinen päättyi.",
    group: "Valitse näkymä",
    note: "Prototyypin näkymiä HermoHealthin ulkoasussa, esimerkkitiedoilla.",
    screens: [
      { title: "Kuulontutkimus", body: "Katso molempia korvia rinnakkain. Audiogrammi tallentuu potilaan tietoihin.", alt: "Audiogramminäkymä, jossa on oikean ja vasemman korvan kuulokäyrät" },
      { title: "Äänen sovitus", body: "Rakenna ihmisen kuulema ääni uudelleen 17 taajuuskaistalla, 63 hertsistä 20 kilohertsiin.", alt: "Äänen sovitusnäkymä, jossa on spektri ja 17-kaistainen taajuusmikseri" },
      { title: "Tinnituskartta", body: "Merkitse äänen korkeus ja voimakkuus samaan karttaan, korva kerrallaan tai molemmille.", alt: "Tinnituskartta, jossa käyrät ympäröivät kohdetta 4 100 hertsin ja 52 prosentin kohdalla" },
      { title: "Äänen muotoilu", body: "Suodata ääntä tinnitustaajuuden ympäriltä ja vertaa tulosta alkuperäiseen.", alt: "Äänen muotoilunäkymä, jossa ääneen on leikattu kapea aukko 4 100 hertsin kohdalle" },
    ],
    edgeTitle: "Mikä tekee HermoHealthista erilaisen",
    edge: [
      { title: "Suunnitelma alkaa mittauksesta", body: "Jokainen äänisuunnitelma on tarkoitus voida jäljittää kyseiseltä ihmiseltä mitattuun tinnitusprofiiliin." },
      { title: "Ammattilainen päättää", body: "Ohjelmisto ehdottaa. Kuulon ammattilainen tarkistaa suunnitelman ja hyväksyy sen." },
      { title: "Kuulokojetta ei tarvita", body: "Toimii selaimessa kuulokkeilla eikä ole sidottu mihinkään kuulokojemerkkiin." },
      { title: "Samat tiedot alusta loppuun", body: "Kuulontutkimus, äänen sovitus, suunnitelma ja seuranta ovat samoissa potilastiedoissa eivätkä erillisissä ohjelmissa." },
      { title: "Pohjana julkaistu tutkimus", body: "Taustalla on tinnitusmalli, joka julkaistiin Scientific Reports -lehdessä vuonna 2024. Johtava tutkijamme on yksi sen kirjoittajista." },
      { title: "Patenttihakemus jätetty", body: "Joulukuussa 2025 jätetty kansainvälinen hakemus koskee menetelmää, joka ensin mittaa ja sitten säätää ääntä." },
    ],
  },
  articles: {
    metaTitle: "Artikkeleita tinnituksesta: syyt, uni, äänet ja hoito", title: "Tinnitus selkokielellä.",
    description: "Kaksikymmentä lyhyttä artikkelia tinnituksesta ja kuulosta: syyt, uni, kuulontutkimus, hoidot, melu ja lapset. Lähteet mainitaan jokaisessa.",
    intro: "Lyhyitä vastauksia yleisiin kysymyksiin tinnituksesta ja kuulosta. Jokaisen artikkelin lopussa on sen lähteet.",
    home: ["Luettavaa", "tinnituksesta."], all: "Kaikki artikkelit", shuffle: "Näytä kolme muuta",
    answer: "Lyhyt vastaus", faq: "Lisää kysymyksiä", sources: "Lähteet", next: "Lue seuraavaksi",
    publisher: "Julkaisija", updated: "Päivitetty", minutes: "min lukuaika",
    note: "Yleistä tietoa, ei lääketieteellistä neuvontaa. Puhu omasta terveydestäsi terveydenhuollon ammattilaisen kanssa.",
  },
  home: {
    h1: [
      "Selkeyttä",
      "tinnituksen hoitoon."
    ],
    lead: "Rakennamme työtilaa, jossa kuulonhuollon ammattilaiset voivat tarkastella arvioinnin havaintoja, äänisuunnitelmia ja seurantamerkintöjä yhdessä paikassa.",
    explore: "Tutustu hoitopolkuun",
    clinicians: {
      label: "Ammattilaisille",
      title: "Mitä katoaa käyntien välillä?",
      text: "Vertaa alkuperäisiä muistiinpanoja siihen, mitä seurantakäynnillä tuli esiin. Valitse asiat, jotka haluat ottaa puheeksi seuraavalla kerralla.",
      link: "Tutustu klinikkapilottiin",
      alt: "Kaksi ihmistä keskustelee muistiinpanoista pöydän ääressä, pöydällä on kuulokkeet"
    },
    patients: {
      label: "Potilaille",
      title: [
        "Ennen",
        "seuraavaa käyntiä."
      ],
      more: "Lisää potilaille",
      faq: [
        {
          title: "Voinko käyttää HermoHealthia nyt?",
          body: "HermoHealth on vielä kehitteillä. Tämä sivusto esittelee ehdotettua työtilaa. Se ei tarjoa henkilökohtaista arviointia, diagnoosia tai hoitoa."
        },
        {
          title: "Kuka kävisi äänisuunnitelmani läpi?",
          body: "Ehdotetussa työnkulussa pätevä kuulonhuollon ammattilainen kävisi vaihtoehdot läpi kanssasi ja vastaisi kliinisistä päätöksistä."
        },
        {
          title: "Voinko lähettää teille kuulotietoni?",
          body: "Pidä tietosi yksityisinä ja keskustele niistä suoraan terveydenhuollon ammattilaisesi kanssa. HermoHealthin yhteystietosivu on tarkoitettu ammattilaisten ja yritysten yhteydenottoihin."
        }
      ]
    },
    closing: {
      title: [
        "Onko sinulla kysymys,",
        "jota kannattaa tutkia?"
      ],
      research: "Keskustele tutkimuksesta"
    }
  },
  widgets: {
    disclaimer: "Havainnollistava prototyyppi. Ei kliinistä tietoa.",
    art: {
      forms: [
        "Resonanssi",
        "Interferenssi",
        "Vaihesiirto",
        "Kuuntelu"
      ],
      fig: "Kuva",
      play: "Toista animaatio",
      pause: "Keskeytä animaatio",
      prev: "Edellinen teos",
      next: "Seuraava teos"
    },
    care: {
      label: "Hoitopolku",
      title: [
        "Kaikki alkaa",
        "kuuntelemisesta."
      ],
      text: "Ensimmäisellä käynnillä kerrottu voi olla tärkeää vielä kuukausien päästä. Näin ehdotamme, että keskustelu jatkuu.",
      alt: "Nainen järven rannalla",
      group: "Esikatsele hoidon vaihetta",
      preview: "Esikatsele:",
      link: "Tutustu hoitopolkuun",
      steps: [
        {
          field: "Ensikäynti",
          note: "Keskustelussa nousi esiin kaksi tilannetta: palaverit työssä ja hiljaiset illat kotona.",
          title: "Arvioi ja ymmärrä",
          description: "Aloita siitä, miten henkilö kuvaa tinnitustaan. Säilytä kuvaus ammattilaisen havaintojen rinnalla."
        },
        {
          field: "Suunnitelman läpikäynti",
          note: "Ammattilainen piti työn ja kodin erillään, jotta kumpaankin tilanteeseen voidaan palata.",
          title: "Käy läpi ja suunnittele",
          description: "Ammattilainen käy mahdolliset äänisuunnitelmat läpi potilaan kanssa ja kirjaa, miksi tiettyyn tapaan päädyttiin."
        },
        {
          field: "Keskustelulista",
          note: "Tarkista seuraavalla käynnillä, pitävätkö alkuperäiset työ- ja kotirutiinit yhä paikkansa.",
          title: "Arki ohjauksen tuella",
          description: "Sopikaa, mistä seuraavaksi keskustellaan ja mitkä päätökset vaativat ammattilaisen arvion."
        },
        {
          field: "Seurantamerkintä",
          note: "Esiin tuli uusi vuororytmi. Aiempi iltarutiini on yhä tallessa.",
          title: "Seuraa",
          description: "Palatkaa aiempaan suunnitelmaan, kirjatkaa muutokset ja päättäkää yhdessä, mihin palataan."
        }
      ]
    },
    workspace: {
      region: "Vuorovaikutteinen työtilan konsepti",
      bar: "Työtilan esikatselu",
      fictional: "Kuvitteellinen tapaus 01",
      visit: "Käynti",
      of: "/",
      choose: "Valitse käynti",
      summary: "Käynnin yhteenveto",
      nextTalk: "Seuraava keskustelu",
      show: "Näytä tausta",
      hide: "Piilota tausta",
      next: "Seuraava käynti",
      restart: "Aloita alusta",
      notes: [
        {
          name: "Ensikäynti",
          title: "Mikä toi meidät tänne?",
          record: "Keskustelu koski kuuntelemista työssä ja hiljaisia iltoja kotona.",
          next: "Vertaa kahta tilannetta suunnitelman läpikäynnissä.",
          reason: "Ensimmäinen keskustelu herätti eri kysymyksiä työstä ja kodista. Pidä molemmat mielessä."
        },
        {
          name: "Suunnitelma",
          title: "Mitä sovimme?",
          record: "Ammattilainen ja henkilö kävivät läpi äänivaihtoehdot kumpaankin tilanteeseen.",
          next: "Palaa valintojen perusteluihin seurantakäynnillä.",
          reason: "Työstä ja kodista keskusteltiin erikseen, koska ensikäynnillä tunnistettiin kaksi eri tilannetta."
        },
        {
          name: "Seuranta",
          title: "Mikä on muuttunut?",
          record: "Keskustelussa palattiin alkuperäiseen suunnitelmaan. Esiin tuli uusi työaikataulu.",
          next: "Käy työtilanne uudelleen läpi ammattilaisen kanssa.",
          reason: "Aiempi keskustelu perustui erilaiseen työpäivään. Alkuperäiset iltamerkinnät ovat yhä vertailtavissa."
        }
      ]
    },
    desk: {
      region: "Käyntien vertailu",
      bar: "Käyntien vertailu",
      selected: "valittu",
      agenda: "Seuraavan käynnin aiheet",
      legend: "Mihin meidän pitäisi palata?",
      first: "Ensikäynti",
      follow: "Seuranta",
      reset: "Palauta",
      edit: "Muokkaa valintaa",
      previewAgenda: "Näytä aiheet",
      topics: [
        {
          name: "Palaverit työssä",
          before: "Säännölliset palaverit päivisin",
          after: "Palavereja on nyt kahdessa vuorossa",
          prompt: "Miten uusi vuororytmi vaikuttaa alkuperäiseen työtä koskevaan suunnitelmaan?"
        },
        {
          name: "Illat kotona",
          before: "Hiljaista aikaa työn jälkeen",
          after: "Iltarutiini ennallaan",
          prompt: "Sopiiko aiempi iltasuunnitelma yhä kodin rutiineihin?"
        },
        {
          name: "Suunnitelman perustelut",
          before: "Erilliset merkinnät työstä ja kodista",
          after: "Työtilanne on käytävä läpi",
          prompt: "Mitkä syyt työn ja kodin erottamiseen pätevät yhä?"
        }
      ]
    },
    research: {
      label: "Tutkimuskysymykset",
      region: "Tutkimussuunnitelman esikatselu",
      draft: "Tutkimusrungon luonnos",
      stages: [
        "Valmistele",
        "Tutki",
        "Arvioi"
      ],
      back: "Takaisin teokseen",
      explore: "Katso tutkimusrunko",
      group: "Tutkimusaihe",
      link: "Katso näytön nykytilanne",
      status: "HermoHealth on kehitteillä. Tuotteen toimivuus, turvallisuus ja kliininen hyöty on vielä arvioitava.",
      topics: [
        {
          topic: "Toistettavuus",
          steps: [
            "Pidä tilanne ja menetelmä samoina kahdella kerralla.",
            "Vertaa jokaista havaintoa sen toistoon ja vertailumittaukseen.",
            "Tarkastele eroja ja kirjaa mahdolliset vaihtelun syyt."
          ],
          question: "Antaisiko toinen mittaus saman tuloksen kuin ensimmäinen?",
          method: "Haluamme verrata toistettuja mittauksia samoissa olosuhteissa ja tarkistaa ne sitten sopivaa vertailumenetelmää vasten."
        },
        {
          topic: "Käytettävyys",
          steps: [
            "Anna ammattilaiselle työtilan esikatselun kuvitteellinen tapaus.",
            "Pyydä häntä jäljittämään työtä koskeva suunnitelma ensikäyntiin.",
            "Kirjaa, mitkä perustelujen osat olivat vaikeita löytää."
          ],
          question: "Löytääkö ammattilainen suunnitelman perustelut?",
          method: "Ehdotetussa käytettävyystutkimuksessa ammattilaiset selvittäisivät päätöksen taustan kuvitteellisten kirjausten avulla. Etsisimme puuttuvia tietoja ja kohtia, joissa punainen lanka katoaa."
        },
        {
          topic: "Kliininen merkitys",
          steps: [
            "Keskustele merkityksellisistä tuloksista potilaiden ja ammattilaisten kanssa.",
            "Sovi, miten ja milloin tulosta arvioitaisiin.",
            "Tarkista tutkimusasetelma ja tarvittavat luvat ennen tutkimuksen aloittamista."
          ],
          question: "Mitkä muutokset ovat tärkeitä hoitoa saavalle ihmiselle?",
          method: "Haluamme valita merkitykselliset tulokset ja sopia tutkimusasetelmasta ammattilaisten ja tutkijoiden kanssa ennen kliinisen hyödyn arviointia."
        }
      ]
    }
  }
};

export default fi;
