import { Router } from "express";
import pool from "../db.js";

const router = Router();

// List with optional search ?q=
router.get("/", async (req, res, next) => {
  try {
    const { q } = req.query;
    let sql = "SELECT id, spanish, english FROM words";
    let params = [];
    if (q && q.trim().length > 0) {
      sql += " WHERE spanish LIKE ? OR english LIKE ?";
      params = [`%${q}%`, `%${q}%`];
    }
    sql += " ORDER BY spanish ASC";
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

// Get one
router.get("/:id", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, spanish, english FROM words WHERE id = ?",
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e) {
    next(e);
  }
});

// Create
router.post("/", async (req, res, next) => {
  try {
    const { spanish, english } = req.body;
    if (!spanish || !english) return res.status(400).json({ error: "spanish and english are required" });
    const [result] = await pool.query(
      "INSERT INTO words (spanish, english) VALUES (?, ?)",
      [spanish.trim(), english.trim()]
    );
    res.status(201).json({ id: result.insertId, spanish, english });
  } catch (e) {
    if (e && e.code === "ER_DUP_ENTRY") {
      e.status = 409;
      e.message = "Duplicate word pair";
    }
    next(e);
  }
});

// Update
router.put("/:id", async (req, res, next) => {
  try {
    const { spanish, english } = req.body;
    if (!spanish || !english) return res.status(400).json({ error: "spanish and english are required" });
    const [result] = await pool.query(
      "UPDATE words SET spanish = ?, english = ? WHERE id = ?",
      [spanish.trim(), english.trim(), req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Not found" });
    res.json({ id: Number(req.params.id), spanish, english });
  } catch (e) {
    if (e && e.code === "ER_DUP_ENTRY") {
      e.status = 409;
      e.message = "Duplicate word pair";
    }
    next(e);
  }
});

// Delete
router.delete("/:id", async (req, res, next) => {
  try {
    const [result] = await pool.query("DELETE FROM words WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Not found" });
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

export default router;
