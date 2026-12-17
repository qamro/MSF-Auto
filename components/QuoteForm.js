"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import { notify } from "@/lib/notify";
import { services, site } from "@/lib/site";
import Field from "./Field";

export default function QuoteForm() {
  const params = useSearchParams();
  const defaultService = services.find((s) => s.slug === params.get("service"))?.title || "";
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const d = new FormData(formEl);
    if (d.get("website")) return; // champ piège anti-spam
    const v = (k) => String(d.get(k) || "").trim();
    setStatus("sending");
    setError("");
    try {
      await addDoc(collection(getDb(), "quotes"), {
        name: v("name"),
        phone: v("phone"),
        email: v("email"),
        service: v("service"),
        fromAddress: v("fromAddress"),
        toAddress: v("toAddress"),
        date: v("date"),
        message: v("message"),
        status: "new",
        createdAt: serverTimestamp(),
      });
      notify({ type: "quote", ...Object.fromEntries(d.entries()) });
      formEl.reset();
      setStatus("done");
    } catch (err) {
      console.error(err);
      setError("L’envoi a échoué. Réessayez ou contactez-nous directement par WhatsApp ou par téléphone.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="border-l-4 border-accent bg-mist p-8" role="status">
        <h2 className="text-3xl">Demande envoyée</h2>
        <p className="mt-2 text-lg">Merci ! Nous étudions votre demande et revenons vers vous très rapidement.</p>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Bonjour MSF Auto, je viens d’envoyer une demande de devis. Voici des photos de mon véhicule :")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-accent mt-5"
        >
          Envoyer des photos sur WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field label="Nom *"><input name="name" required maxLength={100} autoComplete="name" className="input" /></Field>
      <Field label="Téléphone *"><input name="phone" type="tel" required minLength={6} maxLength={30} autoComplete="tel" className="input" /></Field>
      <Field label="E-mail"><input name="email" type="email" maxLength={120} autoComplete="email" className="input" /></Field>
      <Field label="Type de prestation *">
        <select name="service" required defaultValue={defaultService} className="input">
          <option value="" disabled>Choisir une prestation</option>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
        </select>
      </Field>
      <Field label="Adresse de départ ou lieu d’intervention *"><input name="fromAddress" required maxLength={200} className="input" /></Field>
      <Field label="Destination"><input name="toAddress" maxLength={200} className="input" /></Field>
      <Field label="Date souhaitée"><input name="date" type="date" className="input" /></Field>
      <p className="self-end text-sm">Des photos du véhicule ? Vous pourrez nous les envoyer sur WhatsApp juste après votre demande.</p>
      <Field label="Détails de votre demande" className="md:col-span-2">
        <textarea name="message" rows={4} maxLength={2000} className="input" placeholder="Modèle du véhicule, état, contraintes d’horaire…" />
      </Field>
      {error && <p className="font-semibold text-red-600 md:col-span-2" role="alert">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60 md:col-span-2">
        {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}