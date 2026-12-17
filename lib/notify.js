// Prévient le dirigeant par e-mail. N'empêche jamais l'envoi du formulaire :
// même en cas d'échec ici, la demande reste enregistrée dans Firestore.
export function notify(payload) {
  try {
    fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}
