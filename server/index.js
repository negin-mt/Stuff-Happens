import gamesRouter from "./routes/games.js";
import demoRouter from "./routes/demo.js";

// Mount the games router
app.use("/api/games", gamesRouter);
app.use("/api/demo", demoRouter); 