[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/ArqHNgsV)
# Stuff Happens – Exam Project

**Student ID:** s339801  
**Name:** Negin Motaharifar

---

### 1. Server-side

#### a. HTTP APIs
- **POST `/api/login`** – Authenticate user. Body: `{ username, password }`. Returns: `{ success, user }` or error.
- **POST `/api/logout`** – Logout current user.
- **GET `/api/session`** – Get current session status and user info.
- **GET `/api/cards`** – Get all cards (auth required).
- **POST `/api/games/new`** – Start a new game. Returns: `{ gameId, initialCards }`.
- **GET `/api/games/:gameId/next`** – Get next card for the game.
- **POST `/api/games/:gameId/guess`** – Submit a guess. Body: `{ cardId, guessSlot }`.
- **GET `/api/games/:gameId`** – Get current game state.
- **GET `/api/history`** – Get user's game history (auth required).
- **POST `/api/demo/new`** – Start a new demo game (no login).
- **POST `/api/demo/guess`** – Submit a guess in demo mode.

#### b. Database Tables
- **users** – Stores user credentials and registration info.
- **cards** – Stores all game cards and their properties.
- **games** – Stores game sessions and outcomes.
- **rounds** – Stores individual rounds for each game.
- **game_cards** – Tracks which cards are in each game/hand.

---

### 2. Client-side

#### a. React Application Routes
- **`/`** – Landing page: introduction and navigation.
- **`/login`** – Login page: user authentication.
- **`/demo`** – Demo mode: play a single round without login.
- **`/game`** – Main game: play the full game (login required).
- **`/history`** – User history: view past games (login required).
- **`/profile`** – User profile: view user info (login required).

#### b. Main React Components
- **App** – Root component; manages authentication state and sets up all routes.
- **LandingPage** – Displays the landing/welcome screen and navigation options.
- **LoginPage** – Contains the login form and handles user authentication.
- **DemoPage** – Entry point for demo mode; lets users try a single round without logging in.
- **GamePage** – Main game logic and UI for authenticated users.
- **HandGrid** – Shows the player's current hand of cards in the correct order.
- **CandidateArea** – Displays the new card to be placed and the available guess slots.
- **RoundResult** – Shows feedback after each guess (correct, wrong, or timeout).
- **GameOverSummary** – Displays the final result and stats when the game ends.
- **HistoryPage** – Shows the user's game history and past results.
- **GameHistoryList** – Lists all previous games for the user.
- **ProfilePage** – Displays user profile information.
- **NavBar / AppNavbar / PageLayout** – Provides navigation and layout for the app.

---

### 3. Overall

#### a. Screenshots
- **User History:**  
  ![User History](./img/history.png)
- **During a Game:**  
  ![Game In Progress](./img/game.png)

#### b. User Credentials
- **Negin / negin123**
- **Hiva / hiva123**

---

