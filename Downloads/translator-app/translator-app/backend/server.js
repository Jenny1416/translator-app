import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import wordsRouter from "./routes/words.js";
import translateRouter from "./routes/translate.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  methods: ["GET","POST","PUT","DELETE"],
  credentials: false
}));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ ok: true, message: "Translator API up" });
});

app.use("/api/words", wordsRouter);
app.use("/api/translate", translateRouter);

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
