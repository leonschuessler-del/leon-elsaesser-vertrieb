"use client";

import { useState } from "react";

type Data = {
  type: string;
  customer: string;
  usage: string;
  price: string;
  base: string;
  provider: string;
  name: string;
  email: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
};

const initial: Data = {
  type: "Strom",
  customer: "Privat",
  usage: "",
  price: "",
  base: "",
  provider: "",
  name: "",
  email: "",
  street: "",
  houseNumber: "",
  postalCode: "",
  city: "",
};

export default function EnergyCheckForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initial);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const set = (key: keyof Data, value: string) => setData((old) => ({ ...old, [key]: value }));

  const valid =
    step === 1 ||
    (step === 2
      ? data.usage.trim().length > 0
      : data.name.trim().length > 1 &&
        data.email.includes("@") &&
        data.street.trim().length > 1 &&
        data.houseNumber.trim().length > 0 &&
        /^\d{5}$/.test(data.postalCode.trim()) &&
        data.city.trim().length > 1);

  async function submit() {
    if (!valid || !consent || status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/leonelsasser59@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Neuer Energiecheck – ${data.name}`,
          _template: "table",
          _captcha: "false",
          Energieart: data.type,
          Kundentyp: data.customer,
          Jahresverbrauch: `${data.usage} kWh`,
          "Aktueller Anbieter": data.provider || "Nicht angegeben",
          Arbeitspreis: data.price ? `${data.price} ct/kWh` : "Nicht angegeben",
          "Grundpreis pro Monat": data.base ? `${data.base} €` : "Nicht angegeben",
          Name: data.name,
          "E-Mail-Adresse": data.email,
          Straße: data.street,
          Hausnummer: data.houseNumber,
          Postleitzahl: data.postalCode,
          Wohnort: data.city,
          "Vollständige Anschrift": `${data.street} ${data.houseNumber}, ${data.postalCode} ${data.city}`,
          "Datenschutz-Einwilligung": "Erteilt",
        }),
      });
      if (!response.ok) throw new Error("send failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div className="wizard-shell success-shell">
        <div className="success-check">✓</div>
        <p className="form-kicker">Energiecheck übermittelt</p>
        <h2>Danke, {data.name.split(" ")[0]}.</h2>
        <p>Deine Angaben wurden direkt an Leon Elsässer gesendet. Leon meldet sich mit deiner persönlichen Auswertung bei dir.</p>
        <button onClick={() => { setData(initial); setConsent(false); setStep(1); setStatus("idle"); }}>Neuen Check starten</button>
      </div>
    );

  return (
    <div className="wizard-shell">
      <div className="wizard-head">
        <div><span className="form-kicker">Kostenloser Energiecheck</span><h2>In 2 Minuten zum persönlichen Tarifcheck.</h2></div>
        <span className="step-count">0{step} / 03</span>
      </div>
      <div className="progress"><i style={{ width: `${step * 33.333}%` }} /></div>
      <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
        {step === 1 && <div className="form-step">
          <p className="form-question">Was möchtest du prüfen lassen?</p>
          <div className="option-grid">{["Strom", "Gas"].map((value) => <button key={value} type="button" className={data.type === value ? "option active" : "option"} onClick={() => set("type", value)}><b>{value === "Strom" ? "⚡" : "◉"}</b><span>{value}</span></button>)}</div>
          <p className="form-question small-question">Für wen ist der Tarif?</p>
          <div className="pill-row">{["Privat", "Gewerbe"].map((value) => <button key={value} type="button" className={data.customer === value ? "pill active" : "pill"} onClick={() => set("customer", value)}>{value}</button>)}</div>
        </div>}

        {step === 2 && <div className="form-step">
          <p className="form-question">Deine aktuellen Tarifdaten</p>
          <div className="fields two">
            <label>Jahresverbrauch *<input inputMode="numeric" value={data.usage} onChange={(e) => set("usage", e.target.value)} placeholder="z. B. 3.500 kWh" /></label>
            <label>Aktueller Anbieter<input value={data.provider} onChange={(e) => set("provider", e.target.value)} placeholder="z. B. E.ON" /></label>
            <label>Arbeitspreis<input inputMode="decimal" value={data.price} onChange={(e) => set("price", e.target.value)} placeholder="z. B. 34,2 ct/kWh" /></label>
            <label>Grundpreis pro Monat<input inputMode="decimal" value={data.base} onChange={(e) => set("base", e.target.value)} placeholder="z. B. 14,90 €" /></label>
          </div>
          <p className="form-hint">Nur der Jahresverbrauch ist erforderlich.</p>
        </div>}

        {step === 3 && <div className="form-step">
          <p className="form-question">Deine Kontaktdaten und Adresse</p>
          <div className="fields two">
            <label>Vor- und Nachname *<input autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="Leon Mustermann" /></label>
            <label>E-Mail-Adresse *<input type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="name@beispiel.de" /></label>
            <label>Straße *<input autoComplete="address-line1" value={data.street} onChange={(e) => set("street", e.target.value)} placeholder="z. B. Hauptstraße" /></label>
            <label>Hausnummer *<input value={data.houseNumber} onChange={(e) => set("houseNumber", e.target.value)} placeholder="z. B. 12a" /></label>
            <label>Postleitzahl *<input inputMode="numeric" autoComplete="postal-code" maxLength={5} value={data.postalCode} onChange={(e) => set("postalCode", e.target.value.replace(/\D/g, ""))} placeholder="z. B. 63849" /></label>
            <label>Wohnort *<input autoComplete="address-level2" value={data.city} onChange={(e) => set("city", e.target.value)} placeholder="z. B. Leidersbach" /></label>
          </div>
          <label className="consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required /><span>Ich stimme der Verarbeitung meiner Angaben gemäß der <a href="/datenschutz">Datenschutzerklärung</a> zu.</span></label>
          <div className="send-grid single"><button className="send-card dark direct-submit" type="submit" disabled={!valid || !consent || status === "sending"}><b>{status === "sending" ? "Wird sicher übermittelt …" : "Energiecheck direkt absenden"}</b><span>Keine E-Mail-App – mit einem Klick senden →</span></button></div>
          {status === "error" && <p className="send-error">Die Übermittlung hat gerade nicht funktioniert. Bitte versuche es erneut.</p>}
        </div>}

        <div className="form-nav">
          {step > 1 && <button type="button" className="back" onClick={() => setStep((value) => value - 1)}>← Zurück</button>}
          {step < 3 && <button type="button" className="next" disabled={!valid} onClick={() => setStep((value) => value + 1)}>Weiter <span>→</span></button>}
        </div>
      </form>
    </div>
  );
}
