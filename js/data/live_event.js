/* Live event card on Home (Frozen Yeti, Christmas 2026). Times come from the game, yeti_event_device.verse:
   YetiEventStartEpochs (the 4 runs, 20:00 UTC = 17:00 Brasilia), YetiEventLateStartSeconds (a server that opens late
   still runs it up to 40 min after the start) and YetiHourlyEggWindows (hourly Crystal Egg, Sat 21:00 -> Mon 08:00 UTC).
   The card shows from `showFrom` to the end of the last hourly-egg window, then disappears by itself. */
window.LIVE_EVENT = {
  id: "FrozenYeti2026",
  name: "FROZEN YETI",
  art: "images/events/frozen-yeti.jpg",
  skinIcon: "images/events/yeti-santa-skin.png",
  eggIcon: "images/events/crystal-egg.png",
  showFrom: "2026-12-12T00:00:00Z",
  runs: ["2026-12-19T20:00:00Z", "2026-12-20T20:00:00Z", "2026-12-26T20:00:00Z", "2026-12-27T20:00:00Z"],
  liveMinutes: 40,
  hourlyEggs: [["2026-12-19T21:00:00Z", "2026-12-21T08:00:00Z"], ["2026-12-26T21:00:00Z", "2026-12-28T08:00:00Z"]]
};
