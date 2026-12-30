import type { Dict } from "./en";

const sv: Dict = {
  pages: {
    technology: {
      metaTitle: "Program för tinnitusbedömning: så fungerar det",
      eyebrow: "Teknik",
      title: "Så är HermoHealth tänkt att fungera.",
      description: "Hur HermoHealth ska samla bedömning, ljudplan och uppföljning vid tinnitus, och vad vi fortfarande måste testa.",
      intro: "Vi utvecklar ett program som samlar anteckningar från bedömningen, ljudplanen och uppföljningen på ett ställe. Hörselvårdspersonal granskar varje steg.",
      sections: [
        {
          kind: "steps",
          title: "Så är det tänkt att informationen ska flöda",
          items: [
            {
              title: "Informationen samlas",
              body: "Vårdgivarens fynd, personens egen beskrivning och svar på frågeformulär sparas i en gemensam strukturerad journalanteckning."
            },
            {
              title: "En yrkesperson går igenom den",
              body: "Hörselvårdspersonalen kontrollerar anteckningen, lägger till sammanhang och avgör vad som är viktigt."
            },
            {
              title: "En ljudplan diskuteras",
              body: "Möjliga ljudalternativ dokumenteras tillsammans med skälen till varje val."
            },
            {
              title: "Anteckningen växer med tiden",
              body: "Varje uppföljning läggs till i samma anteckning, så att tidigare beslut är lätta att hitta."
            }
          ]
        },
        {
          kind: "cards",
          title: "Vad vi fortfarande behöver testa",
          items: [
            {
              title: "Mätning",
              body: "Stämmer upprepade mätningar överens med varandra och med en vedertagen referensmetod?"
            },
            {
              title: "Användbarhet",
              body: "Hittar vårdgivaren den information som behövs under ett vanligt besök?"
            },
            {
              title: "Säkerhet och integritet",
              body: "Vilka skydd behövs för ljudnivåer, personuppgifter och behörighet?"
            }
          ]
        }
      ],
      cta: {
        label: "Boka en visning",
        href: "/contact#demo"
      }
    },
    "care-program": {
      metaTitle: "Vårdförlopp vid tinnitus, från bedömning till uppföljning",
      eyebrow: "Vårdförlopp",
      title: "Från bedömning till uppföljning.",
      description: "Vårdförloppet vi föreslår vid tinnitus, från första bedömningen till uppföljningen, under ledning av en vårdgivare.",
      intro: "Vi föreslår ett vårdförlopp där vårdgivare och patient kan ta upp samtalet där de slutade sist. Det är inget behandlingsprogram och ersätter inte medicinsk vård.",
      sections: [
        {
          kind: "steps",
          title: "Fyra steg, en gemensam anteckning",
          items: [
            {
              title: "Bedöma",
              body: "Vårdgivaren sammanställer fynden och antecknar hur personen beskriver sin tinnitus."
            },
            {
              title: "Gå igenom och planera",
              body: "Personen och vårdgivaren diskuterar lämpliga alternativ. Skälen skrivs ned tillsammans med planen."
            },
            {
              title: "Hantera med vägledning",
              body: "Personen följer råden från sin egen vårdgivare."
            },
            {
              title: "Följa upp",
              body: "De tittar på vad som har förändrats och bestämmer tillsammans vad som ska göras härnäst."
            }
          ]
        },
        {
          kind: "cards",
          title: "Vem gör vad",
          items: [
            {
              title: "Personen med tinnitus",
              body: "Berättar om sin vardag, ställer frågor och deltar i besluten."
            },
            {
              title: "Vårdgivaren",
              body: "Bedömer, förklarar och ansvarar för de kliniska besluten."
            },
            {
              title: "HermoHealth",
              body: "Är tänkt att hålla ordning på informationen. Det fattar inga vårdbeslut."
            }
          ]
        }
      ],
      cta: {
        label: "Se arbetsflödet för vårdgivare",
        href: "/clinicians"
      }
    },
    clinicians: {
      metaTitle: "Arbetsyta för tinnitus i hörselvården",
      eyebrow: "För vårdgivare",
      title: "En arbetsyta för hörselvårdspersonal.",
      description: "En arbetsyta för tinnitus under utveckling, för hörselvårdspersonal. Boka en visning av prototypen eller prata med oss om ett pilotprojekt.",
      intro: "Vi vill hålla ihop dina anteckningar från bedömningen, planen du godkänner och uppföljningen. Först behöver vi lära oss var dagens arbetssätt kostar dig tid.",
      sections: [
        {
          kind: "cards",
          title: "Var det är tänkt att hjälpa",
          items: [
            {
              title: "Före besöket",
              body: "Se tidigare anteckningar och öppna frågor på ett ställe."
            },
            {
              title: "Under besöket",
              body: "Jämför det som sades förra gången med det som har förändrats."
            },
            {
              title: "Efter besöket",
              body: "Håll ihop planen och skälen bakom den till nästa besök."
            }
          ]
        },
        {
          kind: "steps",
          title: "Så kan ett pilotprojekt gå till",
          items: [
            {
              title: "Samtal",
              body: "Vi lär känna din mottagning, dina patienter och ert nuvarande arbetsflöde."
            },
            {
              title: "Genomförbarhet",
              body: "Vi undersöker tillsammans om konceptet passar och vad som behöver ändras."
            },
            {
              title: "Överenskommet protokoll",
              body: "Roller, dataskydd, etik och tillstånd är klara innan något påbörjas."
            },
            {
              title: "Utvärdering",
              body: "Resultaten granskas öppet, även det som inte fungerade."
            }
          ]
        }
      ],
      cta: {
        label: "Diskutera ett pilotprojekt",
        href: "/contact#pilot"
      }
    },
    evidence: {
      metaTitle: "Tinnitusforskning och vad vi fortfarande testar",
      eyebrow: "Vetenskap och evidens",
      title: "Vad som har testats och vad som inte har det.",
      description: "Vad tinnitusforskningen visar och vilka frågor om HermoHealth som fortfarande är öppna.",
      intro: "Forskare har studerat tinnitus och tinnitusvård i årtionden. Ingen av de studierna visar att HermoHealth fungerar. Det måste vi fortfarande testa.",
      sections: [
        {
          kind: "table",
          title: "Var HermoHealth står i dag",
          head: [
            "Fråga",
            "Läget i dag",
            "Nästa steg"
          ],
          rows: [
            [
              "Stämmer upprepade mätningar överens?",
              "Inte fastställt",
              "Studie med upprepade mätningar mot en referensmetod"
            ],
            [
              "Kan vårdgivare använda det i det dagliga arbetet?",
              "Inte fastställt",
              "Användbarhetstester med fiktiva anteckningar"
            ],
            [
              "Är det säkert, och är uppgifterna skyddade?",
              "Under utformning",
              "Genomgång av risker och dataskydd före ett pilotprojekt"
            ],
            [
              "Har patienterna nytta av det?",
              "Inte fastställt",
              "En lämplig klinisk studie med nödvändiga tillstånd"
            ]
          ]
        },
        {
          kind: "cards",
          title: "Vad den allmänna forskningen säger",
          items: [
            {
              title: "Tinnitus är vanligt",
              body: "En översikt från 2022 uppskattade att omkring 14 procent av alla vuxna har någon form av tinnitus och omkring 2 procent en svår form."
            },
            {
              title: "Stöd kan hjälpa",
              body: "Hälsomyndigheter nämner rådgivning, kognitiv beteendeterapi, hörapparater och ljudterapi som sätt att hantera tinnitus."
            },
            {
              title: "Det finns inget säkert botemedel",
              body: "Inget läkemedel är godkänt specifikt för tinnitus. Var försiktig med produkter som lovar att bota."
            }
          ]
        },
        {
          kind: "sources",
          title: "Källor",
          body: [
            "Publikationerna beskriver tinnitus i allmänhet. Ingen av dem utvärderar HermoHealth. Vår seniora rådgivare dr Hamid Jalilvand är en av författarna till artikeln från 2024."
          ]
        }
      ],
      cta: {
        label: "Diskutera forskningssamarbete",
        href: "/contact#research"
      }
    },
    patients: {
      metaTitle: "Hjälp vid tinnitus: förbered ditt besök",
      eyebrow: "För patienter",
      title: "Hjälp vid tinnitus.",
      description: "Så förbereder du dig för ett besök om tinnitus, och vad HermoHealth kan och inte kan göra i dag.",
      intro: "Tinnitus påverkar människor på olika sätt. HermoHealth utvecklas som stöd för vård som leds av en vårdgivare. Den här webbplatsen kan inte ställa diagnos eller ge personliga medicinska råd.",
      sections: [
        {
          kind: "steps",
          title: "Förbered dig inför ett besök",
          items: [
            {
              title: "Lägg märke till när det stör dig",
              body: "Tänk på platser och tider: på jobbet, på kvällen eller när du försöker sova."
            },
            {
              title: "Skriv ned dina frågor",
              body: "En kort lista hjälper dig att komma ihåg vad du vill fråga."
            },
            {
              title: "Ta med det du redan har",
              body: "Tidigare hörselprov och en lista över dina läkemedel kan vara till nytta."
            },
            {
              title: "Kom överens om nästa steg",
              body: "Fråga vad som händer härnäst och när du bör komma tillbaka."
            }
          ]
        },
        {
          kind: "notice",
          title: "Behåll dina hälsouppgifter för dig själv",
          body: [
            "Skicka inte symtom, journaler eller andra hälsouppgifter till oss."
          ]
        }
      ],
      cta: {
        label: "Läs om tinnitus",
        href: "/tinnitus"
      }
    },
    tinnitus: {
      metaTitle: "Tinnitus: orsaker, vård och när du ska söka hjälp",
      eyebrow: "Om tinnitus",
      title: "Ett ljud som bara du kan höra.",
      description: "Vad tinnitus är, vad det kan bero på, hur det hanteras och när du ska söka vård.",
      intro: "Tinnitus innebär att du hör ett ljud, till exempel ringande, surrande eller väsande, utan att det finns någon yttre källa. Sidan ger allmän information från offentliga hälsokällor.",
      sections: [
        {
          kind: "cards",
          title: "Grunderna",
          items: [
            {
              title: "Hur det låter",
              body: "Ljudet beskrivs som ringande, brummande, visslande, dånande eller väsande. Det kan höras i ett öra, i båda öronen eller i huvudet, och det kan komma och gå."
            },
            {
              title: "Vad det kan bero på",
              body: "Hörselnedsättning och högt buller är vanliga orsaker. Även öronvax, öroninfektioner, vissa läkemedel och skador på huvud eller nacke kan spela in. Ibland hittar man ingen orsak."
            },
            {
              title: "Hur det hanteras",
              body: "Om det finns en orsak som går att behandla kan det hjälpa att behandla den. Annars är rådgivning, kognitiv beteendeterapi, hörapparater och ljudterapi vanliga alternativ."
            },
            {
              title: "Så skyddar du hörseln",
              body: "Sänk volymen, ta pauser från höga ljud och använd hörselskydd i bullriga miljöer."
            }
          ]
        },
        {
          kind: "notice",
          title: "Sök akut vård",
          body: [
            "Ring 112 eller uppsök en akutmottagning om tinnitus börjar efter en huvudskada eller kommer tillsammans med plötslig hörselnedsättning, svaghet i ansiktet eller en känsla av att allt snurrar (yrsel)."
          ]
        },
        {
          kind: "text",
          title: "När du bör boka tid",
          body: [
            "Kontakta läkare om tinnitus varar längre än tre månader, blir värre, slår i takt med pulsen eller påverkar sömn, humör eller koncentration."
          ]
        },
        {
          kind: "sources",
          title: "Källor",
          body: [
            "Sidan ger allmän information. Den ersätter inte råd från hälso- och sjukvårdspersonal."
          ]
        }
      ],
      cta: {
        label: "Information för patienter",
        href: "/patients"
      }
    },
    about: {
      eyebrow: "Om HermoHealth",
      title: "Vi gör tinnitusvården lättare att förstå och följa upp.",
      description: "Vilka vi är, varför vi arbetar med tinnitusvård och varför vi börjar i Finland.",
      intro: "Vi bygger ett program för vårdgivare som håller ihop bedömningen, ljudplanen och uppföljningen.",
      sections: [
        {
          kind: "cards",
          title: "Vad vi värdesätter",
          items: [
            {
              title: "Kliniskt ansvar",
              body: "Vårdbesluten är vårdgivarens. Vårt program är ett stöd."
            },
            {
              title: "Tydlig evidens",
              body: "Vi berättar vad som har testats och vad som inte har det."
            },
            {
              title: "Tillgängligt för alla",
              body: "Vi skriver enkelt, och på fyra språk."
            },
            {
              title: "Samarbete",
              body: "Vi vill lära oss av vårdgivare, forskare och människor som lever med tinnitus."
            }
          ]
        },
        {
          kind: "text",
          title: "Varför Finland",
          body: [
            "HermoHealth håller på att startas som ett nytt företag i Finland av tre medgrundare. Finland är vår tänkta första marknad och platsen där vi vill validera vårt arbete.",
            "Vi vill lära oss av hörselvårdspersonal och forskningsorganisationer där innan vi växer vidare."
          ]
        }
      ],
      cta: {
        label: "Möt teamet",
        href: "/team"
      }
    },
    research: {
      eyebrow: "Forskning och partnerskap",
      title: "Låt oss ta reda på vad som fungerar.",
      description: "Vad vi vill studera om program för tinnitusvård, och hur forskare och mottagningar kan samarbeta med oss.",
      intro: "Vi pratar gärna med hörselvårdspersonal, forskare och testmiljöer för hälsoteknik.",
      sections: [
        {
          kind: "cards",
          title: "Frågor vi vill studera",
          items: [
            {
              title: "Repeterbarhet",
              body: "Skulle en andra mätning stämma överens med den första?"
            },
            {
              title: "Användbarhet",
              body: "Hittar vårdgivaren skälet bakom en plan?"
            },
            {
              title: "Kliniskt värde",
              body: "Vilka förändringar är viktiga för den som får vård?"
            }
          ]
        },
        {
          kind: "steps",
          title: "Från fråga till protokoll",
          items: [
            {
              title: "En gemensam fråga",
              body: "Vi enas om en fråga som är värd att besvara."
            },
            {
              title: "Genomgång av genomförbarhet",
              body: "Vi ser över tid, personer, data och risker."
            },
            {
              title: "Protokoll",
              body: "Krav på säkerhet, etik och regelverk skrivs ned och godkänns."
            },
            {
              title: "Öppen granskning",
              body: "Resultaten diskuteras med alla som har deltagit."
            }
          ]
        }
      ],
      cta: {
        label: "Diskutera forskningssamarbete",
        href: "/contact#research"
      }
    },
    roadmap: {
      eyebrow: "Utvecklingsplan",
      title: "Vad vi planerar att göra, i ordning.",
      description: "HermoHealths planerade utvecklingssteg, från koncept till bredare användning.",
      intro: "I den här ordningen planerar vi att arbeta. Varje steg beror på vad vi lär oss i det föregående, så vi lovar inga datum.",
      sections: [
        {
          kind: "steps",
          title: "Planerade steg",
          items: [
            {
              tag: "Nu",
              title: "Koncept och prototyp",
              body: "Vi utformar arbetsflödet och visar det med fiktiva anteckningar."
            },
            {
              tag: "Härnäst",
              title: "Synpunkter från vårdgivare",
              body: "Hörselvårdspersonal testar konceptet och berättar vad som inte fungerar."
            },
            {
              tag: "Härnäst",
              title: "Kontroll av mätningar",
              body: "Vi jämför upprepade mätningar med varandra och med en referensmetod."
            },
            {
              tag: "Senare",
              title: "Pilotprojekt i Finland",
              body: "Ett litet pilotprojekt med en mottagning, när nödvändiga tillstånd och avtal finns på plats."
            },
            {
              tag: "Senare",
              title: "Bredare användning",
              body: "Bara om evidensen stöder det och regelkraven är uppfyllda."
            }
          ]
        }
      ],
      cta: {
        label: "Delta i ett pilotprojekt",
        href: "/contact#pilot"
      }
    },
    faq: {
      eyebrow: "Frågor och svar",
      title: "Frågor och korta svar.",
      description: "Korta svar om HermoHealth, läget i dag, integritet och samarbete.",
      intro: "Vad HermoHealth är i dag och vad det inte är.",
      sections: [
        {
          kind: "faq",
          items: [
            {
              title: "Vad är HermoHealth?",
              body: "En digital arbetsyta under utveckling. Den ska hjälpa hörselvårdspersonal att hålla ordning på bedömning, planering och uppföljning av tinnitus."
            },
            {
              title: "Finns det tillgängligt nu?",
              body: "Nej. Vi visar konceptet med fiktiva exempel och söker vårdgivare och forskare att diskutera det med."
            },
            {
              title: "Behandlar eller botar HermoHealth tinnitus?",
              body: "Nej. Vi gör inga påståenden om behandling. Den kliniska nyttan måste studeras först."
            },
            {
              title: "Är det en godkänd medicinteknisk produkt?",
              body: "Nej. Vilka regler som gäller beror på det slutliga avsedda ändamålet, och det bedöms före all klinisk användning."
            },
            {
              title: "Vem fattar besluten om vården?",
              body: "En kvalificerad yrkesperson tillsammans med patienten. Programvaran är tänkt att stödja det samtalet."
            },
            {
              title: "Är anteckningarna på webbplatsen verkliga?",
              body: "Nej. Alla fall som visas här är fiktiva och innehåller inga patientuppgifter."
            },
            {
              title: "Vilka språk kommer ni att stödja?",
              body: "Webbplatsen finns på engelska, finska, svenska och tyska. Plattformens språk bestäms under utvecklingen."
            },
            {
              title: "Hur kan min mottagning eller forskargrupp delta?",
              body: "Hör av dig via kontaktsidan och berätta kort om din organisation och din fråga."
            }
          ]
        }
      ],
      cta: {
        label: "Kontakta oss",
        href: "/contact"
      }
    },
    contact: {
      eyebrow: "Kontakta HermoHealth",
      title: "Hör av dig.",
      description: "Kontakta HermoHealth om en visning, ett pilotprojekt, forskning eller affärsfrågor.",
      intro: "Prata med oss om en visning, ett pilotprojekt på en mottagning, forskning eller allmänna affärsfrågor.",
      sections: [
        {
          kind: "cards",
          title: "Vad du kan berätta för oss",
          items: [
            {
              tag: "demo",
              title: "Boka en visning",
              body: "Din roll, din organisation och vad du vill se."
            },
            {
              tag: "pilot",
              title: "Diskutera ett pilotprojekt",
              body: "Vilken typ av mottagning du har, ert nuvarande arbetsflöde och problemet ni vill lösa."
            },
            {
              tag: "research",
              title: "Forskningssamarbete",
              body: "Ditt område, din forskningsfråga och vilken typ av samarbete du tänker dig."
            },
            {
              tag: "general",
              title: "Allmänna frågor",
              body: "Frågor om affärer, media och annat yrkesmässigt."
            }
          ]
        },
        {
          kind: "notice",
          title: "Detta är ingen vårdtjänst",
          body: [
            "Skicka inte symtom, diagnoser, journaler eller andra hälsouppgifter. Ring 112 i en nödsituation."
          ]
        }
      ]
    },
    privacy: {
      eyebrow: "Integritet",
      title: "Integritetspolicy.",
      description: "Hur HermoHealths webbplats hanterar personuppgifter.",
      intro: "Webbplatsen är byggd för att samla in så lite som möjligt. Den har inga konton, inga formulär, ingen reklam och ingen besöksstatistik.",
      sections: [
        {
          kind: "text",
          title: "Vem som driver webbplatsen",
          body: [
            "Webbplatsen drivs av HermoHealths grundarteam. HermoHealth håller på att startas som företag i Finland. Vi lägger till registrerat namn, företagsnummer och adress här när de finns."
          ]
        },
        {
          kind: "text",
          title: "Vad vi inte samlar in",
          body: [
            "Vi sätter inga kakor och använder inga spårningsverktyg. Typsnitt och bilder laddas från vår egen webbplats."
          ]
        },
        {
          kind: "text",
          title: "Tekniska uppgifter",
          body: [
            "När du öppnar en sida behandlar vår driftleverantör Railway tekniska uppgifter som din IP-adress, tidpunkten, vilken sida du begärt och vilken webbläsare du har. Det behövs för att leverera webbplatsen och hålla den säker. Den rättsliga grunden är vårt berättigade intresse av att driva en säker webbplats.",
            "Webbplatsen körs på servrar inom Europeiska unionen. Railway är ett företag i USA, så vissa tekniska uppgifter kan behandlas där. Uppgifterna sparas bara under en begränsad tid."
          ]
        },
        {
          kind: "text",
          title: "Om du kontaktar oss",
          body: [
            "Vi använder det du skickar för att svara dig. Om du skriver till oss på LinkedIn gäller även LinkedIns egen integritetspolicy. Mejl till oss levereras via Cloudflare, ett företag i USA. Skicka inga hälsouppgifter."
          ]
        },
        {
          kind: "text",
          title: "Dina rättigheter",
          body: [
            "Du kan begära tillgång till dina personuppgifter och be om rättelse, radering eller begränsning. Du kan också invända mot att de används. Skriv i så fall till admin@hermohealth.com.",
            "Du kan klaga hos en dataskyddsmyndighet. I Finland är det Dataombudsmannens byrå (tietosuoja.fi)."
          ]
        },
        {
          kind: "text",
          title: "Ändringar",
          body: [
            "Vi uppdaterar policyn om webbplatsen ändras, till exempel om vi lägger till ett kontaktformulär. Senast uppdaterad den 29 december 2026."
          ]
        }
      ]
    },
    legal: {
      eyebrow: "Rättslig information",
      title: "Information om en produkt under utveckling.",
      description: "Villkor för HermoHealths webbplats och information om medicinskt innehåll.",
      intro: "Genom att använda webbplatsen godtar du att den bara ger allmän information.",
      sections: [
        {
          kind: "text",
          title: "Inga medicinska råd",
          body: [
            "Webbplatsen ger inga medicinska råd, diagnoser eller behandlingar. Prata med kvalificerad hälso- och sjukvårdspersonal om din egen hälsa."
          ]
        },
        {
          kind: "text",
          title: "Produktens status",
          body: [
            "HermoHealth är under utveckling. Det säljs inte och är inte tillgängligt för klinisk användning. Funktioner, planer och avsett ändamål kan ändras."
          ]
        },
        {
          kind: "text",
          title: "Exempel och bilder",
          body: [
            "Alla anteckningar och fall som visas är fiktiva. Scenerna på webbplatsen är illustrationer. Bortsett från porträtten på teamsidan visar de inga verkliga patienter, mottagningar eller partner."
          ]
        },
        {
          kind: "text",
          title: "Innehåll och upphovsrätt",
          body: [
            "Texterna, bilderna och varumärket på webbplatsen tillhör HermoHealth eller används med tillstånd. Fråga oss innan du återanvänder dem. Webbplatsen är gjord av Ashavid."
          ]
        },
        {
          kind: "text",
          title: "Länkar",
          body: [
            "Vi länkar till andra webbplatser för mer information. Vi ansvarar inte för deras innehåll."
          ]
        },
        {
          kind: "text",
          title: "Företagsuppgifter",
          body: [
            "HermoHealth håller på att startas som företag i Finland. Registrerade uppgifter publiceras här när de finns. Du når oss på admin@hermohealth.com. Senast uppdaterad den 29 december 2026."
          ]
        }
      ]
    },
    accessibility: {
      eyebrow: "Tillgänglighet",
      title: "En webbplats som fler kan använda.",
      description: "Tillgänglighetsarbetet och läget i dag för HermoHealths webbplats.",
      intro: "Vårt mål är att följa riktlinjerna för tillgängligt webbinnehåll (WCAG) 2.2, nivå AA.",
      sections: [
        {
          kind: "text",
          title: "Vad vi har gjort",
          body: [
            "Du kan använda webbplatsen med tangentbord. Texten kan förstoras och layouten anpassas till små skärmar. Animationer stannar om din enhet är inställd på minskad rörelse. Webbplatsen har inget ljud."
          ]
        },
        {
          kind: "text",
          title: "Vad vi har kontrollerat",
          body: [
            "Vi kör automatiska tillgänglighetstester på varje sida på alla språk. En fullständig granskning med personer som använder hjälpmedel har ännu inte gjorts, så vi påstår inte att alla krav är uppfyllda."
          ]
        },
        {
          kind: "text",
          title: "Berätta om ett problem",
          body: [
            "Om något inte fungerar för dig, berätta det via kontaktsidan. Skriv gärna vilken sida det gällde och vad som hände."
          ]
        }
      ],
      cta: {
        label: "Kontakta oss",
        href: "/contact"
      }
    }
  },
  meta: {
    title: "HermoHealth: klarhet i tinnitusvården",
    description: "HermoHealth utvecklar ett program som hjälper hörselvårdspersonal att hålla ihop bedömning, ljudplan och uppföljning vid tinnitus."
  },
  common: {
    skip: "Hoppa till innehållet",
    home: "HermoHealths startsida",
    primaryNav: "Huvudmeny",
    mobileNav: "Mobilmeny",
    openMenu: "Öppna menyn",
    closeMenu: "Stäng menyn",
    backToTop: "Till toppen",
    getInTouch: "Kontakta oss",
    requestDemo: "Boka en visning",
    language: "Språk",
    platform: "Ett program för hörselvårdspersonal, under utveckling.",
    product: "Produkt",
    audiences: "Målgrupper",
    company: "Företag",
    information: "Information",
    
    madeBy: "Webbplatsen är gjord av",
    newTab: "öppnas i en ny flik",
    sampleTitle: "Utforska en exempelanteckning",
    sampleText: "Växla mellan besöken och se hur en vårdgivare kan spåra ett beslut till ett tidigare samtal. Välj ”Visa sammanhang” för att se tanken bakom varje anteckning.",
    notFoundEyebrow: "Sidan hittades inte",
    notFoundTitle: "Vi kunde inte hitta sidan.",
    notFoundText: "Sidan kan ha flyttats eller så är adressen ofullständig.",
    goHome: "Till startsidan",
    founders: "Kontakta teamet",
    foundersText: "Du når vår vd och vår ledande forskare direkt på LinkedIn.",
    emailText: "Du kan också mejla oss."
  },
  labels: {
    articles: "Artiklar", technology: "Teknik",
    "care-program": "Vårdförlopp",
    evidence: "Evidens",
    clinicians: "För vårdgivare",
    patients: "För patienter",
    tinnitus: "Om tinnitus",
    about: "Om oss",
    team: "Team",
    research: "Forskning",
    roadmap: "Utvecklingsplan",
    faq: "Vanliga frågor",
    contact: "Kontakt",
    privacy: "Integritet",
    legal: "Rättslig information",
    accessibility: "Tillgänglighet"
  },
  team: {
    meet: "Möt teamet",
    eyebrow: "Vårt team",
    title: "Människorna bakom HermoHealth.",
    description: "Möt grundarna och den seniora rådgivaren som utvecklar HermoHealth, ett program för tinnitusvård.",
    intro: "Tre grundare med bakgrund inom digital hälsa, medicinteknik samt psykisk hälsa och välbefinnande, med vägledning av en erfaren forskare i audiologi. Alla har arbetat med projektet i mer än två år.",
    portrait: "Porträtt av",
    linkedin: "på LinkedIn",
    cta: "Om HermoHealth",
    advisor: {
      line: "Audiolog med doktorsexamen. Försteförfattare till en långtidsstudie om tinnitus med 974 patienter.",
      label: "Vetenskaplig rådgivning",
      role: "Senior rådgivare och ledande forskare",
      bio: [
        "Audiolog med doktorsexamen, specialiserad på tinnitus och hörapparater. Vägleder forskningen bakom HermoHealth.",
        "Har varit biträdande professor i audiologi vid Shahid Beheshti University of Medical Sciences i Teheran och har arbetat i 14 år med veteraner som har hörselnedsättning och tinnitus. Försteförfattare till en långtidsstudie om tinnitus med 974 patienter."
      ],
      publications: "Utvalda publikationer",
      note: "Publikationerna är oberoende av HermoHealth och utvärderar det inte.",
      more: "Läs hela profilen"
    },
    people: [
      {
        role: "Grundare och vd",
        bio: "Leder HermoHealth. Arbetar med digital hälsa, telemedicin och medicinteknik."
      },
      {
        role: "Medgrundare och marknadschef",
        bio: "Leder marknadsföringen. Har 3–5 års erfarenhet inom psykisk hälsa och välbefinnande."
      },
      {
        role: "Medgrundare och operativ chef",
        bio: "Leder den operativa verksamheten. Har mer än 10 års erfarenhet av digital hälsa, telemedicin och medicinteknik."
      }
    ]
  },
  product: {
    label: "Produkten",
    title: ["Mät tinnitusen.", "Forma ljudet."],
    text: "Fyra sammanlänkade vyer tar kliniken från det första hörselprovet till en ljudplan. Varje steg är utformat för att bygga vidare på det förra.",
    group: "Välj en vy",
    note: "Vyer från prototypen i HermoHealths design, med exempeldata.",
    screens: [
      { title: "Hörselprov", body: "Se båda öronen sida vid sida. Audiogrammet sparas i patientens uppgifter.", alt: "Audiogram med hörselkurvor för höger och vänster öra" },
      { title: "Ljudmatchning", body: "Återskapa ljudet som personen hör med 17 band från 63 Hz till 20 kHz.", alt: "Vy för ljudmatchning med spektrum och en frekvensmixer med 17 band" },
      { title: "Tinnituskarta", body: "Markera tonhöjd och styrka på samma karta, för ett öra i taget eller båda.", alt: "Tinnituskarta med konturlinjer runt en punkt vid 4 100 hertz och 52 procents styrka" },
      { title: "Ljuddesign", body: "Filtrera ett ljud runt tinnitusfrekvensen och jämför före och efter.", alt: "Vy för ljuddesign där ett smalt band vid 4 100 hertz har tagits bort ur ljudet" },
    ],
    edgeTitle: "Det här skiljer HermoHealth från andra",
    edge: [
      { title: "Planen börjar med en mätning", body: "Varje ljudplan ska gå att spåra tillbaka till den tinnitusprofil som mätts hos just den personen." },
      { title: "Vårdgivaren har sista ordet", body: "Programmet föreslår. En hörselspecialist granskar planen och godkänner den." },
      { title: "Ingen hörapparat behövs", body: "Det körs i webbläsaren med hörlurar och är inte bundet till något hörapparatsmärke." },
      { title: "Samma uppgifter från början till slut", body: "Hörselprov, ljudmatchning, plan och uppföljning finns bland samma patientuppgifter i stället för i olika program." },
      { title: "Bygger på publicerad forskning", body: "Grunden är en tinnitusmodell som publicerades i Scientific Reports 2024. Vår ledande forskare är en av författarna." },
      { title: "Patentansökan inlämnad", body: "Vår internationella ansökan från december 2025 gäller metoden som först mäter och sedan justerar ljudet." },
    ],
  },
  articles: {
    metaTitle: "Artiklar om tinnitus: orsaker, sömn, ljud och vård", title: "Tinnitus på vanlig svenska.",
    description: "Tjugo korta artiklar om tinnitus och hörsel: orsaker, sömn, hörselprov, behandling, buller och barn. Alla artiklar anger sina källor.",
    intro: "Korta svar på vanliga frågor om tinnitus och hörsel. Varje artikel anger vilka publikationer den bygger på.",
    home: ["Läs mer om", "tinnitus."], all: "Alla artiklar", shuffle: "Visa tre andra",
    answer: "Kort svar", faq: "Fler frågor", sources: "Källor", next: "Läs vidare",
    publisher: "Utgivare", updated: "Uppdaterad", minutes: "min läsning",
    note: "Allmän information, inte medicinsk rådgivning. Prata med vården om din egen hälsa.",
  },
  home: {
    h1: [
      "Klarhet i",
      "tinnitusvården."
    ],
    lead: "Vi bygger en arbetsyta där hörselvårdspersonal kan se fynd från bedömningen, ljudplaner och uppföljningsanteckningar på samma ställe.",
    explore: "Utforska vårdförloppet",
    clinicians: {
      label: "För vårdgivare",
      title: "Vad går förlorat mellan besöken?",
      text: "Jämför de ursprungliga anteckningarna med det som kom upp vid uppföljningen. Välj det du vill ta med till nästa samtal.",
      link: "Läs om pilotprojekt",
      alt: "Två personer diskuterar anteckningar vid ett skrivbord bredvid ett par hörlurar"
    },
    patients: {
      label: "För patienter",
      title: [
        "Inför ditt",
        "nästa besök."
      ],
      more: "Mer för patienter",
      faq: [
        {
          title: "Kan jag använda HermoHealth i dag?",
          body: "HermoHealth är fortfarande under utveckling. Webbplatsen förklarar den föreslagna arbetsytan. Den erbjuder ingen personlig bedömning, diagnos eller behandling."
        },
        {
          title: "Vem skulle gå igenom min ljudplan?",
          body: "I det föreslagna arbetsflödet går kvalificerad hörselvårdspersonal igenom alternativen med dig och ansvarar för de kliniska besluten."
        },
        {
          title: "Kan jag skicka mina hörseluppgifter till er?",
          body: "Behåll dina uppgifter för dig själv. Prata om dem direkt med din vårdgivare. HermoHealths kontaktsida är till för yrkesmässiga och affärsmässiga frågor."
        }
      ]
    },
    closing: {
      title: [
        "Har du en fråga",
        "värd att studera?"
      ],
      research: "Diskutera forskning"
    }
  },
  widgets: {
    disclaimer: "Illustrativ prototyp. Inga kliniska data.",
    art: {
      forms: [
        "Resonans",
        "Interferens",
        "Fasförskjutning",
        "Lyssnande"
      ],
      fig: "Fig.",
      play: "Spela animationen",
      pause: "Pausa animationen",
      prev: "Föregående verk",
      next: "Nästa verk"
    },
    care: {
      label: "Vårdförlopp",
      title: [
        "Det börjar med att",
        "lyssna."
      ],
      text: "Det någon berättar vid första besöket kan vara viktigt flera månader senare. Så här föreslår vi att samtalet hålls levande.",
      alt: "En kvinna vid en sjö",
      group: "Förhandsvisa ett steg i vården",
      preview: "Förhandsvisa:",
      link: "Utforska vårdförloppet",
      steps: [
        {
          field: "Första besöket",
          note: "Två situationer kom upp i samtalet: möten på jobbet och lugna kvällar hemma.",
          title: "Bedöma och förstå",
          description: "Börja med hur personen beskriver sin tinnitus. Spara beskrivningen bredvid vårdgivarens fynd."
        },
        {
          field: "Genomgång av planen",
          note: "Vårdgivaren höll isär jobb och hem så att man kan återkomma till båda.",
          title: "Gå igenom och planera",
          description: "Vårdgivaren går igenom möjliga ljudplaner med patienten och antecknar varför ett visst upplägg valdes."
        },
        {
          field: "Att diskutera",
          note: "Kontrollera vid nästa besök om rutinerna på jobbet och hemma fortfarande gäller.",
          title: "Hantera med vägledning",
          description: "Kom överens om vad ni ska diskutera härnäst och vilka beslut som kräver en professionell bedömning."
        },
        {
          field: "Uppföljningsanteckning",
          note: "Ett nytt skiftschema kom upp. Den tidigare kvällsrutinen finns kvar i anteckningen.",
          title: "Följa upp",
          description: "Gå tillbaka till den tidigare planen, dokumentera förändringar och bestäm tillsammans vad ni ska återkomma till."
        }
      ]
    },
    workspace: {
      region: "Interaktivt koncept för arbetsytan",
      bar: "Förhandsvisning av arbetsytan",
      fictional: "Fiktivt fall 01",
      visit: "Besök",
      of: "av",
      choose: "Välj ett besök",
      summary: "Sammanfattning av besöket",
      nextTalk: "Nästa samtal",
      show: "Visa sammanhang",
      hide: "Dölj sammanhang",
      next: "Nästa besök",
      restart: "Börja om",
      notes: [
        {
          name: "Första besöket",
          title: "Vad förde oss hit?",
          record: "Samtalet handlade om att lyssna på jobbet och om lugna kvällar hemma.",
          next: "Jämför de två situationerna när planen gås igenom.",
          reason: "Det första samtalet väckte olika frågor om jobbet och hemmet. Ha båda i åtanke."
        },
        {
          name: "Plan",
          title: "Vad kom vi överens om?",
          record: "Vårdgivaren och personen gick igenom ljudalternativ för varje situation.",
          next: "Återkom till skälen bakom valen vid uppföljningen.",
          reason: "Jobb och hem diskuterades var för sig eftersom det första besöket visade två skilda situationer."
        },
        {
          name: "Uppföljning",
          title: "Vad har förändrats?",
          record: "Samtalet återkom till den ursprungliga planen. Ett nytt arbetsschema togs upp.",
          next: "Gå igenom arbetssituationen igen med vårdgivaren.",
          reason: "Det tidigare samtalet utgick från en annan arbetsdag. De ursprungliga kvällsanteckningarna finns kvar att jämföra med."
        }
      ]
    },
    desk: {
      region: "Jämförelse av besök",
      bar: "Jämförelse av besök",
      selected: "valda",
      agenda: "Att ta upp vid nästa besök",
      legend: "Vad ska vi återkomma till?",
      first: "Första besöket",
      follow: "Uppföljning",
      reset: "Återställ",
      edit: "Ändra urvalet",
      previewAgenda: "Visa punkterna",
      topics: [
        {
          name: "Möten på jobbet",
          before: "Regelbundna möten dagtid",
          after: "Mötena sträcker sig nu över två skift",
          prompt: "Hur påverkar det nya skiftschemat den ursprungliga planen för jobbet?"
        },
        {
          name: "Kvällar hemma",
          before: "Lugn stund efter jobbet",
          after: "Kvällsrutinen är oförändrad",
          prompt: "Passar den tidigare kvällsplanen fortfarande rutinerna hemma?"
        },
        {
          name: "Skäl bakom planen",
          before: "Separata anteckningar för jobb och hem",
          after: "Arbetssituationen behöver ses över",
          prompt: "Vilka skäl att skilja på jobb och hem gäller fortfarande?"
        }
      ]
    },
    research: {
      label: "Forskningsfrågor",
      region: "Förhandsvisning av studieprotokoll",
      draft: "Utkast till studieupplägg",
      stages: [
        "Förbered",
        "Utforska",
        "Granska"
      ],
      back: "Tillbaka till verket",
      explore: "Se studieupplägget",
      group: "Forskningsämne",
      link: "Se läget för evidensen",
      status: "HermoHealth är under utveckling. Produktens prestanda, säkerhet och kliniska nytta måste fortfarande utvärderas.",
      topics: [
        {
          topic: "Repeterbarhet",
          steps: [
            "Håll miljön och metoden lika vid två tillfällen.",
            "Para ihop varje observation med dess upprepning och en referensmätning.",
            "Undersök skillnader och dokumentera möjliga orsaker till variation."
          ],
          question: "Skulle en andra mätning stämma överens med den första?",
          method: "Vi vill jämföra upprepade mätningar under samma förhållanden och sedan kontrollera dem mot en lämplig referensmetod."
        },
        {
          topic: "Användbarhet",
          steps: [
            "Ge en vårdgivare det fiktiva fallet från arbetsytans förhandsvisning.",
            "Be vårdgivaren spåra planen för jobbet tillbaka till det första besöket.",
            "Anteckna vilka delar av resonemanget som var svåra att hitta."
          ],
          question: "Hittar vårdgivaren skälet bakom en plan?",
          method: "I en föreslagen användbarhetsstudie skulle vårdgivare använda fiktiva anteckningar för att rekonstruera ett beslut. Vi skulle leta efter saknade detaljer och ställen där den röda tråden försvinner."
        },
        {
          topic: "Kliniskt värde",
          steps: [
            "Diskutera betydelsefulla utfall med patienter och vårdgivare.",
            "Kom överens om hur och när ett utfall ska bedömas.",
            "Granska studieupplägget och nödvändiga tillstånd före varje undersökning."
          ],
          question: "Vilka förändringar är viktiga för den som får vård?",
          method: "Vi vill välja betydelsefulla utfall tillsammans med vårdgivare och forskare och enas om ett studieupplägg innan den kliniska nyttan utvärderas."
        }
      ]
    }
  }
};

export default sv;
