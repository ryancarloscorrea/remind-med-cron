const GRAPH_API_BASE = "https://graph.facebook.com/v17.0";

export async function sendWhatsAppText({ to, body, phoneNumberId, token }) {
  if (!to) throw new Error("Missing 'to' phone number");
  const resolvedPhoneNumberId = phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;
  const resolvedToken = token || process.env.WHATSAPP_TOKEN;
  if (!resolvedPhoneNumberId) throw new Error("Missing WHATSAPP_PHONE_NUMBER_ID");
  if (!resolvedToken) throw new Error("Missing WHATSAPP_TOKEN");

  const url = `${GRAPH_API_BASE}/${resolvedPhoneNumberId}/messages`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resolvedToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body },
    }),
  });

  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export function buildReminderMessage({ nome, remedio, horario }) {
  return `Oi ${nome}, está na hora de tomar seu medicamento: ${remedio} 💊\nHorário: ${horario}`;
}

export async function sendReminderMessage({ recipientName, recipientPhone, medicineName, schedule, phoneNumberId, token }) {
  const body = buildReminderMessage({ nome: recipientName, remedio: medicineName, horario: schedule });
  return sendWhatsAppText({ to: recipientPhone, body, phoneNumberId, token });
}


