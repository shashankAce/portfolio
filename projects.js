/*
  YOUR GAMES LIVE HERE. Each one is a folder: games/<slug>/index.html, with a picture images/<slug>.webp (960 x 540).

  To add a game: put its build in games/<slug>/, its picture in images/, then copy one block and edit it.
  tags      the filter buttons use them: "3D", "Racing", "Arcade", "Simulation", "Puzzle"
  controls  one line shown under the game on its play page
  portrait  true for a game made for an upright phone
  featured  true makes the card wide
*/
window.PROJECTS = [
  {
    slug: "paper-fox",
    title: "Paper Fox",
    category: "arcade",
    description: "Side scroller in a folded-paper forest. Outrun a rolling paper ball and bring the fox home. Every model is drawn by code.",
    tags: ["3D", "Arcade", "Side scroller"],
    controls: "Use the on-screen buttons, or the arrow keys and Space, to run and jump.",
    featured: true
  },
  {
    slug: "diner-rush",
    title: "Diner Rush",
    category: "simulation",
    description: "Run a small diner. The cook makes each dish and the waiter carries it over before the guest gives up and leaves.",
    tags: ["3D", "Simulation", "Time management"],
    controls: "Tap or click the orders and guests.",
    featured: true
  },
  {
    slug: "crowd-rush",
    title: "Crowd Rush",
    category: "arcade",
    description: "Slide a running crowd through the better gates (+5, x2) and bring enough runners to beat the giant at the end.",
    tags: ["3D", "Arcade", "Hyper-casual"],
    controls: "Drag left and right to steer the crowd.",
    featured: true
  },
  {
    slug: "juice-farm",
    title: "Juice Farm",
    category: "simulation",
    description: "Harvest crops, turn them into juice, sell it, and use the money to open more juice stands.",
    tags: ["3D", "Simulation", "Farming"],
    controls: "Drag to walk the farmer around.",
    featured: true
  },
  {
    slug: "car-racing",
    title: "Highway Racer",
    category: "racing",
    description: "Endless drive through traffic. Cut past cars for bonus points and keep going before the fuel runs out.",
    tags: ["3D", "Racing", "Endless"],
    controls: "Arrow keys or WASD to steer, speed up and brake. On a phone, use the on-screen controls.",
    portrait: true
  },
  {
    slug: "wordo",
    title: "Wordo",
    category: "puzzle",
    description: "Guess the hidden five-letter word in six tries. The colour of each letter shows how close you are.",
    tags: ["2D", "Puzzle", "Cocos Creator"],
    controls: "Enter a five-letter word with the on-screen keyboard, then press Enter."
  },
  {
    slug: "mug-toss",
    title: "Mug Toss",
    category: "arcade",
    description: "Physics throwing game in a coffee shop: land four of five mugs in the bin.",
    tags: ["3D", "Arcade", "Physics"],
    controls: "Swipe up from the mug to toss it.",
    credit: "Coffee shop model by Rvstu (CGTrader)",
    portrait: true
  }
];
