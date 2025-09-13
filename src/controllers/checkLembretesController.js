import { db } from "../services/firebase.js";
import { findMatchingSchedules } from "../utils/time.js";
import { sendReminderMessage } from "../services/whatsapp.js";

export async function checkLembretes(req, res) {
  try {
    const timeZone = process.env.TIMEZONE || "UTC";
    const tolerance = 5; // minutes

    const remediosSnap = await db.collection("remedios").get();
    const remedios = remediosSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const destinatariosSnap = await db.collection("destinatarios").get();
    const destinatarios = destinatariosSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const matches = [];
    for (const remedio of remedios) {
      const { nome: medicineName, horarios = [] } = remedio;
      const toRun = findMatchingSchedules(horarios, timeZone, tolerance);
      for (const schedule of toRun) {
        matches.push({ medicineName, schedule });
      }
    }

    const results = [];
    if (matches.length && destinatarios.length) {
      for (const { medicineName, schedule } of matches) {
        for (const dest of destinatarios) {
          const { nome: recipientName, telefone: recipientPhone } = dest;
          try {
            const r = await sendReminderMessage({
              recipientName,
              recipientPhone,
              medicineName,
              schedule,
            });
            results.push({ recipientPhone, medicineName, schedule, ok: r.ok, status: r.status });
          } catch (err) {
            results.push({ recipientPhone, medicineName, schedule, ok: false, error: String(err && err.message || err) });
          }
        }
      }
    }

    return res.status(200).json({ matches, recipients: destinatarios.length, sent: results });
  } catch (err) {
    console.error("checkLembretes error", err);
    return res.status(500).json({ error: "Internal error" });
  }
}


