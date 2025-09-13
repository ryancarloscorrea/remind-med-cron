import "dotenv/config";
import { addRemedio } from "../src/controllers/remediosController.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end("Method Not Allowed");
  }
  return addRemedio(req, res);
}


