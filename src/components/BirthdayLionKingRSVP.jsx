import { useState, useRef, useEffect, useId } from "react";
import { getFirestore, doc, collection, setDoc, serverTimestamp } from "firebase/firestore";

import "../styles/birthdayrsvp.css";

function getLionKingData(t) { let e = t.details || {}, n = e.lionKing || {}, i = (t.script ?? e.script) === "cyrillic", a = (s, u) => i ? u : s, o = [n.name, t.childName, t.brideName].find(s => typeof s == "string" && s.trim())?.trim() || a("Lav", "Лав"), l = Number(e.age ?? t.age ?? 1), r = Number.isInteger(l) && l > 0 ? l : 1; return { config: n, details: e, name: o, age: r, text: a, lang: i ? "sr-Cyrl" : "sr-Latn", script: i ? "cyrillic" : "latin", occasion: r === 1 ? a("Prvi rođendan", "Први рођендан") : r + ". " + a("rođendan", "рођендан"), date: e.date || t.weddingDate || "", dateISO: e.dateISO || "", time: e.time || t.weddingTime || "", venue: e.locationName || e.venue || t.venue || "", address: e.locationAddress || "" }; }

function BirthdayLionKingRSVP(t) {
    let { slug: e, eventType: n = "birthday", id: i } = t, { config: a, details: o, text: l } = getLionKingData(t), r = useId(), s = useRef(null), u = useRef(null), c = useRef(null), m = useRef(null), f = useRef(!1), p = useRef(!0), [y, x] = useState(""), [b, h] = useState(""), [d, g] = useState(1), [v, T] = useState("idle"), [D, M] = useState(null), A = Number(o.rsvpMaxGuests), O = Number.isFinite(A) && A >= 1 ? Math.floor(A) : 8, k = Math.min(d, O), H = o.rsvpClosed === !0, ot = v === "saving";
    useEffect(() => (p.current = !0, () => { p.current = !1; }), []), useEffect(() => { v === "sent" && c.current?.focus(); }, [v]);
    let re = () => M(null), we = async (Tt) => {
        if (Tt.preventDefault(), H || f.current || v === "sent")
            return;
        let he = y.trim();
        if (!e) {
            M({ message: l("Nedostaje oznaka proslave.", "Недостаје ознака прославе.") });
            return;
        }
        if (!he) {
            M({ field: "name", message: l("Unesite ime i prezime.", "Унесите име и презиме.") }), s.current?.focus();
            return;
        }
        if (!b) {
            M({ field: "attending", message: l("Izaberite da li dolazite.", "Изаберите да ли долазите.") }), u.current?.focus();
            return;
        }
        f.current = !0, T("saving"), re();
        try {
            const db = t.db || getFirestore();
            m.current ??= doc(collection(db, "events", e, "rsvps")), await setDoc(doc(db, "events", e), { slug: e, eventType: n, updatedAt: serverTimestamp() }, { merge: !0 }), await setDoc(m.current, { fullName: he, attending: b, guests: b === "da" ? k : 0, eventType: n, message: "", createdAt: serverTimestamp() }), p.current && T("sent");
        }
        catch {
            p.current && (T("idle"), M({ message: l("Odgovor nije poslat. Pokušajte ponovo.", "Одговор није послат. Покушајте поново.") }));
        }
        finally {
            f.current = !1;
        }
    };
    return <section className={"lk-rsvp"} id={i || "lk-rsvp-" + (e || "event")} tabIndex={-1} aria-labelledby={r + "-title"}><div className={"lk-inset"}><h2 id={r + "-title"}>{l("Potvrda", "Потврда")}{" "}<em>{l("dolaska", "доласка")}</em></h2>{o.rsvpText && <p className={"lk-rsvp-deadline"}>{o.rsvpText}</p>}{H ? <p className={"lk-rsvp-result"}>{a.rsvpClosedText || l("Prijave su zatvorene.", "Пријаве су затворене.")}</p> : v === "sent" ? <div className={"lk-rsvp-result"} ref={c} tabIndex={-1} role={"status"}><h3>{l("Odgovor je sačuvan", "Одговор је сачуван")}</h3><p>{b === "da" ? l("Vidimo se na proslavi!", "Видимо се на прослави!") : l("Hvala što ste nam javili.", "Хвала што сте нам јавили.")}</p></div> : <form className={"lk-rsvp-form"} onSubmit={we} noValidate={!0} aria-busy={ot}><fieldset disabled={ot} className={"lk-form-fields"}><fieldset className={"lk-attending"}><legend>{l("Dolazite li na proslavu?", "Долазите ли на прославу?")}</legend><div className={"lk-attending-options"}>{[{ value: "da", label: l("Dolazimo", "Долазимо") }, { value: "ne", label: l("Ne možemo", "Не можемо") }].map(Tt => <label className={"lk-choice"} key={Tt.value}><input ref={Tt.value === "da" ? u : void 0} type={"radio"} name={r + "-attending"} value={Tt.value} checked={b === Tt.value} onChange={() => { h(Tt.value), re(); }} aria-invalid={D?.field === "attending" || void 0} aria-describedby={D?.field === "attending" ? r + "-error" : void 0} required={!0}/><span>{Tt.label}</span></label>)}</div></fieldset><div className={"lk-name-field"}><label htmlFor={r + "-name"}>{l("Ime i prezime", "Име и презиме")}</label><input ref={s} id={r + "-name"} name={"fullName"} autoComplete={"name"} autoCapitalize={"words"} maxLength={160} required={!0} value={y} onChange={Tt => { x(Tt.target.value), re(); }} aria-invalid={D?.field === "name" || void 0} aria-describedby={D?.field === "name" ? r + "-error" : void 0}/></div>{b === "da" && O > 1 && <div className={"lk-guest-row"}><span>{l("Ukupan broj osoba", "Укупан број особа")}</span><div className={"lk-stepper"}><button type={"button"} disabled={k <= 1} onClick={() => g(k - 1)} aria-label={l("Smanji broj osoba", "Смањи број особа")}>{"−"}</button><output aria-live={"polite"}>{k}</output><button type={"button"} disabled={k >= O} onClick={() => g(k + 1)} aria-label={l("Povećaj broj osoba", "Повећај број особа")}>{"+"}</button></div></div>}{D && <p className={"lk-form-error"} id={r + "-error"} role={"alert"}>{D.message}</p>}<button className={"lk-button lk-submit"} type={"submit"} disabled={ot}>{ot ? l("Šaljemo odgovor…", "Шаљемо одговор…") : l("Pošalji odgovor", "Пошаљи одговор")}</button></fieldset></form>}</div></section>;
}
export default BirthdayLionKingRSVP;
