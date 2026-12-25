import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import "../styles/newrsvp.css";

const guestPluralRules = new Intl.PluralRules("sr-Latn");
const guestForms = { one: "osobu", few: "osobe", other: "osoba" };

export default function BisernaRSVP({ slug, type = "wedding", details = {} }) {
  const options = details.rsvpOptions || {};
  const demo = options.demoMode === true;
  const closesAt = Date.parse(options.closesAt);
  const maxGuests = Number.isInteger(options.maxGuests) && options.maxGuests > 0 ? options.maxGuests : 4;
  const showFasting = Boolean(options.fasting);
  const [now, setNow] = useState(Date.now);
  const closed = Boolean(details.rsvpClosed) || (!demo && closesAt <= now);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [fasting, setFasting] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [reply, setReply] = useState(null);
  const replyDocRef = useRef(null);
  const savingRef = useRef(false);
  const editingRef = useRef(false);
  const nameRef = useRef(null);
  const resultRef = useRef(null);
  const nameId = useId();
  const countLabelId = useId();
  const guests = Math.min(guestCount, maxGuests);

  useEffect(() => {
    if (demo || closed || !Number.isFinite(closesAt)) return;
    const refresh = () => setNow(Date.now());
    const remaining = Math.max(0, closesAt - Date.now());
    const timer = window.setTimeout(refresh, Math.min(remaining, 2147483647));
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [closesAt, closed, demo, now]);

  useLayoutEffect(() => {
    if (reply) {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (editingRef.current) {
      editingRef.current = false;
      nameRef.current?.focus();
    }
  }, [reply]);

  function changeGuests(delta) {
    setGuestCount((current) => Math.max(1, Math.min(maxGuests, Math.min(current, maxGuests) + delta)));
  }

  async function submit(event) {
    event.preventDefault();
    if (savingRef.current || reply || closed) return;
    if (!demo && closesAt <= Date.now()) {
      setNow(Date.now());
      return;
    }

    const fullName = name.trim();
    if (!fullName) {
      setError("Unesite ime i prezime.");
      nameRef.current?.focus();
      return;
    }
    if (attending !== "da" && attending !== "ne") {
      setError("Izaberite da li dolazite.");
      return;
    }

    const accepted = attending === "da";
    if (accepted && showFasting && !fasting) {
      setError("Izaberite da li postite.");
      return;
    }
    if (!demo && !slug) {
      setError("Slanje odgovora trenutno nije dostupno.");
      return;
    }

    setError("");
    const response = { attending, guests: accepted ? guests : 0 };
    if (demo) {
      setReply(response);
      return;
    }

    savingRef.current = true;
    setPending(true);
    try {
      const eventDoc = doc(db, "events", slug);
      replyDocRef.current ??= doc(collection(eventDoc, "rsvps"));
      const batch = writeBatch(db);
      batch.set(eventDoc, { slug, eventType: type, updatedAt: serverTimestamp() }, { merge: true });
      batch.set(replyDocRef.current, {
        eventType: type,
        fullName,
        ...response,
        fasting: accepted && showFasting ? fasting : "",
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      setReply(response);
    } catch (error) {
      console.error("Greška pri slanju potvrde dolaska:", error);
      setError("Odgovor nije poslat. Pokušajte ponovo.");
    } finally {
      savingRef.current = false;
      setPending(false);
    }
  }

  return (
    <section className="biserna-ticket biserna-reply" id="rsvp" aria-labelledby="biserna-reply-title" data-biserna-reveal="ticket">
      <svg className="biserna-ticket-art" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
        <use href="#biserna-paper-ticket" />
      </svg>
      <h2 className="biserna-section-title" id="biserna-reply-title">Potvrda dolaska</h2>

      {closed && !reply && (
        <p className="biserna-preview-note biserna-reply-closed" role="status">Rok za potvrdu dolaska je istekao.</p>
      )}

      {!closed && !reply && (
        <form className="biserna-reply-form" onSubmit={submit} aria-busy={pending}>
          <div className="biserna-field">
            <label htmlFor={nameId}>Upišite ime i prezime</label>
            <input
              ref={nameRef}
              type="text"
              id={nameId}
              name="fullName"
              autoComplete="name"
              maxLength={100}
              placeholder="Ime i prezime"
              required
              disabled={pending}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <fieldset disabled={pending}>
            <legend>
              {options.deadlineLabel
                ? <>Potvrdite dolazak do <time dateTime={options.deadlineDate}>{options.deadlineLabel}</time></>
                : "Da li dolazite?"}
            </legend>
            <label className="biserna-reply-choice biserna-micro">
              <input type="radio" name="attending" value="da" required checked={attending === "da"} onChange={() => setAttending("da")} />
              <span>Dolazim</span>
            </label>
            <label className="biserna-reply-choice biserna-micro">
              <input type="radio" name="attending" value="ne" checked={attending === "ne"} onChange={() => setAttending("ne")} />
              <span>Ne mogu da dođem</span>
            </label>
          </fieldset>

          {attending === "da" && maxGuests > 1 && (
            <div className="biserna-field">
              <span className="biserna-field__note" id={countLabelId}>Broj osoba, uključujući vas</span>
              <div className="biserna-stepper" role="group" aria-labelledby={countLabelId}>
                <button type="button" aria-label="Smanji broj osoba" disabled={pending || guests <= 1} onClick={() => changeGuests(-1)}>−</button>
                <output aria-live="polite">{guests}</output>
                <button type="button" aria-label="Povećaj broj osoba" disabled={pending || guests >= maxGuests} onClick={() => changeGuests(1)}>+</button>
              </div>
            </div>
          )}

          {attending === "da" && showFasting && (
            <fieldset disabled={pending}>
              <legend>Da li postite?</legend>
              <label className="biserna-reply-choice biserna-micro">
                <input type="radio" name="fasting" value="posti" required checked={fasting === "posti"} onChange={() => setFasting("posti")} />
                <span>Postim</span>
              </label>
              <label className="biserna-reply-choice biserna-micro">
                <input type="radio" name="fasting" value="ne_posti" checked={fasting === "ne_posti"} onChange={() => setFasting("ne_posti")} />
                <span>Ne postim</span>
              </label>
            </fieldset>
          )}

          <div className="biserna-submit-area">
            {error && <p className="biserna-preview-note biserna-reply-error" role="alert">{error}</p>}
            <button className="biserna-pill" type="submit" disabled={pending}>
              {pending ? "Šaljemo odgovor…" : "Pošalji odgovor"}
            </button>
            {demo && <p className="biserna-preview-note">Probni obrazac za pregled.</p>}
          </div>
        </form>
      )}

      {reply && (
        <div className="biserna-reply-result">
          <p ref={resultRef} role="status" tabIndex={-1}>
            {reply.attending === "da"
              ? `Dolazak je potvrđen za ${reply.guests} ${guestForms[guestPluralRules.select(reply.guests)]}.`
              : "Hvala što ste nam javili."}
          </p>
          {demo && <p className="biserna-preview-note">Probna potvrda.</p>}
          {demo && !closed && (
            <button
              className="biserna-pill"
              type="button"
              onClick={() => {
                editingRef.current = true;
                setReply(null);
              }}
            >
              Izmeni odgovor
            </button>
          )}
        </div>
      )}
    </section>
  );
}
