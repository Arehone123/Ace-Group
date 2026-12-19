import { useId, useState } from "react";
import { links, whatsappLink } from "../data/site";

/**
 * Composes a WhatsApp message from two optional fields. Nothing is stored or
 * sent by the website; WhatsApp opens with the message ready to send.
 */
export default function WhatsAppForm({
  greeting = "Hi Ace the Academia",
  fallback = "Hi Ace the Academia, I'd like to make an enquiry.",
  placeholder = "Tell us what you need help with…",
  buttonLabel = "Continue on WhatsApp",
}) {
  const id = useId();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const trimmedName = name.trim();
  const trimmedNote = note.trim();
  const message =
    !trimmedName && !trimmedNote
      ? fallback
      : `${greeting}${trimmedName ? `, my name is ${trimmedName}.` : "."} ${trimmedNote || "I'd like to make an enquiry."}`;

  return (
    <div className="form">
      <label className="field" htmlFor={`${id}-name`}>
        Name (optional)
        <input id={`${id}-name`} type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="field" htmlFor={`${id}-note`}>
        What do you need? (optional)
        <textarea id={`${id}-note`} rows="4" value={note} placeholder={placeholder} onChange={(e) => setNote(e.target.value)} />
      </label>
      <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noreferrer">
        {buttonLabel}
      </a>
      <p className="small muted">
        Opens WhatsApp with your message ready to send to {links.phone}. Nothing is stored on this website.
      </p>
    </div>
  );
}
