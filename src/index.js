import "dotenv/config";
import express from "express";
import router from "./routes/index.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, name: "remind-med-cron" });
});

app.use(router);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});


