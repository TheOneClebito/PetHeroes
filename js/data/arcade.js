/* Pet Arcade — companion reference data.
   Source of truth = the game's own files (Content/Arcade/*, Content/lab43_arcade_xmas_*,
   Knowledge/Projects/PetSimulatorClicker/Arcade-Meta.md). Player-facing prose is English, like the
   Tower perk/card data; every number or date carries a comment naming the Verse constant it mirrors,
   so a pre-launch retune is a one-file diff. Added 2026-11-19 for the Christmas build — this ships
   WITH the game update (the 2 new games are not playable before then). */
window.ARCADE = {

  /* The 5 games. In-game hub: page 1 Crush / Doku / Sort / Pack, page 2 Mix (PET ROYALE was retired
     2026-11-04 and replaced by Sort + Pack). Taglines marked "verbatim" are the game's own
     ArcLoc*Tagline strings; Sort/Pack have no one-line tagline in code, so those are house summaries
     of their tip lines (ArcLocSortTipRule, ArcLocPackTipLines/Cage). */
  games: [
    { name:"PET CRUSH", kind:"Match-3",
      tag:"Match 3 pets in a row to clear the board!",                    // ArcLocCrushTagline (verbatim)
      desc:"Endless levels grouped into chapters, with boosters (hammer, shuffle, +3 moves), star chests and a fresh daily level.",
      xmas:"Cookie Crush — 12 gingerbread levels for Arcade Tokens and the COOKIE CHEF title." },   // PNXmasArcadePage3v2Msg

    { name:"PET-DOKU", kind:"Logic",
      tag:"One pet in every row, column and color!",                      // ArcLocDokuTagline (verbatim)
      desc:"50 campaign puzzles across 5 sizes, a daily board with a solve-streak, and a 9×9 weekly boss. Hints and undo help you out.",
      xmas:"Advent Calendar — a new door to solve every day, Dec 1st to 24th." },   // PNXmasArcadePage3v2Msg

    { name:"PET MIX", kind:"Merge",
      tag:"Merge eggs into pets and fill the orders!",                    // ArcLocMixTagline (verbatim)
      desc:"Merge eggs up a chain to hatch pets and fill the delivery orders. Levels 1–8, mastery chests and a daily special order.",
      xmas:"Santa's Workshop — merge toys into a Sleigh for the elves, plus a daily Santa's Sleigh order, for Arcade Tokens." },

    { name:"PET SORT", kind:"Sort puzzle", new:true,
      tag:"Stack every pet onto its own tower!",                          // summary of ArcLocSortTipRule
      desc:"Move the top pet of a tower onto a matching pet or an empty tower, until each tower holds one kind. Towels, keys and ice add twists; +1 TOWER and UNDO bail you out, and a PERFECT clear uses the fewest moves. 300 levels, Daily, Weekly, Endless and 11 stamps.",   // PNXmasArcadePage1v2Msg
      xmas:"Santa's Sleigh — 24 boards; every first clear pays Arcade Tokens + bonus Pass EXP." },

    { name:"PET PACK", kind:"Block puzzle", new:true,
      tag:"Drop pieces, clear lines, free the caged pets!",               // summary of ArcLocPackTipLines/Cage
      desc:"Place falling pieces to fill rows and columns; clearing a line frees caged pets and builds combos. Goals rotate: free pets, clear lines, hit a score, break ice and crates. Rescue levels, Endless, Daily, Weekly and handy tools.",
      xmas:"PRESENTS — 24 Christmas levels that pay Arcade Tokens." }   // PNXmasArcadePage2v2Msg
  ],

  /* The hook: Gold with no clicking (Arcade-Meta.md §0; arcade_store.SettleRound — active seconds by
     current area, per-round 3× guard, no daily cap). */
  gold: [
    "Your pets keep farming while you play — a finished round pays Gold at your current area's rate.",
    "Only finished rounds pay. Leave a round early and you get nothing; replaying a cleared board pays half.",
    "No daily cap — a per-round 3× guard keeps it fair. The arcade unlocks after your first area.",
    "Playing inside Christmas World pays Presents (the event currency) instead of Gold."   // PNXmasArcadePage5Msg
  ],

  /* Arcade Level & EXP (Arcade-Meta.md §5.1; ArcLocArcadeLevel). EXP per round = 0.2 × paid seconds. */
  level: [
    "Every finished round gives Arcade EXP as well as Gold (about a fifth of the round's paid seconds).",
    "Arcade Level is permanent — it never resets, and a new title unlocks every 10 levels."
  ],

  /* Free Winter Arcade Pass (arcade_christmas.verse + arcade_services_pet_heroes.verse pass table). */
  pass: {
    window:"Dec 1 – Jan 18",    // ArcadeXmasOpenDay 1 .. ArcadeXmasLengthDays 49
    grace:7,                    // ArcadeXmasClaimGraceDays
    tiers:50, perTier:800,      // 50 × 800 EXP, fed by every game
    note:"Free · fed by EXP from every game · claim up to 7 days after it ends.",
    pets: [                     // ArcadeXmasPassMouseTier=50 (the Baby Yeti left the pass 2026-11-26: 100B Christmas egg)
      { t:50, name:"Stocking Mouse" }
    ],
    skins: [                    // ArcadePassSkinPetIDs, tiers 10/20/30/40
      { t:10, name:"Fish Flopper (Christmas)" },
      { t:20, name:"Ninja (Ginger)" },
      { t:30, name:"Walrus (Arctic)" },
      { t:40, name:"Nutcracker (Ginger)" }
    ],
    extras:"Tier 25 gives 25 Arcade Tokens. Plus more Arcade Tokens, Crush boosters, Mix energy, Pack tools, card frames, board themes and the WINTER LEGEND title (tier 49). Past tier 50: a Magic chest every 1,500 EXP."
  },

  /* Arcade Tokens + pet shop (arcade_christmas.verse 150–174; lab43_arcade_xmas_shop.verse).
     Prices = ArcadeXmasShopPrices (highest first), as shipped 2026-11-27. */
  tokens: {
    intro:"An arcade-only currency — you can only earn it by playing arcade games during Christmas, never by farming the normal areas.",
    earn:"You collect a little each minute you play, plus Winter Pass tiers and bigger chunks from the Christmas modes: Cookie Crush, Santa's Sleigh (Sort), Presents (Pack) and Santa's Workshop (Mix).",
    shopIntro:"Spend them in the arcade pet shop on EXTRA copies of Christmas pets you already own — the first copy comes from its normal source (Baby Yeti: 100B Christmas egg; Stocking Mouse: Winter Pass; Elf: Daily Reward day 7). Same idea as the Tower token shop.",
    shop: [                     // ArcadeXmasShopPets 7,5,4,6,9,8,10,11 / ArcadeXmasShopPrices
      { name:"Elf",            price:115 },
      { name:"Baby Yeti",      price:100 },
      { name:"Stocking Mouse", price:100 },
      { name:"Professor Tree", price:100 },
      { name:"Reindeer",       price:85 },
      { name:"Polar Bear",     price:80 },
      { name:"Snowman",        price:70 },
      { name:"Santa Pig",      price:20 }
    ]
  },

  /* 3 daily arcade quests (Arcade-Meta.md §5.2; ArcLocDailyQuests). */
  quests: [
    "Easy — play 3 rounds of any game.",
    "Medium — a goal in one game (clear Crush levels, solve Doku, deliver Mix orders…).",
    "Hard — a tougher goal in another game.",
    "Three a day, the same for everyone, reset daily — they pay Arcade EXP and arcade items."
  ]
};
