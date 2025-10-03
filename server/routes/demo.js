// server/routes/demo.js

import { Router } from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const router = Router();

// Helper to open the SQLite database
async function getDB() {
  return open({
    filename: "./database/stuffhappens.sqlite3",
    driver: sqlite3.Database,
  });
}

/**
 * POST /api/demo/new
 * Starts a new demo game: picks 3 random cards for the initial hand.
 * Returns:
 *   { success: true, initialCards: [ {id,name,description,image_url,bad_luck_index}, … ] }
 */
router.post("/new", async (req, res) => {
  try {
    const db = await getDB();

    // Pick 3 random cards for initial hand
    const initialCards = await db.all(
      `
      SELECT id, name, description, image_url, bad_luck_index
      FROM cards
      ORDER BY RANDOM()
      LIMIT 3
      `
    );

    await db.close();
    return res.json({ success: true, initialCards });
  } catch (err) {
    console.error("Error in POST /api/demo/new:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * GET /api/demo/next?excludeIds=1,2,3
 * Returns one new random card for demo, excluding initial hand cards.
 * Response:
 *   { success: true, card: { id, name, description, image_url, bad_luck_index } }
 */
router.get("/next", async (req, res) => {
  try {
    const db = await getDB();
    // Get excludeIds from query string (comma-separated)
    let excludeIds = req.query.excludeIds;
    let excludeClause = "";
    let params = [];
    if (excludeIds) {
      const ids = excludeIds.split(",").map(id => parseInt(id)).filter(Boolean);
      if (ids.length > 0) {
        excludeClause = `WHERE id NOT IN (${ids.map(() => "?").join(",")})`;
        params = ids;
      }
    }
    // Select one random card not in initial hand
    const row = await db.get(
      `SELECT id, name, description, image_url, bad_luck_index FROM cards ${excludeClause} ORDER BY RANDOM() LIMIT 1`,
      params
    );
    await db.close();
    if (!row) {
      return res.status(404).json({ success: false, error: "No cards available" });
    }
    return res.json({
      success: true,
      card: row
    });
  } catch (err) {
    console.error("Error in GET /api/demo/next:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * POST /api/demo/guess
 * Body: { cardId, guessSlot, initialHand: [ { id, bad_luck_index }, ...3 cards ] }
 * Returns:
 *   { success: true,
 *     wasCorrect: 0|1,
 *     actualIndex: <number>
 *   }
 */
router.post("/guess", async (req, res) => {
  try {
    const db = await getDB();
    let { cardId, guessSlot, initialHand } = req.body;

    // Fetch actual bad_luck_index for this candidate
    const cardRow = await db.get(
      `SELECT bad_luck_index FROM cards WHERE id = ?`,
      [cardId]
    );
    if (!cardRow) {
      await db.close();
      return res.status(400).json({ success: false, error: "Invalid cardId" });
    }
    const actualIndex = cardRow.bad_luck_index;

    // Validate initialHand: should be array of 3 objects with bad_luck_index
    if (
      !Array.isArray(initialHand) ||
      initialHand.length !== 3 ||
      initialHand.some((c) => typeof c.bad_luck_index !== "number")
    ) {
      return res.status(400).json({ success: false, error: "Invalid initialHand" });
    }

    // Determine correct slot among those 3 (sorted ascending by bad_luck_index)
    const sortedHand = [...initialHand].sort(
      (a, b) => a.bad_luck_index - b.bad_luck_index
    );
    let correctSlot = 0;
    while (
      correctSlot < sortedHand.length &&
      actualIndex > sortedHand[correctSlot].bad_luck_index
    ) {
      correctSlot++;
    }

    const wasCorrect = guessSlot === correctSlot ? 1 : 0;

    await db.close();
    return res.json({
      success: true,
      wasCorrect,
      actualIndex
    });
  } catch (err) {
    console.error("Error in POST /api/demo/guess:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

export default router;
