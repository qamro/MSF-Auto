"use client";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import { notify } from "@/lib/notify";
import Field from "./Field";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const d = new FormData(formEl);
    if (d.get("website")) return;
    const v = (k) => String(d.get(k) || "").trim();
    setStatus("sending");
    try {
      await addDoc(collection(getDb(), "messages"), {
        name: v("name"),
        contact: v("contact"),
        message: v("message"),
        createdAt: serverTimestamp(),
      });
      notify({ type: "contact", ...Object.fromEntries(d.entries()) });
      formEl.reset();
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="border-l-4 border-accent bg-mist p-8" role="status">
        <h2 className="text-3xl">Message envoyé</h2>
        <p className="mt-2 text-lg">Merci ! Nous vous répondons rapidement.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field label="Nom *"><input name="name" required maxLength={100} autoComplete="name" className="input" /></Field>
      <Field label="E-mail ou téléphone *"><input name="contact" required maxLength={120} className="input" /></Field>
      <Field label="Message *"><textarea name="message" required minLength={2} rows={5} maxLength={2000} className="input" /></Field>
      {status === "error" && <p className="font-semibold text-red-600" role="alert">L’envoi a échoué. Réessayez ou écrivez-nous par WhatsApp.</p>}
      <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60">
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
    </form>
  );
}