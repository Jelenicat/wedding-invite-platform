import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import { LabudoviLetters } from "./LabudoviIntro";
import "../styles/newrsvp.css";

const guestPluralRules = new Intl.PluralRules("sr-Latn");
const guestForms = { one: "osobu", few: "osobe", other: "osoba" };

export default function LabudoviRSVP({ slug, type = "wedding", details = {}, groomName, brideName }) {
  const options = details.rsvpOptions || {};
  const demo = options.demoMode === true;
  const closesAt = Date.parse(options.closesAt);
  const maxGuests = Number.isInteger(options.maxGuests) && options.maxGuests > 0 ? options.maxGuests : 4;
  const [now, setNow] = useState(Date.now);
  const closed = details.rsvpClosed || (!demo && closesAt <= now);
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [selectedGuests, setSelectedGuests] = useState(1);
  const guests = Math.min(selectedGuests, maxGuests);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [reply, setReply] = useState(null);
  const sendingRef = useRef(false);
  const replyDocRef = useRef(null);
  const nameRef = useRef(null);
  const resultRef = useRef(null);
  const editingRef = useRef(false);
  const nameId = useId();
  const signature = [groomName, brideName].filter(Boolean).join(" i ");
  const guestLabel = reply?.attending ? guestForms[guestPluralRules.select(reply.guests)] : "";

  useEffect(() => {
    if (demo || closed || !Number.isFinite(closesAt)) return;

    const refresh = () => setNow(Date.now());
    // setTimeout only accepts a delay up to a signed 32-bit integer.
    const delay = Math.max(0, closesAt - Date.now());
    const timer = window.setTimeout(refresh, Math.min(delay, 2147483647));
    document.addEventListener("visibilitychange", refresh);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [closed, closesAt, demo, now]);

  useLayoutEffect(() => {
    if (reply) {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (editingRef.current) {
      editingRef.current = false;
      nameRef.current?.focus({ preventScroll: true });
    }
  }, [reply]);

  function changeGuests(delta) {
    setSelectedGuests((count) => {
      const current = Math.min(count, maxGuests);
      return Math.max(1, Math.min(maxGuests, current + delta));
    });
  }

  async function submitReply(event) {
    event.preventDefault();
    if (sendingRef.current || reply || closed) return;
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

    if (!attendance) {
      setError("Izaberite da li dolazite.");
      return;
    }

    if (!demo && !slug) {
      setError("Slanje odgovora trenutno nije dostupno.");
      return;
    }

    setError("");
    const attending = attendance === "da";
    const response = { attending, guests: attending ? guests : 0 };
    if (demo) {
      setReply(response);
      return;
    }

    sendingRef.current = true;
    setPending(true);

    try {
      const eventDoc = doc(db, "events", slug);
      replyDocRef.current ??= doc(collection(eventDoc, "rsvps"));

      const batch = writeBatch(db);
      batch.set(eventDoc, { slug, eventType: type, updatedAt: serverTimestamp() }, { merge: true });
      batch.set(replyDocRef.current, {
        eventType: type,
        fullName,
        attending: attendance,
        guests: response.guests,
        fasting: "",
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      setReply(response);
    } catch (error) {
      console.error("Greška pri slanju RSVP:", error);
      setError("Odgovor nije poslat. Pokušajte ponovo.");
    } finally {
      sendingRef.current = false;
      setPending(false);
    }
  }

  return (
    <section
      className="labudovi-reply-card labudovi-details-paper"
      id="rsvp"
      tabIndex={-1}
      aria-labelledby="labudovi-reply-title"
      data-labudovi-reveal="paper"
    >
      <h2 className="labudovi-reply-title" id="labudovi-reply-title" tabIndex={-1} data-labudovi-reveal="">
        Potvrda dolaska
      </h2>

      {closed && !reply && <p className="labudovi-reply-by" role="status">Rok za potvrdu dolaska je istekao.</p>}
      {!closed && !reply && options.deadlineLabel && (
        <p className="labudovi-reply-by" data-labudovi-reveal="">
          Molimo vas da odgovorite do <time dateTime={options.deadlineDate}>{options.deadlineLabel}</time>
        </p>
      )}

      <form
        className="labudovi-reply-form"
        onSubmit={submitReply}
        hidden={closed || Boolean(reply)}
        aria-busy={pending}
        data-labudovi-reveal=""
      >
        <div>
          <label className="labudovi-field-label" htmlFor={nameId}>Ime i prezime</label>
          <input
            ref={nameRef}
            type="text"
            id={nameId}
            name="fullName"
            autoComplete="name"
            maxLength={100}
            required
            disabled={pending}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <fieldset disabled={pending}>
          <legend>Da li dolazite?</legend>
          <div className="labudovi-reply-options">
            <label className="labudovi-radio-label">
              <input type="radio" name="attendance" value="da" required checked={attendance === "da"} onChange={() => setAttendance("da")} />
              <span>Dolazim</span>
            </label>
            <label className="labudovi-radio-label">
              <input type="radio" name="attendance" value="ne" checked={attendance === "ne"} onChange={() => setAttendance("ne")} />
              <span>Ne dolazim</span>
            </label>
          </div>
        </fieldset>

        {attendance === "da" && maxGuests > 1 && (
          <fieldset className="labudovi-guest-choice" disabled={pending}>
            <legend>Broj osoba</legend>
            <div className="labudovi-guest-stepper">
              <button type="button" aria-label="Smanji broj osoba" disabled={guests <= 1} onClick={() => changeGuests(-1)}>
                −
              </button>
              <output aria-label="Izabrani broj osoba">{guests}</output>
              <button type="button" aria-label="Povećaj broj osoba" disabled={guests >= maxGuests} onClick={() => changeGuests(1)}>
                +
              </button>
            </div>
          </fieldset>
        )}

        <div className="labudovi-reply-action">
          {error && <p className="labudovi-form-error" role="alert">{error}</p>}
          <button className="labudovi-paper-button" type="submit" disabled={pending}>
            {pending ? "Šaljemo odgovor…" : "Potvrdi odgovor"}
          </button>
          {demo && <p className="labudovi-form-note">Probni obrazac za pregled.</p>}
        </div>
      </form>

      {reply && (
        <div className="labudovi-reply-result">
          <div ref={resultRef} className="labudovi-reply-message" role="status" tabIndex={-1}>
            <div className="labudovi-reply-stamp" aria-hidden="true">
              <LabudoviLetters className="labudovi-seal-mark" groomName={groomName} brideName={brideName} />
            </div>
            {reply.attending ? (
              <>
                <p className="labudovi-reply-count">Potvrđen je dolazak za {reply.guests} {guestLabel}.</p>
                <p className="labudovi-reply-greeting">Vidimo se kraj jezera!</p>
              </>
            ) : (
              <p className="labudovi-reply-count">Hvala što ste nam javili.</p>
            )}
            {signature && <p className="labudovi-reply-signature">S ljubavlju, {signature}</p>}
          </div>
          {demo && <p className="labudovi-form-note">Probna potvrda.</p>}
          {demo && !closed && (
            <button
              type="button"
              className="labudovi-paper-button"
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
