
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main className="container">
      <header>
        <div className="logo">PHONEHAUS</div>
        <div className="subtitle">SHOP CHECK SYSTEM</div>
      </header>

      <section className="welcome">
        <h1>Willkommen beim Shop-Check</h1>
        <p>Digitale Qualitätskontrolle für unsere Filialen.</p>
        <div className="notice">
          Das Kontrollsystem wird gerade eingerichtet.
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
