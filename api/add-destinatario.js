import "dotenv/config";
import { addDestinatario } from "../src/controllers/destinatariosController.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end("Method Not Allowed");
  }
  return addDestinatario(req, res);
}


