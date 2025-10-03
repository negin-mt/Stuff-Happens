import { Router } from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function getDB() {
  return open({
    filename: path.join(__dirname, "..", "database", "stuffhappens.sqlite3"),
    driver: sqlite3.Database,
  });
}

function requireAuth(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  next();
}

router.get("/", requireAuth, async (req, res) => {
  try {
    const db = await getDB();
    const cards = await db.all(
      `SELECT id, name, description, image_url, bad_luck_index
       FROM cards
       ORDER BY bad_luck_index ASC`
    );
    await db.close();
    res.json(cards);
  } catch (err) {
    console.error("Error fetching cards:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/demo", async (req, res) => {
  try {
    const db = await getDB();
    const card = await db.get(
      `SELECT id, name, description, image_url, bad_luck_index
       FROM cards
       ORDER BY RANDOM()
       LIMIT 1`
    );
    await db.close();
    res.json(card);
  } catch (err) {
    console.error("Error fetching demo card:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
