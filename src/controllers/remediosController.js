import { db } from "../services/firebase.js";
import { validateTimeString } from "../utils/time.js";

export async function addRemedio(req, res) {
  try {
    const { nome, horarios } = req.body || {};
    if (!nome || typeof nome !== "string") {
      return res.status(400).json({ error: "'nome' is required and must be a string" });
    }
    if (!Array.isArray(horarios) || horarios.length === 0) {
      return res.status(400).json({ error: "'horarios' must be a non-empty array of 'HH:mm'" });
    }
    const invalid = horarios.filter((h) => !validateTimeString(h));
    if (invalid.length) {
      return res.status(400).json({ error: `Invalid time format in 'horarios': ${invalid.join(", ")}` });
    }

    const docRef = await db.collection("remedios").add({ nome, horarios });
    return res.status(201).json({ id: docRef.id, nome, horarios });
  } catch (err) {
    console.error("addRemedio error", err);
    return res.status(500).json({ error: "Internal error" });
  }
}


