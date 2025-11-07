import { Router } from "express";
import pool from "../db.js";

const router = Router();

// GET /api/translate?text=hola&from=es  (from=es|en)
router.get("/", async (req, res, next) => {
  try {
    let { text, from } = req.query;
    if (!text) return res.status(400).json({ error: "text is required" });
    text = String(text).trim();
    from = (from || "").toLowerCase();

    if (from && !["es","en"].includes(from)) {
      return res.status(400).json({ error: "invalid 'from' param (use es|en)" });
    }

    let sql, params;
    if (from === "es") {
      sql = "SELECT english AS translation FROM words WHERE spanish = ? LIMIT 1";
      params = [text];
    } else if (from === "en") {
      sql = "SELECT spanish AS translation FROM words WHERE english = ? LIMIT 1";
      params = [text];
    } else {
      // autodetect: try spanish exact match then english exact match
      sql = "SELECT english AS translation FROM words WHERE spanish = ? LIMIT 1";
      params = [text];
    }

    let [rows] = await pool.query(sql, params);
    if (rows.length === 0 && (!from || from === "")) {
      // try opposite
      [rows] = await pool.query("SELECT spanish AS translation FROM words WHERE english = ? LIMIT 1", [text]);
    }

    if (rows.length === 0) return res.status(404).json({ error: "not found" });
    res.json({ text, translation: rows[0].translation });
  } catch (e) {
    next(e);
  }
});

export default router;
