import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import { PismoWax } from "./PismoIntro";
import "../styles/newrsvp.css";

const guestPlural = new Intl.PluralRules("sr-Latn");
const guestForms = { one: "osobu", few: "osobe", other: "osoba" };
const MAX_TIMER_MS = 2147483647;

function storedReply(key, maxGuests) {
  if (!key) return null;

  try {
    const saved = JSON.parse(window.localStorage.getItem(key));
    if (!saved?.fullName?.trim() || typeof saved.attending !== "boolean" || !Number.isInteger(saved.guests)) return null;

    return {
      fullName: saved.fullName.trim(),
      attending: saved.attending,
      guests: saved.attending ? Math.min(maxGuests, Math.max(1, saved.guests)) : 0,
      saved: true,
    };
  } catch {
    return null;
  }
}

export default function PismoRSVP({ slug, type = "wedding", details = {}, groomName, brideName }) {
  const options = details.rsvpOptions || {};
  const demo = options.demoMode === true;
  const maxGuests = Number.isInteger(options.maxGuests) && options.maxGuests > 0 ? options.maxGuests : 4;
  const storageKey = demo && slug ? `pismo-rsvp:${slug}:demo-v1` : "";
  const closesAt = Date.parse(options.closesAt);
  const [now, setNow] = useState(Date.now);
  const closed = details.rsvpClosed || (!demo && closesAt <= now);
  const [reply, setReply] = useState(() => storedReply(storageKey, maxGuests));
  const [name, setName] = useState(reply?.fullName || "");
  const [attendance, setAttendance] = useState(reply ? (reply.attending ? "da" : "ne") : "");
  const [selectedGuests, setSelectedGuests] = useState(reply?.guests || 1);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const guests = Math.min(selectedGuests, maxGuests);
  const panelRef = useRef(null);
  const nameRef = useRef(null);
  const resultRef = useRef(null);
  const sendingRef = useRef(false);
  const replyDocRef = useRef(null);
  const editFocus = useRef(false);
  const id = useId();
  const couple = [groomName, brideName].filter(Boolean).join(" i ");

  useEffect(() => {
    if (demo || closed || !Number.isFinite(closesAt)) return;

    const refresh = () => setNow(Date.now());
    const delay = Math.max(0, closesAt - Date.now());
    const timer = window.setTimeout(refresh, Math.min(delay, MAX_TIMER_MS));
    document.addEventListener("visibilitychange", refresh);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [closesAt, closed, demo, now]);

  useLayoutEffect(() => {
    if (!panelRef.current?.open) return;

    if (reply) {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (editFocus.current) {
      editFocus.current = false;
      nameRef.current?.focus({ preventScroll: true });
    }
  }, [reply]);

  function changeGuests(delta) {
    setSelectedGuests((count) => Math.max(1, Math.min(maxGuests, Math.min(count, maxGuests) + delta)));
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
    const response = { fullName, attending, guests: attending ? guests : 0 };

    if (demo) {
      let saved = false;
      if (storageKey) {
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(response));
          saved = true;
        } catch {
          // The demo also works when the browser blocks local storage.
        }
      }
      setReply({ ...response, saved });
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
    } catch (submitError) {
      console.error("Greška pri slanju potvrde dolaska", submitError);
      setError("Odgovor nije poslat. Pokušajte ponovo.");
    } finally {
      sendingRef.current = false;
      setPending(false);
    }
  }

  const guestNoun = reply?.attending ? guestForms[guestPlural.select(reply.guests)] : "";

  return (
    <section className="pismo-rsvp-film" id="rsvp" tabIndex={-1} aria-label="Potvrda dolaska">
      <div className="pismo-reply-arrival" data-pismo-reveal="">
        <details className="pismo-reply" ref={panelRef}>
          <summary className="pismo-reply-preview">
            <PismoWax className="pismo-reply-header-seal" {...{ groomName, brideName }} />
            <span className="pismo-reply-copy">
              <span className="pismo-reply-title" data-pismo-ink=""><span>Potvrda</span> <em>dolaska</em></span>
              {options.deadlineLabel && (
                <span className="pismo-reply-deadline" data-pismo-ink="">
                  Molimo vas da odgovorite do <time dateTime={options.deadlineDate}>{options.deadlineLabel}</time>
                </span>
              )}
              <span className="pismo-caption pismo-reply-open-label" data-pismo-ink="">
                <span className="pismo-when-closed">Otvori karticu</span>
                <span className="pismo-when-open">Sklopi karticu</span>
              </span>
            </span>
          </summary>

          <div className="pismo-reply-interaction">
            {!reply && closed && <p className="pismo-demo-status" role="status">Rok za potvrdu dolaska je istekao.</p>}
            {!reply && !closed && (
              <form className="pismo-rsvp-form" onSubmit={submitReply} aria-describedby={demo ? `${id}-note` : undefined}>
                <div>
                  <label htmlFor={`${id}-name`}>Ime i prezime</label>
                  <input
                    ref={nameRef}
                    className="pismo-guest-name"
                    id={`${id}-name`}
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    maxLength={90}
                    required
                    disabled={pending}
                    value={name}
                    onChange={(event) => { setName(event.target.value); setError(""); }}
                  />
                </div>
                <fieldset className="pismo-attendance" disabled={pending}>
                  <legend>Da li dolazite?</legend>
                  <div className="pismo-attendance-options">
                    {[["da", "Dolazim"], ["ne", "Ne dolazim"]].map(([value, label]) => (
                      <label className="pismo-attendance-option" key={value}>
                        <input
                          className="pismo-visually-hidden"
                          type="radio"
                          name="attendance"
                          required
                          value={value}
                          checked={attendance === value}
                          onChange={() => { setAttendance(value); setError(""); }}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {attendance === "da" && (
                  <div>
                    <p className="pismo-guest-count-label" id={`${id}-guests`}>Broj osoba</p>
                    <div className="pismo-stepper" role="group" aria-labelledby={`${id}-guests`}>
                      <button type="button" aria-label="Smanji broj osoba" disabled={pending || guests === 1} onClick={() => changeGuests(-1)}>−</button>
                      <output aria-live="polite" aria-label="Broj osoba">{guests}</output>
                      <button type="button" aria-label="Povećaj broj osoba" disabled={pending || guests === maxGuests} onClick={() => changeGuests(1)}>+</button>
                    </div>
                  </div>
                )}

                {error && <p className="pismo-form-error" role="alert">{error}</p>}
                <button className="pismo-action" type="submit" disabled={pending}>
                  {pending ? "Slanje…" : "Potvrdi odgovor"}
                </button>
                {demo && <p className="pismo-demo-status" id={`${id}-note`}>Probni obrazac za pregled.</p>}
              </form>
            )}

            {reply && (
              <div className="pismo-response-slip">
                <PismoWax {...{ groomName, brideName }} />
                <h3 className="pismo-response-title" ref={resultRef} tabIndex={-1} data-pismo-ink="">Hvala, {reply.fullName.split(/\s+/)[0]}!</h3>
                <p className="pismo-response-text" data-pismo-ink="">
                  {reply.attending ? "Vidimo se kraj jezera!" : "Hvala ti na odgovoru. Nedostajaćeš nam kraj jezera."}
                  {reply.attending && reply.guests > 1 && ` Zabeležen je dolazak za ${reply.guests} ${guestNoun}.`}
                </p>
                {couple && <p className="pismo-response-signature" data-pismo-ink="">S ljubavlju, {couple}</p>}
                {demo && !closed && (
                  <button type="button" className="pismo-text-button" onClick={() => { editFocus.current = true; setReply(null); }}>
                    Izmeni odgovor
                  </button>
                )}
                {demo && (
                  <p className="pismo-demo-status">
                    {reply.saved ? "Probni odgovor je sačuvan u ovom pregledaču." : "Probni odgovor je prikazan u ovoj kartici."}
                  </p>
                )}
              </div>
            )}
          </div>
        </details>
      </div>
    </section>
  );
}
