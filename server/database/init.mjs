import sqlite3 from "sqlite3";
import { open } from "sqlite";
import bcrypt from "bcrypt";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_FILE = path.join(__dirname, "stuffhappens.sqlite3");

async function init() {
  const db = await open({
    filename: DB_FILE,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      bad_luck_index REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      ended_at DATETIME,
      outcome TEXT CHECK(outcome IN ('win','lose')),
      collected_cards INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS rounds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id INTEGER NOT NULL,
      round_number INTEGER NOT NULL,
      card_id INTEGER NOT NULL,
      player_guess_index REAL,
      correct_location TEXT NOT NULL,
      was_correct INTEGER CHECK(was_correct IN (0, 1)) NOT NULL DEFAULT 0,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (game_id) REFERENCES games(id),
      FOREIGN KEY (card_id) REFERENCES cards(id)
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS game_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id INTEGER NOT NULL,
      card_id INTEGER NOT NULL,
      acquired_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      is_initial INTEGER CHECK(is_initial IN (0,1)) NOT NULL DEFAULT 0,
      FOREIGN KEY (game_id) REFERENCES games(id),
      FOREIGN KEY (card_id) REFERENCES cards(id)
    );
  `);

  const existingUsers = await db.all(`SELECT username FROM users`);
  const existingUsernames = existingUsers.map((u) => u.username);
  const testUsers = [
    { username: "Negin", plaintext: "negin123" },
    { username: "Hiva", plaintext: "hiva123" },
  ];
  for (const { username, plaintext } of testUsers) {
    if (!existingUsernames.includes(username)) {
      const saltRounds = 10;
      const password_hash = await bcrypt.hash(plaintext, saltRounds);
      await db.run(
        `INSERT INTO users (username, password_hash) VALUES (?, ?)`,
        username,
        password_hash
      );
      console.log(`Inserted user: ${username}`);
    } else {
      console.log(`User "${username}" already exists. Skipping.`);
    }
  }


  const existingCardsCountRow = await db.get(
    `SELECT COUNT(*) AS count FROM cards`
  );
  const existingCardsCount = existingCardsCountRow.count;
  if (existingCardsCount < 50) {
    console.log("Seeding cards table with your 50 university-horror cards…");

    const sampleCards = [
  {
    name: "Flight Cancelled Last Minute",
    description: "You arrive at the airport only to find your flight has been cancelled and no alternative seats are available for days.",
    image_url: "images/1.jpg",
    bad_luck_index: 25.0
  },
  {
    name: "Lost Passport at Foreign Airport",
    description: "Your passport goes missing just as you reach immigration in a foreign country.",
    image_url: "images/2.jpg",
    bad_luck_index: 65.0
  },
  {
    name: "Missed Connecting Flight Due to Delay",
    description: "A delay on your first flight makes you miss the connection, stranding you with no immediate rebooking options.",
    image_url: "images/3.jpg",
    bad_luck_index: 20.0
  },
  {
    name: "Luggage Lost by Airline",
    description: "After a long journey, your luggage never arrives at baggage claim and is declared lost.",
    image_url: "images/4.jpg",
    bad_luck_index: 15.0
  },
  {
    name: "Stolen Wallet in Crowded Market",
    description: "While browsing a busy marketplace, a pickpocket steals your wallet containing all your cash and cards.",
    image_url: "images/5.jpg",
    bad_luck_index: 45.0
  },
  {
    name: "Severe Food Poisoning After Street Food",
    description: "You sample local street food and end up bedridden with a severe stomach infection.",
    image_url: "images/6.jpg",
    bad_luck_index: 40.0
  },
  {
    name: "Hotel Booking Was a Scam",
    description: "You arrive at the hotel you booked, but find out it was a scam and there's no reservation in your name.",
    image_url: "images/7.jpg",
    bad_luck_index: 35.0
  },
  {
    name: "Pickpocketed on Public Transport",
    description: "On a crowded bus, someone slips your phone out of your pocket without you noticing.",
    image_url: "images/8.jpg",
    bad_luck_index: 30.0
  },
  {
    name: "Stranded with No Cell Service",
    description: "Your rental car breaks down in a remote area where your phone has no signal.",
    image_url: "images/9.jpg",
    bad_luck_index: 50.0
  },
  {
    name: "Natural Disaster Strikes Destination",
    description: "An unexpected earthquake hits the city you're visiting, forcing an evacuation.",
    image_url: "images/10.jpg",
    bad_luck_index: 85.0
  },
  {
    name: "Overbooked Hotel and No Rooms Available",
    description: "You arrive at your hotel after a long trip, only to be told it's overbooked and you have nowhere to sleep.",
    image_url: "images/11.jpg",
    bad_luck_index: 22.5
  },
  {
    name: "Language Barrier Leads to Wrong Hotel",
    description: "You attempt to check in, but your poor language skills lead you to a different hotel far from where you booked.",
    image_url: "images/12.jpg",
    bad_luck_index: 12.5
  },
  {
    name: "Travel Companion Hospitalized",
    description: "Your travel buddy falls seriously ill and is admitted to a local hospital with no one to accompany them.",
    image_url: "images/13.jpg",
    bad_luck_index: 75.0
  },
  {
    name: "Car Rental Breakdown in Remote Area",
    description: "The rental car you picked up from the airport breaks down miles from any town.",
    image_url: "images/14.jpg",
    bad_luck_index: 42.5
  },
  {
    name: "Hit by Taxi, No Insurance Covers",
    description: "A taxi runs a red light and hits you, but your travel insurance won't cover the medical bills.",
    image_url: "images/15.jpg",
    bad_luck_index: 80.0
  },
  {
    name: "Sudden Heavy Rain Ruins Outdoor Tour",
    description: "A surprise storm drenches you and forces the cancellation of a once-in-a-lifetime day trip.",
    image_url: "images/16.jpg",
    bad_luck_index: 7.5
  },
  {
    name: "Scam Taxi Driver Takes Expensive Route",
    description: "A taxi driver deliberately drives for hours out of his way, draining your funds on a short ride.",
    image_url: "images/17.jpg",
    bad_luck_index: 27.5
  },
  {
    name: "Tsunami Warning Leads to Evacuation",
    description: "A tsunami alert strikes your coastal destination, prompting a dawn evacuation without belongings.",
    image_url: "images/18.jpg",
    bad_luck_index: 90.0
  },
  {
    name: "Injured on Remote Hiking Trail",
    description: "You twist your ankle badly on a secluded trail with no one around to help.",
    image_url: "images/19.jpg",
    bad_luck_index: 55.0
  },
  {
    name: "Bear Encounter in Wilderness",
    description: "While camping, a bear wanders into your tent area and destroys your gear.",
    image_url: "images/20.jpg",
    bad_luck_index: 70.0
  },
  {
    name: "Lost in Unfamiliar City at Night",
    description: "You take a wrong turn after sunset and can't find your hotel, with no maps or phone battery left.",
    image_url: "images/21.jpg",
    bad_luck_index: 37.5
  },
  {
    name: "ATM Swallowed Debit Card",
    description: "You insert your card into an ATM, and it gets eaten by the machine, leaving you stranded without access to money.",
    image_url: "images/22.jpg",
    bad_luck_index: 32.5
  },
  {
    name: "Bank Account Frozen Abroad",
    description: "Your bank flags suspicious international transactions and freezes your account mid-trip.",
    image_url: "images/23.jpg",
    bad_luck_index: 47.5
  },
  {
    name: "Tornado Hits While Camping",
    description: "A sudden tornado tears through your campsite, blowing away your tent and supplies.",
    image_url: "images/24.jpg",
    bad_luck_index: 92.5
  },
  {
    name: "Flash Flood Traps You on Road",
    description: "An unexpected flash flood washes out the road, marooning you in your car.",
    image_url: "images/25.jpg",
    bad_luck_index: 87.5
  },
  {
    name: "Sunburn So Severe You Can't Move",
    description: "A day out on the beach leaves you with third-degree sunburn, unable to get out of bed.",
    image_url: "images/26.jpg",
    bad_luck_index: 52.5
  },
  {
    name: "Contracted Malaria from Mosquito Bite",
    description: "You skip taking prophylaxis and wake up feverish in a remote malaria zone.",
    image_url: "images/27.jpg",
    bad_luck_index: 95.0
  },
  {
    name: "Anaphylactic Reaction at Local Restaurant",
    description: "A hidden allergen in your meal sends you into anaphylactic shock, far from medical facilities.",
    image_url: "images/28.jpg",
    bad_luck_index: 97.5
  },
  {
    name: "Cable Car Malfunctions on Mountain",
    description: "Halfway up the mountainside, the cable car grinds to a halt, leaving you suspended for hours.",
    image_url: "images/29.jpg",
    bad_luck_index: 60.0
  },
  {
    name: "Volcano Eruption Cancels Entire Trip",
    description: "A nearby volcano erupts, forcing airports and roads to shut down indefinitely.",
    image_url: "images/30.jpg",
    bad_luck_index: 67.5
  },
  {
    name: "Caught in Rioting Protest",
    description: "A peaceful stroll turns dangerous when civil unrest erupts, and you're trapped in the square.",
    image_url: "images/31.jpg",
    bad_luck_index: 77.5
  },
  {
    name: "Flooded Streets Halt All Transport",
    description: "Unexpected monsoon floods leave the city gridlocked and public transit suspended.",
    image_url: "images/32.jpg",
    bad_luck_index: 17.5
  },
  {
    name: "Hotel Fire in the Middle of the Night",
    description: "Smoke alarms wake you at 3 AM—your hotel is on fire, and you have to flee without valuables.",
    image_url: "images/33.jpg",
    bad_luck_index: 82.5
  },
  {
    name: "Robbed at Gunpoint in Hostel",
    description: "An armed intruder forces you and other guests to hand over all valuables.",
    image_url: "images/34.jpg",
    bad_luck_index: 100.0
  },
  {
    name: "Stuck in Elevator in Skyscraper",
    description: "The hotel elevator malfunctions, trapping you between floors for hours with no cell signal.",
    image_url: "images/35.jpg",
    bad_luck_index: 10.0
  },
  {
    name: "Boat Capsizes During Island Tour",
    description: "Your small tour boat overturns in choppy waters, plunging you into cold ocean with limited life jackets.",
    image_url: "images/36.jpg",
    bad_luck_index: 85.5
  },
  {
    name: "Severe Altitude Sickness on Trek",
    description: "You push too high too fast and end up delirious on a high-altitude pass with no help nearby.",
    image_url: "images/37.jpg",
    bad_luck_index: 72.5
  },
  {
    name: "Aggressive Wild Dog Encounter",
    description: "A pack of stray dogs corners you on a rural trail until you manage to scare them away.",
    image_url: "images/38.jpg",
    bad_luck_index: 57.5
  },
  {
    name: "Snowstorm Traps You in Airport",
    description: "A sudden blizzard closes runways, forcing you to sleep on a bench for two cold nights.",
    image_url: "images/39.jpg",
    bad_luck_index: 5.0
  },
  {
    name: "Lost All Cash and Cards in Taxi",
    description: "You accidentally leave your wallet in a ride-share, and it's gone before you realize.",
    image_url: "images/40.jpg",
    bad_luck_index: 62.5
  },
  {
    name: "Visa Denied at Immigration",
    description: "You arrive at the border only to be turned back because your paperwork was incomplete.",
    image_url: "images/41.jpg",
    bad_luck_index: 87.0
  },
  {
    name: "Double-Booked Cruise Cabin",
    description: "You board the cruise ship to find someone else in your cabin and no alternate quarters available.",
    image_url: "images/42.jpg",
    bad_luck_index: 2.5
  },
  {
    name: "Uninsured Accident Hiking Alone",
    description: "You slip on a rocky path and break your leg—your travel insurance doesn't cover remote rescues.",
    image_url: "images/43.jpg",
    bad_luck_index: 89.0
  },
  {
    name: "Cyber Attack Locks Your Hotel Door",
    description: "A hacker targets your smart-lock system, trapping you in your room until management fixes it.",
    image_url: "images/44.jpg",
    bad_luck_index: 1.0
  },
  {
    name: "Tattoo Infection from Local Artist",
    description: "A souvenir tattoo leads to a serious infection and an extended hospital stay abroad.",
    image_url: "images/45.jpg",
    bad_luck_index: 65.5
  },
  {
    name: "Bed Bug Infestation in Budget Hotel",
    description: "You wake up covered in bites and discover your room is crawling with bed bugs.",
    image_url: "images/46.jpg",
    bad_luck_index: 4.0
  },
  {
    name: "Bitten by Mosquito with Dengue Fever",
    description: "A mosquito bite in a tropical region turns into a life-threatening case of dengue.",
    image_url: "images/47.jpg",
    bad_luck_index: 94.0
  },
  {
    name: "Explosive Political Unrest Begins",
    description: "A peaceful demonstration suddenly turns violent, forcing you to seek cover and flight out of the city.",
    image_url: "images/48.jpg",
    bad_luck_index: 91.0
  },
  {
    name: "Snake Bite in Jungle Tour",
    description: "During a guided jungle excursion, a venomous snake bites your ankle and you need antivenom immediately.",
    image_url: "images/49.jpg",
    bad_luck_index: 98.5
  },
  {
    name: "Volcanic Ash Clouds Ground Flights",
    description: "An unexpected volcanic eruption dumps ash across the runway, grounding all flights indefinitely.",
    image_url: "images/50.jpg",
    bad_luck_index: 19.0
  }
];


    // ──────────────────────────────────────────────────────────────────────────────

    for (const card of sampleCards) {
      const { name, description, image_url, bad_luck_index } = card;
      await db.run(
        `INSERT INTO cards (name, description, image_url, bad_luck_index) VALUES (?, ?, ?, ?)`,
        name,
        description,
        image_url,
        bad_luck_index
      );
      console.log(`  Inserted card: ${name} → ${image_url}`);
    }
  } else {
    console.log(
      `Cards table already has ${existingCardsCount} entries. Skipping seeding.`
    );
  }

  await db.close();
  console.log("Database initialization complete!");
}

init().catch((err) => {
  console.error("Error during init:", err);
  process.exit(1);
});
