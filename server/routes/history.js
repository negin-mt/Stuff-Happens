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

    const games = await db.all(
      `
      SELECT id AS gameId, started_at, ended_at, outcome, collected_cards
      FROM games
      WHERE user_id = ? AND outcome IS NOT NULL
      ORDER BY ended_at DESC
      `,
      req.user.id
    );

    const history = [];
    for (const g of games) {
      // Get initial cards
      const initialCards = await db.all(
        `
        SELECT c.name AS cardName,
               c.image_url AS cardImage,
               c.bad_luck_index AS cardIndex
        FROM game_cards gc
        JOIN cards c ON gc.card_id = c.id
        WHERE gc.game_id = ? AND gc.is_initial = 1
        ORDER BY c.bad_luck_index ASC
        `,
        g.gameId
      );

      // Get round cards
      const rounds = await db.all(
        `
        SELECT r.round_number,
               c.name AS cardName,
               c.image_url AS cardImage,
               c.bad_luck_index AS cardIndex,
               r.was_correct
        FROM rounds r
        JOIN cards c ON r.card_id = c.id
        WHERE r.game_id = ?
        ORDER BY r.round_number ASC
        `,
        g.gameId
      );

      // Count correct rounds
      const correctRounds = await db.get(
        `SELECT COUNT(*) as correctCount FROM rounds WHERE game_id = ? AND was_correct = 1`,
        g.gameId
      );

      history.push({
        gameId: g.gameId,
        startedAt: g.started_at,
        endedAt: g.ended_at,
        outcome: g.collected_cards >= 6 ? 'won' : 'lost',               
        // Calculate collectedCards as 3 + correct guesses
        collectedCards: 3 + (correctRounds.correctCount || 0),
        initialCards: initialCards.map(card => ({
          cardName: card.cardName,
          cardImage: card.cardImage,
          cardIndex: card.cardIndex
        })),
        rounds: rounds.map((r) => ({
          roundNumber: r.round_number,
          cardName: r.cardName,
          cardImage: r.cardImage,
          cardIndex: r.cardIndex,
          wasCorrect: Boolean(r.was_correct),
        })),
      });
    }

    await db.close();
    res.json({ success: true, history });
  } catch (err) {
    console.error("Error in GET /api/history:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

export default router;
