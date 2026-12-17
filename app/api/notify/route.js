import nodemailer from "nodemailer";

export const runtime = "nodejs";

const line = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const block = (v, max) => String(v ?? "").replace(/\r/g, "").trim().slice(0, max);
const dash = (v) => v || "—";
const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;

// Limite simple par IP (par instance serveur) pour freiner le spam.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "inconnu").split(",")[0].trim();
  if (tooMany(ip)) return Response.json({ ok: false }, { status: 429 });

  let d;
  try {
    d = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (d.website) return Response.json({ ok: true }); // champ piège rempli : robot

  const { SMTP_USER, SMTP_PASS, NOTIFY_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !NOTIFY_TO) return Response.json({ ok: false, error: "config" }, { status: 500 });

  const name = line(d.name, 100);
  if (name.length < 2) return Response.json({ ok: false }, { status: 400 });

  const admin = process.env.NEXT_PUBLIC_SITE_URL ? `\n\nToutes les demandes : ${process.env.NEXT_PUBLIC_SITE_URL}/admin` : "";
  let subject, text, replyTo;

  if (d.type === "contact") {
    const contact = line(d.contact, 120);
    if (EMAIL.test(contact)) replyTo = { name, address: contact };
    subject = `Nouveau message de ${name}`;
    text = [
      "Nouveau message depuis le site MSF Auto",
      "",
      `Nom : ${name}`,
      `Contact : ${dash(contact)}`,
      "",
      "Message :",
      block(d.message, 2000),
    ].join("\n") + admin;
  } else {
    const email = line(d.email, 120);
    if (EMAIL.test(email)) replyTo = { name, address: email };
    subject = `Demande de devis : ${dash(line(d.service, 80))} – ${name}`;
    text = [
      "Nouvelle demande de devis depuis le site MSF Auto",
      "",
      `Nom : ${name}`,
      `Téléphone : ${dash(line(d.phone, 30))}`,
      `E-mail : ${dash(email)}`,
      `Prestation : ${dash(line(d.service, 80))}`,
      `Départ : ${dash(line(d.fromAddress, 200))}`,
      `Destination : ${dash(line(d.toAddress, 200))}`,
      `Date souhaitée : ${dash(line(d.date, 20))}`,
      "",
      "Message :",
      dash(block(d.message, 2000)),
    ].join("\n") + admin;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, "") },
    });
    await transporter.sendMail({ from: `"Site MSF Auto" <${SMTP_USER}>`, to: NOTIFY_TO, replyTo, subject, text });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("notify error", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
