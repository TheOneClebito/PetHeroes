// EVENTS — drives the banner. Easter2026 dates are HARDCODED in game_rules.verse:503-507 (UTC).
// Carnival / Double-Stats / timed events are configured in the UEFN editor and have NO dates in the
// game code — add them here (with real dates) as they're announced. The banner shows the currently
// active event, else the next upcoming one, else the most recent past one.
window.EVENTS = [
  {
    // game_rules.verse StartEventDateSeasonal / EndEventDateSeasonal (UTC) = Dec 1 12:00 -> Jan 18 18:00 Brasilia
    id: "Christmas2026", name: "Christmas Event", emoji: "🎄", type: "Seasonal", theme: "xmas",   // theme: the app turns Christmas while it runs
    start: "2026-12-01T15:00:00Z", end: "2027-01-18T21:00:00Z",
    note: "Christmas World + 4 new pets: Nutcracker (Meteor pity), Walrus (Tower floor 80), Stocking Mouse (Winter Pass) and Baby Yeti (100B Christmas egg)"
  },
  {
    id: "Halloween2026", name: "Halloween Event", emoji: "🎃", type: "Seasonal",
    start: "2026-10-01T21:00:00Z", end: "2026-11-15T21:00:00Z",
    note: "Halloween World + Book, Cauldron, Mimic and Coffin"
  },
  {
    id: "Capybara2026", name: "Capybara Event", emoji: "🐹", type: "Seasonal",
    start: "2026-07-02T00:00:00Z", end: "2026-07-16T23:59:59Z",
    banner: "images/events/capy-banner.png",
    note: "Get a Free Capybara and limited-time country skins!"
  },
  {
    id: "Easter2026", name: "Easter Event", emoji: "🥚", type: "Seasonal",
    start: "2026-03-29T01:00:00Z", end: "2026-04-30T22:00:00Z",
    note: "Seasonal areas + Easter currency & egg pets. Seasonal pets earn 5× currency."
  },
  // --- Add upcoming events below (copy this template, set real start/end) ---
  // Optional promo art: banner:"images/events/<file>.png" (1200×400) renders a full-width card.
  // { id:"Carnival2026", name:"Carnival", emoji:"🎭", type:"Live",
  //   start:"2026-00-00T00:00:00Z", end:"2026-00-00T00:00:00Z",
  //   note:"Carnival shop — collect pieces, redeem pet skins." },
];

// Always-available systems (shown as a strip when no dated event is active).
window.ALWAYS_ON = [
  { name: "Daily Reward",      emoji: "🎁", note: "7-day streak, resets once daily (10:00 UTC)." }
];
