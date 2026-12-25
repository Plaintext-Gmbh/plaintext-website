// Karte 3193: Rechtstexte (Datenschutzerklärungen) für plaintext.ch, app, Plaintext-Konto und die App «Plaintext Sprache».
// Konto zusätzlich fr/it (Login-Thema in vier Sprachen). Keycloak-Fristen gemessen 25.12.2026 (Realm plaintext). Quelle: Nextcloud /Projekte/plaintext/legal.
export type LegalBlock = { h2?: string; p?: string; ul?: string[]; table?: { head: string[]; rows: string[][] } };
export type LegalText = { title: string; label: string; stand: string; blocks: LegalBlock[] };
export const legal: Record<string, Partial<Record<'de' | 'en' | 'fr' | 'it', LegalText>>> = {
  "privacy": {
    "de": {
      "title": "Datenschutzerklärung",
      "stand": "Stand Dezember 2026 · gilt für plaintext.ch",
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
          "p": "Arbeiten wir für Sie oder Sie für uns, bearbeiten wir die Daten, die dafür nötig sind: Kontaktdaten (Name, Firma, Funktion, Adresse, E-Mail, Telefon), Verträge, Offerten, Rechnungen und Zahlungen, Korrespondenz (E-Mails, Briefe, Gesprächsnotizen), erfasste Arbeitszeiten und Projektunterlagen. Zweck: Vertrag erfüllen, Rechnung stellen, Buchhaltung, Kontakt halten. Grundlage: Vertrag oder Vertragsanbahnung, gesetzliche Pflichten, berechtigtes Interesse an der Pflege von Geschäftsbeziehungen. Diese Daten liegen in unserer internen Arbeitsplattform (app.plaintext.ch, Server in der Schweiz) und in unserer Buchhaltung. Für unsere Arbeit setzen wir KI-Werkzeuge ein: Anthropic PBC (USA) mit Claude, über die Programmierschnittstelle und als Connector unserer Arbeitsplattform (Model Context Protocol); Anthropic verarbeitet die Eingaben nach eigenen Angaben nicht zum Training. Personendaten unserer Kunden geben wir an solche Dienste nur weiter, soweit der Auftrag es verlangt, und nie zum Training. Aufbewahrung: während der Geschäftsbeziehung und so lange, wie gesetzliche Pflichten es verlangen (Geschäftsunterlagen 10 Jahre, OR Art. 958f)."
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
      "stand": "Version December 2026 · applies to plaintext.ch",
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
          "p": "If we work for you or you for us, we process the data needed for that: contact details (name, company, role, address, e-mail, phone), contracts, quotes, invoices and payments, correspondence (e-mails, letters, meeting notes), recorded working hours and project documents. Purpose: perform the contract, invoice, accounting, keep in touch. Basis: contract or pre-contractual steps, legal obligations, legitimate interest in maintaining business relationships. This data is kept on our internal work platform (app.plaintext.ch, servers in Switzerland) and in our accounting. We use AI tools for our work: Anthropic PBC (USA) with Claude, via the programming interface and as a connector of our work platform (Model Context Protocol); according to its own information Anthropic does not use the input for training. We pass personal data of our customers to such services only as far as the engagement requires, and never for training. Retention: for the duration of the business relationship and as long as legal obligations require (business records 10 years, Art. 958f CO)."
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
      "stand": "Stand Dezember 2026",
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
      "stand": "Version December 2026",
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
      "stand": "Stand Dezember 2026",
      "blocks": [
        {
          "h2": "1. Wer ist verantwortlich?"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Schweiz, UID CHE-488.786.867. Kontakt: <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>. <a href=\"/impressum/\">Impressum</a>."
        },
        {
          "h2": "2. Was das Plaintext-Konto ist"
        },
        {
          "p": "Mit einem Plaintext-Konto melden Sie sich bei unseren Diensten an (zum Beispiel Plaintext Präsentationen, Plaintext Shorts, Plaintext Module, Plaintext App). Der Anmeldedienst läuft auf unseren eigenen Servern in der Schweiz. Welche Daten der einzelne Dienst darüber hinaus bearbeitet, steht in seiner Datenschutzerklärung."
        },
        {
          "h2": "3. Welche Daten wir bearbeiten"
        },
        {
          "p": "Konto: E-Mail-Adresse, Benutzername, Name, Passwort (nur als Hash), Sprache. Bei Anmeldung mit GitHub, Google oder Microsoft: E-Mail-Adresse, Name und eine Kennung des Anbieters; der Anbieter erfährt, dass Sie sich bei uns anmelden. Anmeldeprotokoll: Zeitpunkt, IP-Adresse, Dienst, Erfolg oder Fehler, für Sicherheit und Missbrauchserkennung (berechtigtes Interesse). Zweck: Anmeldung, Passwort zurücksetzen, Schutz des Kontos. Grundlage: Vertrag mit dem jeweiligen Dienst."
        },
        {
          "h2": "4. Wo die Daten liegen und wer sie erhält"
        },
        {
          "p": "Server der Plaintext GmbH in der Schweiz, Datensicherungen ebenfalls in der Schweiz. Cloudflare, Inc. (USA) leitet die Verbindung weiter und schützt vor Angriffen; dabei sieht Cloudflare die übertragenen Daten und Ihre IP-Adresse (Cloudflare ist nach eigenen Angaben unter dem Swiss-U.S. Data Privacy Framework zertifiziert). Hostpoint AG (Schweiz) versendet unsere E-Mails. GitHub, Google, Microsoft: nur wenn Sie sich mit einem dieser Konten anmelden. Behörden: nur wenn wir gesetzlich dazu verpflichtet sind."
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "Nur technisch nötige: die Anmeldesitzung (Keycloak-Sitzungs-Cookies, gültig bis zur Abmeldung, höchstens 10 Stunden und nach 30 Minuten ohne Aktivität kürzer), der Schutz gegen gefälschte Formulare und Ihre Wahl der Farbe und von hell oder dunkel (ein Jahr). Keine Werbe- oder Analyse-Cookies, darum keine Einwilligung."
        },
        {
          "h2": "6. Wie lange"
        },
        {
          "p": "Konto: solange Sie einen unserer Dienste nutzen. Das Plaintext-Konto löschen wir auf Ihre Anfrage an <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>; die Löschung in einem einzelnen Dienst löscht das Plaintext-Konto nicht. Anmeldeprotokoll: 10 Tage."
        },
        {
          "h2": "7. Ihre Rechte"
        },
        {
          "p": "Wie in den Erklärungen der Dienste: Auskunft, Berichtigung, Löschung, Datenherausgabe an <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>, Beschwerde beim EDÖB."
        }
      ],
      "label": "gilt für login.plaintext.ch"
    },
    "en": {
      "title": "Privacy policy Plaintext account",
      "stand": "Version December 2026",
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
          "p": "Technically necessary only: the sign-in session (until sign-out, at most 10 hours and shorter after 30 minutes without activity), protection against forged forms, and your choice of colour and light or dark (one year). No advertising or analytics cookies, hence no consent request."
        },
        {
          "h2": "6. How long"
        },
        {
          "p": "Account: as long as you use one of our services. We delete the Plaintext account on your request to hallo@plaintext.ch; deleting your account in a single service does not delete the Plaintext account. Sign-in log: 10 days."
        },
        {
          "h2": "7. Your rights"
        },
        {
          "p": "Information, correction, deletion, data portability: hallo@plaintext.ch. Complaint to the FDPIC or, where the GDPR applies, to the supervisory authority of your country."
        }
      ],
      "label": "applies to login.plaintext.ch"
    },
    "fr": {
      "title": "Déclaration de protection des données du compte Plaintext",
      "label": "valable pour login.plaintext.ch",
      "stand": "État: décembre 2026",
      "blocks": [
        {
          "h2": "1. Qui est responsable?"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Suisse, IDE CHE-488.786.867. Contact: <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>. <a href=\"/en/imprint/\">Impressum</a>."
        },
        {
          "h2": "2. Ce qu’est le compte Plaintext"
        },
        {
          "p": "Avec un compte Plaintext, vous vous connectez à nos services (par exemple Plaintext Présentations, Plaintext Shorts, Plaintext Modules, Plaintext App). Le service de connexion fonctionne sur nos propres serveurs en Suisse. Les données que chaque service traite en plus figurent dans sa propre déclaration de protection des données."
        },
        {
          "h2": "3. Quelles données nous traitons"
        },
        {
          "p": "Compte: adresse e-mail, nom d’utilisateur, nom, mot de passe (uniquement sous forme de hachage), langue. En cas de connexion avec GitHub, Google ou Microsoft: adresse e-mail, nom et un identifiant du fournisseur; le fournisseur apprend que vous vous connectez chez nous. Journal des connexions: moment, adresse IP, service, succès ou erreur, pour la sécurité et la détection des abus (intérêt légitime). But: connexion, réinitialisation du mot de passe, protection du compte. Base: le contrat avec le service concerné."
        },
        {
          "h2": "4. Où se trouvent les données et qui les reçoit"
        },
        {
          "p": "Serveurs de Plaintext GmbH en Suisse, sauvegardes également en Suisse. Cloudflare, Inc. (États-Unis) achemine la connexion et protège contre les attaques; Cloudflare voit ainsi les données transmises et votre adresse IP (selon ses propres indications, Cloudflare est certifiée sous le Swiss-U.S. Data Privacy Framework). Hostpoint AG (Suisse) envoie nos e-mails. GitHub, Google, Microsoft: uniquement si vous vous connectez avec l’un de ces comptes. Autorités: uniquement si la loi nous y oblige."
        },
        {
          "h2": "5. Cookies"
        },
        {
          "p": "Uniquement les cookies techniquement nécessaires: la session de connexion (cookies de session Keycloak, valables jusqu’à la déconnexion, au plus 10 heures et moins après 30 minutes sans activité), la protection contre les formulaires falsifiés et votre choix de couleur et de mode clair ou sombre (un an). Pas de cookies publicitaires ni d’analyse, donc pas de consentement demandé."
        },
        {
          "h2": "6. Combien de temps"
        },
        {
          "p": "Compte: tant que vous utilisez l’un de nos services. Nous supprimons le compte Plaintext sur votre demande à <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>; la suppression dans un seul service ne supprime pas le compte Plaintext. Journal des connexions: 10 jours."
        },
        {
          "h2": "7. Vos droits"
        },
        {
          "p": "Comme dans les déclarations des services: accès, rectification, effacement, remise des données à <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>, plainte auprès du PFPDT."
        }
      ]
    },
    "it": {
      "title": "Informativa sulla protezione dei dati dell’account Plaintext",
      "label": "vale per login.plaintext.ch",
      "stand": "Stato: dicembre 2026",
      "blocks": [
        {
          "h2": "1. Chi è responsabile?"
        },
        {
          "p": "Plaintext GmbH, Neuhusmatte 155, 3083 Trimstein, Svizzera, IDI CHE-488.786.867. Contatto: <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>. <a href=\"/en/imprint/\">Impressum</a>."
        },
        {
          "h2": "2. Che cos’è l’account Plaintext"
        },
        {
          "p": "Con un account Plaintext accedete ai nostri servizi (per esempio Plaintext Presentazioni, Plaintext Shorts, Plaintext Moduli, Plaintext App). Il servizio di accesso funziona sui nostri server in Svizzera. Quali dati il singolo servizio tratta in aggiunta è indicato nella sua informativa sulla protezione dei dati."
        },
        {
          "h2": "3. Quali dati trattiamo"
        },
        {
          "p": "Account: indirizzo e-mail, nome utente, nome, password (solo come hash), lingua. In caso di accesso con GitHub, Google o Microsoft: indirizzo e-mail, nome e un identificativo del fornitore; il fornitore viene a sapere che accedete da noi. Registro degli accessi: momento, indirizzo IP, servizio, esito positivo o errore, per la sicurezza e il riconoscimento di abusi (interesse legittimo). Scopo: accesso, reimpostazione della password, protezione dell’account. Base: il contratto con il rispettivo servizio."
        },
        {
          "h2": "4. Dove si trovano i dati e chi li riceve"
        },
        {
          "p": "Server della Plaintext GmbH in Svizzera, copie di sicurezza anch’esse in Svizzera. Cloudflare, Inc. (USA) inoltra la connessione e protegge dagli attacchi; Cloudflare vede così i dati trasmessi e il vostro indirizzo IP (secondo le proprie indicazioni Cloudflare è certificata nel quadro dello Swiss-U.S. Data Privacy Framework). Hostpoint AG (Svizzera) invia le nostre e-mail. GitHub, Google, Microsoft: solo se accedete con uno di questi account. Autorità: solo se la legge ci obbliga."
        },
        {
          "h2": "5. Cookie"
        },
        {
          "p": "Solo quelli tecnicamente necessari: la sessione di accesso (cookie di sessione Keycloak, validi fino alla disconnessione, al massimo 10 ore e meno dopo 30 minuti senza attività), la protezione contro moduli falsificati e la vostra scelta del colore e della modalità chiara o scura (un anno). Nessun cookie pubblicitario o di analisi, quindi nessun consenso richiesto."
        },
        {
          "h2": "6. Per quanto tempo"
        },
        {
          "p": "Account: finché usate uno dei nostri servizi. Cancelliamo l’account Plaintext su vostra richiesta a <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>; la cancellazione in un singolo servizio non cancella l’account Plaintext. Registro degli accessi: 10 giorni."
        },
        {
          "h2": "7. I vostri diritti"
        },
        {
          "p": "Come nelle informative dei servizi: accesso, rettifica, cancellazione, consegna dei dati a <a href=\"mailto:hallo@plaintext.ch\">hallo@plaintext.ch</a>, reclamo presso l’IFPDT."
        }
      ]
    }
  },
  "sprachePrivacy": {
    "de": {
      "title": "Datenschutz App «Plaintext Sprache»",
      "stand": "Stand Dezember 2026",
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
      "stand": "Version December 2026",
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
