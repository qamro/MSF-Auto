"use client";
import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { collection, deleteDoc, doc, getDocs, limit, orderBy, query, updateDoc } from "firebase/firestore";
import { getAuthInstance, getDb } from "@/lib/firebase";
import Field from "./Field";

const TABS = [
  ["quotes", "Demandes de devis"],
  ["messages", "Messages"],
];
const fmt = (ts) => (ts?.toDate ? ts.toDate().toLocaleString("fr-FR") : "");

export default function AdminPanel() {
  const [user, setUser] = useState(undefined); // undefined = vérification en cours
  const [tab, setTab] = useState("quotes");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => onAuthStateChanged(getAuthInstance(), setUser), []);

  const load = useCallback(async () => {
    setError("");
    setBusy(true);
    try {
      const snap = await getDocs(query(collection(getDb(), tab), orderBy("createdAt", "desc"), limit(100)));
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
      setItems([]);
      setError("Accès refusé ou erreur de chargement. Vérifiez que ce compte est autorisé dans les règles Firestore.");
    }
    setBusy(false);
  }, [tab]);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  async function login(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setError("");
    try {
      await signInWithEmailAndPassword(getAuthInstance(), String(d.get("email")).trim(), String(d.get("password")));
    } catch {
      setError("E-mail ou mot de passe incorrect.");
    }
  }

  async function toggle(it) {
    const status = it.status === "done" ? "new" : "done";
    try {
      await updateDoc(doc(getDb(), tab, it.id), { status });
      setItems((l) => l.map((x) => (x.id === it.id ? { ...x, status } : x)));
    } catch {
      setError("La modification a échoué.");
    }
  }

  async function remove(it) {
    if (!window.confirm("Supprimer définitivement cet élément ?")) return;
    try {
      await deleteDoc(doc(getDb(), tab, it.id));
      setItems((l) => l.filter((x) => x.id !== it.id));
    } catch {
      setError("La suppression a échoué.");
    }
  }

  if (user === undefined) return <p>Chargement…</p>;

  if (!user) {
    return (
      <form onSubmit={login} className="grid max-w-md gap-5">
        <Field label="E-mail"><input name="email" type="email" required autoComplete="username" className="input" /></Field>
        <Field label="Mot de passe"><input name="password" type="password" required autoComplete="current-password" className="input" /></Field>
        {error && <p className="font-semibold text-red-600" role="alert">{error}</p>}
        <button type="submit" className="btn-accent">Se connecter</button>
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p>Connecté : <strong className="text-ink">{user.email}</strong></p>
        <button onClick={() => signOut(getAuthInstance())} className="btn-dark !py-2">Se déconnecter</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} className={`rounded px-4 py-2 font-semibold ${tab === key ? "bg-accent text-ink" : "bg-mist text-anthracite"}`}>{label}</button>
        ))}
        <button onClick={load} className="rounded bg-mist px-4 py-2 font-semibold sm:ml-auto">Actualiser</button>
      </div>

      {error && <p className="mt-4 font-semibold text-red-600" role="alert">{error}</p>}
      {busy && <p className="mt-6">Chargement…</p>}
      {!busy && !error && items.length === 0 && <p className="mt-6">Aucun élément pour le moment.</p>}

      <ul className="mt-6 space-y-4">
        {items.map((it) => (
          <li key={it.id} className={`border-l-4 bg-mist p-5 ${it.status === "done" ? "border-gray-300" : "border-accent"}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-2xl">{it.name}</h3>
              <span className="text-sm">{fmt(it.createdAt)}</span>
            </div>
            <p className="mt-1 text-sm font-semibold">{it.status === "done" ? "Traité" : "Nouveau"}</p>
            <div className="mt-3 space-y-1">
              {it.service && <p><strong>Prestation :</strong> {it.service}</p>}
              {it.phone && <p><strong>Téléphone :</strong> <a className="underline" href={`tel:${it.phone}`}>{it.phone}</a></p>}
              {it.email && <p><strong>E-mail :</strong> <a className="underline" href={`mailto:${it.email}`}>{it.email}</a></p>}
              {it.contact && <p><strong>Contact :</strong> {it.contact}</p>}
              {it.fromAddress && <p><strong>Départ :</strong> {it.fromAddress}</p>}
              {it.toAddress && <p><strong>Destination :</strong> {it.toAddress}</p>}
              {it.date && <p><strong>Date souhaitée :</strong> {it.date}</p>}
              {it.message && <p className="whitespace-pre-wrap"><strong>Message :</strong> {it.message}</p>}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={() => toggle(it)} className="btn-accent !py-2">{it.status === "done" ? "Remettre en nouveau" : "Marquer comme traité"}</button>
              <button onClick={() => remove(it)} className="btn border border-red-600 !py-2 text-red-600">Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
