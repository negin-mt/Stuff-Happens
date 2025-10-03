// server/routes/games.js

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
 * POST /api/games/new
 * Starts a new game: picks 3 random cards for the initial hand.
 * Returns:
 *   { success: true, gameId: <number>, initialCards: [ {id,name,description,image_url,bad_luck_index}, … ] }
 */
router.post("/new", async (req, res) => {
  try {
    const db = await getDB();
    // If you have user sessions, you could do: const userId = req.user?.id || null;
    const userId = req.user?.id || null;

    // 1) Create a new game row (collected_cards initially 3)
    const result = await db.run(
      `INSERT INTO games (user_id, started_at, collected_cards) VALUES (?, datetime('now'), 3)`,
      [userId]
    );
    const gameId = result.lastID;

    // 2) Pick 3 random cards for initial hand
    const initialCards = await db.all(
      `
      SELECT id, name, description, image_url, bad_luck_index
      FROM cards
      ORDER BY RANDOM()
      LIMIT 3
      `
    );

    // 3) Insert those 3 into game_cards (is_initial = 1)
    const insertStmt = await db.prepare(
      `INSERT INTO game_cards (game_id, card_id, is_initial) VALUES (?, ?, 1)`
    );
    for (const c of initialCards) {
      await insertStmt.run(gameId, c.id);
    }
    await insertStmt.finalize();
    await db.close();

    return res.json({ success: true, gameId, initialCards });
  } catch (err) {
    console.error("Error in POST /api/games/new:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * GET /api/games/:gameId/next
 * Returns one new random card (excluding those in hand or previously attempted).
 * Response:
 *   { success: true, card: { id, name, description, image_url } }
 */
router.get("/:gameId/next", async (req, res) => {
  try {
    const db = await getDB();
    const gameId = parseInt(req.params.gameId, 10);

    // 1) IDs of cards in current hand
    const ownedRows = await db.all(
      `SELECT card_id FROM game_cards WHERE game_id = ?`,
      [gameId]
    );
    const ownedIds = ownedRows.map((r) => r.card_id);

    // 2) IDs of cards already attempted in rounds
    const roundRows = await db.all(
      `SELECT card_id FROM rounds WHERE game_id = ?`,
      [gameId]
    );
    const roundIds = roundRows.map((r) => r.card_id);

    // 3) Combine and exclude
    const excluded = ownedIds.concat(roundIds);
    const placeholders = excluded.length ? excluded.map(() => "?").join(",") : "NULL";

    // 4) Select one random card (no bad_luck_index)
    const row = await db.get(
      `
      SELECT id, name, description, image_url
      FROM cards
      WHERE id NOT IN (${placeholders})
      ORDER BY RANDOM()
      LIMIT 1
      `,
      excluded
    );
    await db.close();

    if (!row) {
      return res
        .status(404)
        .json({ success: false, error: "No more cards available" });
    }
    return res.json({
      success: true,
      card: {
        id: row.id,
        name: row.name,
        description: row.description,
        image_url: row.image_url,
      },
    });
  } catch (err) {
    console.error("Error in GET /api/games/:gameId/next:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * POST /api/games/:gameId/guess
 * Body: { cardId, guessSlot }
 *   guessSlot is 0..hand.length (or -1 if timeout).
 * Returns:
 *   { success: true,
 *     wasCorrect: 0|1,
 *     actualIndex: <number>,
 *     gameOver: 0|1,
 *     outcome: "win"|"lose"|null,
 *     collectedCount: <number>,
 *     misses: <number>
 *   }
 */
router.post("/:gameId/guess", async (req, res) => {
  try {
    const db = await getDB();
    const gameId = parseInt(req.params.gameId, 10);
    let { cardId, guessSlot } = req.body;

    // 1) Fetch actual bad_luck_index for this candidate
    const cardRow = await db.get(
      `SELECT bad_luck_index FROM cards WHERE id = ?`,
      [cardId]
    );
    if (!cardRow) {
      await db.close();
      return res.status(400).json({ success: false, error: "Invalid cardId" });
    }
    const actualIndex = cardRow.bad_luck_index;

    // 2) Retrieve and sort the player's current hand
    const hand = await db.all(
      `
      SELECT c.id, c.bad_luck_index
      FROM cards c
      JOIN game_cards gc ON gc.card_id = c.id
      WHERE gc.game_id = ?
      ORDER BY c.bad_luck_index ASC
      `,
      [gameId]
    );

    // 3) Compute correctSlot
    let correctSlot = 0;
    while (
      correctSlot < hand.length &&
      actualIndex > hand[correctSlot].bad_luck_index
    ) {
      correctSlot++;
    }

    // 4) Check if guess was correct
    const wasCorrect = guessSlot === -1 ? 0 : guessSlot === correctSlot ? 1 : 0;

    // 5) Determine this round number
    const lastRoundRow = await db.get(
      `SELECT MAX(round_number) AS maxRound FROM rounds WHERE game_id = ?`,
      [gameId]
    );
    const roundNumber = (lastRoundRow?.maxRound || 0) + 1;

    // 6) Insert into rounds
    await db.run(
      `
      INSERT INTO rounds
        (game_id, round_number, card_id, player_guess_index, correct_location, was_correct)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        gameId,
        roundNumber,
        cardId,
        guessSlot === -1 ? null : guessSlot,
        correctSlot,
        wasCorrect,
      ]
    );

    // 7) If correct, add to hand
    if (wasCorrect) {
      await db.run(
        `INSERT INTO game_cards (game_id, card_id, is_initial) VALUES (?, ?, 0)`,
        [gameId, cardId]
      );
      
      // Update collected_cards count
      await db.run(
        `UPDATE games SET collected_cards = collected_cards + 1 WHERE id = ?`,
        [gameId]
      );
    }

    // 8) Count how many cards the player now has
    const countRow = await db.get(
      `
      SELECT COUNT(*) AS cnt
      FROM game_cards
      WHERE game_id = ?
      `,
      [gameId]
    );
    const collectedCount = countRow.cnt;

    // 9) Count how many misses so far
    const missRow = await db.get(
      `
      SELECT SUM(1 - was_correct) AS misses
      FROM rounds
      WHERE game_id = ?
      `,
      [gameId]
    );
    const misses = missRow.misses || 0;

    // 10) Determine if the game is over
    let gameOver = 0;
    let outcome = null;
    if (collectedCount >= 6) {
      gameOver = 1;
      outcome = "win";
    } else if (misses >= 3) {
      gameOver = 1;
      outcome = "lose";
    }

    // 11) Update games table
    if (gameOver) {
      await db.run(
        `
        UPDATE games
        SET ended_at = datetime('now'),
            outcome = ?
        WHERE id = ?
        `,
        [outcome, gameId]
      );
    }

    await db.close();

    // Only return the actual index if the guess was correct
    return res.json({
      success: true,
      wasCorrect,
      actualIndex: wasCorrect ? actualIndex : null,
      gameOver,
      outcome,
      collectedCount,
      misses,
    });
  } catch (err) {
    console.error("Error in POST /api/games/:gameId/guess:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * GET /api/games/:gameId
 * Returns the current game state:
 *   { success: true,
 *     currentHand: [ {id,name,description,image_url,bad_luck_index}, … ],
 *     misses: <number>,
 *     collectedCount: <number>,
 *     gameOver: 0|1,
 *     outcome: "win"|"lose"|null
 *   }
 */
router.get("/:gameId", async (req, res) => {
  try {
    const db = await getDB();
    const gameId = parseInt(req.params.gameId, 10);

    // 1) Fetch current hand
    const currentHand = await db.all(
      `
      SELECT c.id, c.name, c.description, c.image_url, c.bad_luck_index
      FROM cards c
      JOIN game_cards gc ON gc.card_id = c.id
      WHERE gc.game_id = ?
      ORDER BY c.bad_luck_index ASC
      `,
      [gameId]
    );

    // 2) Count misses
    const missRow = await db.get(
      `SELECT SUM(1 - was_correct) AS misses FROM rounds WHERE game_id = ?`,
      [gameId]
    );
    const misses = missRow.misses || 0;

    // 3) Count collected cards (just length of currentHand)
    const collectedCount = currentHand.length;

    // 4) Check if game ended
    const gameRow = await db.get(
      `SELECT outcome, ended_at FROM games WHERE id = ?`,
      [gameId]
    );
    const gameOver = gameRow.ended_at ? 1 : 0;
    const outcome = gameRow.outcome;

    await db.close();
    return res.json({
      success: true,
      currentHand,
      misses,
      collectedCount,
      gameOver,
      outcome,
    });
  } catch (err) {
    console.error("Error in GET /api/games/:gameId:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

/**
 * POST /api/demo/new
 * Starts a new demo game: picks 3 random cards for the initial hand.
 * Returns:
 *   { success: true, initialCards: [ {id,name,description,image_url,bad_luck_index}, … ] }
 */
router.post("/demo/new", async (req, res) => {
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
 * GET /api/demo/next
 * Returns one new random card for demo.
 * Response:
 *   { success: true, card: { id, name, description, image_url, bad_luck_index } }
 */
router.get("/demo/next", async (req, res) => {
  try {
    const db = await getDB();

    // Select one random card
    const row = await db.get(
      `
      SELECT id, name, description, image_url, bad_luck_index
      FROM cards
      ORDER BY RANDOM()
      LIMIT 1
      `
    );
    await db.close();

    if (!row) {
      return res
        .status(404)
        .json({ success: false, error: "No cards available" });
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
 * Body: { cardId, guessSlot }
 *   guessSlot is 0..hand.length (or -1 if timeout).
 * Returns:
 *   { success: true,
 *     wasCorrect: 0|1,
 *     actualIndex: <number>
 *   }
 */
router.post("/demo/guess", async (req, res) => {
  try {
    const db = await getDB();
    let { cardId, guessSlot } = req.body;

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

    // For demo, we just return if the guess was correct
    const wasCorrect = guessSlot === -1 ? 0 : 1;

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
