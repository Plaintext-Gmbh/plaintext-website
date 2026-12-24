// Karte 3193: Rechtstexte (Datenschutzerklärungen) für plaintext.ch, app, Plaintext-Konto und die App «Plaintext Sprache».
// Entwurf: Platzhalter in eckigen Klammern vor der Aufschaltung ersetzen. Quelle: Nextcloud /Projekte/plaintext/legal.
export type LegalBlock = { h2?: string; p?: string; ul?: string[]; table?: { head: string[]; rows: string[][] } };
export type LegalText = { title: string; label: string; stand: string; blocks: LegalBlock[] };
export const legal: Record<string, Record<'de' | 'en', LegalText>> = {
  "privacy": {
    "de": {
      "title": "Datenschutzerklärung",
      "stand": "Stand [Datum der Aufschaltung] · gilt für plaintext.ch",
      "blocks": [
        {
          "h2": "1. Wer ist verantwortlich?"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Schweiz, UID CHE-488.786.867. Kontakt für Datenschutzfragen: hallo@plaintext.ch. <a href=\"/impressum/\">Impressum</a>. Wir bearbeiten Personendaten nach dem Schweizer Datenschutzgesetz (DSG). Soweit für Sie die EU-Datenschutz-Grundverordnung (DSGVO) gilt, beachten wir auch diese."
        },
        {
          "h2": "2. Welche Daten wir bearbeiten und wozu"
        },
        {
          "table": {
            "head": [
              "Daten",
              "Zweck",
              "Grundlage"
            ],
            "rows": [
              [
                "Technische Protokolle beim Besuch: IP-Adresse, Zeitpunkt, aufgerufene Adresse, Browserkennung, Fehlermeldungen",
                "Betrieb, Fehlersuche, Schutz vor Angriffen",
                "berechtigtes Interesse"
              ],
              [
                "Anfrage für einen Proof of Concept über den Preisrechner: Firma, Name, E-Mail-Adresse, Telefonnummer, Beschreibung Ihrer Applikation, Link auf Ihr Repository oder eine ZIP-Datei mit Quellcode, Wunsch nach einer Vertraulichkeitsvereinbarung, die Zusammenfassung aus dem Rechner",
                "Ihre Anfrage prüfen und beantworten, Offerte erstellen",
                "Vertragsanbahnung auf Ihre Anfrage"
              ],
              [
                "Zähler gegen Missbrauch des Formulars: Hashwert Ihrer IP-Adresse mit Zeitpunkt",
                "Höchstens drei Anfragen je Stunde und Adresse",
                "berechtigtes Interesse"
              ],
              [
                "E-Mails, die Sie uns schreiben",
                "Beantworten, Projekt abwickeln",
                "Vertragsanbahnung oder Vertrag"
              ]
            ]
          }
        },
        {
          "p": "Der Preisrechner selbst rechnet im Browser. Was Sie dort eingeben oder einfügen (etwa Kennzahlen aus SonarQube), verlässt Ihren Browser erst, wenn Sie das Anfrageformular abschicken. Wir verkaufen keine Daten, zeigen keine Werbung und verwenden keine Analyse- oder Tracking-Werkzeuge."
        },
        {
          "h2": "2a. Kunden, Lieferanten und Geschäftspartner"
        },
        {
          "p": "Arbeiten wir für Sie oder Sie für uns, bearbeiten wir die Daten, die dafür nötig sind: Kontaktdaten (Name, Firma, Funktion, Adresse, E-Mail, Telefon), Verträge, Offerten, Rechnungen und Zahlungen, Korrespondenz (E-Mails, Briefe, Gesprächsnotizen), erfasste Arbeitszeiten und Projektunterlagen. Zweck: Vertrag erfüllen, Rechnung stellen, Buchhaltung, Kontakt halten. Grundlage: Vertrag oder Vertragsanbahnung, gesetzliche Pflichten, berechtigtes Interesse an der Pflege von Geschäftsbeziehungen. Diese Daten liegen in unserer internen Arbeitsplattform (app.plaintext.ch, Server in der Schweiz) und in unserer Buchhaltung. Für unsere Arbeit setzen wir KI-Werkzeuge ein: [KI-Dienste: vor der Aufschaltung messen]. Personendaten unserer Kunden geben wir an solche Dienste nur weiter, soweit der Auftrag es verlangt, und nie zum Training. Aufbewahrung: während der Geschäftsbeziehung und so lange, wie gesetzliche Pflichten es verlangen (Geschäftsunterlagen 10 Jahre, OR Art. 958f)."
        },
        {
          "h2": "3. Quellcode, den Sie uns schicken"
        },
        {
          "p": "Ein Repository-Link oder eine ZIP-Datei dient nur dazu, Ihre Anfrage zu beurteilen. Wir öffnen den Code nur dafür, geben ihn nicht weiter und verwenden ihn nicht zum Trainieren von KI. Enthält er Personendaten Dritter, bearbeiten wir sie nur, soweit die Beurteilung es verlangt. Schicken Sie uns nach Möglichkeit keinen Code mit echten Personendaten oder Zugangsdaten."
        },
        {
          "h2": "4. Wo die Daten liegen und wer sie erhält"
        },
        {
          "ul": [
            "Hostpoint AG (Schweiz): betreibt die Website, nimmt das Formular entgegen, speichert hochgeladene ZIP-Dateien und versendet unsere E-Mails.",
            "Cloudflare, Inc. (USA): leitet die Verbindung zu unseren Servern weiter und schützt vor Angriffen. Dabei sieht Cloudflare die übertragenen Daten und Ihre IP-Adresse. Cloudflare ist nach eigenen Angaben unter dem Swiss-US Data Privacy Framework zertifiziert; zusätzlich sieht der Auftragsverarbeitungsvertrag von Cloudflare Standardvertragsklauseln vor.",
            "Google LLC (USA): liefert die Schriften dieser Seite (Google Fonts). Ihr Browser ruft dafür Server von Google auf; Google erhält Ihre IP-Adresse und Browserkennung. Google ist nach eigenen Angaben unter dem Swiss-US Data Privacy Framework zertifiziert.",
            "*(Variante B, empfohlen: Schriften selbst ausgeliefert)* Punkt Google entfällt.",
            "Behörden: nur wenn wir gesetzlich dazu verpflichtet sind."
          ]
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "Diese Website setzt keine eigenen Cookies und speichert nichts in Ihrem Browser. Cloudflare kann technisch nötige Cookies zum Schutz vor Angriffen setzen. Darum fragen wir nicht nach einer Einwilligung."
        },
        {
          "h2": "6. Wie lange wir Daten aufbewahren"
        },
        {
          "ul": [
            "Anfragen über das Formular samt ZIP-Datei: bis die Anfrage beantwortet ist, längstens 6 Monate. Kommt ein Vertrag zustande, gelten die Fristen des Projekts und die gesetzliche Aufbewahrung von Geschäftsunterlagen (10 Jahre, OR Art. 958f).",
            "Zähler gegen Missbrauch: 1 Stunde beziehungsweise 1 Tag.",
            "Technische Protokolle: nur so lange, wie Betrieb und Sicherheit es erfordern."
          ]
        },
        {
          "h2": "7. Ihre Rechte"
        },
        {
          "p": "Sie können Auskunft über Ihre Daten verlangen, falsche Daten berichtigen lassen, die Löschung verlangen und Ihre Daten in einem gängigen Format erhalten. Schreiben Sie dazu an hallo@plaintext.ch. Wir antworten in der Regel innert 30 Tagen. Sie können sich auch beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) beschweren, im Geltungsbereich der DSGVO bei der Aufsichtsbehörde Ihres Landes."
        },
        {
          "h2": "8. Änderungen"
        },
        {
          "p": "Wenn sich die Bearbeitung ändert, passen wir diese Erklärung an. Es gilt die hier veröffentlichte Fassung mit dem angegebenen Stand."
        }
      ],
      "label": "gilt für plaintext.ch"
    },
    "en": {
      "title": "Privacy policy",
      "stand": "Version [Datum der Aufschaltung] · applies to plaintext.ch",
      "blocks": [
        {
          "h2": "1. Who is responsible?"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Switzerland, UID CHE-488.786.867. Contact for privacy matters: hallo@plaintext.ch. <a href=\"/en/imprint/\">Imprint</a>. We process personal data under the Swiss Federal Act on Data Protection (FADP). Where the EU General Data Protection Regulation (GDPR) applies to you, we comply with it as well."
        },
        {
          "h2": "2. What data we process and why"
        },
        {
          "table": {
            "head": [
              "Data",
              "Purpose",
              "Basis"
            ],
            "rows": [
              [
                "Technical logs when you visit: IP address, time, requested address, browser identification, error messages",
                "Operation, troubleshooting, protection against attacks",
                "legitimate interest"
              ],
              [
                "Proof-of-concept request via the price calculator: company, name, e-mail address, phone number, description of your application, link to your repository or a ZIP file with source code, request for a non-disclosure agreement, the summary from the calculator",
                "Assess and answer your request, prepare a quote",
                "pre-contractual steps at your request"
              ],
              [
                "Abuse counter for the form: hash of your IP address with time",
                "At most three requests per hour and address",
                "legitimate interest"
              ],
              [
                "E-mails you send us",
                "Reply, run the project",
                "pre-contractual steps or contract"
              ]
            ]
          }
        },
        {
          "p": "The price calculator itself runs in your browser. What you enter or paste there (such as SonarQube metrics) leaves your browser only when you submit the request form. We do not sell data, show no advertising and use no analytics or tracking tools."
        },
        {
          "h2": "2a. Customers, suppliers and business partners"
        },
        {
          "p": "If we work for you or you for us, we process the data needed for that: contact details (name, company, role, address, e-mail, phone), contracts, quotes, invoices and payments, correspondence (e-mails, letters, meeting notes), recorded working hours and project documents. Purpose: perform the contract, invoice, accounting, keep in touch. Basis: contract or pre-contractual steps, legal obligations, legitimate interest in maintaining business relationships. This data is kept on our internal work platform (app.plaintext.ch, servers in Switzerland) and in our accounting. We use AI tools for our work: [AI services: measure before publishing]. We pass personal data of our customers to such services only as far as the engagement requires, and never for training. Retention: for the duration of the business relationship and as long as legal obligations require (business records 10 years, Art. 958f CO)."
        },
        {
          "h2": "3. Source code you send us"
        },
        {
          "p": "A repository link or ZIP file serves only to assess your request. We open the code for that purpose only, do not pass it on and do not use it to train AI. If it contains personal data of third parties, we process it only as far as the assessment requires. Where possible, do not send us code containing real personal data or credentials."
        },
        {
          "h2": "4. Where the data is stored and who receives it"
        },
        {
          "ul": [
            "Hostpoint AG (Switzerland): hosts the website, receives the form, stores uploaded ZIP files and sends our e-mails.",
            "Cloudflare, Inc. (USA): routes the connection to our servers and protects against attacks. In doing so Cloudflare sees the transmitted data and your IP address. According to its own information, Cloudflare is certified under the Swiss-US Data Privacy Framework; in addition, Cloudflare's data processing agreement provides for standard contractual clauses.",
            "*(Variant A)* Google LLC (USA): delivers the fonts of this site (Google Fonts). Your browser contacts Google's servers for this; Google receives your IP address and browser identification. According to its own information, Google is certified under the Swiss-US Data Privacy Framework.",
            "*(Variant B, recommended)* Google item omitted.",
            "Authorities: only where we are legally obliged."
          ]
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "This website sets no cookies of its own and stores nothing in your browser. Cloudflare may set technically necessary cookies to protect against attacks. That is why we do not ask for consent."
        },
        {
          "h2": "6. How long we keep data"
        },
        {
          "ul": [
            "Requests via the form including the ZIP file: until the request is answered, at most 6 months. If a contract is concluded, the project's terms and the statutory retention of business records (10 years, Art. 958f CO) apply.",
            "Abuse counters: 1 hour or 1 day respectively.",
            "Technical logs: only as long as operation and security require."
          ]
        },
        {
          "h2": "7. Your rights"
        },
        {
          "p": "You may request information about your data, have incorrect data corrected, request deletion and receive your data in a common format. Write to hallo@plaintext.ch. We usually reply within 30 days. You may also complain to the Swiss Federal Data Protection and Information Commissioner (FDPIC) or, where the GDPR applies, to the supervisory authority of your country."
        },
        {
          "h2": "8. Changes"
        },
        {
          "p": "If our processing changes, we update this policy. The version published here with the stated date applies."
        }
      ],
      "label": "applies to plaintext.ch"
    }
  },
  "appPrivacy": {
    "de": {
      "title": "Datenschutzerklärung",
      "stand": "Stand [Datum der Aufschaltung]",
      "blocks": [
        {
          "h2": "1. Verantwortlich"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Schweiz, UID CHE-488.786.867, hallo@plaintext.ch. <a href=\"/impressum/\">Impressum</a>."
        },
        {
          "h2": "2. Was diese Seite ist"
        },
        {
          "p": "die interne Arbeitsplattform der Plaintext GmbH. Konten haben nur Mitarbeitende und von uns eingesetzte KI-Agenten; eine Registrierung gibt es nicht. Als Besucher sehen Sie nur die Anmeldeseite."
        },
        {
          "h2": "3. Welche Daten wir bearbeiten"
        },
        {
          "p": "technische Protokolle (IP-Adresse, Zeitpunkt, aufgerufene Adresse, Fehlermeldungen) für Betrieb und Sicherheit (berechtigtes Interesse); bei der Anmeldung die Daten Ihres Plaintext-Kontos (siehe Datenschutzerklärung Plaintext-Konto); verbinden Sie eine KI über die KI-Verbindung (OAuth), speichern wir den Namen des Werkzeugs, den Zeitpunkt und eine Kennung der Verbindung. Geschäftsdaten, die Mitarbeitende in der Plattform bearbeiten (Kontakte, Rechnungen, Korrespondenz unserer Kunden und Lieferanten), bearbeiten wir als Verantwortliche für unsere Geschäftstätigkeit; dafür gilt Ziffer 2a «Kunden, Lieferanten und Geschäftspartner» der Datenschutzerklärung auf plaintext.ch («Entwuerfe Plaintext-eigene Texte 3193.md», Abschnitt 1)."
        },
        {
          "h2": "4. Wo und wer"
        },
        {
          "p": "Server der Plaintext GmbH in der Schweiz; Cloudflare, Inc. (USA) leitet die Verbindung weiter (Swiss-US Data Privacy Framework nach eigenen Angaben); Hostpoint AG (Schweiz) versendet E-Mails. KI-Werkzeuge, die wir für unsere Arbeit einsetzen, stehen in Ziffer 2a der Datenschutzerklärung auf plaintext.ch."
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "nur technisch nötige (Sitzung, Schutz gegen gefälschte Formulare, Sprache, hell oder dunkel)."
        },
        {
          "h2": "6. Ihre Rechte"
        },
        {
          "p": "Auskunft, Berichtigung, Löschung an hallo@plaintext.ch; Beschwerde beim EDÖB."
        }
      ],
      "label": "gilt für app.plaintext.ch"
    },
    "en": {
      "title": "Privacy policy",
      "stand": "Version [Datum der Aufschaltung]",
      "blocks": [
        {
          "h2": "1. Responsible"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Switzerland, UID CHE-488.786.867, hallo@plaintext.ch. <a href=\"/en/imprint/\">Imprint</a>."
        },
        {
          "h2": "2. What this site is"
        },
        {
          "p": "the internal work platform of Plaintext GmbH. Only employees and AI agents we deploy have accounts; there is no registration. As a visitor you see only the sign-in page."
        },
        {
          "h2": "3. What data we process"
        },
        {
          "p": "technical logs (IP address, time, requested address, error messages) for operation and security (legitimate interest); when signing in, the data of your Plaintext account (see the Plaintext account privacy policy); if you connect an AI via the AI connection (OAuth), we store the tool's name, the time and an identifier of the connection. Business data that employees process on the platform (contacts, invoices, correspondence of our customers) we process as controller for our business activities; section 2a «Customers, suppliers and business partners» of the privacy policy on plaintext.ch applies."
        },
        {
          "h2": "4. Where and who"
        },
        {
          "p": "servers of Plaintext GmbH in Switzerland; Cloudflare, Inc. (USA) routes the connection (Swiss-US Data Privacy Framework according to its own information); Hostpoint AG (Switzerland) sends e-mails. AI tools we use for our work are listed in section 2a of the privacy policy on plaintext.ch."
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "technically necessary only (session, protection against forged forms, language, light or dark)."
        },
        {
          "h2": "6. Your rights"
        },
        {
          "p": "information, correction, deletion at hallo@plaintext.ch; complaint to the FDPIC."
        }
      ],
      "label": "applies to app.plaintext.ch"
    }
  },
  "accountPrivacy": {
    "de": {
      "title": "Datenschutzerklärung Plaintext-Konto",
      "stand": "Stand [Datum der Aufschaltung]",
      "blocks": [
        {
          "h2": "1. Wer ist verantwortlich? Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Schweiz, UID CHE-488.786.867. Kontakt"
        },
        {
          "p": "hallo@plaintext.ch. <a href=\"/impressum/\">Impressum</a>. 2. Was das Plaintext-Konto ist. Mit einem Plaintext-Konto melden Sie sich bei unseren Diensten an (zum Beispiel Plaintext Präsentationen, Plaintext Shorts, Plaintext Module, Plaintext App). Der Anmeldedienst läuft auf unseren eigenen Servern in der Schweiz. Welche Daten der einzelne Dienst darüber hinaus bearbeitet, steht in seiner Datenschutzerklärung."
        },
        {
          "h2": "3. Welche Daten wir bearbeiten. Konto"
        },
        {
          "p": "E-Mail-Adresse, Benutzername, Name, Passwort (nur als Hash), Sprache. Bei Anmeldung mit GitHub, Google oder Microsoft: E-Mail-Adresse, Name und eine Kennung des Anbieters; der Anbieter erfährt, dass Sie sich bei uns anmelden. Anmeldeprotokoll: Zeitpunkt, IP-Adresse, Dienst, Erfolg oder Fehler; für Sicherheit und Missbrauchserkennung (berechtigtes Interesse). Zweck: Anmeldung, Passwort zurücksetzen, Schutz des Kontos. Grundlage: Vertrag mit dem jeweiligen Dienst."
        },
        {
          "h2": "4. Wo die Daten liegen und wer sie erhält. Server der Plaintext GmbH in der Schweiz, Datensicherungen ebenfalls in der Schweiz. Cloudflare, Inc. (USA) leitet die Verbindung weiter und schützt vor Angriffen; dabei sieht Cloudflare die übertragenen Daten und Ihre IP-Adresse (Zertifizierung wie oben). Hostpoint AG (Schweiz) versendet unsere E-Mails. GitHub, Google, Microsoft"
        },
        {
          "p": "nur wenn Sie sich mit einem dieser Konten anmelden. Behörden: nur wenn wir gesetzlich dazu verpflichtet sind."
        },
        {
          "h2": "5. Cookies. Nur technisch nötige"
        },
        {
          "p": "die Anmeldesitzung (Keycloak-Sitzungs-Cookies, gültig bis zur Abmeldung oder höchstens [Frist: Keycloak-Realm messen]), der Schutz gegen gefälschte Formulare und Ihre Wahl der Farbe und von hell oder dunkel (ein Jahr). Keine Werbe- oder Analyse-Cookies, darum keine Einwilligung."
        },
        {
          "h2": "6. Wie lange. Konto"
        },
        {
          "p": "solange Sie einen unserer Dienste nutzen. Das Plaintext-Konto löschen wir auf Ihre Anfrage an hallo@plaintext.ch; die Löschung in einem einzelnen Dienst löscht das Plaintext-Konto nicht. Anmeldeprotokoll: [Frist: Keycloak-Realm messen]."
        },
        {
          "h2": "7. Ihre Rechte. Wie in den Erklärungen der Dienste"
        },
        {
          "p": "Auskunft, Berichtigung, Löschung, Datenherausgabe an hallo@plaintext.ch, Beschwerde beim EDÖB."
        }
      ],
      "label": "gilt für login.plaintext.ch"
    },
    "en": {
      "title": "Privacy policy Plaintext account",
      "stand": "Version [Datum der Aufschaltung]",
      "blocks": [
        {
          "h2": "1. Who is responsible?"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Switzerland, UID CHE-488.786.867. Contact: hallo@plaintext.ch. <a href=\"/en/imprint/\">Imprint</a>."
        },
        {
          "h2": "2. What the Plaintext account is"
        },
        {
          "p": "With a Plaintext account you sign in to our services (for example Plaintext Presentations, Plaintext Shorts, Plaintext Modules, Plaintext App). The sign-in service runs on our own servers in Switzerland. What data each service processes beyond that is described in its own privacy policy."
        },
        {
          "h2": "3. What data we process"
        },
        {
          "p": "Account: e-mail address, username, name, password (hash only), language. When signing in with GitHub, Google or Microsoft: e-mail address, name and an identifier from the provider; the provider learns that you sign in with us. Sign-in log: time, IP address, service, success or failure; for security and abuse detection (legitimate interest). Purpose: sign-in, password reset, protection of the account. Basis: contract with the respective service."
        },
        {
          "h2": "4. Where the data is stored and who receives it"
        },
        {
          "p": "Servers of Plaintext GmbH in Switzerland, backups also in Switzerland. Cloudflare, Inc. (USA) routes the connection and protects against attacks; in doing so Cloudflare sees the transmitted data and your IP address (Swiss-US Data Privacy Framework according to its own information, plus standard contractual clauses). Hostpoint AG (Switzerland) sends our e-mails. GitHub, Google, Microsoft: only if you sign in with one of these accounts. Authorities: only where legally required."
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "Technically necessary only: the sign-in session (until sign-out or at most [period: measure in Keycloak realm]), protection against forged forms, and your choice of colour and light or dark (one year). No advertising or analytics cookies, hence no consent request."
        },
        {
          "h2": "6. How long"
        },
        {
          "p": "Account: as long as you use one of our services. We delete the Plaintext account on your request to hallo@plaintext.ch; deleting your account in a single service does not delete the Plaintext account. Sign-in log: [period: measure in Keycloak realm]."
        },
        {
          "h2": "7. Your rights"
        },
        {
          "p": "Information, correction, deletion, data portability: hallo@plaintext.ch. Complaint to the FDPIC or, where the GDPR applies, to the supervisory authority of your country."
        }
      ],
      "label": "applies to login.plaintext.ch"
    }
  },
  "sprachePrivacy": {
    "de": {
      "title": "Datenschutz App «Plaintext Sprache»",
      "stand": "Stand [Datum der Aufschaltung]",
      "blocks": [
        {
          "h2": "1. Anbieterin"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Schweiz, hallo@plaintext.ch. <a href=\"/impressum/\">Impressum</a>."
        },
        {
          "h2": "2. Was die App tut"
        },
        {
          "p": "Sie sprechen, die App erkennt den Text auf dem iPhone, schickt ihn an das Ziel, das Sie in den Einstellungen selbst eintragen (zum Beispiel Ihren eigenen Server oder Home Assistant), und liest die Antwort vor. Spracherkennung und Sprachausgabe laufen mit Apple-Technik auf dem Gerät; Audio verlässt das iPhone nicht."
        },
        {
          "h2": "3. Welche Daten die App speichert"
        },
        {
          "p": "die Zieladresse und Ihr Zugangs-Token im Schlüsselbund des iPhones, den Gesprächsverlauf nur bis «Leeren» oder bis die App beendet wird, aufgenommene Notizen bis zum Versand an das von Ihnen gewählte Ziel."
        },
        {
          "h2": "4. Was an Plaintext geht"
        },
        {
          "p": "nichts. Wir erhalten keine Nutzungsdaten, keine Absturzberichte über eigene Dienste und keine Inhalte. Wählen Sie als Ziel eine Adresse der Plaintext GmbH (zum Beispiel app.plaintext.ch), gilt dort deren Datenschutzerklärung; Ihre Texte verarbeitet dann diese Instanz. Wählen Sie ein anderes Ziel, ist dessen Betreiber verantwortlich."
        },
        {
          "h2": "5. Berechtigungen"
        },
        {
          "p": "Mikrofon und Spracherkennung, abgefragt beim ersten Gespräch. Apple kann für die Spracherkennung eigene Angaben machen; es gilt Apples Datenschutzerklärung für die Systemfunktionen."
        },
        {
          "h2": "6. Ihre Rechte"
        },
        {
          "p": "Da wir keine Daten erhalten, gibt es bei uns nichts zu löschen. Löschen Sie die App, sind Verlauf und Einstellungen weg; das Token entfernen Sie in der App oder im Schlüsselbund. Fragen: hallo@plaintext.ch."
        }
      ],
      "label": "iPhone-App"
    },
    "en": {
      "title": "Privacy for the «Plaintext Sprache» app",
      "stand": "Version [Datum der Aufschaltung]",
      "blocks": [
        {
          "h2": "1. Provider"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Switzerland, hallo@plaintext.ch. <a href=\"/en/imprint/\">Imprint</a>."
        },
        {
          "h2": "2. What the app does"
        },
        {
          "p": "you speak, the app recognises the text on the iPhone, sends it to the endpoint you enter yourself in the settings (for example your own server or Home Assistant) and reads the answer aloud. Speech recognition and speech output run with Apple technology on the device; audio never leaves the iPhone."
        },
        {
          "h2": "3. What the app stores"
        },
        {
          "p": "the endpoint address and your access token in the iPhone keychain, the conversation history only until «Clear» or until the app is closed, recorded notes until they are sent to the endpoint you chose."
        },
        {
          "h2": "4. What goes to Plaintext"
        },
        {
          "p": "nothing. We receive no usage data, no crash reports via our own services and no content. If you choose an address of Plaintext GmbH as endpoint (for example app.plaintext.ch), that instance's privacy policy applies there and processes your texts. If you choose another endpoint, its operator is responsible."
        },
        {
          "h2": "5. Permissions"
        },
        {
          "p": "microphone and speech recognition, requested at the first conversation. Apple's privacy policy applies to the system functions."
        },
        {
          "h2": "6. Your rights"
        },
        {
          "p": "as we receive no data, there is nothing to delete on our side. Deleting the app removes history and settings; remove the token in the app or in the keychain. Questions: hallo@plaintext.ch."
        }
      ],
      "label": "iPhone app"
    }
  }
};
