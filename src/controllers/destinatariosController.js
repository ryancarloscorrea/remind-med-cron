import { db } from "../services/firebase.js";

export async function addDestinatario(req, res) {
  try {
    const { nome, telefone } = req.body || {};
    if (!nome || typeof nome !== "string") {
      return res.status(400).json({ error: "'nome' is required and must be a string" });
    }
    if (!telefone || typeof telefone !== "string" || !telefone.startsWith("+")) {
      return res.status(400).json({ error: "'telefone' is required in E.164 format starting with '+'" });
    }

    const docRef = await db.collection("destinatarios").add({ nome, telefone });
    return res.status(201).json({ id: docRef.id, nome, telefone });
  } catch (err) {
    console.error("addDestinatario error", err);
    return res.status(500).json({ error: "Internal error" });
  }
}


