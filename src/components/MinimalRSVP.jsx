import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";
import "../styles/rsvp.css";

function MinimalRSVP({
  slug,
  eventType,
  brideName,
  groomName,
  details = {},
  script = "latin",
  language = "sr",
  renderConfirmation,
}) {
  const t =
    language === "de"
      ? {
          missingSlug: "Slug oder Veranstaltungstyp fehlt.",
          enterName: "Bitte gebt euren Vor- und Nachnamen ein.",
          chooseAttendance: "Bitte wählt aus, ob ihr teilnehmen werdet.",
          invalidGuests: "Bitte gebt eine gültige Anzahl an Gästen ein.",
          chooseFasting: "Bitte wählt aus, ob ihr fastet.",
          submitError: "Beim Senden eurer Rückmeldung ist ein Fehler aufgetreten.",
          thanks: "Vielen Dank!",
          success: "Eure Rückmeldung wurde erfolgreich gesendet.",
          title: "Teilnahme bestätigen",
          subtitle:
            "Wir würden uns sehr freuen, diesen besonderen Tag gemeinsam mit euch zu feiern.",
          fullName: "Vor- und Nachname",
          fullNamePlaceholder: "Vor- und Nachname eingeben",
          attendance: "Seid ihr dabei?",
          yes: "Wir sind dabei",
          yesText: "Wir freuen uns, mit euch zu feiern",
          no: "Wir sind nicht dabei",
          noText: "Leider können wir nicht kommen",
          guests: "Anzahl der Gäste",
          fasting: "Fastet ihr?",
          fastingYes: "Ja, wir fasten",
          fastingNo: "Nein, wir fasten nicht",
          sending: "Wird gesendet...",
          submit: "Antwort senden",
        }
      : language === "en"
        ? {
            missingSlug: "Missing slug or event type.",
            enterName: "Please enter your full name.",
            chooseAttendance: "Please choose whether you will attend.",
            invalidGuests: "Please enter a valid number of guests.",
            chooseFasting: "Please choose whether you are fasting.",
            submitError: "An error occurred while sending your RSVP.",
            thanks: "Thank you!",
            success: "Your RSVP has been sent successfully.",
            title: "Confirm your attendance",
            subtitle:
              "It would mean so much to us to have you with us on our special day.",
            fullName: "Full name",
            fullNamePlaceholder: "Enter your full name",
            attendance: "Will you attend?",
            yes: "Attending",
            yesText: "I’m happy to celebrate with you",
            no: "Not attending",
            noText: "Unfortunately, I can’t make it",
            guests: "Number of guests",
            fasting: "Are you fasting?",
            fastingYes: "Fasting",
            fastingNo: "Not fasting",
            sending: "Sending...",
            submit: "Send RSVP",
          }
        : script === "cyrillic"
        ? {
            missingSlug: "Недостаје slug или тип догађаја.",
            enterName: "Унесите име и презиме.",
            chooseAttendance: "Изаберите да ли долазите.",
            invalidGuests: "Унесите исправан број особа.",
            chooseFasting: "Изаберите да ли постите.",
            submitError: "Дошло је до грешке при слању.",
            thanks: "Хвала!",
            success: "Ваша потврда је успешно послата.",
            title: "Потврдите долазак",
            subtitle:
              "Биће нам велико задовољство да својим присуством улепшате наш посебан дан.",
            fullName: "Име и презиме",
            fullNamePlaceholder: "Унесите име и презиме",
            attendance: "Да ли долазите?",
            yes: "Долазим",
            yesText: "Радујем се што славим са вама",
            no: "Не долазим",
            noText: "Нажалост нисам у могућности",
            guests: "Број особа",
            fasting: "Да ли постите?",
            fastingYes: "Постим",
            fastingNo: "Не постим",
            sending: "Слање...",
            submit: "Пошаљи потврду",
          }
        : {
            missingSlug: "Nedostaje slug ili tip događaja.",
            enterName: "Unesite ime i prezime.",
            chooseAttendance: "Izaberite da li dolazite.",
            invalidGuests: "Unesite ispravan broj osoba.",
            chooseFasting: "Izaberite da li postite.",
            submitError: "Došlo je do greške pri slanju.",
            thanks: "Hvala!",
            success: "Vaša potvrda je uspešno poslata.",
            title: "Potvrdite dolazak",
            subtitle:
              "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
            fullName: "Ime i prezime",
            fullNamePlaceholder: "Unesite ime i prezime",
            attendance: "Da li dolazite?",
            yes: "Dolazim",
            yesText: "Radujem se što slavim sa vama",
            no: "Ne dolazim",
            noText: "Nažalost nisam u mogućnosti",
            guests: "Broj osoba",
            fasting: "Da li postite?",
            fastingYes: "Postim",
            fastingNo: "Ne postim",
            sending: "Slanje...",
            submit: "Pošalji potvrdu",
          };

  const rsvpOptions = details?.rsvpOptions || {};
  const showFastingOption = Boolean(rsvpOptions.fasting);

  const isAndjelaAndrija5 = slug === "andjela-andrija-5";
  const isClosed = isAndjelaAndrija5 && Boolean(details.rsvpClosed);

  const [formData, setFormData] = useState({
    fullName: "",
    attending: "",
    guests: "1",
    fasting: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (submitted && !renderConfirmation) {
      const timer = setTimeout(() => {
        setSubmitted(null);

        setFormData({
          fullName: "",
          attending: "",
          guests: "1",
          fasting: "",
        });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [submitted, renderConfirmation]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAttendanceSelect = (value) => {
    setFormData((prev) => ({
      ...prev,
      attending: value,
      guests: value === "da" ? prev.guests || "1" : "",
      fasting: value === "da" ? prev.fasting : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!slug || !eventType) {
      alert(t.missingSlug);
      return;
    }

    if (!formData.fullName.trim()) {
      alert(t.enterName);
      return;
    }

    if (!formData.attending) {
      alert(t.chooseAttendance);
      return;
    }

    const guestsCount = Number(formData.guests);

    if (formData.attending === "da") {
      if (
        !formData.guests ||
        Number.isNaN(guestsCount) ||
        guestsCount < 1
      ) {
        alert(t.invalidGuests);
        return;
      }

      if (showFastingOption && !formData.fasting) {
        alert(t.chooseFasting);
        return;
      }
    }

    setLoading(true);

    try {
      await setDoc(
        doc(db, "events", slug),
        {
          slug,
          eventType,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      await addDoc(
        collection(db, "events", slug, "rsvps"),
        {
          eventType,
          fullName: formData.fullName.trim(),
          attending: formData.attending,
          guests:
            formData.attending === "da"
              ? guestsCount
              : 0,
          fasting:
            formData.attending === "da" &&
            showFastingOption
              ? formData.fasting
              : "",
          createdAt: serverTimestamp(),
        }
      );

      setSubmitted(formData);
    } catch (error) {
      console.error("Greška pri slanju RSVP:", error);
      alert(t.submitError);
    } finally {
      setLoading(false);
    }
  };

  const confirmation = submitted ? renderConfirmation?.(submitted) : null;

  return (
    <motion.section
      className={`minimal-rsvp-section minimal-rsvp-slug-${slug || ""}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >
      <div className="minimal-rsvp-shell">
        <motion.div
          className="minimal-rsvp-box"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.08,
          }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {confirmation ?? (submitted ? (
              <motion.div
                key="success"
                role={isAndjelaAndrija5 ? "status" : undefined}
                className="minimal-rsvp-success"
                initial={{
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
              >
                <motion.div
                  className="minimal-rsvp-success-heart"
                  initial={{
                    scale: 0,
                    rotate: -15,
                  }}
                  animate={{
                    scale: [0, 1.2, 1],
                    rotate: [0, 8, -8, 0],
                  }}
                  transition={{
                    duration: 0.9,
                  }}
                >
                  💌
                </motion.div>

                <motion.h3
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.15,
                    duration: 0.45,
                  }}
                >
                  {t.thanks}
                </motion.h3>

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.28,
                    duration: 0.45,
                  }}
                >
                  {t.success}
                </motion.p>

                <div className="minimal-confetti-wrap">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="minimal-confetti"
                      initial={{
                        opacity: 0,
                        y: 0,
                        x: 0,
                        scale: 0.6,
                      }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        y: 110 + (i % 4) * 8,
                        x: (i - 9) * 10,
                        scale: [0.6, 1, 0.9],
                        rotate: [0, 120, 240],
                      }}
                      transition={{
                        duration: 1.6,
                        delay: i * 0.04,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {!isAndjelaAndrija5 && <p className="minimal-rsvp-kicker">RSVP</p>}

                <h2 className="minimal-rsvp-title">
                  {t.title}
                </h2>

                <p className="minimal-rsvp-subtitle">
                  {isClosed
                    ? ANDJELA_FORM_COPY[language === "de" ? "de" : "sr"].closed
                    : t.subtitle}
                </p>

                <div className="minimal-rsvp-divider" />

                {isAndjelaAndrija5 ? (
                  !isClosed && (
                    <AndjelaAndrijaGuestForm
                      language={language}
                      eventType={eventType}
                      labels={t}
                      showFasting={showFastingOption}
                      onSaved={() => setSubmitted(formData)}
                    />
                  )
                ) : (
                  <form
                    className="minimal-rsvp-form"
                    onSubmit={handleSubmit}
                  >
                    <div className="minimal-rsvp-field">
                      <label htmlFor="minimal-fullName">
                        {t.fullName}
                      </label>

                      <input
                        id="minimal-fullName"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={t.fullNamePlaceholder}
                        required
                      />
                    </div>

                    <div className="minimal-rsvp-choice-block">
                      <p className="minimal-rsvp-choice-label">
                        {t.attendance}
                      </p>

                      <div className="minimal-rsvp-choice-grid">
                        <button
                          type="button"
                          className={`minimal-choice-card ${
                            formData.attending === "da"
                              ? "is-active"
                              : ""
                          }`}
                          onClick={() =>
                            handleAttendanceSelect("da")
                          }
                        >
                          <span className="minimal-choice-title">
                            {t.yes}
                          </span>

                          <span className="minimal-choice-text">
                            {t.yesText}
                          </span>
                        </button>

                        <button
                          type="button"
                          className={`minimal-choice-card ${
                            formData.attending === "ne"
                              ? "is-active"
                              : ""
                          }`}
                          onClick={() =>
                            handleAttendanceSelect("ne")
                          }
                        >
                          <span className="minimal-choice-title">
                            {t.no}
                          </span>

                          <span className="minimal-choice-text">
                            {t.noText}
                          </span>
                        </button>
                      </div>
                    </div>

                    <input
                      type="hidden"
                      name="attending"
                      value={formData.attending}
                      required
                    />

                    <AnimatePresence initial={false}>
                      {formData.attending === "da" && (
                        <motion.div
                          className="minimal-rsvp-field"
                          initial={{
                            opacity: 0,
                            height: 0,
                            y: 6,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                            y: -4,
                          }}
                          transition={{
                            duration: 0.25,
                          }}
                        >
                          <label htmlFor="minimal-guests">
                            {t.guests}
                          </label>

                          <input
                            id="minimal-guests"
                            type="number"
                            name="guests"
                            min="1"
                            max="10"
                            value={formData.guests}
                            onChange={handleChange}
                            required
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence initial={false}>
                      {formData.attending === "da" &&
                        showFastingOption && (
                          <motion.div
                            className="minimal-rsvp-choice-block minimal-rsvp-fasting-block"
                            initial={{
                              opacity: 0,
                              height: 0,
                              y: 6,
                            }}
                            animate={{
                              opacity: 1,
                              height: "auto",
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              height: 0,
                              y: -4,
                            }}
                            transition={{
                              duration: 0.25,
                            }}
                          >
                            <p className="minimal-rsvp-choice-label">
                              {t.fasting}
                            </p>

                            <div className="minimal-rsvp-choice-grid">
                              <button
                                type="button"
                                className={`minimal-choice-card ${
                                  formData.fasting === "posti"
                                    ? "is-active"
                                    : ""
                                }`}
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    fasting: "posti",
                                  }))
                                }
                              >
                                <span className="minimal-choice-title">
                                  {t.fastingYes}
                                </span>
                              </button>

                              <button
                                type="button"
                                className={`minimal-choice-card ${
                                  formData.fasting === "ne_posti"
                                    ? "is-active"
                                    : ""
                                }`}
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    fasting: "ne_posti",
                                  }))
                                }
                              >
                                <span className="minimal-choice-title">
                                  {t.fastingNo}
                                </span>
                              </button>
                            </div>
                          </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      className="minimal-rsvp-button"
                      disabled={loading}
                    >
                      {loading ? t.sending : t.submit}
                    </button>
                  </form>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {slug === "gordana-milos" &&
          details.rsvpImage && (
            <motion.div
              className="minimal-gordana-milos-rsvp-footer"
              initial={{
                opacity: 0,
                y: 24,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
            >
              {details.rsvpPhotoTitle && (
                <p className="minimal-gordana-milos-rsvp-quote">
                  {details.rsvpPhotoTitle}
                </p>
              )}

              <div className="minimal-gordana-milos-rsvp-image-frame">
                <img
                  src={details.rsvpImage}
                  alt={`${brideName} и ${groomName}`}
                  className="minimal-gordana-milos-rsvp-image"
                />
              </div>

              {details.rsvpPhotoText && (
                <p className="minimal-gordana-milos-rsvp-signature">
                  {details.rsvpPhotoText}
                </p>
              )}
            </motion.div>
          )}
      </div>
    </motion.section>
  );
}

const ANDJELA_FORM_COPY = {
  sr: {
    countPlaceholder: "Izaberite broj osoba",
    group: "Kojoj grupi pripadate?",
    groupHint: "Izaberite jednom za sve osobe koje prijavljujete.",
    groups: { family: "Porodica", witnesses: "Kumovi", friends: "Društvo" },
    menus: { standard: "Standardni meni", vegetarian: "Vegetarijanski meni" },
    guest: "Gost",
    menu: "Izbor menija",
    invalid: "Popunite ime i sve označene izbore za svaku osobu.",
    error: "Slanje nije uspelo. Vaš unos je sačuvan u obrascu. Pokušajte ponovo.",
    closed: "Rok za prijavu je istekao.",
  },
  de: {
    countPlaceholder: "Anzahl auswählen",
    group: "Zu welcher Gruppe gehört ihr?",
    groupHint: "Eine Auswahl gilt für alle Personen dieser Anmeldung.",
    groups: { family: "Familie", witnesses: "Trauzeugen", friends: "Freundeskreis" },
    menus: { standard: "Klassisches Menü", vegetarian: "Vegetarisches Menü" },
    guest: "Gast",
    menu: "Menüauswahl",
    invalid: "Bitte füllt für jede Person den Namen und alle Pflichtfelder aus.",
    error: "Das Senden ist fehlgeschlagen. Eure Eingaben sind noch im Formular. Bitte versucht es erneut.",
    closed: "Die Anmeldefrist ist abgelaufen.",
  },
};

function AndjelaChoices({ name, title, options, value, onChange, hint }) {
  return (
    <fieldset className="aa5-choices">
      <legend>{title}</legend>
      {hint && <p className="aa5-field-hint" id={`${name}-hint`}>{hint}</p>}
      <div className="aa5-choices-row">
        {Object.entries(options).map(([key, label]) => (
          <label key={key} className="aa5-choice">
            <input type="radio" name={name} value={key} checked={key === value}
              onChange={() => onChange(key)} aria-describedby={hint ? `${name}-hint` : undefined} required />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function AndjelaAndrijaGuestForm({ language, eventType, labels, showFasting, onSaved }) {
  const t = ANDJELA_FORM_COPY[language === "de" ? "de" : "sr"];
  const [attending, setAttending] = useState("");
  const [people, setPeople] = useState([]);
  const [group, setGroup] = useState("");
  const [decliningName, setDecliningName] = useState("");
  const [fasting, setFasting] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const locked = useRef(false);
  const submissionId = useRef("");

  function changeCount(value) {
    setPeople(previous => Array.from({ length: Number(value) }, (_, i) =>
      previous[i] || { fullName: "", menu: "" }
    ));
  }

  function updatePerson(index, field, value) {
    setPeople(previous => previous.map((person, i) => i === index ? { ...person, [field]: value } : person));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (locked.current) return;
    const coming = attending === "da";
    const guests = coming ? people : [{ fullName: decliningName }];
    const invalidPeople = guests.some(person =>
      !person.fullName.trim() || (coming && !Object.hasOwn(t.menus, person.menu))
    );
    const invalidGroup = coming && !Object.hasOwn(t.groups, group);
    if (!eventType || !attending || !guests.length || invalidPeople || invalidGroup || (coming && showFasting && !fasting)) {
      setError("invalid");
      return;
    }
    locked.current = true;
    setSaving(true);
    setError("");
    try {
      const slug = "andjela-andrija-5";
      const eventRef = doc(db, "events", slug);
      const rsvps = collection(eventRef, "rsvps");
      if (!submissionId.current) submissionId.current = doc(rsvps).id;

      const batch = writeBatch(db);
      batch.set(eventRef, { slug, eventType, updatedAt: serverTimestamp() }, { merge: true });
      guests.forEach((person, index) => {
        const ref = doc(rsvps, `${submissionId.current}-${index + 1}`);
        batch.set(ref, {
          fullName: person.fullName.trim(),
          eventType,
          attending,
          guests: coming ? 1 : 0,
          fasting: coming && showFasting ? fasting : "",
          ...(coming ? { menu: person.menu, guestGroup: group, submissionGroupId: submissionId.current } : {}),
          createdAt: serverTimestamp(),
        });
      });
      await batch.commit();
      onSaved();
    } catch {
      setError("error");
      locked.current = false;
      setSaving(false);
    }
  }

  return (
    <form className="minimal-rsvp-form" onSubmit={handleSubmit}>
      <fieldset className="aa5-form-body" disabled={saving}>
        <AndjelaChoices name="aa5-attending" title={labels.attendance} options={{ da: labels.yes, ne: labels.no }}
          value={attending} onChange={value => { setAttending(value); setError(""); }} />

        {attending === "ne" && (
          <div className="aa5-form-field">
            <label htmlFor="aa5-decline-name">{labels.fullName}</label>
            <input id="aa5-decline-name" type="text" autoComplete="name" required
              value={decliningName} onChange={e => setDecliningName(e.target.value)} />
          </div>
        )}
        {attending === "da" && (
          <>
            <div className="aa5-form-field">
              <label htmlFor="aa5-guest-count">{labels.guests}</label>
              <select id="aa5-guest-count" required value={people.length || ""} onChange={e => changeCount(e.target.value)}>
                <option value="" disabled>{t.countPlaceholder}</option>
                {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
              </select>
            </div>

            {people.length > 0 && (
              <AndjelaChoices name="aa5-guest-group" title={t.group} hint={t.groupHint}
                options={t.groups} value={group} onChange={setGroup} />
            )}
            {group && people.map((person, i) => (
              <fieldset className="aa5-person" key={i}>
                <legend>{t.guest} {i + 1}</legend>
                <div className="aa5-form-field">
                  <label htmlFor={`aa5-person-${i}-name`}>{labels.fullName}</label>
                  <input type="text" id={`aa5-person-${i}-name`} required
                    autoComplete={`section-guest${i + 1} name`} value={person.fullName}
                    onChange={e => updatePerson(i, "fullName", e.target.value)} />
                </div>
                <AndjelaChoices name={`aa5-menu-${i}`} title={t.menu} options={t.menus}
                  value={person.menu} onChange={value => updatePerson(i, "menu", value)} />
              </fieldset>
            ))}
            {showFasting && group && (
              <AndjelaChoices name="aa5-fasting" title={labels.fasting} options={{ posti: labels.fastingYes, ne_posti: labels.fastingNo }}
                value={fasting} onChange={setFasting} />
            )}
          </>
        )}
        {error && <p className="aa5-form-error" role="alert">{t[error]}</p>}
        <button className="minimal-rsvp-button" type="submit" disabled={saving}>{saving ? labels.sending : labels.submit}</button>
      </fieldset>
    </form>
  );
}

export default MinimalRSVP;
