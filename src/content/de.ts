import type { Dict } from "./en";

const de: Dict = {
  pages: {
    technology: {
      metaTitle: "Software für die Tinnitus-Diagnostik: so funktioniert sie",
      eyebrow: "Technologie",
      title: "So soll HermoHealth funktionieren.",
      description: "Wie HermoHealth Befunde, Klangplan und Verlaufskontrolle bei Tinnitus zusammenhalten soll und was wir noch prüfen müssen.",
      intro: "Wir entwickeln eine Software, die Befunde, Klangplan und Verlaufsnotizen an einem Ort zusammenhält. Eine Fachperson für Hörversorgung prüft jeden Schritt.",
      sections: [
        {
          kind: "steps",
          title: "So sollen die Informationen fließen",
          items: [
            {
              title: "Informationen werden erfasst",
              body: "Befunde der Fachperson, die eigene Beschreibung der betroffenen Person und Antworten aus Fragebögen stehen in einer strukturierten Akte."
            },
            {
              title: "Eine Fachperson prüft sie",
              body: "Die Fachperson für Hörversorgung prüft die Akte, ergänzt den Zusammenhang und entscheidet, was wichtig ist."
            },
            {
              title: "Ein Klangplan wird besprochen",
              body: "Mögliche Klangoptionen werden zusammen mit der Begründung für jede Wahl dokumentiert."
            },
            {
              title: "Die Akte wächst mit der Zeit",
              body: "Jede Verlaufskontrolle kommt in dieselbe Akte. So bleiben frühere Entscheidungen leicht auffindbar."
            }
          ]
        },
        {
          kind: "cards",
          title: "Was wir noch prüfen müssen",
          items: [
            {
              title: "Messung",
              body: "Stimmen wiederholte Messungen miteinander und mit einer anerkannten Referenzmethode überein?"
            },
            {
              title: "Bedienbarkeit",
              body: "Finden Fachpersonen die nötigen Informationen während eines normalen Termins?"
            },
            {
              title: "Sicherheit und Datenschutz",
              body: "Welche Schutzmaßnahmen brauchen Lautstärke, personenbezogene Daten und Zugriffsrechte?"
            }
          ]
        }
      ],
      cta: {
        label: "Demo anfragen",
        href: "/contact#demo"
      }
    },
    "care-program": {
      metaTitle: "Versorgungsweg bei Tinnitus, von Untersuchung bis Verlauf",
      eyebrow: "Versorgungsweg",
      title: "Von der Untersuchung bis zur Verlaufskontrolle.",
      description: "Unser Vorschlag für den Versorgungsweg bei Tinnitus: fachlich geleitet, von der ersten Untersuchung bis zur Verlaufskontrolle.",
      intro: "Wir schlagen einen Ablauf vor, bei dem beide Seiten das Gespräch dort fortsetzen können, wo es beim letzten Termin aufgehört hat. Er ist kein Behandlungsprogramm und ersetzt keine medizinische Versorgung.",
      sections: [
        {
          kind: "steps",
          title: "Vier Schritte, eine gemeinsame Akte",
          items: [
            {
              title: "Untersuchen",
              body: "Die Fachperson ordnet die Befunde und hält fest, wie die betroffene Person ihren Tinnitus beschreibt."
            },
            {
              title: "Besprechen und planen",
              body: "Die betroffene Person und die Fachperson besprechen geeignete Optionen. Die Gründe werden zusammen mit dem Plan notiert."
            },
            {
              title: "Begleitet umsetzen",
              body: "Die betroffene Person folgt den Empfehlungen ihrer eigenen medizinischen Fachperson."
            },
            {
              title: "Verlauf kontrollieren",
              body: "Beide sehen sich an, was sich verändert hat, und entscheiden gemeinsam über den nächsten Schritt."
            }
          ]
        },
        {
          kind: "cards",
          title: "Wer macht was",
          items: [
            {
              title: "Die Person mit Tinnitus",
              body: "Beschreibt den Alltag, stellt Fragen und entscheidet mit."
            },
            {
              title: "Die Fachperson",
              body: "Untersucht, erklärt und bleibt für klinische Entscheidungen verantwortlich."
            },
            {
              title: "HermoHealth",
              body: "Soll die Informationen geordnet halten. Klinische Entscheidungen trifft es nicht."
            }
          ]
        }
      ],
      cta: {
        label: "Arbeitsablauf für Fachpersonen ansehen",
        href: "/clinicians"
      }
    },
    clinicians: {
      metaTitle: "Tinnitus-Arbeitsbereich für Fachpersonen",
      eyebrow: "Für Fachpersonen",
      title: "Ein Arbeitsbereich für Fachpersonen der Hörversorgung.",
      description: "Ein Arbeitsbereich für die Tinnitus-Versorgung, noch in Entwicklung. Fragen Sie nach einer Demo oder sprechen Sie mit uns über ein Pilotprojekt.",
      intro: "Wir wollen Ihre Befunde, den von Ihnen freigegebenen Plan und die Verlaufskontrolle zusammenhalten. Zuerst müssen wir lernen, wo die heutigen Abläufe Sie Zeit kosten.",
      sections: [
        {
          kind: "cards",
          title: "Wo es helfen soll",
          items: [
            {
              title: "Vor dem Termin",
              body: "Sie sehen die bisherige Akte und offene Fragen an einem Ort."
            },
            {
              title: "Während des Termins",
              body: "Sie vergleichen, was beim letzten Mal gesagt wurde, mit dem, was sich verändert hat."
            },
            {
              title: "Nach dem Termin",
              body: "Der Plan und seine Gründe bleiben für den nächsten Besuch zusammen."
            }
          ]
        },
        {
          kind: "steps",
          title: "So könnte ein Pilotprojekt ablaufen",
          items: [
            {
              title: "Gespräch",
              body: "Wir lernen Ihre Praxis oder Klinik, Ihre Patientinnen und Patienten und Ihren heutigen Ablauf kennen."
            },
            {
              title: "Machbarkeit",
              body: "Wir prüfen gemeinsam, ob das Konzept passt und was sich ändern müsste."
            },
            {
              title: "Vereinbarter Prüfplan",
              body: "Rollen, Datenschutz, Ethik und Genehmigungen sind geklärt, bevor etwas beginnt."
            },
            {
              title: "Auswertung",
              body: "Ergebnisse werden offen besprochen, auch das, was nicht funktioniert hat."
            }
          ]
        }
      ],
      cta: {
        label: "Pilotprojekt besprechen",
        href: "/contact#pilot"
      }
    },
    evidence: {
      metaTitle: "Tinnitus-Forschung und was wir noch prüfen",
      eyebrow: "Wissenschaft und Evidenz",
      title: "Was geprüft ist und was nicht.",
      description: "Was die Tinnitus-Forschung zeigt und welche Fragen zu HermoHealth noch offen sind.",
      intro: "Tinnitus und seine Versorgung werden seit Jahrzehnten erforscht. Keine dieser Studien zeigt, dass HermoHealth funktioniert. Das müssen wir erst noch prüfen.",
      sections: [
        {
          kind: "table",
          title: "Wo HermoHealth heute steht",
          head: [
            "Frage",
            "Stand heute",
            "Nächster Schritt"
          ],
          rows: [
            [
              "Stimmen wiederholte Messungen überein?",
              "Nicht belegt",
              "Studie mit Wiederholungsmessungen gegen eine Referenzmethode"
            ],
            [
              "Können Fachpersonen es im Alltag nutzen?",
              "Nicht belegt",
              "Tests zur Bedienbarkeit mit fiktiven Akten"
            ],
            [
              "Ist es sicher und sind die Daten geschützt?",
              "In Ausarbeitung",
              "Prüfung von Risiken und Datenschutz vor jedem Pilotprojekt"
            ],
            [
              "Nützt es den Patientinnen und Patienten?",
              "Nicht belegt",
              "Eine geeignete klinische Studie mit den nötigen Genehmigungen"
            ]
          ]
        },
        {
          kind: "cards",
          title: "Was die allgemeine Forschung sagt",
          items: [
            {
              title: "Tinnitus ist häufig",
              body: "Eine Übersichtsarbeit von 2022 schätzt, dass etwa 14 % der Erwachsenen eine Form von Tinnitus haben und etwa 2 % eine schwere Form."
            },
            {
              title: "Unterstützung kann helfen",
              body: "Gesundheitsbehörden nennen Beratung, kognitive Verhaltenstherapie, Hörgeräte und Klangtherapie als Möglichkeiten, mit Tinnitus umzugehen."
            },
            {
              title: "Es gibt keine sichere Heilung",
              body: "Kein Medikament ist speziell für Tinnitus zugelassen. Seien Sie vorsichtig bei Produkten, die Heilung versprechen."
            }
          ]
        },
        {
          kind: "sources",
          title: "Quellen",
          body: [
            "Diese Veröffentlichungen beschreiben Tinnitus allgemein. Keine davon bewertet HermoHealth. Dr. Hamid Jalilvand, Senior-Beratung bei HermoHealth, hat den Artikel von 2024 mitverfasst."
          ]
        }
      ],
      cta: {
        label: "Forschungskooperation besprechen",
        href: "/contact#research"
      }
    },
    patients: {
      metaTitle: "Hilfe bei Tinnitus: den Termin vorbereiten",
      eyebrow: "Für Patientinnen und Patienten",
      title: "Hilfe bei Tinnitus.",
      description: "Wie Sie sich auf einen Termin wegen Tinnitus vorbereiten und was HermoHealth heute kann und nicht kann.",
      intro: "Tinnitus wirkt sich bei jedem Menschen anders aus. HermoHealth wird entwickelt, um eine fachlich geleitete Versorgung zu unterstützen. Diese Website kann keinen Tinnitus diagnostizieren und keine persönliche medizinische Beratung geben.",
      sections: [
        {
          kind: "steps",
          title: "Einen Termin vorbereiten",
          items: [
            {
              title: "Achten Sie darauf, wann es stört",
              body: "Denken Sie an Orte und Zeiten: bei der Arbeit, am Abend oder beim Einschlafen."
            },
            {
              title: "Schreiben Sie Ihre Fragen auf",
              body: "Eine kurze Liste hilft Ihnen, an alles zu denken."
            },
            {
              title: "Bringen Sie mit, was Sie schon haben",
              body: "Frühere Hörtests und eine Liste Ihrer Medikamente können für die Fachperson nützlich sein."
            },
            {
              title: "Vereinbaren Sie den nächsten Schritt",
              body: "Fragen Sie, wie es weitergeht und wann Sie wiederkommen sollen."
            }
          ]
        },
        {
          kind: "notice",
          title: "Behalten Sie Gesundheitsdaten für sich",
          body: [
            "Bitte senden Sie uns keine Symptome, Patientenakten oder andere Gesundheitsdaten."
          ]
        }
      ],
      cta: {
        label: "Mehr über Tinnitus lesen",
        href: "/tinnitus"
      }
    },
    tinnitus: {
      metaTitle: "Tinnitus: Ursachen, Hilfe und wann zum Arzt",
      eyebrow: "Über Tinnitus",
      title: "Ein Geräusch, das nur Sie hören.",
      description: "Was Tinnitus ist, welche Ursachen er haben kann, wie man damit umgeht und wann Sie ärztliche Hilfe brauchen.",
      intro: "Tinnitus bedeutet, dass Sie ein Geräusch wie Klingeln, Summen oder Zischen hören, obwohl es keine äußere Quelle gibt. Diese Seite bietet allgemeine Informationen aus öffentlichen Gesundheitsquellen.",
      sections: [
        {
          kind: "cards",
          title: "Das Wichtigste",
          items: [
            {
              title: "Wie es klingt",
              body: "Betroffene beschreiben Klingeln, Brummen, Pfeifen, Rauschen oder Zischen. Das Geräusch kann in einem Ohr, in beiden Ohren oder im Kopf sein, und es kann kommen und gehen."
            },
            {
              title: "Was die Ursache sein kann",
              body: "Hörverlust und starker Lärm sind häufige Ursachen. Auch Ohrenschmalz, Ohrinfektionen, manche Medikamente und Verletzungen an Kopf oder Hals können eine Rolle spielen. Manchmal findet man keine Ursache."
            },
            {
              title: "Wie man damit umgeht",
              body: "Gibt es eine behandelbare Ursache, kann deren Behandlung helfen. Sonst sind Beratung, kognitive Verhaltenstherapie, Hörgeräte und Klangtherapie übliche Möglichkeiten."
            },
            {
              title: "So schützen Sie Ihr Gehör",
              body: "Stellen Sie die Lautstärke niedriger, machen Sie Pausen von lauten Geräuschen und tragen Sie in lauter Umgebung einen Gehörschutz."
            }
          ]
        },
        {
          kind: "notice",
          title: "Holen Sie sofort medizinische Hilfe",
          body: [
            "Rufen Sie 112 an oder gehen Sie in die Notaufnahme, wenn der Tinnitus nach einer Kopfverletzung beginnt oder zusammen mit plötzlichem Hörverlust, Schwäche im Gesicht oder Drehschwindel auftritt."
          ]
        },
        {
          kind: "text",
          title: "Wann Sie einen Termin vereinbaren sollten",
          body: [
            "Gehen Sie zum Arzt oder zur Ärztin, wenn der Tinnitus länger als drei Monate dauert, stärker wird, im Takt Ihres Pulses schlägt oder Schlaf, Stimmung oder Konzentration beeinträchtigt."
          ]
        },
        {
          kind: "sources",
          title: "Quellen",
          body: [
            "Diese Seite enthält allgemeine Informationen. Sie ersetzt nicht den Rat einer medizinischen Fachperson."
          ]
        }
      ],
      cta: {
        label: "Informationen für Patientinnen und Patienten",
        href: "/patients"
      }
    },
    about: {
      eyebrow: "Über HermoHealth",
      title: "Wir machen die Tinnitus-Versorgung verständlicher und besser nachvollziehbar.",
      description: "Wer wir sind, warum wir an der Tinnitus-Versorgung arbeiten und warum wir in Finnland beginnen.",
      intro: "Wir entwickeln Software für Fachpersonen, die Untersuchung, Klangplan und Verlaufskontrolle zusammenhält.",
      sections: [
        {
          kind: "cards",
          title: "Was uns wichtig ist",
          items: [
            {
              title: "Klinische Verantwortung",
              body: "Klinische Entscheidungen trifft die Fachperson. Unsere Software hilft ihr dabei."
            },
            {
              title: "Klare Evidenz",
              body: "Wir sagen, was geprüft ist und was nicht."
            },
            {
              title: "Zugang für alle",
              body: "Wir schreiben einfach und in vier Sprachen."
            },
            {
              title: "Zusammenarbeit",
              body: "Wir möchten von Fachpersonen, Forschenden und Menschen lernen, die mit Tinnitus leben."
            }
          ]
        },
        {
          kind: "text",
          title: "Warum Finnland",
          body: [
            "HermoHealth wird von drei Gründungsmitgliedern als neues Start-up in Finnland aufgebaut. Finnland ist unser geplanter erster Markt und der Ort, an dem wir unsere Arbeit validieren wollen.",
            "Wir möchten dort von Fachpersonen der Hörversorgung und von Forschungseinrichtungen lernen, bevor wir weiter wachsen."
          ]
        }
      ],
      cta: {
        label: "Das Team kennenlernen",
        href: "/team"
      }
    },
    research: {
      eyebrow: "Forschung und Partnerschaften",
      title: "Finden wir heraus, was funktioniert.",
      description: "Was wir an Software für die Tinnitus-Versorgung untersuchen wollen und wie Forschende und Kliniken mitarbeiten können.",
      intro: "Wir freuen uns auf Gespräche mit Fachpersonen der Hörversorgung, Forschenden und Testumgebungen für Gesundheitstechnologie.",
      sections: [
        {
          kind: "cards",
          title: "Fragen, die wir untersuchen wollen",
          items: [
            {
              title: "Wiederholbarkeit",
              body: "Würde eine zweite Messung mit der ersten übereinstimmen?"
            },
            {
              title: "Bedienbarkeit",
              body: "Findet eine Fachperson den Grund hinter einem Plan?"
            },
            {
              title: "Klinischer Nutzen",
              body: "Welche Veränderungen sind für die versorgte Person wichtig?"
            }
          ]
        },
        {
          kind: "steps",
          title: "Von der Frage zum Prüfplan",
          items: [
            {
              title: "Eine gemeinsame Frage",
              body: "Wir einigen uns auf eine Frage, deren Antwort sich lohnt."
            },
            {
              title: "Prüfung der Machbarkeit",
              body: "Wir betrachten Zeit, Beteiligte, Daten und Risiken."
            },
            {
              title: "Prüfplan",
              body: "Anforderungen an Sicherheit, Ethik und Regulierung werden festgehalten und genehmigt."
            },
            {
              title: "Offene Auswertung",
              body: "Die Ergebnisse werden mit allen Beteiligten besprochen."
            }
          ]
        }
      ],
      cta: {
        label: "Forschungskooperation besprechen",
        href: "/contact#research"
      }
    },
    roadmap: {
      eyebrow: "Entwicklungsplan",
      title: "Was wir vorhaben, der Reihe nach.",
      description: "Die geplanten Entwicklungsschritte von HermoHealth, vom Konzept bis zur breiteren Nutzung.",
      intro: "In dieser Reihenfolge wollen wir arbeiten. Jeder Schritt hängt davon ab, was wir im vorherigen lernen. Deshalb versprechen wir keine Termine.",
      sections: [
        {
          kind: "steps",
          title: "Geplante Schritte",
          items: [
            {
              tag: "Jetzt",
              title: "Konzept und Prototyp",
              body: "Wir gestalten den Arbeitsablauf und zeigen ihn mit fiktiven Akten."
            },
            {
              tag: "Als Nächstes",
              title: "Rückmeldungen von Fachpersonen",
              body: "Fachpersonen der Hörversorgung testen das Konzept und sagen uns, was nicht funktioniert."
            },
            {
              tag: "Als Nächstes",
              title: "Prüfung der Messungen",
              body: "Wir vergleichen wiederholte Messungen miteinander und mit einer Referenzmethode."
            },
            {
              tag: "Später",
              title: "Pilotprojekt in Finnland",
              body: "Ein kleines Pilotprojekt mit einer Klinik, nach den nötigen Genehmigungen und Vereinbarungen."
            },
            {
              tag: "Später",
              title: "Breitere Nutzung",
              body: "Nur wenn die Evidenz dafür spricht und die regulatorischen Anforderungen erfüllt sind."
            }
          ]
        }
      ],
      cta: {
        label: "An einem Pilotprojekt teilnehmen",
        href: "/contact#pilot"
      }
    },
    faq: {
      eyebrow: "Fragen und Antworten",
      title: "Fragen und kurze Antworten.",
      description: "Kurze Antworten zu HermoHealth, zum Stand der Entwicklung, zum Datenschutz und zur Zusammenarbeit.",
      intro: "Was HermoHealth heute ist und was nicht.",
      sections: [
        {
          kind: "faq",
          items: [
            {
              title: "Was ist HermoHealth?",
              body: "Ein digitaler Arbeitsbereich in Entwicklung. Er soll Fachpersonen der Hörversorgung helfen, Untersuchung, Planung und Verlaufskontrolle bei Tinnitus zu ordnen."
            },
            {
              title: "Ist es schon verfügbar?",
              body: "Nein. Wir zeigen das Konzept mit fiktiven Beispielen und suchen Fachpersonen und Forschende, die mit uns darüber sprechen."
            },
            {
              title: "Behandelt oder heilt HermoHealth Tinnitus?",
              body: "Nein. Wir machen keine Aussagen zu einer Behandlung. Der klinische Nutzen muss erst untersucht werden."
            },
            {
              title: "Ist es ein zugelassenes Medizinprodukt?",
              body: "Nein. Welche Regeln gelten, hängt von der endgültigen Zweckbestimmung ab. Das wird vor jeder klinischen Nutzung geprüft."
            },
            {
              title: "Wer entscheidet über die Versorgung?",
              body: "Eine qualifizierte Fachperson gemeinsam mit der Patientin oder dem Patienten. Die Software soll dieses Gespräch unterstützen."
            },
            {
              title: "Sind die Akten auf dieser Website echt?",
              body: "Nein. Alle gezeigten Fälle sind fiktiv und enthalten keine Patientendaten."
            },
            {
              title: "Welche Sprachen werden unterstützt?",
              body: "Diese Website gibt es auf Englisch, Finnisch, Schwedisch und Deutsch. Über die Sprachen der Plattform wird während der Entwicklung entschieden."
            },
            {
              title: "Wie kann meine Klinik oder Forschungsgruppe mitmachen?",
              body: "Melden Sie sich über die Kontaktseite und beschreiben Sie kurz Ihre Einrichtung und Ihre Frage."
            }
          ]
        }
      ],
      cta: {
        label: "Kontakt aufnehmen",
        href: "/contact"
      }
    },
    contact: {
      eyebrow: "Kontakt zu HermoHealth",
      title: "Schreiben Sie uns.",
      description: "Kontakt zu HermoHealth: Demo, Pilotprojekt, Forschung und geschäftliche Fragen.",
      intro: "Sprechen Sie mit uns über eine Demo, ein Pilotprojekt in Ihrer Klinik, Forschung oder allgemeine geschäftliche Fragen.",
      sections: [
        {
          kind: "cards",
          title: "Was Sie uns mitteilen können",
          items: [
            {
              tag: "demo",
              title: "Demo anfragen",
              body: "Ihre Funktion, Ihre Einrichtung und was Sie sehen möchten."
            },
            {
              tag: "pilot",
              title: "Pilotprojekt besprechen",
              body: "Die Art Ihrer Klinik, Ihr heutiger Ablauf und das Problem, das Sie lösen möchten."
            },
            {
              tag: "research",
              title: "Forschungskooperation",
              body: "Ihr Fachgebiet, Ihre Forschungsfrage und die Art der Zusammenarbeit, an die Sie denken."
            },
            {
              tag: "general",
              title: "Allgemeine Fragen",
              body: "Geschäftliche Fragen, Medienanfragen und andere berufliche Anliegen."
            }
          ]
        },
        {
          kind: "notice",
          title: "Dies ist kein medizinischer Dienst",
          body: [
            "Bitte senden Sie keine Symptome, Diagnosen, Patientenakten oder andere Gesundheitsdaten. Rufen Sie im Notfall 112 an."
          ]
        }
      ]
    },
    privacy: {
      eyebrow: "Datenschutz",
      title: "Datenschutzerklärung.",
      description: "Wie die HermoHealth-Website mit personenbezogenen Daten umgeht.",
      intro: "Diese Website erhebt so wenig Daten wie möglich. Es gibt keine Konten, keine Formulare, keine Werbung und keine Besucheranalyse.",
      sections: [
        {
          kind: "text",
          title: "Wer diese Website betreibt",
          body: [
            "Die Website wird vom Gründungsteam von HermoHealth betrieben. HermoHealth wird derzeit als Unternehmen in Finnland aufgebaut. Wir ergänzen hier den eingetragenen Namen, die Unternehmensnummer und die Anschrift, sobald sie vorliegen."
          ]
        },
        {
          kind: "text",
          title: "Was wir nicht erheben",
          body: [
            "Wir setzen keine Cookies und nutzen keine Tracking-Werkzeuge. Schriften und Bilder werden von unserer eigenen Website geladen."
          ]
        },
        {
          kind: "text",
          title: "Technische Daten",
          body: [
            "Wenn Sie eine Seite öffnen, verarbeitet unser Hosting-Anbieter Railway technische Daten wie Ihre IP-Adresse, die Uhrzeit, die aufgerufene Seite und Ihren Browsertyp. Das ist nötig, um die Website auszuliefern und zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse am Betrieb einer sicheren Website.",
            "Die Website läuft auf Servern in der Europäischen Union. Railway ist ein Unternehmen in den USA, daher können einige technische Daten dort verarbeitet werden. Die Daten werden nur für begrenzte Zeit gespeichert."
          ]
        },
        {
          kind: "text",
          title: "Wenn Sie uns kontaktieren",
          body: [
            "Wir verwenden Ihre Angaben, um Ihnen zu antworten. Wenn Sie uns auf LinkedIn schreiben, gilt auch die Datenschutzrichtlinie von LinkedIn. E-Mails an uns werden über Cloudflare zugestellt, ein Unternehmen in den USA. Bitte senden Sie keine Gesundheitsdaten."
          ]
        },
        {
          kind: "text",
          title: "Ihre Rechte",
          body: [
            "Sie können Auskunft über Ihre personenbezogenen Daten sowie Berichtigung, Löschung oder Einschränkung verlangen. Sie können der Nutzung auch widersprechen. Schreiben Sie dazu an admin@hermohealth.com.",
            "Sie können sich bei einer Datenschutzbehörde beschweren. In Finnland ist das das Büro des Datenschutzbeauftragten (tietosuoja.fi)."
          ]
        },
        {
          kind: "text",
          title: "Änderungen",
          body: [
            "Wir aktualisieren diese Erklärung, wenn sich die Website ändert, zum Beispiel wenn ein Kontaktformular hinzukommt. Zuletzt aktualisiert am 29. Dezember 2026."
          ]
        }
      ]
    },
    legal: {
      eyebrow: "Rechtliche Hinweise",
      title: "Informationen über ein Produkt in Entwicklung.",
      description: "Nutzungsbedingungen und medizinischer Hinweis zur HermoHealth-Website.",
      intro: "Mit der Nutzung dieser Website akzeptieren Sie, dass sie nur allgemeine Informationen bietet.",
      sections: [
        {
          kind: "text",
          title: "Keine medizinische Beratung",
          body: [
            "Diese Website bietet keine medizinische Beratung, Diagnose oder Behandlung. Sprechen Sie mit einer qualifizierten medizinischen Fachperson über Ihre eigene Gesundheit."
          ]
        },
        {
          kind: "text",
          title: "Stand des Produkts",
          body: [
            "HermoHealth ist in Entwicklung. Es wird nicht verkauft und steht nicht für die klinische Nutzung zur Verfügung. Funktionen, Pläne und Zweckbestimmung können sich ändern."
          ]
        },
        {
          kind: "text",
          title: "Beispiele und Bilder",
          body: [
            "Alle gezeigten Akten und Fälle sind fiktiv. Die Szenen auf der Website sind Illustrationen. Abgesehen von den Porträts auf der Teamseite zeigen sie keine echten Patientinnen und Patienten, Kliniken oder Partner."
          ]
        },
        {
          kind: "text",
          title: "Inhalte und Urheberrecht",
          body: [
            "Texte, Bilder und Marke dieser Website gehören HermoHealth oder werden mit Erlaubnis verwendet. Bitte fragen Sie uns, bevor Sie sie weiterverwenden. Die Website wurde von Ashavid erstellt."
          ]
        },
        {
          kind: "text",
          title: "Links",
          body: [
            "Wir verlinken für weitere Informationen auf andere Websites. Für deren Inhalte sind wir nicht verantwortlich."
          ]
        },
        {
          kind: "text",
          title: "Angaben zum Unternehmen",
          body: [
            "HermoHealth wird derzeit als Unternehmen in Finnland aufgebaut. Die Registerangaben werden hier veröffentlicht, sobald sie vorliegen. Sie erreichen uns unter admin@hermohealth.com. Zuletzt aktualisiert am 29. Dezember 2026."
          ]
        }
      ]
    },
    accessibility: {
      eyebrow: "Barrierefreiheit",
      title: "Eine Website, die mehr Menschen nutzen können.",
      description: "Arbeit an der Barrierefreiheit und heutiger Stand der HermoHealth-Website.",
      intro: "Unser Ziel ist es, die Richtlinien für barrierefreie Webinhalte (WCAG) 2.2, Stufe AA, einzuhalten.",
      sections: [
        {
          kind: "text",
          title: "Was wir getan haben",
          body: [
            "Sie können die Website mit der Tastatur bedienen. Text lässt sich vergrößern, und das Layout passt sich kleinen Bildschirmen an. Animationen stoppen, wenn Ihr Gerät auf reduzierte Bewegung eingestellt ist. Die Website hat keinen Ton."
          ]
        },
        {
          kind: "text",
          title: "Was wir geprüft haben",
          body: [
            "Wir führen auf jeder Seite in jeder Sprache automatische Tests zur Barrierefreiheit durch. Eine vollständige Prüfung mit Menschen, die Hilfsmittel nutzen, steht noch aus. Deshalb behaupten wir nicht, alle Anforderungen zu erfüllen."
          ]
        },
        {
          kind: "text",
          title: "Melden Sie ein Problem",
          body: [
            "Wenn etwas bei Ihnen nicht funktioniert, schreiben Sie uns über die Kontaktseite. Bitte nennen Sie die Seite und was passiert ist."
          ]
        }
      ],
      cta: {
        label: "Kontakt aufnehmen",
        href: "/contact"
      }
    }
  },
  meta: {
    title: "HermoHealth: Klarheit in der Tinnitus-Versorgung",
    description: "HermoHealth entwickelt Software, mit der Fachpersonen der Hörversorgung Befunde, Klangpläne und Verlaufsnotizen bei Tinnitus zusammenhalten."
  },
  common: {
    skip: "Zum Inhalt springen",
    home: "HermoHealth-Startseite",
    primaryNav: "Hauptmenü",
    mobileNav: "Mobiles Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    backToTop: "Nach oben",
    getInTouch: "Kontakt aufnehmen",
    requestDemo: "Demo anfragen",
    language: "Sprache",
    platform: "Software für die Hörversorgung, zurzeit in Entwicklung.",
    product: "Produkt",
    audiences: "Zielgruppen",
    company: "Unternehmen",
    information: "Informationen",
    
    madeBy: "Website erstellt von",
    newTab: "öffnet in einem neuen Tab",
    sampleTitle: "Eine Beispielakte ansehen",
    sampleText: "Wechseln Sie zwischen den Terminen und sehen Sie, wie eine Fachperson eine Entscheidung zu einem früheren Gespräch zurückverfolgen könnte. Wählen Sie „Hintergrund zeigen“, um die Überlegung hinter jeder Notiz zu sehen.",
    notFoundEyebrow: "Seite nicht gefunden",
    notFoundTitle: "Diese Seite haben wir nicht gefunden.",
    notFoundText: "Die Seite wurde vielleicht verschoben oder die Adresse ist unvollständig.",
    goHome: "Zur Startseite",
    founders: "Das Team erreichen",
    foundersText: "Sie erreichen unsere Geschäftsführung und unsere Forschungsleitung direkt auf LinkedIn.",
    emailText: "Sie können uns auch per E-Mail schreiben."
  },
  labels: {
    articles: "Artikel", technology: "Technologie",
    "care-program": "Versorgungsweg",
    evidence: "Evidenz",
    clinicians: "Für Fachpersonen",
    patients: "Für Betroffene",
    tinnitus: "Über Tinnitus",
    about: "Über uns",
    team: "Team",
    research: "Forschung",
    roadmap: "Entwicklungsplan",
    faq: "Häufige Fragen",
    contact: "Kontakt",
    privacy: "Datenschutz",
    legal: "Rechtliche Hinweise",
    accessibility: "Barrierefreiheit"
  },
  team: {
    meet: "Das Team kennenlernen",
    eyebrow: "Unser Team",
    title: "Die Menschen hinter HermoHealth.",
    description: "Lernen Sie das Gründungsteam und die Senior-Beratung kennen, die HermoHealth entwickeln, eine Software für die Tinnitus-Versorgung.",
    intro: "Drei Gründungsmitglieder mit Erfahrung in digitaler Gesundheit, Medizinprodukten sowie psychischer Gesundheit und Wohlbefinden, wissenschaftlich begleitet durch langjährige Forschung in der Audiologie. Alle arbeiten seit mehr als zwei Jahren an diesem Projekt.",
    portrait: "Porträt von",
    linkedin: "auf LinkedIn",
    cta: "Über HermoHealth",
    advisor: {
      line: "Promoviert in Audiologie. Erstautorschaft einer Langzeitstudie zu Tinnitus mit 974 Patientinnen und Patienten.",
      label: "Wissenschaftliche Beratung",
      role: "Senior-Beratung und Forschungsleitung",
      bio: [
        "Promoviert in Audiologie, spezialisiert auf Tinnitus und Hörgeräte. Leitet die Forschung hinter HermoHealth an.",
        "War in der Assistenzprofessur für Audiologie an der Shahid Beheshti University of Medical Sciences in Teheran tätig und hat 14 Jahre lang mit Veteranen gearbeitet, die Hörverlust und Tinnitus haben. Erstautorschaft einer Langzeitstudie zu Tinnitus mit 974 Patientinnen und Patienten."
      ],
      publications: "Ausgewählte Veröffentlichungen",
      note: "Diese Veröffentlichungen sind unabhängig von HermoHealth und bewerten es nicht.",
      more: "Ganzes Profil lesen"
    },
    people: [
      {
        role: "Gründung und Geschäftsführung (CEO)",
        bio: "Leitet HermoHealth. Arbeitet in den Bereichen digitale Gesundheit, Telemedizin und Medizinprodukte."
      },
      {
        role: "Mitgründung und Marketingleitung (CMO)",
        bio: "Leitet das Marketing. 3 bis 5 Jahre Erfahrung in psychischer Gesundheit und Wohlbefinden."
      },
      {
        role: "Mitgründung und operative Leitung (COO)",
        bio: "Leitet das operative Geschäft. Mehr als 10 Jahre Erfahrung in digitaler Gesundheit, Telemedizin und Medizinprodukten."
      }
    ]
  },
  product: {
    label: "Das Produkt",
    title: ["Den Tinnitus messen.", "Den Klang formen."],
    text: "Vier verbundene Ansichten führen die Praxis vom ersten Hörtest zum Klangplan. Jeder Schritt soll auf dem vorherigen aufbauen.",
    group: "Ansicht wählen",
    note: "Ansichten aus dem Prototyp im Design von HermoHealth, mit Beispieldaten.",
    screens: [
      { title: "Hörtest", body: "Beide Ohren nebeneinander sehen. Das Audiogramm wird in der Patientenakte gespeichert.", alt: "Audiogramm mit Hörkurven für das rechte und das linke Ohr" },
      { title: "Klangabgleich", body: "Das gehörte Geräusch mit 17 Bändern von 63 Hz bis 20 kHz nachbilden.", alt: "Ansicht für den Klangabgleich mit Spektrum und Frequenzmischer mit 17 Bändern" },
      { title: "Tinnitus-Karte", body: "Tonhöhe und Stärke auf einer Karte markieren, für jedes Ohr oder für beide.", alt: "Tinnitus-Karte mit Konturlinien um einen Punkt bei 4.100 Hertz und 52 Prozent Stärke" },
      { title: "Klanggestaltung", body: "Einen Klang rund um die Tinnitusfrequenz filtern und vorher mit nachher vergleichen.", alt: "Ansicht zur Klanggestaltung, in der bei 4.100 Hertz ein schmales Band aus dem Klang entfernt ist" },
    ],
    edgeTitle: "Was HermoHealth unterscheidet",
    edge: [
      { title: "Der Plan beginnt mit einer Messung", body: "Jeder Klangplan soll sich auf das Tinnitusprofil zurückführen lassen, das bei dieser Person gemessen wurde." },
      { title: "Die Fachkraft entscheidet", body: "Die Software schlägt vor. Eine Fachkraft für Hörversorgung prüft den Plan und gibt ihn frei." },
      { title: "Kein Hörgerät nötig", body: "Läuft im Browser mit Kopfhörern und ist an keine Hörgerätemarke gebunden." },
      { title: "Eine Akte von Anfang bis Ende", body: "Hörtest, Klangabgleich, Plan und Nachsorge liegen in derselben Patientenakte statt in getrennten Programmen." },
      { title: "Auf veröffentlichter Forschung aufgebaut", body: "Grundlage ist ein Tinnitus-Modell, das 2024 in Scientific Reports erschienen ist. Unsere Forschungsleitung hat daran mitgeschrieben." },
      { title: "Patentanmeldung eingereicht", body: "Unsere internationale Anmeldung vom Dezember 2025 betrifft das Verfahren, das zuerst misst und dann den Klang anpasst." },
    ],
  },
  articles: {
    metaTitle: "Artikel über Tinnitus: Ursachen, Schlaf, Klang, Hilfe", title: "Tinnitus, verständlich erklärt.",
    description: "Zwanzig kurze Artikel über Tinnitus und Hören: Ursachen, Schlaf, Hörtest, Therapien, Lärm und Kinder. Jeder Artikel nennt seine Quellen.",
    intro: "Kurze Antworten auf häufige Fragen zu Tinnitus und Hören. Jeder Artikel nennt die Veröffentlichungen, auf denen er beruht.",
    home: ["Lesenswertes über", "Tinnitus."], all: "Alle Artikel", shuffle: "Drei andere zeigen",
    answer: "Kurze Antwort", faq: "Weitere Fragen", sources: "Quellen", next: "Weiterlesen",
    publisher: "Herausgeber", updated: "Aktualisiert", minutes: "Min. Lesezeit",
    note: "Allgemeine Information, keine medizinische Beratung. Sprechen Sie mit einer medizinischen Fachperson über Ihre eigene Gesundheit.",
  },
  home: {
    h1: [
      "Klarheit in der",
      "Tinnitus-Versorgung."
    ],
    lead: "Wir entwickeln einen Arbeitsbereich, in dem Fachpersonen der Hörversorgung Befunde, Klangpläne und Verlaufsnotizen zusammen ansehen können.",
    explore: "Versorgungsweg ansehen",
    clinicians: {
      label: "Für Fachpersonen",
      title: "Was geht zwischen zwei Terminen verloren?",
      text: "Vergleichen Sie die ersten Notizen mit dem, was bei der Verlaufskontrolle zur Sprache kam. Wählen Sie die Punkte aus, die Sie in das nächste Gespräch mitnehmen möchten.",
      link: "Pilotprojekt kennenlernen",
      alt: "Zwei Personen besprechen Notizen an einem Schreibtisch neben einem Paar Kopfhörer"
    },
    patients: {
      label: "Für Betroffene",
      title: [
        "Vor Ihrem",
        "nächsten Termin."
      ],
      more: "Mehr für Betroffene",
      faq: [
        {
          title: "Kann ich HermoHealth heute nutzen?",
          body: "HermoHealth ist noch in Entwicklung. Diese Website erklärt den vorgeschlagenen Arbeitsbereich. Sie bietet keine persönliche Untersuchung, Diagnose oder Behandlung."
        },
        {
          title: "Wer würde meinen Klangplan prüfen?",
          body: "Im vorgeschlagenen Ablauf würde eine qualifizierte Fachperson für Hörversorgung die Optionen mit Ihnen besprechen und für klinische Entscheidungen verantwortlich bleiben."
        },
        {
          title: "Kann ich Ihnen meine Hörbefunde schicken?",
          body: "Bitte behalten Sie Ihre Unterlagen für sich. Besprechen Sie sie direkt mit Ihrer medizinischen Fachperson. Die Kontaktseite von HermoHealth ist für berufliche und geschäftliche Anfragen gedacht."
        }
      ]
    },
    closing: {
      title: [
        "Haben Sie eine Frage,",
        "die Forschung verdient?"
      ],
      research: "Über Forschung sprechen"
    }
  },
  widgets: {
    disclaimer: "Prototyp zur Veranschaulichung. Keine klinischen Daten.",
    art: {
      forms: [
        "Resonanz",
        "Interferenz",
        "Phasenverschiebung",
        "Zuhören"
      ],
      fig: "Abb.",
      play: "Animation abspielen",
      pause: "Animation anhalten",
      prev: "Vorheriges Motiv",
      next: "Nächstes Motiv"
    },
    care: {
      label: "Versorgungsweg",
      title: [
        "Es beginnt mit",
        "Zuhören."
      ],
      text: "Was jemand beim ersten Termin erzählt, kann Monate später noch wichtig sein. So möchten wir dieses Gespräch weiterführen.",
      alt: "Eine Frau an einem See",
      group: "Versorgungsschritt in der Vorschau zeigen",
      preview: "Vorschau:",
      link: "Versorgungsweg ansehen",
      steps: [
        {
          field: "Erster Termin",
          note: "Zwei Situationen kamen zur Sprache: Besprechungen bei der Arbeit und ruhige Abende zu Hause.",
          title: "Untersuchen und verstehen",
          description: "Am Anfang steht, wie die Person ihren Tinnitus beschreibt. Diese Schilderung bleibt neben den Befunden der Fachperson erhalten."
        },
        {
          field: "Planbesprechung",
          note: "Die Fachperson hat Arbeit und Zuhause getrennt, damit beide Situationen erneut besprochen werden können.",
          title: "Besprechen und planen",
          description: "Die Fachperson bespricht mögliche Klangpläne mit der betroffenen Person und hält fest, warum ein bestimmter Weg gewählt wurde."
        },
        {
          field: "Gesprächsliste",
          note: "Beim nächsten Termin prüfen, ob die ursprünglichen Abläufe bei der Arbeit und zu Hause noch gelten.",
          title: "Begleitet umsetzen",
          description: "Vereinbaren, was als Nächstes besprochen wird und welche Entscheidungen fachlich geprüft werden müssen."
        },
        {
          field: "Verlaufsnotiz",
          note: "Ein neuer Schichtplan kam zur Sprache. Der frühere Abendablauf ist noch in der Akte.",
          title: "Verlauf kontrollieren",
          description: "Zum früheren Plan zurückkehren, Änderungen festhalten und gemeinsam entscheiden, was erneut besprochen wird."
        }
      ]
    },
    workspace: {
      region: "Interaktives Konzept des Arbeitsbereichs",
      bar: "Vorschau des Arbeitsbereichs",
      fictional: "Fiktiver Fall 01",
      visit: "Termin",
      of: "von",
      choose: "Termin auswählen",
      summary: "Zusammenfassung des Termins",
      nextTalk: "Nächstes Gespräch",
      show: "Hintergrund zeigen",
      hide: "Hintergrund ausblenden",
      next: "Nächster Termin",
      restart: "Neu starten",
      notes: [
        {
          name: "Erster Termin",
          title: "Was hat uns hierher geführt?",
          record: "Im Gespräch ging es um das Hören bei der Arbeit und um ruhige Abende zu Hause.",
          next: "Beide Situationen bei der Planbesprechung vergleichen.",
          reason: "Das erste Gespräch warf für Arbeit und Zuhause unterschiedliche Fragen auf. Beide im Blick behalten."
        },
        {
          name: "Planung",
          title: "Was haben wir vereinbart?",
          record: "Die Fachperson und die betroffene Person haben Klangoptionen für jede Situation besprochen.",
          next: "Bei der Verlaufskontrolle auf die Gründe für die Auswahl zurückkommen.",
          reason: "Arbeit und Zuhause wurden getrennt besprochen, weil der erste Termin zwei verschiedene Situationen gezeigt hat."
        },
        {
          name: "Verlauf",
          title: "Was hat sich verändert?",
          record: "Das Gespräch kam auf den ursprünglichen Plan zurück. Ein neuer Arbeitszeitplan wurde angesprochen.",
          next: "Die Situation bei der Arbeit erneut mit der Fachperson besprechen.",
          reason: "Das frühere Gespräch ging von einem anderen Arbeitstag aus. Die ursprünglichen Notizen zum Abend stehen weiter zum Vergleich bereit."
        }
      ]
    },
    desk: {
      region: "Terminvergleich",
      bar: "Terminvergleich",
      selected: "ausgewählt",
      agenda: "Themen für den nächsten Termin",
      legend: "Worauf sollten wir zurückkommen?",
      first: "Erster Termin",
      follow: "Verlauf",
      reset: "Zurücksetzen",
      edit: "Auswahl ändern",
      previewAgenda: "Themen anzeigen",
      topics: [
        {
          name: "Besprechungen bei der Arbeit",
          before: "Regelmäßige Besprechungen am Tag",
          after: "Besprechungen jetzt in zwei Schichten",
          prompt: "Wie wirkt sich der neue Schichtplan auf den ursprünglichen Plan für die Arbeit aus?"
        },
        {
          name: "Abende zu Hause",
          before: "Ruhige Zeit nach der Arbeit",
          after: "Abendablauf unverändert",
          prompt: "Passt der frühere Plan für den Abend noch zum Ablauf zu Hause?"
        },
        {
          name: "Begründung des Plans",
          before: "Getrennte Notizen für Arbeit und Zuhause",
          after: "Arbeitssituation neu prüfen",
          prompt: "Welche Gründe für die Trennung von Arbeit und Zuhause gelten noch?"
        }
      ]
    },
    research: {
      label: "Forschungsfragen",
      region: "Vorschau eines Prüfplans",
      draft: "Entwurf einer Studienskizze",
      stages: [
        "Planen",
        "Erkunden",
        "Prüfen"
      ],
      back: "Zurück zum Motiv",
      explore: "Studienskizze ansehen",
      group: "Forschungsthema",
      link: "Stand der Evidenz ansehen",
      status: "HermoHealth ist in Entwicklung. Leistung, Sicherheit und klinischer Nutzen des Produkts müssen noch geprüft werden.",
      topics: [
        {
          topic: "Wiederholbarkeit",
          steps: [
            "Umgebung und Methode bei zwei Sitzungen gleich halten.",
            "Jede Beobachtung mit ihrer Wiederholung und einer Referenzmessung vergleichen.",
            "Unterschiede untersuchen und mögliche Ursachen für Schwankungen festhalten."
          ],
          question: "Würde eine zweite Messung mit der ersten übereinstimmen?",
          method: "Wir möchten wiederholte Messungen unter gleichen Bedingungen vergleichen und sie dann mit einer geeigneten Referenzmethode prüfen."
        },
        {
          topic: "Bedienbarkeit",
          steps: [
            "Einer Fachperson den fiktiven Fall aus der Vorschau des Arbeitsbereichs geben.",
            "Sie bitten, den Plan für die Arbeit bis zum ersten Termin zurückzuverfolgen.",
            "Festhalten, welche Teile der Begründung schwer zu finden waren."
          ],
          question: "Findet eine Fachperson den Grund hinter einem Plan?",
          method: "In einer möglichen Studie zur Bedienbarkeit würden Fachpersonen anhand fiktiver Akten eine Entscheidung nachvollziehen. Wir würden auf fehlende Angaben achten und auf Stellen, an denen der Faden verloren geht."
        },
        {
          topic: "Klinischer Nutzen",
          steps: [
            "Bedeutsame Ergebnisse mit Betroffenen und Fachpersonen besprechen.",
            "Vereinbaren, wie und wann ein Ergebnis beurteilt wird.",
            "Studiendesign und nötige Genehmigungen vor jeder Untersuchung prüfen."
          ],
          question: "Welche Veränderungen sind für die versorgte Person wichtig?",
          method: "Wir möchten gemeinsam mit Fachpersonen und Forschenden bedeutsame Ergebnisse auswählen und ein Studiendesign vereinbaren, bevor wir den klinischen Nutzen bewerten."
        }
      ]
    }
  }
};

export default de;
