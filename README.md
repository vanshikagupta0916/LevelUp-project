# ✦ LevelUp — Gamified Productivity

LevelUp turns your daily tasks into a game. Complete quests, earn XP, level up, build streaks and unlock achievement badges, all in a clean neon-themed dashboard that runs directly in the browser.

Built with plain **HTML, CSS and JavaScript**. No frameworks, no libraries, no installation.

This project was created as a **Web Development group project at Bennett University**.

---

## Features

- **Dashboard**: live stats for your level, total XP, quests completed and current streak, plus a level progress bar.
- **Daily Quests**: five quests across four categories (Study, Coding, Growth, Wellness). Each quest has its own XP reward and difficulty.
- **XP and Levels**: every 100 XP moves you up one level.
- **Streak System**: completing at least one quest in a day adds 1 to your streak. Skipping a day resets it to 0.
- **Daily To-Do List**: add, tick off and delete your own tasks. Tasks are grouped by day, with the newest day first.
- **Achievements**: four badges that unlock automatically as you progress.
- **Profile**: change your player name and view your stats. Includes *Start Next Day* and *Reset Progress* buttons.
- **Auto-Save**: your progress (XP, quests, streak, to-dos, badges and player name) is saved in the browser using `localStorage`, so it stays after a page refresh.
- **Toast Notifications**: pop-up messages for quest completion, level-ups and unlocked badges (click a toast to close it).
- **Responsive Design**: layout adapts to desktop, tablet and mobile screens.

---

## Tech Stack

| Layer     | Technology                                           |
|-----------|------------------------------------------------------|
| Structure | HTML5                                                |
| Styling   | CSS3 (Flexbox, gradients, media queries)             |
| Logic     | Vanilla JavaScript (arrays, objects, functions, DOM) |
| Storage   | Browser `localStorage`                               |

---

## Project Structure

```
LevelUp/
├── index.html    # Page structure: sidebar, dashboard, achievements, profile
├── style.css     # Neon gaming theme and responsive layout
├── script.js     # Game logic: quests, XP, levels, streaks, badges, to-do
└── README.md
```

---

## Getting Started

### Clone the repository

Run these commands in your terminal:

```bash
git clone https://github.com/vanshikagupta0916/LevelUp-project
cd LevelUp-project
```

### Run the app

Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).

---

## How It Works

### Levels and XP
```
Level = floor(totalXP / 100) + 1
```
Your progress bar shows how much XP you have earned inside the current level (0 to 100).

### Default Quests

| Quest               | Category | Difficulty | XP |
|---------------------|----------|------------|----|
| Study Sprint        | Study    | Medium     | 20 |
| Code Practice       | Coding   | Hard       | 30 |
| Assignment Progress | Study    | Medium     | 25 |
| Reading Quest       | Growth   | Easy       | 10 |
| Recharge            | Wellness | Easy       | 10 |

### Achievements

| Badge            | How to unlock                           |
|------------------|-----------------------------------------|
| ⚡ First Steps    | Complete your first quest               |
| 🏆 Quest Collector | Complete 10 quests in total           |
| 🔥 Steady Progress | Complete quests on 3 consecutive days |
| 👑 Level Champion  | Reach Level 5                         |

### Saving Progress
After every change, the game state is saved to the browser's `localStorage` (key: `levelupData`) and loaded again when the page opens. Use **Reset Progress** on the Profile page to clear it and start fresh.

### Days and Streaks
The **Start Next Day** button (Profile page) simulates a new day. It resets all quests so they can be completed again and increases the day counter. If you did not complete any quest the previous day, your streak resets to 0.

---

## Customization

**Add a new quest**: add an object to `createDefaultQuests()` in `script.js`:

```js
{
    id: "wellness2",
    title: "Drink Water",
    description: "Drink 2 litres of water today",
    category: "Wellness",
    xp: 10,
    difficulty: "Easy",
    completed: false
}
```

**Add a new achievement**: add an object to the `achievements` array:

```js
{
    id: "xp500",
    name: "XP Hunter",
    icon: "💎",
    description: "Earn 500 total XP.",
    condition: () => data.totalXP >= 500
}
```

**Change the theme**: the main colors (purple `#a16bff`, cyan `#36e5ff`, background `#080914`) are defined in `style.css`.

---

## Known Limitations

- Progress is saved per browser and device, so it does not sync across different browsers or devices.
- "Next Day" is a manual demo button, not tied to real calendar dates.

## Future Improvements

- Let users create and delete their own quests
- Use real dates for daily resets and streaks
- Add more badges and a weekly progress chart
- Add sound effects and level-up animations

---

## Contributors

- Vanshika Gupta
- Daksh Kaushik
- Kushagra Garg
- Gauri Sharma
