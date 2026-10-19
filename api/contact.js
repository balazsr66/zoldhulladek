import { Resend } from "resend"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LENGTHS = {
  name: 120,
  phone: 32,
  email: 254,
  message: 5000,
}

const normalizeBody = (body) => {
  if (!body) return {}
  if (typeof body !== "string") return body

  try {
    return JSON.parse(body)
  } catch {
    return {}
  }
}

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")

const valueOrFallback = (value, fallback = "Nincs megadva") => {
  const normalized = String(value ?? "").trim()
  return normalized || fallback
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({ ok: false, error: "Method not allowed" })
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return res.status(500).json({ ok: false, error: "Hiányzó email konfiguráció a szerveren." })
  }

  const body = normalizeBody(req.body)
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ ok: false, error: "Hibás kérés." })
  }

  const readText = (value) => typeof value === "string" ? value.trim() : ""
  const name = readText(body.name)
  const phoneInput = readText(body.phone)
  const email = readText(body.email)
  const message = readText(body.message)
  const phone = valueOrFallback(phoneInput)

  if (!name || !phoneInput || !email || !message) {
    return res.status(400).json({
      ok: false,
      error: "A név, telefonszám, email cím és üzenet megadása kötelező.",
    })
  }

  if (
    name.length > MAX_LENGTHS.name ||
    phoneInput.length > MAX_LENGTHS.phone ||
    email.length > MAX_LENGTHS.email ||
    message.length > MAX_LENGTHS.message
  ) {
    return res.status(400).json({ ok: false, error: "A megadott adatok túl hosszúak." })
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: "Érvénytelen email cím." })
  }

  const phoneDigits = phoneInput.replace(/\D/g, "")
  if (!/^[+\d\s()./-]+$/.test(phoneInput) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return res.status(400).json({ ok: false, error: "Adj meg egy érvényes telefonszámot." })
  }

  const resend = new Resend(RESEND_API_KEY)
  const subjectName = name.replace(/[\r\n\u0000-\u001f\u007f]/g, " ").slice(0, MAX_LENGTHS.name)
  const subject = `Új ajánlatkérés – ${subjectName}`

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safePhone = escapeHtml(phone)
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />")

  try {
    await resend.emails.send({
      from: `Zoldhulladek.com <${CONTACT_FROM_EMAIL}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject,
      html: `
        <h2>Új ajánlatkérés érkezett</h2>
        <p><strong>Név:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Telefonszám:</strong> ${safePhone}</p>
        <p><strong>Üzenet:</strong><br />${safeMessage}</p>
      `,
      text: [
        "Új ajánlatkérés érkezett",
        `Név: ${name}`,
        `Email: ${email}`,
        `Telefonszám: ${phone}`,
        `Üzenet: ${message}`,
      ].join("\n"),
    })

    return res.status(200).json({ ok: true, message: "Ajánlatkérés elküldve." })
  } catch {
    console.error("Resend send failed")
    return res.status(500).json({ ok: false, error: "Nem sikerült elküldeni az ajánlatkérést." })
  }
}
