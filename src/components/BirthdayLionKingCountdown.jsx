import { useState, useRef, useEffect, useId } from "react";
import { motion, useScroll, useTransform, useInView, useReducedMotion } from "framer-motion";

import "../styles/birthdaycountdown.css";

const images = { sundial: "/images/birthday-lion-king/sundial.webp" };
function getLionKingData(t) { let e = t.details || {}, n = e.lionKing || {}, i = (t.script ?? e.script) === "cyrillic", a = (s, u) => i ? u : s, o = [n.name, t.childName, t.brideName].find(s => typeof s == "string" && s.trim())?.trim() || a("Lav", "Лав"), l = Number(e.age ?? t.age ?? 1), r = Number.isInteger(l) && l > 0 ? l : 1; return { config: n, details: e, name: o, age: r, text: a, lang: i ? "sr-Cyrl" : "sr-Latn", script: i ? "cyrillic" : "latin", occasion: r === 1 ? a("Prvi rođendan", "Први рођендан") : r + ". " + a("rođendan", "рођендан"), date: e.date || t.weddingDate || "", dateISO: e.dateISO || "", time: e.time || t.weddingTime || "", venue: e.locationName || e.venue || t.venue || "", address: e.locationAddress || "" }; }

async function downloadCalendar(t) {
    let e = u => String(u || "").replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;"), n = new Date(t.dateISO), i = Number(t.durationHours) || 5, a = new Date(n.getTime() + i * 36e5), o = u => u.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z"), l = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Moja Pozivnica//Birthday//SR", "BEGIN:VEVENT", `UID:${t.slug || "birthday"}-${o(n)}@mojapozivnica.app`, `DTSTAMP:${o(new Date)}`, `DTSTART:${o(n)}`, `DTEND:${o(a)}`, `SUMMARY:${e(t.eventTitle)}`, `LOCATION:${e(t.venue)}`, `DESCRIPTION:${e(t.note)}`, "END:VEVENT", "END:VCALENDAR", ""].join(`\r
`), r = URL.createObjectURL(new Blob([l], { type: "text/calendar;charset=utf-8" })), s = document.createElement("a");
    s.href = r, s.download = `${(t.slug || "rodjendan").replace(/[^a-zA-Z0-9_-]/g, "-")}.ics`, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(r), 2e3);
}
function splitTime(t) { return [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60]; }
function DialLight({ section: t }) { let { scrollYProgress: e } = useScroll({ target: t, offset: ["start 0.95", "start 0.28"] }), n = useTransform(e, [0, .26, .72, 1], [.05, .17, .87, .43]), i = useTransform(e, [0, 1], [.74, 1.45]); return <motion.span className={"lk-dial-light"} style={{ opacity: n, scale: i }}/>; }
function Clock({ values: t, units: e, label: n }) { let [i, ...a] = t; return <div className={"lk-clock"} role={"timer"} aria-live={"off"} aria-label={n}><div className={"lk-clock-days"}><strong>{String(i).padStart(2, "0")}</strong><span>{e[0]}</span></div><div className={"lk-clock-units"}>{a.map((o, l) => <div className={"lk-clock-unit"} key={e[l + 1]}><strong key={o}>{String(o).padStart(2, "0")}</strong><span>{e[l + 1]}</span></div>)}</div></div>; }
function BirthdayLionKingCountdown(t) {
    let { details: e, config: n, dateISO: i, name: a, age: o, venue: l, text: r } = getLionKingData(t), s = t.targetDate || i, u = s ? new Date(s).getTime() : NaN, c = Number.isFinite(u), m = n.showCountdown !== !1, f = (t.showCalendarButton ?? e.showCalendarButton) && c, [p, y] = useState(Date.now), [x, b] = useState("idle"), h = useRef(!1), d = useRef(null), g = useInView(d, { amount: "some" }), v = useReducedMotion(), T = useId(), D = Math.max(0, Math.ceil((u - p) / 1e3)), M = r(["Dana", "Sati", "Minuta", "Sekundi"], ["Дана", "Сати", "Минута", "Секунди"]);
    useEffect(() => {
        if (!m || !c)
            return;
        let k, H = () => { let re = Date.now(); y(re), re >= u && window.clearInterval(k); }, ot = () => { window.clearInterval(k), H(), g && !document.hidden && Date.now() < u && (k = window.setInterval(H, 1e3)); };
        return ot(), document.addEventListener("visibilitychange", ot), () => { window.clearInterval(k), document.removeEventListener("visibilitychange", ot); };
    }, [m, c, u, g]);
    let A = async () => {
        if (!(h.current || !f)) {
            h.current = !0, b("saving");
            try {
                await downloadCalendar({ slug: t.slug, brideName: a, groomName: "", dateISO: s, venue: e.calendarLocation || [l, e.locationAddress].filter(Boolean).join(", "), mapLink: e.mapLink || e.locationButtonLink, note: e.calendarDescription, durationHours: e.calendarDurationHours, eventType: "birthday", eventTitle: e.calendarTitle || a + " — " + o + ". " + r("rođendan", "рођендан"), language: "sr", age: o }), b("idle");
            }
            catch {
                b("error");
            }
            finally {
                h.current = !1;
            }
        }
    };
    if (!m && !f)
        return null;
    let O = c && D === 0;
    return <section className={"lk-countdown"} ref={d} aria-labelledby={T}><div className={"lk-time-scene"}><div className={"lk-time-art"} aria-hidden={"true"}><img src={images.sundial} alt={""} width={1200} height={800} loading={"lazy"} decoding={"async"}/>{!v && <DialLight section={d}/>}</div><div className={"lk-inset lk-time-body"}><h2 id={T}>{O ? r("Proslava", "Прослава") : r("Još malo", "Још мало")}{" "}<em>{O ? r("je počela", "је почела") : r("do proslave", "до прославе")}</em></h2>{m && c && D > 0 && <Clock values={splitTime(D)} units={M} label={r("Vreme do proslave", "Време до прославе")}/>}{m && !c && <p>{r("Datum proslave stiže uskoro.", "Датум прославе стиже ускоро.")}</p>}{f && <button type={"button"} className={"lk-button lk-calendar"} onClick={A} disabled={x === "saving"}>{x === "saving" ? r("Otvaramo kalendar…", "Отварамо календар…") : r("Sačuvaj datum", "Сачувај датум")}</button>}{x === "error" && <p className={"lk-calendar-error"} role={"alert"}>{r("Kalendar nije otvoren. Pokušajte ponovo.", "Календар није отворен. Покушајте поново.")}</p>}</div></div></section>;
}
export default BirthdayLionKingCountdown;
