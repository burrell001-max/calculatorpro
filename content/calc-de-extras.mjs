/* German explanations and worked examples for the /de/ calculator pages.
   tools/build.mjs adds the matching block inside <main> on German pages only,
   so every German tool page has real text and an example of its own.
   The numbers match the formulas in content/pages/calc.mjs. */

const LI = (items) => `<ul>${items.map((s) => `<li>${s}</li>`).join("")}</ul>`;
const P = (s) => `<p>${s}</p>`;

export const DE_EXTRA = {
  _hub: `<section class="de-extra">
  <h2>Rechner für Alltag, Schule, Beruf und Gesundheit</h2>
  ${P("CalculatorPro sammelt kostenlose Online-Rechner auf einer Seite. Wählen Sie einen Rechner aus der Liste rechts oder über das Menü. Jede Rechnung läuft in Ihrem Browser: Die eingegebenen Werte werden nicht an einen Server geschickt.")}
  ${P("Die Ergebnisse sind Schätzungen. Jeder Rechner nennt seine Formel und die verwendeten Annahmen. Bei Geld- und Gesundheitsfragen ersetzen die Ergebnisse keine Beratung durch Fachleute.")}
  ${P("Die Rechner sind für schnelle Schätzungen gedacht und ersetzen keine Steuer-, Finanz- oder Gesundheitsberatung. Runden Sie Zwischenergebnisse erst am Ende: Wer zu früh rundet, kann bei mehreren Schritten um Cents oder Prozentpunkte danebenliegen. Prüfen Sie wichtige Ergebnisse mit einer zweiten Rechnung oder fragen Sie eine Fachperson.")}
  <h3>Beispiel</h3>
  ${P("Sie möchten wissen, wie hoch die Rate für ein Darlehen über 20.000 $ bei 6,5 % Zins und 5 Jahren Laufzeit ist. Öffnen Sie den Darlehensrechner, lassen Sie die Standardwerte stehen und klicken Sie auf Berechnen. Der Rechner zeigt die Monatsrate und die gesamten Zinsen.")}
</section>`,

  percentage: `<section class="de-extra">
  <h2>So rechnet der Prozentrechner</h2>
  ${P("Der Rechner beantwortet drei typische Fragen: Wie viel sind X Prozent von Y? Wie viel Prozent ist X von Y? Und um wie viel Prozent ändert sich ein Wert von X auf Y? Geben Sie zuerst die Frage über das Auswahlfeld ein und tragen Sie dann X und Y ein.")}
  ${P("Bei der ersten Frage teilt der Rechner X durch 100 und multipliziert das Ergebnis mit Y. Bei der zweiten Frage teilt er X durch Y und schreibt das Ergebnis als Prozentzahl. Bei der dritten Frage teilt er die Differenz zwischen Y und X durch den Betrag von X.")}
  <h3>Beispiele</h3>
  ${LI([
    "20 % von 150: 20 / 100 × 150 = 30.",
    "30 ist wie viel Prozent von 150? 30 / 150 = 0,2 = 20 %.",
    "Änderung von 120 auf 150: (150 − 120) / 120 = 0,25 = +25 %.",
  ])}
  ${P("Bei der zweiten und dritten Frage darf der Nenner nicht null sein. Der Rechner zeigt dann einen Hinweis statt einer Zahl.")}
</section>`,

  timecalc: `<section class="de-extra">
  <h2>Zeiten addieren und abziehen</h2>
  ${P("Der Zeitrechner addiert oder subtrahiert zwei Zeitdauern. Tragen Sie für jede Dauer Stunden, Minuten und Sekunden ein und wählen Sie Addieren oder Abziehen. Das Ergebnis erscheint im Format Stunden:Minuten:Sekunden, zusätzlich als Gesamtzahl in Sekunden, Minuten und Stunden.")}
  ${P("Der Rechner rechnet alle Eingaben zuerst in Sekunden um. Dadurch sind Überträge automatisch richtig: Aus 60 Sekunden wird eine Minute, aus 60 Minuten eine Stunde. Ein negatives Ergebnis nach dem Abziehen kennzeichnet er mit einem Minuszeichen.")}
  <h3>Beispiele</h3>
  ${LI([
    "2 Stunden 45 Minuten plus 1 Stunde 30 Minuten 15 Sekunden ergibt 4:15:15.",
    "1 Stunde minus 20 Minuten ergibt 0:40:00, also 2.400 Sekunden.",
  ])}
  ${P("Tragen Sie Stunden, Minuten und Sekunden als ganze Zahlen ein. Minuten und Sekunden über 59 rechnet der Rechner automatisch in die nächste Einheit um. Für die Umrechnung einer einzelnen Dauer setzen Sie die zweite Dauer auf null oder wählen Sie Addieren.")}
  ${P("Nutzen Sie den Rechner zum Beispiel für Trainingszeiten, Arbeitszeiten oder die Länge einer Aufnahme.")}
</section>`,

  fraction: `<section class="de-extra">
  <h2>Brüche addieren, subtrahieren, multiplizieren und teilen</h2>
  ${P("Ein Bruch besteht aus Zähler und Nenner. Der Bruchrechner rechnet zwei Brüche miteinander und kürzt das Ergebnis mit dem größten gemeinsamen Teiler. Zusätzlich zeigt er das Ergebnis als Dezimalzahl mit bis zu zehn Stellen.")}
  ${P("Beim Addieren und Subtrahieren bringt der Rechner beide Brüche auf einen gemeinsamen Nenner. Beim Multiplizieren rechnet er Zähler mal Zähler und Nenner mal Nenner. Beim Teilen dreht er den zweiten Bruch um und multipliziert dann.")}
  <h3>Beispiele</h3>
  ${LI([
    "1/4 + 1/3 = 3/12 + 4/12 = 7/12 (etwa 0,5833).",
    "2/3 × 3/4 = 6/12 = 1/2 (0,5).",
    "1/2 ÷ 3/4 = 1/2 × 4/3 = 4/6 = 2/3 (etwa 0,6667).",
  ])}
  ${P("Der Nenner darf nicht null sein. Der Rechner weist auf eine Division durch null hin, statt ein Ergebnis anzuzeigen.")}
</section>`,

  hours: `<section class="de-extra">
  <h2>Arbeitsstunden zwischen zwei Uhrzeiten berechnen</h2>
  ${P("Tragen Sie Start- und Endzeit im 24-Stunden-Format ein. Der Rechner zieht die unbezahlte Pause in Minuten ab und zeigt die Arbeitszeit in Stunden und Minuten sowie als Dezimalzahl. Wenn Sie einen Stundenlohn eintragen, berechnet er zusätzlich den Lohn für diese Schicht.")}
  ${P("Liegt die Endzeit zeitlich vor der Startzeit, nimmt der Rechner eine Schicht über Mitternacht an und addiert 24 Stunden. Die Pause muss kürzer als die Schicht sein, sonst erscheint ein Hinweis. Überstunden oder Zuschläge berücksichtigt der Rechner nicht.")}
  <h3>Beispiele</h3>
  ${LI([
    "Arbeit von 9:00 bis 17:30 Uhr mit 30 Minuten Pause: 8 Stunden 0 Minuten, also 8,00 Stunden.",
    "Bei 15 $ Stundenlohn ergibt diese Schicht 8 × 15 = 120 $.",
    "Von 22:00 bis 6:00 Uhr ohne Pause: 8 Stunden 0 Minuten.",
  ])}
  ${P("Den Lohn zeigt der Rechner ohne Steuern und Abgaben. Es ist eine einfache Rechnung für die Bruttovergütung.")}
</section>`,

  stddev: `<section class="de-extra">
  <h2>Standardabweichung schrittweise verstehen</h2>
  ${P("Die Standardabweichung sagt, wie weit die Werte einer Liste im Durchschnitt vom Mittelwert entfernt sind. Geben Sie die Zahlen getrennt durch Kommas, Leerzeichen oder Semikolons ein. Der Rechner zeigt die Stichproben-Standardabweichung als Hauptwert und zusätzlich die Populations-Standardabweichung, den Mittelwert, die Summe, die Anzahl der Werte und beide Varianzen.")}
  ${P("Die Stichproben-Standardabweichung teilt die Summe der quadrierten Abweichungen durch n − 1. Die Populations-Standardabweichung teilt durch n. Nutzen Sie die Stichproben-Variante, wenn Ihre Werte eine Auswahl aus einer größeren Gruppe sind. Nutzen Sie die Populations-Variante, wenn Ihre Liste die ganze Gruppe enthält. Sie brauchen mindestens zwei Zahlen.")}
  <h3>Beispiel</h3>
  ${P("Für die Werte 10, 12, 23, 23, 16, 23, 21 und 16 ist der Mittelwert 18. Die Summe der quadrierten Abweichungen beträgt 192. Daraus folgt eine Stichproben-Standardabweichung von etwa 5,24 und eine Populations-Standardabweichung von etwa 4,90.")}
</section>`,

  age: `<section class="de-extra">
  <h2>Genauiage in Jahren, Monaten und Tagen berechnen</h2>
  ${P("Tragen Sie das Geburtsdatum und das Datum ein, an dem Sie das Alter wissen möchten. Der Rechner zählt volle Jahre, dann volle Monate und schließlich die übrigen Tage. Er zeigt außerdem die Gesamtzahl der Tage und Monate sowie den nächsten Geburtstag mit der Anzahl der Tage bis dahin.")}
  ${P("Der Rechner geht Kalendermonate von Tag zu Tag durch. Deshalb ist das Ergebnis am Monatsende manchmal einen Tag kürzer als bei einer einfachen Division durch 30. Schaltjahre und unterschiedlich lange Monate werden berücksichtigt.")}
  <h3>Beispiel</h3>
  ${P("Geboren am 15. Juni 1990, Stichtag 24. Dezember 2026: Das Alter beträgt 36 Jahre, 6 Monate und 9 Tage. Der nächste Geburtstag ist am 15. Juni 2027. Geben Sie ein Datum vor dem Geburtsdatum ein, zeigt der Rechner einen Hinweis.")}
  ${P("Das Alter wird nach dem gregorianischen Kalender berechnet. Für amtliche Fristen prüfen Sie das Ergebnis trotzdem in Ihren Unterlagen.")}
</section>`,

  concrete: `<section class="de-extra">
  <h2>Betonmenge für Platte, Terrasse oder Fundament schätzen</h2>
  ${P("Geben Sie Länge und Breite in Fuß und die Dicke in Zoll ein. Der Rechner berechnet das Volumen in Kubikfuß und Kubikyard. Dazu addiert er den eingestellten Zuschlag für Verschnitt, standardmäßig 10 Prozent, und zeigt die benötigte Anzahl an 80-Pfund- und 60-Pfund-Säcken.")}
  ${P("Die Rechnung lautet: Länge × Breite × Dicke in Zoll geteilt durch 12 ergibt Kubikfuß. Ein Kubikyard sind 27 Kubikfuß. Für die Säcke rechnet der Rechner mit etwa 0,6 Kubikfuß pro 80-Pfund-Sack und 0,45 Kubikfuß pro 60-Pfund-Sack. Diese Werte sind Näherungen der Herstellerangaben.")}
  <h3>Beispiel</h3>
  ${P("Eine Platte von 10 × 10 Fuß bei 4 Zoll Dicke hat 33,3 Kubikfuß, also 1,23 Kubikyard. Mit 10 Prozent Zuschlag brauchen Sie 1,36 Kubikyard. Das entspricht etwa 62 Säcken mit 80 Pfund.")}
  ${P("Bestellen Sie lieber etwas mehr Beton als zu wenig. Bei größeren Bauvorhaben rechnen Lieferanten die genaue Menge und die Lieferzeit mit Ihnen ab.")}
</section>`,

  datecalc: `<section class="de-extra">
  <h2>Datum um Jahre, Monate und Tage verschieben</h2>
  ${P("Wählen Sie ein Startdatum, dann Addieren oder Abziehen und tragen Sie Jahre, Monate und Tage ein. Der Rechner zeigt das neue Datum mit Wochentag und die Zahl der Tage zwischen Start und Ergebnis.")}
  ${P("Er addiert zuerst die Jahre, dann die Monate und zuletzt die Tage auf den Kalender. Gibt es den gewünschten Tag in einem Monat nicht, zum Beispiel den 31. in einem Monat mit 30 Tagen, rückt das Ergebnis in den Folgemonat. Das entspricht der üblichen Kalenderrechnung.")}
  <h3>Beispiele</h3>
  ${LI([
    "24. Dezember 2026 plus 1 Monat ergibt den 24. Januar 2027.",
    "24. Dezember 2026 minus 30 Tage ergibt den 24. November 2026.",
    "1. Januar 2026 plus 1 Jahr und 2 Monate ergibt den 1. März 2027.",
  ])}
  ${P("Der Rechner ist für Fristen im Alltag gedacht. Für gesetzliche oder vertragliche Fristen gelten oft eigene Regeln, etwa für Feiertage und Wochenenden.")}
</section>`,

  grade: `<section class="de-extra">
  <h2>Notwendige Note in der Abschlussprüfung berechnen</h2>
  ${P("Tragen Sie Ihre aktuelle Note in Prozent, die Gewichtung der Abschlussprüfung in Prozent und die Endnote ein, die Sie erreichen möchten. Der Rechner nennt die Punktzahl, die Sie in der Abschlussprüfung brauchen.")}
  ${P("Die Formel lautet: Zielnote minus aktuelle Note mal (1 minus Gewichtung) geteilt durch die Gewichtung. Die aktuelle Note zählt also nur mit dem Anteil, der nicht von der Prüfung kommt. Liegt die nötige Punktzahl über 100 Prozent, ist das Ziel mit dieser Prüfung nicht erreichbar. Liegt sie unter 0 Prozent, reicht Ihre bisherige Note schon aus.")}
  <h3>Beispiel</h3>
  ${P("Sie stehen bei 85 Prozent. Die Abschlussprüfung zählt 20 Prozent. Sie möchten 87 Prozent erreichen. Dann rechnet der Rechner: (87 − 85 × 0,8) / 0,2 = 95. Sie brauchen also 95 Prozent in der Prüfung.")}
  ${P("Der Rechner geht von linearen Noten aus. Runden Schulen anders oder gibt es Bonuspunkte, fragen Sie Ihre Lehrkraft nach der genauen Regel.")}
</section>`,

  password: `<section class="de-extra">
  <h2>Starke Passwörter im Browser erzeugen</h2>
  ${P("Wählen Sie die Länge zwischen 4 und 64 Zeichen und legen Sie fest, welche Zeichenarten vorkommen dürfen: Großbuchstaben, Kleinbuchstaben, Zahlen und Sonderzeichen. Der Rechner erzeugt jedes Zeichen mit dem Zufallsgenerator Ihres Browsers (Web Crypto). Das Passwort wird nicht an einen Server gesendet und nicht gespeichert.")}
  ${P("Die Stärke hängt von der Länge und der Größe des Zeichenvorrats ab. Mit allen vier Arten stehen 94 Zeichen zur Wahl. Bei 16 Zeichen sind das rund 105 Bit Zufall. Jedes zusätzliche Zeichen erhöht die Zahl der Möglichkeiten um etwa den Faktor 94. Vermeiden Sie es, ein erzeugtes Passwort für mehrere Konten zu verwenden.")}
  <h3>Beispiel</h3>
  ${P("Ein Passwort mit 16 Zeichen aus allen vier Gruppen sieht aus wie eine zufällige Folge aus Buchstaben, Ziffern und Symbolen. Speichern Sie es in einem Passwortmanager. Ein Satz aus mehreren Wörtern kann ebenfalls stark sein, wenn er lang und einzigartig ist.")}
</section>`,

  triangle: `<section class="de-extra">
  <h2>Dreieck aus drei Seiten berechnen</h2>
  ${P("Geben Sie die drei Seitenlängen a, b und c ein. Der Rechner prüft zuerst die Dreiecksungleichung: Die Summe zweier Seiten muss größer als die dritte Seite sein. Danach berechnet er den Flächeninhalt mit der Formel von Heron, den Umfang, alle drei Winkel und die Art des Dreiecks.")}
  ${P("Die Fläche folgt aus dem halben Umfang s: Fläche = Wurzel aus s × (s − a) × (s − b) × (s − c). Die Winkel berechnet der Rechner mit dem Kosinussatz. Er nennt auch, ob das Dreieck gleichseitig, gleichschenklig oder ungleichseitig ist und ob es rechtwinklig, spitzwinklig oder stumpfwinklig ist.")}
  <h3>Beispiel</h3>
  ${P("Die Seiten 3, 4 und 5 bilden ein rechtwinkliges Dreieck. Der Umfang ist 12, die Fläche beträgt 6. Die Winkel sind 90 Grad, etwa 53,13 Grad und etwa 36,87 Grad. Das Dreieck ist ungleichseitig.")}
  ${P("Ein Dreieck mit den Seiten 1, 2 und 4 kann es nicht geben. Der Rechner zeigt dann einen Hinweis.")}
</section>`,

  height: `<section class="de-extra">
  <h2>Erwachsenengröße eines Kindes schätzen</h2>
  ${P("Die Methode der mittleren Eltern nimmt die Größe des Vaters, die Größe der Mutter und addiert beim Jungen 5 Zoll, beim Mädchen zieht sie 5 Zoll ab. Die Summe teilt sie durch zwei. Der Rechner gibt die geschätzte Endgröße in Fuß und Zoll an und einen Bereich von plus oder minus 4 Zoll.")}
  ${P("Die Schätzung stützt sich nur auf die Größe der Eltern. Ernährung, Gesundheit, Schlaf und viele Gene der weiteren Familie spielen ebenfalls eine Rolle. Der tatsächliche Unterschied zur Schätzung kann deshalb größer sein.")}
  <h3>Beispiel</h3>
  ${P("Vater 70 Zoll (5 Fuß 10 Zoll), Mutter 64 Zoll (5 Fuß 4 Zoll). Für einen Jungen rechnet der Rechner: (70 + 64 + 5) / 2 = 69,5 Zoll, also 5 Fuß 9,5 Zoll. Für ein Mädchen wären es mit (70 + 64 − 5) / 2 = 64,5 Zoll etwa 5 Fuß 4,5 Zoll.")}
  ${P("Sprechen Sie mit einer Kinderärztin oder einem Kinderarzt, wenn Sie Fragen zum Wachstum Ihres Kindes haben.")}
</section>`,

  random: `<section class="de-extra">
  <h2>Zufallszahlen im gewünschten Bereich ziehen</h2>
  ${P("Tragen Sie den kleinsten und den größten Wert ein und wie viele Zahlen Sie möchten. Der Rechner erzeugt bis zu 100 Zahlen mit dem Zufallsgenerator Ihres Browsers. Jede Zahl wird unabhängig gezogen, deshalb können sich Werte wiederholen.")}
  ${P("Mit der Einstellung für ganze Zahlen wählt der Rechner jeden Wert zwischen den Grenzen mit gleicher Wahrscheinlichkeit, einschließlich der Grenzen selbst. Ohne diese Einstellung ergibt sich eine Dezimalzahl mit bis zu vier Nachkommastellen. Die Spanne endet bei einem Wert, der mindestens so groß wie der kleinste ist.")}
  <h3>Beispiele</h3>
  ${LI([
    "5 ganze Zahlen von 1 bis 100 ergeben zum Beispiel 17, 3, 88, 42 und 61.",
    "Für eine Münzwahl stellen Sie 1 bis 2 ein und ziehen eine Zahl.",
    "Für eine Entscheidung zwischen 12 Personen ziehen Sie eine Zahl von 1 bis 12.",
  ])}
  ${P("Der Zufall ist gut für Spiele und Auswahl im Alltag. Für Ziehungen mit rechtlichen Anforderungen brauchen Sie ein geprüftes Verfahren.")}
</section>`,

  gpa: `<section class="de-extra">
  <h2>Notendurchschnitt (GPA) berechnen</h2>
  ${P("Tragen Sie für jede Veranstaltung die Note und die Zahl der Credits ein. Der Rechner rechnet die Note in Punkte um, zum Beispiel A mit 4,0 und B mit 3,0, multipliziert jeden Wert mit den Credits und teilt die Summe durch die Gesamtzahl der Credits. Zeilen mit 0 Credits zählen nicht mit.")}
  ${P("Das Ergebnis ist ein gewichteter Durchschnitt: Eine Veranstaltung mit mehr Credits beeinflusst den GPA stärker. Der Rechner nutzt die übliche 4,0-Skala und zeigt den GPA mit zwei Nachkommastellen, außerdem die Gesamtcredits und die Qualitätspunkte.")}
  <h3>Beispiel</h3>
  ${P("Sie haben A (4,0) mit 3 Credits und B (3,0) mit 3 Credits. Die Qualitätspunkte sind 12 + 9 = 21 bei 6 Credits. Der GPA beträgt 21 / 6 = 3,50.")}
  ${P("Jede Hochschule kann eigene Regeln für die Umrechnung und für Plus- und Minusnoten haben. Prüfen Sie das Ergebnis mit Ihrem Studienbüro, bevor Sie es für Bewerbungen nutzen.")}
</section>`,

  loan: `<section class="de-extra">
  <h2>Monatsrate und Gesamtkosten eines Darlehens</h2>
  ${P("Geben Sie den Darlehensbetrag, den Jahreszins und die Laufzeit in Jahren ein. Der Rechner berechnet die gleichbleibende Monatsrate (Annuität), die Summe aller Zahlungen und die insgesamt gezahlten Zinsen.")}
  ${P("Die Formel verteilt die Schuld so, dass sie nach der letzten Rate genau null ist. Im ersten Monat fallen die meisten Zinsen an, deshalb ist der Tilgungsanteil am Anfang klein. Der Rechner rundet die Anzeige auf Cent; die letzte Rate kann deshalb ein paar Cent abweichen.")}
  <h3>Beispiel</h3>
  ${P("20.000 $ bei 6,5 % Zins und 5 Jahren Laufzeit ergeben 60 Monatsraten von rund 391,32 $. Insgesamt zahlen Sie etwa 23.479,38 $. Davon sind rund 3.479,38 $ Zinsen.")}
  ${P("Der Rechner verwendet den Jahreszins als Nominalzins und rechnet mit monatlicher Verzinsung. Vergleichen Sie Angebote deshalb mit dem effektiven Jahreszins, den die Bank angibt, und achten Sie auf Gebühren.")}
  ${P("Der Rechner berücksichtigt keine Bearbeitungsgebühren, Versicherungen oder Sondertilgungen. Das Ergebnis ist eine Schätzung für den Vergleich von Angeboten.")}
</section>`,

  scientific: `<section class="de-extra">
  <h2>Ausdrücke mit dem wissenschaftlichen Rechner berechnen</h2>
  ${P("Tippen Sie einen mathematischen Ausdruck in das Eingabefeld. Der Rechner beherrscht die Grundrechenarten, Klammern, Potenzen mit dem Zeichen ^, die Zahl pi und die Kreiszahl e sowie die Funktionen sin, cos, tan, asin, acos, atan, sqrt, log, ln, exp, abs, floor, ceil und round. Über das Auswahlfeld legen Sie fest, ob Winkel in Grad oder Bogenmaß gelten.")}
  ${P("Der Rechner wertet zuerst Klammern und Potenzen aus, dann Punktrechnung und zuletzt Strichrechnung. Bei sin, cos und tan gilt im Gradmodus die Eingabe in Grad. log rechnet den Logarithmus zur Basis 10, ln den natürlichen Logarithmus.")}
  <h3>Beispiele</h3>
  ${LI([
    "2 + 3 * 4 ergibt 14, weil zuerst multipliziert wird.",
    "sqrt(144) ergibt 12.",
    "sin(30) im Gradmodus ergibt 0,5.",
    "2^10 ergibt 1024.",
  ])}
  ${P("Achten Sie auf vollständige Klammern. Bei einem Tippfehler oder einer unbekannten Funktion zeigt der Rechner einen Hinweis, statt ein falsches Ergebnis zu liefern.")}
</section>`,

  volume: `<section class="de-extra">
  <h2>Volumen und Oberfläche geometrischer Körper</h2>
  ${P("Wählen Sie zuerst die Form: Würfel, Quader, Kugel, Zylinder oder Kegel. Tragen Sie danach die passenden Maße ein. Der Würfel nutzt nur Dimension 1 als Kantenlänge. Die Kugel nutzt Dimension 1 als Radius. Zylinder und Kegel nutzen Dimension 1 als Radius und Dimension 2 als Höhe. Der Quader nutzt alle drei Dimensionen als Länge, Breite und Höhe.")}
  ${P("Der Rechner gibt das Volumen und die Oberfläche aus. Für die Kugel rechnet er mit 4/3 × pi × r³ und 4 × pi × r². Beim Zylinder nutzt er pi × r² × h und 2 × pi × r × (r + h). Beim Kegel kommt zur Mantelfläche die Grundfläche hinzu.")}
  <h3>Beispiele</h3>
  ${LI([
    "Ein Quader mit 3, 4 und 5 hat das Volumen 60 und die Oberfläche 94.",
    "Ein Würfel mit Kantenlänge 3 hat das Volumen 27 und die Oberfläche 54.",
    "Eine Kugel mit Radius 3 hat ein Volumen von etwa 113,10 und eine Oberfläche von etwa 113,10.",
    "Ein Zylinder mit Radius 3 und Höhe 4 hat ein Volumen von etwa 113,10 und eine Oberfläche von etwa 131,95.",
  ])}
  ${P("Alle Maße werden in derselben Einheit erwartet. Das Volumen erscheint dann in dieser Einheit hoch drei, die Oberfläche in der Einheit hoch zwei.")}
</section>`,

  payment: `<section class="de-extra">
  <h2>Rückzahlungsdauer bei fester Monatsrate</h2>
  ${P("Geben Sie den Restsaldo, den Jahreszins und Ihre feste Monatsrate ein. Der Rechner berechnet, wie viele Monate Sie brauchen, bis der Saldo bezahlt ist. Er zeigt die Dauer in Jahren und Monaten, die Zahl der Raten, die Gesamtsumme und die Zinsen.")}
  ${P("Die Monatsrate muss größer sein als die Zinsen des ersten Monats. Sonst wächst der Saldo, und der Rechner zeigt einen Hinweis. Bei einer Rate über diesem Betrag ergibt sich die Anzahl der Monate aus dem Logarithmus der Formel für den Barwert. Die letzte Rate kann kleiner sein als die anderen.")}
  <h3>Beispiel</h3>
  ${P("15.000 $ Schulden bei 6 % Jahreszins und 400 $ Monatsrate. Die Zinsen im ersten Monat betragen 75 $. Der Rechner braucht rund 41,6 Monate, also 42 Raten. Die Dauer entspricht etwa 3 Jahren und 6 Monaten. Insgesamt zahlen Sie etwa 16.653 $, davon rund 1.653 $ Zinsen.")}
  ${P("Der Rechner unterstellt, dass der Zinssatz gleich bleibt und keine neuen Käufe auf den Saldo kommen.")}
</section>`,

  amortization: `<section class="de-extra">
  <h2>Tilgungsplan eines Darlehens verstehen</h2>
  ${P("Der Tilgungsrechner zeigt für jede Rate, wie viel Zinsen und wie viel Tilgung enthalten sind, und fasst das Jahr für Jahr zusammen. Geben Sie Betrag, Jahreszins und Laufzeit in Jahren ein. Die Monatsrate bleibt gleich, der Zinsanteil sinkt und der Tilgungsanteil steigt mit jeder Rate.")}
  ${P("In der Tabelle stehen für jedes Jahr die gezahlten Zinsen, die Tilgung und der Restsaldo am Jahresende. Die Zinsen eines Monats sind der Restsaldo mal Monatszins. Der Rest der Rate senkt den Saldo. Dadurch sinkt die Zinslast im nächsten Monat.")}
  <h3>Beispiel</h3>
  ${P("250.000 $ bei 6,5 % Zins und 30 Jahren Laufzeit ergeben eine Monatsrate von rund 1.580,17 $. In der ersten Rate stecken 1.354,17 $ Zinsen und 226,00 $ Tilgung. Über die ganze Laufzeit zahlen Sie etwa 318.861 $ Zinsen.")}
  ${P("Sondertilgungen, Zinsbindungsfristen und Gebühren bildet der Rechner nicht ab. Für ein konkretes Angebot lesen Sie den Tilgungsplan Ihrer Bank.")}
</section>`,

  bodyfat: `<section class="de-extra">
  <h2>Körperfettanteil mit dem Maßband schätzen</h2>
  ${P("Die Methode der US-Marine schätzt den Körperfettanteil aus Körpermaßen. Bei Männern nutzt der Rechner Größe, Halsumfang und Taillenumfang. Bei Frauen kommen Halsumfang, Taillenumfang und Hüftumfang hinzu. Zusätzlich tragen Sie Ihr Gewicht ein, damit der Rechner Fettmasse und fettfreie Masse berechnen kann.")}
  ${P("Alle Maße werden in Zoll erwartet. Die Taillenweite messen Sie am Nabel, den Halsumfang unterhalb des Kehlkopfs, den Hüftumfang an der breitesten Stelle. Der Taillenumfang muss größer sein als der Halsumfang. Der Rechner ordnet das Ergebnis einer Kategorie zu: essenzielles Fett, Athlet, Fitness, Durchschnitt oder übergewichtig.")}
  <h3>Beispiel</h3>
  ${P("Ein Mann mit 70 Zoll Größe, 15 Zoll Halsumfang und 34 Zoll Taillenumfang erhält etwa 17,5 % Körperfett, also die Kategorie Fitness. Bei 170 Pfund Gewicht sind das etwa 29,8 Pfund Fettmasse und 140,2 Pfund fettfreie Masse.")}
  ${P("Maßband-Schätzungen können um mehrere Prozentpunkte vom tatsächlichen Wert abweichen. Messen Sie morgens und immer an derselben Stelle, um Veränderungen besser zu erkennen.")}
</section>`,

  auto: `<section class="de-extra">
  <h2>Autofinanzierung mit Steuer und Anzahlung schätzen</h2>
  ${P("Geben Sie Kaufpreis, Anzahlung, möglichen Restwert des Altfahrzeugs, Verkaufssteuer, Jahreszins und Laufzeit in Monaten ein. Der Rechner addiert die Steuer zum Kaufpreis und zieht Anzahlung und Altfahrzeug ab. Aus dem Rest berechnet er die Monatsrate.")}
  ${P("Die Steuer wird hier auf den vollen Kaufpreis gerechnet. In einigen Bundesstaaten mindert ein Altfahrzeug die Steuerbemessungsgrundlage. Fragen Sie deshalb beim Händler nach der genauen Regel. Der Rechner zeigt außerdem Darlehensbetrag, Summe der Raten, Zinsen und die Gesamtkosten einschließlich Anzahlung und Altfahrzeug.")}
  <h3>Beispiel</h3>
  ${P("Fahrzeugpreis 35.000 $, 7 % Steuer, 5.000 $ Anzahlung, kein Altfahrzeug. Der Darlehensbetrag beträgt 35.000 × 1,07 − 5.000 = 32.450 $. Bei 6,9 % Zins und 60 Monaten liegt die Rate bei rund 641,02 $. Insgesamt zahlen Sie etwa 38.461 $, die Zinsen betragen rund 6.011 $.")}
  ${P("Versicherung, Steuer und Wartung gehören nicht in die Rechnung. Denken Sie daran, wenn Sie Ihr monatliches Budget planen.")}
</section>`,

  idealweight: `<section class="de-extra">
  <h2>Vier Formeln für das ideale Körpergewicht</h2>
  ${P("Der Rechner vergleicht vier verbreitete Formeln: Devine, Robinson, Miller und Hamwi. Sie gelten für Erwachsene und nutzen die Körpergröße über 5 Fuß (60 Zoll) sowie das Geschlecht. Geben Sie Geschlecht und Größe in Zoll ein. Der Hauptwert zeigt das Ergebnis nach Devine, die Liste die anderen drei.")}
  ${P("Die Formeln wurden ursprünglich für medizinische Dosierungen entwickelt, nicht als persönliches Zielgewicht. Sie unterscheiden sich deshalb deutlich voneinander. Der Rechner zeigt alle Werte in Pfund, damit Sie die Spanne sehen.")}
  <h3>Beispiel</h3>
  ${P("Mann mit 68 Zoll (5 Fuß 8 Zoll): Über 60 Zoll liegen 8 Zoll. Nach Devine: 50 + 2,3 × 8 = 68,4 kg, also etwa 151 Pfund. Robinson ergibt etwa 148 Pfund, Miller etwa 149 Pfund und Hamwi etwa 153 Pfund.")}
  ${P("Für eine Frau mit derselben Größe liegen die Werte niedriger, weil die Formeln mit anderen Grundwerten rechnen. Nutzen Sie die Werte als Orientierung und sprechen Sie mit Ihrer Ärztin oder Ihrem Arzt über ein gesundes Gewicht für Sie.")}
</section>`,
};
