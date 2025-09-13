import { Router } from "express";
import { addRemedio } from "../controllers/remediosController.js";
import { addDestinatario } from "../controllers/destinatariosController.js";
import { checkLembretes } from "../controllers/checkLembretesController.js";

const router = Router();

router.post("/add-remedio", addRemedio);
router.post("/add-destinatario", addDestinatario);
router.get("/check-lembretes", checkLembretes);

export default router;


