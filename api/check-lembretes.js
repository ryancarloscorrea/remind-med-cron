import "dotenv/config";
import { checkLembretes } from "../src/controllers/checkLembretesController.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end("Method Not Allowed");
  }
  return checkLembretes(req, res);
}


