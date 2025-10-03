import express from "express";
import cors from "cors";
import session from "express-session";
import SQLiteStoreFactory from "connect-sqlite3";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";
import demoRouter from "./routes/demo.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:5173",  
    credentials: true,                 
  })
);

app.use(express.json());

const SQLiteStore = SQLiteStoreFactory(session);
app.use(
  session({
    store: new SQLiteStore({
      db: "sessions.sqlite",
      dir: path.join(__dirname, "database"),
    }),
    secret: "a_Strong_Secret_Key_here", 
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,       
      maxAge: 1000 * 60 * 60 * 24, 
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

async function getDB() {
  return open({
    filename: path.join(__dirname, "database", "stuffhappens.sqlite3"),
    driver: sqlite3.Database,
  });
}

passport.use(
  new LocalStrategy(
    {
      usernameField: "username",
      passwordField: "password",
    },
    async (username, password, done) => {
      try {
        const db = await getDB();
        const row = await db.get(
          `SELECT id, username, password_hash FROM users WHERE username = ?`,
          username
        );
        await db.close();

        if (!row) {
          return done(null, false, { message: "Invalid username or password." });
        }
        const match = await bcrypt.compare(password, row.password_hash);
        if (!match) {
          return done(null, false, { message: "Invalid username or password." });
        }
        return done(null, { id: row.id, username: row.username });
      } catch (err) {
        return done(err);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const db = await getDB();
    const row = await db.get(`SELECT id, username FROM users WHERE id = ?`, id);
    await db.close();
    if (!row) {
      return done(new Error("User not found"));
    }
    return done(null, { id: row.id, username: row.username });
  } catch (err) {
    return done(err);
  }
});

import authRoutes from "./routes/auth.js";
import cardsRoutes from "./routes/cards.js";
import gamesRoutes from "./routes/games.js";
import historyRoutes from "./routes/history.js";

app.use("/api", authRoutes);         
app.use("/api/cards", cardsRoutes);   
app.use("/api/games", gamesRoutes);   
app.use("/api/history", historyRoutes); 
app.use("/api/demo", demoRouter);
app.get("/api/ping", (req, res) => {
  res.json({
    message: "pong",
    isAuthenticated: req.isAuthenticated(),
    user: req.user || null,
  });
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
