import { useId, useRef, useState } from "react";
import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import { FdsIcon, FdsInk, FdsReveal, fdsText } from "./FleurDeSoieIntro";
import "../styles/newrsvp.css";

function Options({ title, name, options, value, onChange }) {
  return (
    <fieldset className="fds-rsvp-options">
      <legend><FdsInk>{title}</FdsInk></legend>
      <div className="fds-choices">
        {Object.entries(options).map(([key, label]) => (
          <label className="fds-choice" key={key}>
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} required />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function GuestFields({ person, id, index, t, menus, individual, showMenu, showAllergies, update }) {
  return (
    <fieldset className="fds-guest-fields">
      <legend>
        <FdsInk>{individual ? t(`Gost ${index + 1}`, `Guest ${index + 1}`, `Gast ${index + 1}`) : t("Ishrana", "Dining preferences", "Essenswünsche")}</FdsInk>
      </legend>
      {index > 0 && (
        <label className="fds-field">
          <FdsInk>{t("Ime i prezime", "Full name", "Vor- und Nachname")}</FdsInk>
          <input
            type="text"
            autoComplete={`section-guest${index + 1} name`}
            value={person.fullName}
            maxLength={100}
            onChange={(event) => update(index, "fullName", event.target.value)}
            required
          />
        </label>
      )}
      {showMenu && (
        <label className="fds-field">
          <FdsInk>{t("Izbor menija", "Menu", "Menüauswahl")}</FdsInk>
          <select id={`${id}-menu-${index}`} value={person.menu} onChange={(event) => update(index, "menu", event.target.value)} required>
            <option value="" disabled>{t("Izaberite meni", "Select a menu", "Menü wählen")}</option>
            {Object.entries(menus).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
      )}
      {showAllergies && (
        <label className="fds-field">
          <FdsInk>{t("Alergije (opciono)", "Allergies (optional)", "Allergien (optional)")}</FdsInk>
          <input type="text" value={person.allergies} maxLength={240} onChange={(event) => update(index, "allergies", event.target.value)} />
        </label>
      )}
    </fieldset>
  );
}

export default function FleurDeSoieRSVP({
  slug,
  eventType,
  details = {},
  deadline = details.rsvpDeadline,
  script = "latin",
  language = "sr",
}) {
  const id = useId();
  const statusRef = useRef(null);
  const pending = useRef(false);
  const submission = useRef(null);
  const [people, setPeople] = useState([{ fullName: "", menu: "", allergies: "" }]);
  const [attending, setAttending] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [group, setGroup] = useState("");
  const [fasting, setFasting] = useState("");
  const [status, setStatus] = useState("idle");

  const t = (sr, en, de) => fdsText(language, script, sr, en, de);
  const settings = details.fleurDeSoie || {};
  const options = details.rsvpOptions || {};
  const individual = Boolean(options.individualGuests);
  const showFasting = Boolean(options.fasting);
  const showMenu = Boolean(options.menu);
  const showAllergies = Boolean(options.allergies);
  const showGroup = Boolean(options.guestGroup);
  const coming = attending === "da";
  const configuredMax = Number(options.maxGuests);
  const maxGuests = Number.isInteger(configuredMax) && configuredMax > 0
    ? Math.min(configuredMax, 499)
    : 10;
  const count = Math.min(guestCount, maxGuests);
  const menus = {
    standard: t("Standardni meni", "Standard menu", "Klassisches Menü"),
    vegetarian: t("Vegetarijanski meni", "Vegetarian menu", "Vegetarisches Menü"),
  };
  const groups = {
    family: t("Porodica", "Family", "Familie"),
    witnesses: t("Kumovi", "Wedding party", "Trauzeugen"),
    friends: t("Društvo", "Friends", "Freundeskreis"),
  };

  function changeCount(value) {
    setGuestCount(value);
    if (individual) {
      setPeople((current) => Array.from({ length: Math.max(current.length, value) }, (_, i) =>
        current[i] || { fullName: "", menu: "", allergies: "" }
      ));
    }
    setStatus("idle");
  }

  function updatePerson(index, key, value) {
    setPeople((current) => current.map((person, i) => i === index ? { ...person, [key]: value } : person));
    setStatus("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (pending.current || status === "saved" || details.rsvpClosed) return;
    const guests = coming && individual ? people.slice(0, count) : people.slice(0, 1);
    const invalidGuests = guests.some((person) =>
      !person.fullName.trim() || (showMenu && coming && !Object.hasOwn(menus, person.menu))
    );
    if (!attending || invalidGuests || !slug || !eventType || (coming && (
      (showFasting && !fasting) || (showGroup && !Object.hasOwn(groups, group))
    ))) {
      setStatus("invalid");
      return;
    }

    pending.current = true;
    setStatus("saving");
    try {
      const eventRef = doc(db, "events", slug);
      const rsvps = collection(eventRef, "rsvps");
      const records = guests.map((person) => ({
        eventType,
        fullName: person.fullName.trim(),
        attending,
        guests: coming ? individual ? 1 : count : 0,
        fasting: coming && showFasting ? fasting : "",
        ...(coming && showMenu ? { menu: person.menu } : {}),
        ...(coming && showAllergies ? { allergies: person.allergies.trim() } : {}),
        ...(coming && showGroup ? { guestGroup: group } : {}),
      }));
      const signature = JSON.stringify(records);
      if (submission.current?.signature !== signature) {
        submission.current = { signature, id: doc(rsvps).id };
      }

      const batch = writeBatch(db);
      batch.set(eventRef, { slug, eventType, updatedAt: serverTimestamp() }, { merge: true });
      records.forEach((record, index) => {
        const responseId = `${submission.current.id}-${index + 1}`;
        batch.set(doc(rsvps, responseId), {
          ...record,
          ...(coming && individual ? { submissionGroupId: submission.current.id } : {}),
          createdAt: serverTimestamp(),
        });
      });
      await batch.commit();
      setStatus("saved");
      requestAnimationFrame(() => statusRef.current?.focus({ preventScroll: true }));
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <section className="fds-rsvp fds-section fds-floral-band" data-fds-chapter="rsvp" aria-labelledby={`${id}-title`}>
      <div className="fds-content fds-rsvp-inner">
        <FdsReveal className="fds-rsvp-intro">
          <h2 id={`${id}-title`} className="fds-section-title"><FdsInk>{settings.rsvpTitle || t("Potvrdite dolazak", "Kindly RSVP", "Bitte um Rückmeldung")}</FdsInk></h2>
          {details.rsvpText && <p className="fds-body-copy"><FdsInk>{details.rsvpText}</FdsInk></p>}
          {deadline && (
            <p className="fds-rsvp-deadline">
              <FdsInk>{t("Molimo za odgovor do", "Please reply by", "Bitte antwortet bis zum")}</FdsInk>{" "}
              <strong><FdsInk>{deadline}</FdsInk></strong>
            </p>
          )}
        </FdsReveal>
        {details.rsvpClosed ? (
          <p className="fds-rsvp-status"><FdsInk>{t("Prijave su zatvorene.", "RSVP is closed.", "Die Anmeldung ist geschlossen.")}</FdsInk></p>
        ) : status === "saved" ? (
          <div className="fds-rsvp-status" role="status" ref={statusRef} tabIndex={-1}>
            <FdsIcon name="check" />
            <h3><FdsInk>{t("Hvala na odgovoru", "Thank you for your reply", "Vielen Dank für eure Antwort")}</FdsInk></h3>
            <p><FdsInk>{t("Vaš odgovor je sačuvan.", "Your response has been saved.", "Eure Antwort wurde gespeichert.")}</FdsInk></p>
          </div>
        ) : (
          <form className="fds-rsvp-form" onSubmit={submit} aria-busy={status === "saving"}>
            <fieldset className="fds-rsvp-fields" disabled={status === "saving"}>
              <label className="fds-field">
                <FdsInk>{t("Ime i prezime", "Full name", "Vor- und Nachname")}</FdsInk>
                <input type="text" autoComplete="name" value={people[0].fullName} maxLength={100} onChange={(event) => updatePerson(0, "fullName", event.target.value)} required />
              </label>
              <Options
                name={`${id}-attendance`}
                title={t("Da li dolazite?", "Will you attend?", "Seid ihr dabei?")}
                value={attending}
                options={{ da: t("Dolazim", "Attending", "Wir kommen"), ne: t("Ne dolazim", "Not attending", "Wir kommen nicht") }}
                onChange={(value) => { setAttending(value); setStatus("idle"); }}
              />

              {coming && (
                <div className="fds-guest-details">
                  {maxGuests > 1 && (
                    <label className="fds-field">
                      <FdsInk>{t("Broj osoba, uključujući vas", "Guests, including you", "Personenzahl, euch eingeschlossen")}</FdsInk>
                      <select value={count} onChange={(event) => changeCount(Number(event.target.value))}>
                        {Array.from({ length: maxGuests }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}
                      </select>
                    </label>
                  )}
                  {showGroup && (
                    <Options
                      name={`${id}-group`}
                      title={t("Grupa za sve prijavljene goste", "Group for all guests", "Gruppe für alle angemeldeten Gäste")}
                      options={groups}
                      value={group}
                      onChange={(value) => { setGroup(value); setStatus("idle"); }}
                    />
                  )}
                  {(individual ? people.slice(0, count) : people.slice(0, 1)).map((person, index) => (
                    (index > 0 || showMenu || showAllergies) && (
                      <GuestFields key={index} {...{ person, id, index, t, menus, individual, showMenu, showAllergies }} update={updatePerson} />
                    )
                  ))}
                  {showFasting && (
                    <Options
                      name={`${id}-fasting`}
                      title={t("Da li postite?", "Are you fasting?", "Fastet ihr?")}
                      options={{ posti: t("Postim", "Fasting", "Ja"), ne_posti: t("Ne postim", "Not fasting", "Nein") }}
                      value={fasting}
                      onChange={(value) => { setFasting(value); setStatus("idle"); }}
                    />
                  )}
                </div>
              )}
              {status === "error" && <p className="fds-rsvp-error" role="alert"><FdsInk>{t("Slanje nije uspelo. Podaci su još u obrascu. Pokušajte ponovo.", "Your reply could not be sent. Your entries are still in the form. Please try again.", "Das Senden ist fehlgeschlagen. Eure Eingaben sind noch im Formular. Bitte versucht es erneut.")}</FdsInk></p>}
              {status === "invalid" && <p className="fds-rsvp-error" role="alert"><FdsInk>{t("Proverite da li ste popunili sva obavezna polja.", "Please check the required fields.", "Bitte überprüft die Pflichtfelder.")}</FdsInk></p>}
              <button className="fds-action fds-rsvp-submit" type="submit">
                {status === "saving" ? t("Slanje…", "Sending…", "Wird gesendet…") : t("Pošalji odgovor", "Send reply", "Antwort senden")}
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </section>
  );
}
