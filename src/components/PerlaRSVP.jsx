import MinimalRSVP from "./MinimalRSVP";
import "../styles/newrsvp.css";

const replyLabels = {
  latin: {
    rsvp: "Potvrdi dolazak",
    closed: "Potvrde dolaska su zatvorene.",
  },
  cyrillic: {
    rsvp: "Потврди долазак",
    closed: "Потврде доласка су затворене.",
  },
  en: {
    rsvp: "Kindly reply",
    closed: "RSVPs are closed.",
  },
  de: {
    rsvp: "Um Rückmeldung wird gebeten",
    closed: "Die Rückmeldefrist ist abgelaufen.",
  },
};

export default function PerlaRSVP(props) {
  const { details = {}, script = "latin", language = "sr" } = props;
  const t = language === "en" || language === "de"
    ? replyLabels[language]
    : replyLabels[script === "cyrillic" ? "cyrillic" : "latin"];
  if (details.rsvpClosed === true) {
    return (
      <section className="perla-reply perla-closed">
        <h2 className="perla-heading">{t.rsvp}</h2><p>{t.closed}</p>
      </section>
    );
  }
  return (
    <details className="perla-reply">
      <summary><span>{t.rsvp}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg></summary>
      {details.rsvpText && <p className="perla-reply-note">{details.rsvpText}</p>}
      {details.note && details.note !== details.rsvpText && <p className="perla-reply-note">{details.note}</p>}
      <MinimalRSVP {...props} />
    </details>
  );
}
