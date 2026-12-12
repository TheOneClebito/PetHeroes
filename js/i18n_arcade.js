/* Arcade section UI labels, merged into every locale AFTER translations.js has created them
   (loaded after translations.js in index.html, so I18N.strings.pt/es/fr/de/ja already exist).
   Only short chrome is translated — the game prose lives in js/data/arcade.js in English, like the
   Tower perk/card data. Added 2026-11-19. */
Object.assign(I18N.strings.en, {
  nav_arcade:"Arcade",
  arc_intro:"Five mini-games you play from the arcade machine in-game — and your pets keep earning Gold while you play, no clicking.",
  arc_sec_gold:"Gold while you play",
  arc_sec_games:"The games",
  arc_sec_pass:"Winter Arcade Pass",
  arc_sec_tokens:"Arcade Tokens & pet shop",
  arc_sec_level:"Arcade Level",
  arc_sec_quests:"Daily quests",
  arc_new:"NEW"
});
Object.assign(I18N.strings.pt, {
  nav_arcade:"Arcade",
  arc_intro:"Cinco minigames que você joga na máquina de arcade do jogo — e seus pets continuam farmando Gold enquanto você joga, sem clicar.",
  arc_sec_gold:"Gold enquanto você joga",
  arc_sec_games:"Os jogos",
  arc_sec_pass:"Passe de Inverno do Arcade",
  arc_sec_tokens:"Fichas do Arcade e loja de pets",
  arc_sec_level:"Nível do Arcade",
  arc_sec_quests:"Missões diárias",
  arc_new:"NOVO"
});
Object.assign(I18N.strings.es, {
  nav_arcade:"Arcade",
  arc_intro:"Cinco minijuegos en la máquina de arcade del juego — y tus mascotas siguen ganando Oro mientras juegas, sin hacer clic.",
  arc_sec_gold:"Oro mientras juegas",
  arc_sec_games:"Los juegos",
  arc_sec_pass:"Pase de Invierno del Arcade",
  arc_sec_tokens:"Fichas del Arcade y tienda de mascotas",
  arc_sec_level:"Nivel del Arcade",
  arc_sec_quests:"Misiones diarias",
  arc_new:"NUEVO"
});
Object.assign(I18N.strings.fr, {
  nav_arcade:"Arcade",
  arc_intro:"Cinq mini-jeux à jouer sur la borne d'arcade du jeu — et tes pets continuent de gagner de l'Or pendant que tu joues, sans cliquer.",
  arc_sec_gold:"De l'Or en jouant",
  arc_sec_games:"Les jeux",
  arc_sec_pass:"Pass Hiver de l'Arcade",
  arc_sec_tokens:"Jetons d'Arcade et boutique de pets",
  arc_sec_level:"Niveau d'Arcade",
  arc_sec_quests:"Quêtes quotidiennes",
  arc_new:"NOUVEAU"
});
Object.assign(I18N.strings.de, {
  nav_arcade:"Arcade",
  arc_intro:"Fünf Minispiele am Arcade-Automaten im Spiel — und deine Pets verdienen weiter Gold, während du spielst, ganz ohne Klicken.",
  arc_sec_gold:"Gold beim Spielen",
  arc_sec_games:"Die Spiele",
  arc_sec_pass:"Winter-Arcade-Pass",
  arc_sec_tokens:"Arcade-Marken & Pet-Shop",
  arc_sec_level:"Arcade-Level",
  arc_sec_quests:"Tägliche Aufgaben",
  arc_new:"NEU"
});
Object.assign(I18N.strings.ja, {
  nav_arcade:"アーケード",
  arc_intro:"ゲーム内のアーケード機で遊べる5つのミニゲーム。遊んでいる間もペットがクリックなしでゴールドを稼ぎ続けます。",
  arc_sec_gold:"遊びながらゴールド",
  arc_sec_games:"ゲーム一覧",
  arc_sec_pass:"ウィンター・アーケードパス",
  arc_sec_tokens:"アーケードトークンとペットショップ",
  arc_sec_level:"アーケードレベル",
  arc_sec_quests:"デイリークエスト",
  arc_new:"NEW"
});

/* Live event card (Frozen Yeti, 2026-12-12): labels only; the event name stays "FROZEN YETI" in every language. */
Object.assign(I18N.strings.en, {
  ye_badge:"LIVE EVENT", ye_next:"Next run starts in", ye_live:"🔴 LIVE NOW! Jump into Pet Heroes",
  ye_done:"That's all for this year. Thanks for playing!",
  ye_skin:"Exclusive Santa Baby Yeti skin",
  ye_skin_sub:"Join a run to get it. No Baby Yeti yet? You get the pet too. Already have the skin? You get Presents instead.",
  ye_egg:"Crystal Egg at the end", ye_egg_sub:"A random Crystal pet from the areas you have unlocked.",
  ye_hourly:"Hourly Crystal Egg in the lobby", ye_hourly_sub:"Event weekends: {from} → {to}",
  ye_hourly_next:"Next egg in {t}. Open it within 2 minutes!", ye_hourly_over:"Over for this weekend.",
  ye_tz:"Times shown in your time zone."
});
Object.assign(I18N.strings.pt, {
  ye_badge:"EVENTO AO VIVO", ye_next:"A próxima rodada começa em", ye_live:"🔴 AO VIVO AGORA! Entre no Pet Heroes",
  ye_done:"Acabou por este ano. Valeu por jogar!",
  ye_skin:"Skin exclusiva Santa do Baby Yeti",
  ye_skin_sub:"Participe de uma rodada para ganhar. Ainda não tem o Baby Yeti? Ganha o pet também. Já tem a skin? Ganha Presentes no lugar.",
  ye_egg:"Ovo de Cristal no final", ye_egg_sub:"Um pet Crystal aleatório das áreas que você já liberou.",
  ye_hourly:"Ovo de Cristal de hora em hora no lobby", ye_hourly_sub:"Fins de semana do evento: {from} → {to}",
  ye_hourly_next:"Próximo ovo em {t}. Abra em até 2 minutos!", ye_hourly_over:"Acabou neste fim de semana.",
  ye_tz:"Horários no seu fuso."
});
Object.assign(I18N.strings.es, {
  ye_badge:"EVENTO EN VIVO", ye_next:"La próxima ronda empieza en", ye_live:"🔴 ¡EN VIVO AHORA! Entra a Pet Heroes",
  ye_done:"¡Eso es todo este año! Gracias por jugar.",
  ye_skin:"Skin exclusiva Santa del Baby Yeti",
  ye_skin_sub:"Participa en una ronda para conseguirla. ¿Aún no tienes el Baby Yeti? También te llevas la mascota. ¿Ya tienes la skin? Recibes Regalos en su lugar.",
  ye_egg:"Huevo de Cristal al final", ye_egg_sub:"Una mascota Crystal al azar de las áreas que desbloqueaste.",
  ye_hourly:"Huevo de Cristal cada hora en el lobby", ye_hourly_sub:"Fines de semana del evento: {from} → {to}",
  ye_hourly_next:"Próximo huevo en {t}. ¡Ábrelo en menos de 2 minutos!", ye_hourly_over:"Terminó este fin de semana.",
  ye_tz:"Horarios en tu zona horaria."
});
Object.assign(I18N.strings.fr, {
  ye_badge:"ÉVÉNEMENT EN DIRECT", ye_next:"La prochaine manche commence dans", ye_live:"🔴 EN DIRECT ! Rejoins Pet Heroes",
  ye_done:"C'est fini pour cette année, merci d'avoir joué !",
  ye_skin:"Skin Santa exclusif du Baby Yeti",
  ye_skin_sub:"Participe à une manche pour l'obtenir. Pas encore de Baby Yeti ? Tu reçois aussi le familier. Tu as déjà le skin ? Tu reçois des Cadeaux à la place.",
  ye_egg:"Œuf de Cristal à la fin", ye_egg_sub:"Un familier Crystal au hasard des zones que tu as débloquées.",
  ye_hourly:"Œuf de Cristal toutes les heures dans le lobby", ye_hourly_sub:"Week-ends de l'événement : {from} → {to}",
  ye_hourly_next:"Prochain œuf dans {t}. Ouvre-le en moins de 2 minutes !", ye_hourly_over:"Terminé pour ce week-end.",
  ye_tz:"Horaires dans ton fuseau horaire."
});
Object.assign(I18N.strings.de, {
  ye_badge:"LIVE-EVENT", ye_next:"Die nächste Runde startet in", ye_live:"🔴 JETZT LIVE! Komm zu Pet Heroes",
  ye_done:"Das war's für dieses Jahr. Danke fürs Spielen!",
  ye_skin:"Exklusiver Santa-Skin für den Baby Yeti",
  ye_skin_sub:"Mach bei einer Runde mit, um ihn zu bekommen. Noch kein Baby Yeti? Dann bekommst du auch das Haustier. Skin schon da? Dann gibt es Geschenke.",
  ye_egg:"Kristall-Ei am Ende", ye_egg_sub:"Ein zufälliges Crystal-Haustier aus deinen freigeschalteten Gebieten.",
  ye_hourly:"Stündliches Kristall-Ei in der Lobby", ye_hourly_sub:"Event-Wochenenden: {from} → {to}",
  ye_hourly_next:"Nächstes Ei in {t}. Öffne es innerhalb von 2 Minuten!", ye_hourly_over:"Für dieses Wochenende vorbei.",
  ye_tz:"Zeiten in deiner Zeitzone."
});
Object.assign(I18N.strings.ja, {
  ye_badge:"ライブイベント", ye_next:"次のラウンド開始まで", ye_live:"🔴 開催中！Pet Heroesに参加しよう",
  ye_done:"今年はこれで終了！遊んでくれてありがとう",
  ye_skin:"ベビーイエティの限定サンタスキン",
  ye_skin_sub:"ラウンドに参加するともらえます。ベビーイエティを持っていない人はペットももらえます。スキンを持っている人はプレゼントがもらえます。",
  ye_egg:"最後にクリスタルエッグ", ye_egg_sub:"解放したエリアからランダムなクリスタルペット",
  ye_hourly:"ロビーに毎時クリスタルエッグ", ye_hourly_sub:"イベントの週末：{from} → {to}",
  ye_hourly_next:"次のエッグまで {t}（2分以内に開けてね！）", ye_hourly_over:"この週末は終了しました",
  ye_tz:"時間はあなたのタイムゾーンで表示"
});
