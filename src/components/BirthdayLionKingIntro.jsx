import { useState, useRef, useEffect, useId } from "react";
import { useReducedMotion } from "framer-motion";

import "../styles/birthdayintro.css";

const images = {
    "dusk": "/images/birthday-lion-king/dusk.webp",
    "dawn": "/images/birthday-lion-king/dawn.webp",
    "cub": "/images/birthday-lion-king/cub.webp",
    "leap": "/images/birthday-lion-king/leap.webp",
    "leaves": "/images/birthday-lion-king/leaves.webp",
    "river": "/images/birthday-lion-king/river.webp",
    "friends": "/images/birthday-lion-king/friends.webp",
    "stars": "/images/birthday-lion-king/stars.webp",
    "wishCub": "/images/birthday-lion-king/wishCub.webp",
    "acacia": "/images/birthday-lion-king/acacia.webp",
    "sundial": "/images/birthday-lion-king/sundial.webp"
};
function getLionKingData(t) { let e = t.details || {}, n = e.lionKing || {}, i = (t.script ?? e.script) === "cyrillic", a = (s, u) => i ? u : s, o = [n.name, t.childName, t.brideName].find(s => typeof s == "string" && s.trim())?.trim() || a("Lav", "Лав"), l = Number(e.age ?? t.age ?? 1), r = Number.isInteger(l) && l > 0 ? l : 1; return { config: n, details: e, name: o, age: r, text: a, lang: i ? "sr-Cyrl" : "sr-Latn", script: i ? "cyrillic" : "latin", occasion: r === 1 ? a("Prvi rođendan", "Први рођендан") : r + ". " + a("rođendan", "рођендан"), date: e.date || t.weddingDate || "", dateISO: e.dateISO || "", time: e.time || t.weddingTime || "", venue: e.locationName || e.venue || t.venue || "", address: e.locationAddress || "" }; }
var lightPositions = [[11, 56], [76, 43], [20, 72], [88, 61], [5, 75], [59, 54], [31, 46], [93, 68], [23, 61], [72, 75], [83, 51], [13, 36], [35, 72], [61, 32], [40, 66], [48, 49], [89, 27], [18, 27]];
function FilmLights({ variant: t = "fireflies" }) { return <span className={"lk-film-lights"} data-variant={t} aria-hidden={"true"}>{lightPositions.map(([e, n], i) => <i style={{ "--lx": e + "%", "--ly": n + "%", "--delay": i * -.67 + "s", "--puff": (i % 2 === 0 ? 1 : -1) * (11 + i * 2) + "px" }} key={i}/>)}</span>; }

function BirthdayLionKingIntro(t) {
    let { config: e, name: n, occasion: i, lang: a, script: o, text: l } = getLionKingData(t), { onEnter: r = t.onOpen, onStartMusic: s, slug: u } = t, [c, m] = useState(!1), f = useRef(null), p = useReducedMotion(), y = useId(), callbacks = useRef({ r, s });
    callbacks.current = { r, s };
    return useEffect(() => {
        m(!1);
        let x = !1, b = !1, h, d;
        function g() {
            window.clearTimeout(h), !(!x || document.hidden) && (h = window.setTimeout(() => {
                document.removeEventListener("visibilitychange", g), m(!0), d = window.setTimeout(() => callbacks.current.r?.(), p ? 0 : 1500);
                try {
                    Promise.resolve(callbacks.current.s?.()).catch(() => { });
                }
                catch { }
            }, p ? 0 : 1450));
        }
        let v = p ? [] : Array.from(f.current?.querySelectorAll("img") || []);
        return Promise.race([Promise.all(v.map(T => (T.decode?.() || Promise.resolve()).catch(() => { }))), new Promise(resolve => window.setTimeout(resolve, 2500))]).then(() => { b || (x = !0, g()); }), document.addEventListener("visibilitychange", g), () => { b = !0, window.clearTimeout(h), window.clearTimeout(d), document.removeEventListener("visibilitychange", g); };
    }, [p, u]), <section className={"lk lk-film-intro"} lang={a} data-script={o} data-opening={c} aria-labelledby={y}><div className={"lk-film-cover"} ref={f}><img className={"lk-cover-bg"} src={e.introImage || images.dusk} alt={""} fetchPriority={"high"}/>{!p && <img className={"lk-cover-day"} src={e.heroImage || images.dawn} alt={""} fetchPriority={"low"}/>}<span className={"lk-cover-aura"} aria-hidden={"true"}/><span className={"lk-cover-shadow"} aria-hidden={"true"}/><div className={"lk-cover-role"}><img src={images.cub} alt={""} fetchPriority={"high"}/></div><FilmLights /><img className={"lk-cover-leaves lk-leaves-left"} src={images.leaves} alt={""}/><img className={"lk-cover-leaves lk-leaves-right"} src={images.leaves} alt={""}/><header className={"lk-cover-title"}><p className={"lk-kicker"}>{i}</p><h1 id={y}><span>{l("Kralj", "Краљ")}</span><em>{l("lavova", "лавова")}</em></h1></header><div className={"lk-cover-actions"}><p className={"lk-cover-name"}>{n}</p></div><span className={"lk-sr-only"} role={"status"}>{c ? l("Priča počinje.", "Прича почиње.") : ""}</span></div></section>;
}
export default BirthdayLionKingIntro;
