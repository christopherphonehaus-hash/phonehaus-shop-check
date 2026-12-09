
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const shops = [
  "Shop@phonehaus-nordhorn.de",
  "Shop@phonehaus-schuettorf.de",
  "Shop@phonehaus-coesfeld.de",
  "Shop@phonehaus-greven.de",
  "Shop@phonehaus-lippstadt.de",
  "Shop@phonehaus-guetersloh.de",
  "Shop@phonehaus-papenburg.de",
  "Shop@phonehaus-emsdetten.de",
  "Shop@phonehaus-lengerich.de"
];

const sections = [
  {
    title: "1. Außenbereich & erster Eindruck",
    items: [
      ["1.1", "Sauberkeit im Außenbereich", "Der Gehweg und Eingangsbereich sind sauber und frei von Abfällen und Zigarettenstummeln.", 4],
      ["1.2", "Werbung", "Der Gehwegstopper ist korrekt aufgestellt, sauber und gut sichtbar.", 2],
      ["1.3", "Beleuchtung & Außenmöbel", "Schaufensterbeleuchtung ist eingeschaltet. Außenmöbel sind sauber und intakt.", 2],
      ["1.4", "Schaufenster", "Die Schaufensterscheiben sind sauber und frei von Fingerabdrücken und Verschmutzungen.", 2]
    ]
  },
  {
    title: "2. Verkaufsraum & Optik",
    items: [
      ["2.1", "Sauberkeit im Verkaufsraum", "Boden, Regale und Verkaufsflächen sind sauber und staubfrei.", 4],
      ["2.2", "Preise, Gerätebeschreibungen & Wände", "Zubehörwand, Preislisten, Gerätebeschreibungen und Verkaufsflächen sind ordentlich und aktuell.", 4],
      ["2.3", "Live- und Shop-Geräte", "Alle ausgestellten Geräte sind funktionsfähig, geladen, eingeschaltet und sauber.", 2],
      ["2.4", "Ordnung", "Keine privaten Gegenstände, Essensreste oder persönlichen Dinge im Kundenbereich.", 2]
    ]
  },
  {
    title: "3. Team & Erscheinungsbild",
    items: [
      ["3.1", "Arbeitskleidung & gepflegtes Erscheinungsbild", "Alle Mitarbeiter tragen Arbeitskleidung und Namensschild und treten gepflegt auf.", 4],
      ["3.2", "Wissensstand", "Mitarbeiter kennen aktuelle Aktionen, Angebote und Unternehmensinformationen.", 6],
      ["3.3", "Schulungen", "Mindestens drei vorgeschriebene Schulungen pro Mitarbeiter wurden im aktuellen Monat durchgeführt und dokumentiert.", 6]
    ]
  },
  {
    title: "4. Backoffice, IT & Datenschutz",
    items: [
      ["4.1", "Datenschutz", "Datenschutzinformationen sind bekannt, sichtbar und ordnungsgemäß hinterlegt.", 2],
      ["4.2", "Clean Desk", "Kundendaten sind an frei zugänglichen Arbeitsplätzen nicht offen einsehbar.", 6],
      ["4.3", "Passwörter", "Shop-Zugangsdaten sind gemäß internen Vorgaben sicher hinterlegt.", 3],
      ["4.4", "Pflichtordner", "Alle vorgeschriebenen Shop-Pflichtordner sind vollständig und ordnungsgemäß geführt.", 3],
      ["", "Lead-Erfassung", "Die Lead-Erfassung wird ordnungsgemäß durchgeführt.", 3],
      ["", "Google-Bewertung", "Die Google-Bewertungen werden aktiv und ordnungsgemäß eingeholt.", 3],
      ["4.6", "PC-Ordner", "Alle vorgeschriebenen PC-Ordner, insbesondere Verträge und Buchhaltungsunterlagen, sind vollständig.", 3],
      ["4.7", "Technik-Check", "Telefonanlage und WLAN funktionieren einwandfrei.", 2]
    ]
  },
  {
    title: "5. Warenbestand & Kasse",
    items: [
      ["5.1", "Geräteliste", "Die Geräteliste ist aktuell, vollständig und ordnungsgemäß gepflegt.", 4],
      ["5.2", "Bestand", "Warenbestand und Bestandsdaten stimmen überein. Die tägliche Bestandszählung wurde gespeichert.", 5],
      ["5.3", "Kasse & EC-Gerät", "Kasse und EC-Gerät sind funktionsfähig und einsatzbereit.", 3],
      ["5.4", "Kassenführung", "Kassenführung und Kassenbestand sind vollständig und nachvollziehbar dokumentiert.", 6],
      ["5.5", "Materialbestellung", "Benötigtes Shop-Material wurde rechtzeitig bestellt.", 3]
    ]
  },
  {
    title: "6. CAT-System & Prozesse",
    items: [
      ["6.1", "VVL-Liste", "Die Wiedervorlagen wurden zeitgerecht und vollständig bearbeitet.", 8],
      ["6.2", "CAT-System", "Alle Aufgaben im CAT-System wurden zeitgerecht und vollständig bearbeitet.", 4],
      ["6.3", "Greenmnky Automat", "Der Greenmnky Automat ist betriebsbereit.", 1],
      ["6.4", "Abschluss des Shop-Checks", "Der Shop-Check wurde vollständig, korrekt und wahrheitsgemäß durchgeführt.", 3]
    ]
  }
];

const allItems = sections.flatMap(section => section.items);
const maxPoints = allItems.reduce((sum, item) => sum + item[3], 0);

function App() {
  const [shop, setShop] = useState("");
  const [employee, setEmployee] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [answers, setAnswers] = useState({});
  const [reasons, setReasons] = useState({});
  const [deadlines, setDeadlines] = useState({});
  const [comments, setComments] = useState({});
  const [leadCount, setLeadCount] = useState("");
  const [googleCount, setGoogleCount] = useState("");
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");

  const points = allItems.reduce((sum, item) => {
    return sum + (answers[item[0] + item[1]] === "yes" ? item[3] : 0);
  }, 0);

  const answered = allItems.filter(
    item => answers[item[0] + item[1]]
  ).length;

  const progress = Math.round((answered / allItems.length) * 100);

  function setAnswer(key, value) {
    setAnswers(previous => ({ ...previous, [key]: value }));
    setError("");
  }

  function submitCheck(e) {
    e.preventDefault();

    if (!shop || !employee.trim()) {
      setError("Bitte Shop und Mitarbeiter vollständig angeben.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (answered !== allItems.length) {
      setError("Bitte beantworte alle Kontrollpunkte.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const missing = allItems.find(item => {
      const key = item[0] + item[1];
      return answers[key] === "no" &&
        (!reasons[key]?.trim() || !deadlines[key]);
    });

    if (missing) {
      setError(
        "Bei jedem nicht erledigten Punkt müssen Grund und Erledigungsfrist angegeben werden."
      );
      return;
    }

    setFinished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (finished) {
    return (
      <main className="container">
        <header className="brand">
          <div className="logo">PHONEHAUS</div>
          <div className="subtitle">SHOP CHECK SYSTEM</div>
        </header>

        <section className="panel result">
          <div className="success-icon">✓</div>
          <h1>Shop-Check abgeschlossen</h1>
          <div className="score">{points} / {maxPoints}</div>
          <p>Erreichte Punktzahl</p>

          <div className="progress">
            <div style={{ width: `${points}%` }} />
          </div>

          <h2>{points >= 80 ? "Mindestpunktzahl erreicht" : "Unter 80 Punkten"}</h2>

          <p>
            {points >= 80
              ? "Der Shop hat mindestens 80 Punkte erreicht."
              : "Die Mindestpunktzahl wurde nicht erreicht. Ein möglicher Leistungsbonus-Ausgleich muss separat geprüft werden."}
          </p>

          <hr />
          <p><strong>Shop:</strong> {shop}</p>
          <p><strong>Mitarbeiter:</strong> {employee}</p>
          <p><strong>Datum:</strong> {date}</p>
          <p><strong>Leads:</strong> {leadCount || "Keine Angabe"}</p>
          <p><strong>Google-Bewertungen:</strong> {googleCount || "Keine Angabe"}</p>

          <p className="warning">
            Dies ist eine Vorschau. Der Bericht wurde noch nicht gespeichert
            oder per E-Mail versendet. Diese Funktionen richten wir als
            nächsten Schritt sicher ein.
          </p>

          <button onClick={() => window.print()} className="primary">
            Bericht drucken / als PDF speichern
          </button>

          <button
            onClick={() => {
              setFinished(false);
              setAnswers({});
              setReasons({});
              setDeadlines({});
              setComments({});
              setError("");
            }}
            className="secondary"
          >
            Neuen Shop-Check beginnen
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="brand">
        <div className="logo">PHONEHAUS</div>
        <div className="subtitle">TÄGLICHER SHOP-CHECK</div>
      </header>

      <section className="panel">
        <h1>Täglicher Shop-Check</h1>
        <p>
          Bitte kontrolliere alle Bereiche sorgfältig.
          Bei „Nicht erledigt“ müssen Grund und Erledigungszeitraum
          eingetragen werden.
        </p>

        <div className="notice">
          Jeder Kontrollpunkt muss beantwortet werden.
        </div>

        <label>Shop *</label>
        <select value={shop} onChange={e => setShop(e.target.value)} required>
          <option value="">Shop auswählen</option>
          {shops.map(email => (
            <option key={email} value={email}>{email}</option>
          ))}
        </select>

        <label>Mitarbeiter (Vor- und Nachname) *</label>
        <input
          value={employee}
          onChange={e => setEmployee(e.target.value)}
          placeholder="Vorname Nachname"
          required
        />

        <label>Datum *</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
      </section>

      <section className="panel score-panel">
        <div className="score-row">
          <div>
            <strong>Aktueller Punktestand</strong>
            <div className="small">{answered} von {allItems.length} Fragen beantwortet</div>
          </div>
          <div className="live-score">{points}/{maxPoints}</div>
        </div>
        <div className="progress">
          <div style={{ width: `${progress}%` }} />
        </div>
        <div className="small">
          Fortschritt: {progress}% · Mindestpunktzahl: 80
        </div>
      </section>

      {sections.map((section, sectionIndex) => (
        <section className="panel" key={section.title}>
          <h2>{section.title}</h2>

          {section.items.map(item => {
            const key = item[0] + item[1];
            const status = answers[key];

            return (
              <article className="question" key={key}>
                <div className="question-heading">
                  <strong>
                    {item[0] ? `${item[0]} ` : ""}{item[1]}
                  </strong>
                  <span className="points">{item[3]} Punkte</span>
                </div>

                <p>{item[2]}</p>

                <div className="choices">
                  <label className={status === "yes" ? "choice selected" : "choice"}>
                    <input
                      type="radio"
                      name={key}
                      checked={status === "yes"}
                      onChange={() => setAnswer(key, "yes")}
                    />
                    Erledigt
                  </label>

                  <label className={status === "no" ? "choice selected no" : "choice"}>
                    <input
                      type="radio"
                      name={key}
                      checked={status === "no"}
                      onChange={() => setAnswer(key, "no")}
                    />
                    Nicht erledigt
                  </label>
                </div>

                {status === "no" && (
                  <div className="reason-box">
                    <label>Grund der Nichterledigung *</label>
                    <textarea
                      value={reasons[key] || ""}
                      onChange={e => setReasons(previous => ({
                        ...previous,
                        [key]: e.target.value
                      }))}
                      placeholder="Warum wurde dieser Punkt nicht erledigt?"
                    />

                    <label>Bis wann wird es erledigt? *</label>
                    <input
                      type="date"
                      value={deadlines[key] || ""}
                      onChange={e => setDeadlines(previous => ({
                        ...previous,
                        [key]: e.target.value
                      }))}
                    />
                  </div>
                )}
              </article>
            );
          })}

          <label>Beschreibung / Sonstige Anmerkungen (optional)</label>
          <textarea
            value={comments[sectionIndex] || ""}
            onChange={e => setComments(previous => ({
              ...previous,
              [sectionIndex]: e.target.value
            }))}
            placeholder="Zusätzliche Informationen zu diesem Bereich ..."
          />
        </section>
      ))}

      <section className="panel">
        <h2>Zusätzliche Angaben</h2>

        <label>Lead-Erfassung – Anzahl Leads</label>
        <input
          type="number"
          min="0"
          value={leadCount}
          onChange={e => setLeadCount(e.target.value)}
          placeholder="Anzahl"
        />

        <label>Google-Bewertungen – Anzahl in Stück</label>
        <input
          type="number"
          min="0"
          value={googleCount}
          onChange={e => setGoogleCount(e.target.value)}
          placeholder="Anzahl"
        />

        <div className="notice">
          Die Stückzahlen werden zusätzlich erfasst und nicht zur Punktzahl addiert.
        </div>
      </section>

      {error && <div className="error">{error}</div>}

      <section className="panel final-panel">
        <h2>Abschluss des Shop-Checks</h2>
        <div className="final-score">{points} / {maxPoints} Punkte</div>
        <p>
          Es sind mindestens 80 Punkte zu erreichen.
          Ein möglicher Ausgleich durch einen Leistungsbonus wird
          separat geprüft.
        </p>
        <button className="primary" onClick={submitCheck}>
          Shop-Check abschließen
        </button>
        <p className="small">
          Mit dem Abschluss bestätigst du, dass die Angaben vollständig
          und wahrheitsgemäß sind.
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
