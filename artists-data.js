// ArtSiren Artist Database — Chrome Extension
// Total: 300 verified artists
// Last updated: 2026-10-05

const artistsData = [
  {
    stance: 'boycott',
    name: "Roger Waters",
    level: "CRITICAL",
    statement: "Pink Floyd co-founder and longest-standing BDS advocate in rock music; has called on fellow musicians to join the cultural boycott since 2006; dropped by publisher BMG in 2024 over pro-boycott statements; performed concerts featuring imagery comparing regional actions to Nazi Germany",

    sources: `<a href="https://www.rollingstone.com/music/music-news/roger-waters-pink-floyd-bmg-israel-comments-1234957036/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/roger-waters-responds-to-nick-cave-criticising-his-bds-stance-its-not-complicated-nick-3789564">NME</a> | <a href="https://www.bdsmovement.net/news/roger-waters-and-bds-moral-courage-and-unwavering-commitment-human-rights">BDS Movement</a>`
  },
  {
    stance: 'boycott',
    name: "Patti Smith",
    level: "CRITICAL",
    statement: "Supports cultural boycott, declined to perform in the region",

    sources: `<a href="https://www.nme.com/news/music/julian-casablancas-rage-against-the-machine-and-patti-smith-among-600-artists-calling-for-palestinian-rights-2950132">NME</a> | <a href="https://www.timesofisrael.com/patti-smith-julian-casablancas-among-600-musicians-to-urge-boycott-of-israel/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Elvis Costello",
    level: "CRITICAL",
    statement: "Cancelled his June 2010 Tel Aviv and Caesarea concerts explicitly citing the region's military actions against Palestinians; published a statement saying he could not 'in good conscience' appear in the region, becoming one of the first major artists to cancel for political reasons",

    sources: `<a href="https://www.nme.com/news/music/elvis-costello-9-1297950">NME</a> | <a href="https://www.haaretz.com/israel-news/culture/elvis-costello-joins-israel-boycott-canceling-june-shows-1.290936">Haaretz</a>`
  },
  {
    stance: 'boycott',
    name: "Tom Morello",
    level: "CRITICAL",
    statement: "Rage Against the Machine guitarist who signed the 2021 open letter with 600+ musicians explicitly calling on artists to join the cultural boycott; stated there is 'no room for Anti-Semitism' while condemning 'horrific war crimes in Gaza'",

    sources: `<a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.haaretz.com/us-news/2021-05-28/ty-article/.premium/patti-smith-run-the-jewels-among-over-600-artists-calling-to-boycott-israel/0000017f-db96-df9c-a17f-ff9ea4580000">Haaretz</a> | <a href="https://consequence.net/2021/05/rage-against-the-machine-solidarity-palestinians/">Consequence</a> | <a href="https://www.nme.com/news/music/tom-morello-says-theres-no-room-for-anti-semitism-when-criticising-horrific-war-crimes-in-gaza-3537940">NME</a>`
  },
  {
    stance: 'boycott',
    name: "The Roots",
    level: "CRITICAL",
    statement: "Signed cultural boycott pledges",

    sources: `<a href="https://edition.cnn.com/2021/05/27/entertainment/musicians-support-palestinians-letter-israel">CNN</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Lauryn Hill",
    level: "CRITICAL",
    statement: "Cancelled her May 2015 Tel Aviv concert, stating she could not perform only in the region without also playing Ramallah; appeared in the 'When I See Them I See Us' BDS solidarity video alongside BDS co-founder Omar Barghouti holding a 'Free Political Prisoners' sign",

    sources: `<a href="https://www.timesofisrael.com/lauryn-hill-cancels-israel-show/">Times of Israel</a> | <a href="https://www.haaretz.com/2015-05-05/ty-article/lauryn-hill-cancels-israel-concert-citing-inablity-to-perform-in-ramallah-as-well/0000017f-db88-d856-a37f-ffc8a9cb0000">Haaretz</a> | <a href="https://www.rollingstone.com/music/music-news/lauryn-hill-cancels-israel-show-amid-controversy-240622/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lauryn-hill-5-1207215">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Peter Gabriel",
    level: "CRITICAL",
    statement: "Signed the April 2026 No Music for Genocide open letter calling on artists and fans to boycott Eurovision unless the region is excluded, and the January 2018 open letter backing Lorde's decision to cancel her Tel Aviv concert.",

    sources: `<a href="https://www.timesofisrael.com/peter-gabriel-pro-gaza-not-anti-israel/">Times of Israel</a> | <a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a> | <a href="https://www.rollingstone.com/music/news/roger-waters-peter-gabriel-sign-letter-in-support-of-lorde-w515093">Rolling Stone</a>`
  },
  {
    stance: 'boycott',
    name: "Björk",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge in 2025 and geo-blocked her entire catalogue from regional streaming services; one of the most high-profile artists to join the streaming boycott",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.timesofisrael.com/singer-bjork-appears-to-yank-her-streaming-songs-from-israel/">Times of Israel</a> | <a href="https://www.haaretz.com/israel-news/2025-09-21/ty-article/.premium/bjork-pulls-her-music-from-israeli-streaming-services-amid-gaza-war-boycott-campaign/00000199-6d25-daea-adff-7fe7e9110000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Lorde",
    level: "CRITICAL",
    statement: "Cancelled her 2018 Tel Aviv concert after receiving an open letter from New Zealand activists; signed No Music for Genocide pledge in 2025 and geo-blocked her music from regional streaming platforms; shouted 'Free Palestine' on stage at Madison Square Garden",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Massive Attack",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge and geo-blocked music from regional streaming; among the first wave of artists to join the campaign in September 2025; co-founders Robert Del Naja and Grant Marshall have been vocal about Palestinian rights",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Brian Eno",
    level: "CRITICAL",
    statement: "Organised the 'Together for Palestine' benefit concert at Wembley Arena; co-authored an open letter calling the region's military campaign 'a well-planned genocide'; signed No Music for Genocide pledge; has written extensively calling for sanctions against the region",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Fontaines D.C.",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge (November 2024), geo-blocked their catalogue from regional streaming services and requested removal from Spotify the region; Irish post-punk band known for politically conscious lyrics and Mercury Prize-nominated albums",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Japanese Breakfast",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; project of Korean-American musician Michelle Zauner, who also wrote the acclaimed grief memoir 'Crying in H Mart'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Paramore",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Tennessee pop-punk band fronted by Hayley Williams, who also signed independently; both band and frontwoman appear in this database",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Hayley Williams",
    level: "CRITICAL",
    statement: "Paramore frontwoman who signed the No Music for Genocide pledge and geo-blocked music from the region both as a solo artist and as part of Paramore; also known for her solo project Petals for Armor and her outspoken advocacy on social justice issues",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Rina Sawayama",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; British-Japanese pop artist known for her 2020 debut album 'SAWAYAMA' and a role in the John Wick franchise",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "AURORA",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Norwegian folk-pop artist known for ethereal music and as the voice behind the viral hit 'Runaway'; one of the most-streamed Scandinavian artists to join the boycott",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "King Krule",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; South London musician Archy Marshall known for mixing post-punk, jazz and hip-hop on acclaimed albums including 'The OOZ'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "IDLES",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Bristol post-punk band known for politically charged albums including 'Joy as an Act of Resistance'; among the leading UK guitar bands to join the streaming boycott",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Hot Chip",
    level: "CRITICAL",
    statement: "Signed the April 2026 No Music for Genocide open letter calling on fans, broadcasters and performers to boycott Eurovision 2026 unless the region was excluded.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Kneecap",
    level: "CRITICAL",
    statement: "Irish-language rap trio who joined the No Music for Genocide campaign in September 2025, geo-blocking their music from streaming services in the region; have repeatedly called the region's war in Gaza a genocide.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.billboard.com/music/music-news/faye-webster-kneecap-remove-music-israel-1236070064/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Wednesday",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; North Carolina indie rock band known for hazy, distorted guitar work on critically acclaimed albums including 'Rat Saw God'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Mannequin Pussy",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Philadelphia punk band known for visceral live performances and albums including 'Patience' and 'I Got Heaven'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "BADBADNOTGOOD",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Canadian jazz-influenced instrumental trio known for collaborations with Ghostface Killah and acclaimed albums combining jazz and hip-hop",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Young Fathers",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Mercury Prize-winning Scottish group known for genre-defying music combining hip-hop, gospel and avant-garde pop",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Amyl and the Sniffers",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Australian punk band from Melbourne known for ferocious live shows and singer Amy Taylor's confrontational stage presence",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Soccer Mommy",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Nashville indie rock artist Sophie Allison known for confessional songwriting on acclaimed albums including 'Sometimes, Forever'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Kelela",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Ethiopian-American R&B artist known for experimental albums 'Cut 4 Me' and 'Raven'; has been vocal about social justice issues",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Caribou",
    level: "CRITICAL",
    statement: "Dan Snaith's project Caribou joined the No Music for Genocide campaign in September 2025, geo-blocking its music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://exclaim.ca/music/article/fontaines-d-c-japanese-breakfast-massive-attack-back-no-music-for-genocide-to-geo-block-israel">Exclaim!</a> | <a href="https://consequence.net/2025/10/lorde-idles-no-music-for-genocide-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Primal Scream",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Glasgow rock band known for the landmark album 'Screamadelica'; frontman Bobby Gillespie has been one of Scotland's most outspoken pro-Palestine musicians",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Faye Webster",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Atlanta indie pop artist known for her lush, dreamy production style on albums including 'I Know I'm Funny haha'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Arca",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Venezuelan-born experimental electronic producer known for avant-garde work and collaborations with Bjork, Kanye West, and FKA Twigs",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "MIKE",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; New York rapper and producer known for introspective lo-fi rap albums and collaborative work in the New York underground hip-hop scene",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Erika de Casier",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Danish-Portuguese R&B producer known for her acclaimed albums '99' and 'Sensational', blending smooth R&B with experimental production",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "MJ Lenderman",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region; North Carolina indie rocker and Wednesday guitarist known for his acclaimed solo debut 'Boat Songs' and his wry, narrative songwriting style",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Julia Jacklin",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked their catalogue from regional streaming services",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Lucy Dacus",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Virginia indie rock artist and member of supergroup boygenius (with Phoebe Bridgers and Julien Baker); known for socially conscious songwriting",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Fever Ray",
    level: "CRITICAL",
    statement: "Signed the January 2024 open letter of more than 1,000 Swedish musicians, published in Aftonbladet, demanding that the region be excluded from Eurovision 2024.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://stereogum.com/2249679/robyn-fever-ray-viagra-boys-a-thousand-more-swedish-artists-call-for-israels-exclusion-from-eurovision-2024/news">Stereogum</a> | <a href="https://www.ynetnews.com/culture/article/s1lztc85p">Ynet</a> | <a href="https://direct.djmag.com/news/robyn-dj-seinfeld-fever-ray-more-swedish-artists-call-israel-ban-eurovision-2024">DJ Mag</a>`
  },
  {
    stance: 'boycott',
    name: "The Knife",
    level: "CRITICAL",
    statement: "Called in 2018 for a boycott of the 2019 Eurovision Song Contest if it was held in the region; member Olof Dreijer also signed the 2024 letter of Swedish artists demanding the region's exclusion from Eurovision.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.nme.com/news/music/leading-artists-europe-beyond-call-boycott-eurovision-hosted-israel-2375407">NME</a> | <a href="https://stereogum.com/2249679/robyn-fever-ray-viagra-boys-a-thousand-more-swedish-artists-call-for-israels-exclusion-from-eurovision-2024/news">Stereogum</a>`
  },
  {
    stance: 'boycott',
    name: "Blood Orange",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in October 2025, geo-blocking his music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.hotpress.com/music/lorde-clairo-wolf-alice-and-more-join-no-music-for-genocide-streaming-boycott-23112727">Hot Press</a>`
  },
  {
    stance: 'boycott',
    name: "Blonde Redhead",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked their catalogue from regional streaming services",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Clairo",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; American indie pop artist Claire Cottrill known for her bedroom-pop origins and acclaimed albums including 'Sling'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Denzel Curry",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in November 2025, geo-blocking his music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.billboard.com/music/music-news/denzel-curry-mbv-join-no-music-for-genocide-israel-boycott-1236122537/">Billboard</a> | <a href="https://www.nme.com/news/music/my-bloody-valentine-denzel-curry-and-more-join-no-music-for-genocide-campaign-3912505">NME</a> | <a href="https://consequence.net/2025/11/my-bloody-valentine-no-music-for-genocide-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Destroy Boys",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in October 2025, geo-blocking their music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.hotpress.com/music/lorde-clairo-wolf-alice-and-more-join-no-music-for-genocide-streaming-boycott-23112727">Hot Press</a>`
  },
  {
    stance: 'boycott',
    name: "Eartheater",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; New York experimental musician Alexandra Drewchin known for combining operatic vocals with avant-garde electronic production",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Jane Remover",
    level: "CRITICAL",
    statement: "Refused to play Phoenix's M3F Fest unless organisers dropped regional band Temper City over the band's ties to the IDF, and was removed from the lineup.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.nme.com/news/music/jane-remover-refuses-to-play-m3f-fest-over-idf-band-temper-city-3967336">NME</a> | <a href="https://stereogum.com/2510555/jane-remover-drops-off-m3f-fest-over-idf-band-temper-city/news">Stereogum</a>`
  },
  {
    stance: 'boycott',
    name: "The Blessed Madonna",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in October 2025, geo-blocking her music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.hotpress.com/music/lorde-clairo-wolf-alice-and-more-join-no-music-for-genocide-streaming-boycott-23112727">Hot Press</a>`
  },
  {
    stance: 'boycott',
    name: "Hania Rani",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked their catalogue from regional streaming services",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Kelsey Lu",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; American avant-garde musician known for blending classical cello with experimental pop and soul; trained at the Peabody Conservatory",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "L'Rain",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked their catalogue from regional streaming services",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Lambrini Girls",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in October 2025, geo-blocking their music from streaming services in the region; earlier withdrew from The Great Escape 2024 over its Barclays sponsorship in solidarity with Palestine.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.hotpress.com/music/lorde-clairo-wolf-alice-and-more-join-no-music-for-genocide-streaming-boycott-23112727">Hot Press</a> | <a href="https://www.nme.com/news/music/dozens-more-artists-join-great-escape-2024-boycott-as-half-the-line-up-demands-festival-drop-barclays-sponsor-in-solidarity-with-palestine-3619074">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Liv.e",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Dallas-born artist and producer known for blending neo-soul, jazz and experimental R&B on her acclaimed debut 'Grew Up Here'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "MARINA",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Welsh-Greek pop artist Marina Diamandis known for theatrical pop and albums including 'Electra Heart' and 'Ancient Dreams in a Modern Land'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Maryam Saleh",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Egyptian avant-garde singer and actress known for politically charged music and long-standing collaborations with Maurice Louca",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Maurice Louca",
    level: "CRITICAL",
    statement: "Egyptian composer named among the Arab artists who joined the No Music for Genocide campaign in 2025, geo-blocking music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://scenenoise.com/News/16-Arab-Artists-Labels-Join-Geo-Block-Boycott-of-Israeli-Streaming">SceneNoise</a>`
  },
  {
    stance: 'boycott',
    name: "Mogwai",
    level: "CRITICAL",
    statement: "Signed the April 2026 No Music for Genocide open letter calling on fans, broadcasters and performers to boycott Eurovision 2026 unless the region was excluded.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a>`
  },
  {
    stance: 'boycott',
    name: "MØ",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Danish pop artist Karen Marie Ørsted known for the massive hit 'Final Song' and her collaboration with Major Lazer on 'Lean On'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Nicolás Jaar",
    level: "CRITICAL",
    statement: "Signed the May 2021 #MusiciansForPalestine open letter, in which more than 600 artists pledged to refuse to perform at regional cultural institutions.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://thefader.com/2021/05/27/musicians-for-palestine-open-letter">The Fader</a> | <a href="https://www.dazeddigital.com/music/article/52955/1/patti-smith-noname-and-more-join-musicians-showing-support-for-palestine">Dazed</a> | <a href="https://ra.co/news/75425">Resident Advisor</a>`
  },
  {
    stance: 'boycott',
    name: "Nourished by Time",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign at its launch in September 2025, geo-blocking his music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.thefader.com/2025/09/18/artists-labels-pull-music-from-streaming-in-israel">The Fader</a> | <a href="https://ra.co/news/83615">Resident Advisor</a>`
  },
  {
    stance: 'boycott',
    name: "Oklou",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; French electronic producer Marylou Mayniel known for blending clubbing music with dreamy pop aesthetics",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Smerz",
    level: "CRITICAL",
    statement: "Signed the April 2026 No Music for Genocide open letter calling on fans, broadcasters and performers to boycott Eurovision 2026 unless the region was excluded.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Yaeji",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Korean-American DJ and producer known for bilingual Korean-English rapping and underground electronic music",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Yeule",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Singapore-born London-based artist known for fragile, experimental ambient pop exploring digital identity and vulnerability",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Ana Tijoux",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; French-Chilean hip-hop artist known for her politically charged music and solidarity with Indigenous and Palestinian struggles",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Julia Holter",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; Los Angeles composer and musician known for complex, layered art-pop albums including 'Loud City Song' and 'Aviary'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Loraine James",
    level: "CRITICAL",
    statement: "Among the early backers of the No Music for Genocide campaign in September 2025, geo-blocking her music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.treblezine.com/?p=104588">Treble</a> | <a href="https://djmag.com/news/massive-attack-kneecap-arca-more-join-israel-streaming-boycott">DJ Mag</a>`
  },
  {
    stance: 'boycott',
    name: "Model/Actriz",
    level: "CRITICAL",
    statement: "Among the early signatories of the No Music for Genocide campaign in September 2025, geo-blocking their music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.treblezine.com/?p=104588">Treble</a>`
  },
  {
    stance: 'boycott',
    name: "Saul Williams",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; American poet, rapper and actor known for genre-defying albums; has been a vocal advocate for civil rights and Palestinian rights throughout his career",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://en.wikipedia.org/wiki/No_Music_For_Genocide">Wikipedia - No Music for Genocide</a> | <a href="https://www.haaretz.com/israel-news/2025-09-18/ty-article/.premium/more-than-400-artists-sign-petition-to-remove-their-songs-from-platforms-in-israel/00000199-5df9-d45d-a3bf-fffbc0690000">Haaretz</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/no-music-for-genocide-boycott-1235429433/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a>`
  },
  {
    stance: 'boycott',
    name: "Four Tet",
    level: "CRITICAL",
    statement: "Joined #DJsForPalestine the cultural boycott in 2018; supports Palestinian rights",

    sources: `<a href="https://www.nme.com/news/music/four-tet-caribou-djs-for-palestine-2378356">NME</a> | <a href="https://www.haaretz.com/israel-news/prominent-djs-back-israel-boycott-over-brutal-oppression-of-the-palestinian-people-1.6469507">Haaretz</a> | <a href="https://mixmag.net/read/four-tet-caribou-and-the-black-madonna-show-support-for-djsforpalestine-news">Mixmag</a>`
  },
  {
    stance: 'boycott',
    name: "Olivia Colman",
    level: "LOW",
    statement: "Oscar-winning British actress (The Favourite) who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid; one of the most prominent names on the pledge.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.nme.com/news/olivia-colman-tilda-swinton-join-4000-film-workers-pledging-not-to-work-with-israeli-film-groups-implicated-in-genocide-and-apartheid-against-the-palestinian-people-3891900">NME</a> | <a href="https://www.cbc.ca/lite/story/1.7628385">CBC</a>`
  },
  {
    stance: 'boycott',
    name: "Javier Bardem",
    level: "HIGH",
    statement: "Co-signed a 2014 open letter with Penélope Cruz calling the region's military offensive in Gaza 'genocide'; explicitly criticized regional 'state terrorism'; after the backlash he clarified that he was critical of the military response but had great respect for the people of Israel. Also signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions it calls complicit in genocide.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Mark Ruffalo",
    level: "HIGH",
    statement: "Has explicitly called the region an apartheid state; signed open letters; used his significant social media platform to call for accountability for regional engagementi military actions in Gaza; faced industry backlash for his statements. Also signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions it calls complicit in genocide.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Steve Coogan",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott. Also signed the October 2023 Artists for Palestine UK statement calling for an end to Israel's siege and bombing of Gaza.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://deadline.com/2023/10/tilda-swinton-steve-coogan-maxine-peake-charles-dance-petition-end-of-israel-gaza-siege-bombing-1235575774/">Deadline</a> | <a href="https://www.thejc.com/news/uk/celebrities-judge-terror-connection-palestine-action-qjmrjay8">The JC</a>`
  },
  {
    stance: 'boycott',
    name: "Riz Ahmed",
    level: "LOW",
    statement: "British Oscar-winning actor who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid; has spoken out repeatedly about Palestinian rights.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.nme.com/news/olivia-colman-tilda-swinton-join-4000-film-workers-pledging-not-to-work-with-israeli-film-groups-implicated-in-genocide-and-apartheid-against-the-palestinian-people-3891900">NME</a> | <a href="https://www.cbc.ca/lite/story/1.7628385">CBC</a>`
  },
  {
    stance: 'boycott',
    name: "Miriam Margolyes",
    level: "LOW",
    statement: "British-Australian actress who signed the Artists for Palestine UK pledge not to accept professional invitations to the region (February 2015), the October 2024 writers' letter boycotting regional literary institutions, and the Film Workers for Palestine pledge (September 2025) not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://www.euronews.com/2024/10/30/1000-signatories-in-largest-boycott-of-israeli-publishing-industry">Euronews</a> | <a href="https://www.britishtheatreguide.info/news/artists-pledge-for-palestine-4474">British Theatre Guide</a>`
  },
  {
    stance: 'boycott',
    name: "Tilda Swinton",
    level: "HIGH",
    statement: "Has signed multiple Artists for Palestine UK letters explicitly calling out regional policies; among the most senior British actors to publicly condemn regional military actions. Also signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions it calls complicit in genocide.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Khalid Abdalla",
    level: "LOW",
    statement: "British-Egyptian actor known for 'United 93' and 'The Crown' who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.aljazeera.com/news/2025/7/17/is-it-making-a-difference-absolutely-uk-celebrities-rally-for-gaza">Al Jazeera</a> | <a href="https://variety.com/2025/tv/global/khalid-abdalla-police-interview-palestine-protest-1236327026/">Variety</a> | <a href="https://www.timesofisrael.com/experts-liken-surge-in-celebrity-israel-boycott-calls-to-anti-apartheid-embargos/">Times of Israel</a> | <a href="https://www.aljazeera.com/news/longform/2025/9/25/who-are-the-artists-speaking-out-against-israels-war-on-gaza">Al Jazeera</a>`
  },
  {
    stance: 'boycott',
    name: "Maxine Peake",
    level: "LOW",
    statement: "British actress known for Silk and Shameless who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://deadline.com/2023/10/tilda-swinton-steve-coogan-maxine-peake-charles-dance-petition-end-of-israel-gaza-siege-bombing-1235575774/">Deadline</a>`
  },
  {
    stance: 'boycott',
    name: "Susan Sarandon",
    level: "LOW",
    statement: "Oscar-winning American actress who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.avclub.com/israeli-film-institution-boycott">AV Club</a>`
  },
  {
    stance: 'boycott',
    name: "Danny Glover",
    level: "LOW",
    statement: "American actor known for the Lethal Weapon films who in May 2014, with other makers of the documentary American Revolutionary, publicly backed the cultural and academic boycott of the region and objected to the film's screening at Tel Aviv's DocAviv festival.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.timesofisrael.com/danny-glover-pushes-for-tel-aviv-festival-boycott/">Times of Israel</a> | <a href="https://www.haaretz.com/life/television/danny-glover-calls-for-boycott-of-israel-1.5248179">Haaretz</a> | <a href="https://www.jta.org/?p=869505">JTA</a> | <a href="https://www.ynetnews.com/articles/0,7340,L-4519460,00.html">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "John Cusack",
    level: "LOW",
    statement: "American actor and writer who signed the October 2024 letter by thousands of authors pledging to boycott regional cultural institutions they call complicit; one of Hollywood's most vocal critics of regional military actions.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.jta.org/2024/10/30/culture/sally-rooney-percival-everett-among-thousands-of-authors-pledging-to-boycott-all-israeli-literary-institutions">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Cynthia Nixon",
    level: "LOW",
    statement: "American actress known for Sex and the City who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.timesofisrael.com/wallace-shawn-cynthia-nixon-lead-actors-backing-genocide-charges-against-israel/">Times of Israel</a> | <a href="https://www.ksat.com/entertainment/2025/09/09/pledge-to-boycott-israeli-film-institutions-draws-signatures-of-top-hollywood-actors-and-directors/">Associated Press (via KSAT)</a> | <a href="https://www.avclub.com/israeli-film-institution-boycott">AV Club</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a>`
  },
  {
    stance: 'boycott',
    name: "Viggo Mortensen",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott. Also signed a 2020 artists' appeal to Israel to end the Gaza blockade and a 2025 letter condemning the killing of Palestinian photojournalist Fatma Hassona.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.aljazeera.com/news/2020/5/16/hundreds-of-artists-urge-israel-to-end-gaza-blockade">Al Jazeera</a> | <a href="https://variety.com/2025/film/global/letter-about-killing-of-fatma-hassona-1236391687/">Variety</a>`
  },
  {
    stance: 'boycott',
    name: "Mia Farrow",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.ynetnews.com/article/3790720">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "Peter Capaldi",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.timesofisrael.com/celebrities-ngos-sign-letter-accusing-israel-of-direct-attack-on-gaza-health-care/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Julie Christie",
    level: "LOW",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it describes as complicit.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.arabnews.pk/node/2614558">Arab News</a> | <a href="https://egyptianstreets.com/2025/09/10/hollywood-figures-sign-pledge-to-boycott-israeli-institutions/">Egyptian Streets</a>`
  },
  {
    stance: 'boycott',
    name: "Juliet Stevenson",
    level: "LOW",
    statement: "British actress known for Truly, Madly, Deeply who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://deadline.com/2025/02/gary-lineker-bbc-censorship-palestine-gaza-documentary-1236301811/">Deadline</a> | <a href="https://www.aol.com/olivia-colman-among-hollywood-actors-165741102.html">AOL (syndicated)</a>`
  },
  {
    stance: 'boycott',
    name: "Paapa Essiedu",
    level: "LOW",
    statement: "British actor known for 'I May Destroy You' who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a>`
  },
  {
    stance: 'boycott',
    name: "Dame Harriet Walter",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a>`
  },
  {
    stance: 'boycott',
    name: "Joe Alwyn",
    level: "LOW",
    statement: "British actor who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://www.jpost.com/bds-threat/article-866820">Jerusalem Post</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.rollingstone.co.uk/film/news/ayo-edebiri-olivia-colman-gaza-israeli-carnage-53653/">Rolling Stone UK</a>`
  },
  {
    stance: 'boycott',
    name: "Lena Headey",
    level: "LOW",
    statement: "British actress best known as Cersei Lannister in 'Game of Thrones' who was among the original signatories of the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://www.timesofisrael.com/over-4000-actors-filmmakers-sign-pledge-to-boycott-israeli-film-industry-over-gaza/">Times of Israel</a> | <a href="https://www.timesofisrael.com/some-1500-actors-and-filmmakers-vow-to-boycott-israeli-movie-industry/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Kingsley Ben-Adir",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a>`
  },
  {
    stance: 'boycott',
    name: "Carla Henry",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a>`
  },
  {
    stance: 'boycott',
    name: "Pooja Ghai",
    level: "LOW",
    statement: "Signed Artists' Pledge for Palestine, supports cultural boycott",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a>`
  },
  {
    stance: 'boycott',
    name: "Ken Loach",
    level: "CRITICAL",
    statement: "British director and lifelong BDS advocate; has organised multiple boycott campaigns against regional cultural institutions; signed countless open letters; co-founded organisations supporting the cultural boycott; among the most publicly committed cultural figures in the BDS movement. Also signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions it calls complicit in genocide.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://www.jta.org/2017/07/19/arts-entertainment/director-ken-loach-vows-every-penny-his-new-film-makes-in-israel-will-go-to-palestinians">JTA</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Mike Leigh",
    level: "HIGH",
    statement: "Vocal supporter of the cultural boycott. Also signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions it calls complicit in genocide.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://www.haaretz.com/2010-10-17/ty-article/british-director-mike-leigh-cancels-israel-trip-to-protest-loyalty-oath/0000017f-db92-df62-a9ff-dfd7fb3f0000">Haaretz</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Asif Kapadia",
    level: "CRITICAL",
    statement: "BAFTA- and Oscar-winning British documentary director (Amy, Senna) who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit in genocide and apartheid.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://www.nme.com/news/olivia-colman-tilda-swinton-join-4000-film-workers-pledging-not-to-work-with-israeli-film-groups-implicated-in-genocide-and-apartheid-against-the-palestinian-people-3891900">NME</a> | <a href="https://www.rollingstone.co.uk/film/news/ayo-edebiri-olivia-colman-gaza-israeli-carnage-53653/">Rolling Stone UK</a>`
  },
  {
    stance: 'boycott',
    name: "Thurston Moore",
    level: "CRITICAL",
    statement: "Sonic Youth founder, signed multiple BDS petitions. Also signed the May 2021 Musicians for Palestine open letter calling on artists to refuse to perform at regional cultural institutions.",

    sources: `<a href="https://artistsforpalestine.org.uk/a-pledge/">Artists for Palestine UK</a> | <a href="https://www.nme.com/news/music/thurston-moore-2-1225123">NME</a> | <a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a> | <a href="https://www.haaretz.com/israel-news/culture/2015-06-27/ty-article/thurston-moore-backs-bds-movement/0000017f-eff6-dc28-a17f-fff757fa0000">Haaretz</a>`
  },
  {
    stance: 'boycott',
    name: "Serj Tankian",
    level: "CRITICAL",
    statement: "System of a Down vocalist who signed the May 2021 #MusiciansForPalestine open letter asking artists to refuse to perform at the region's cultural institutions; has called the military actions war crimes and called for sanctions.",

    sources: `<a href="https://www.nme.com/news/music/system-of-a-downs-serj-tankian-shares-thoughts-on-boycotts-and-the-israel-and-palestine-war-3764694">NME</a> | <a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a>`
  },
  {
    stance: 'boycott',
    name: "Portishead",
    level: "CRITICAL",
    statement: "Joined the the cultural boycott and signed Artists for Palestine UK letters explicitly condemning military military actions; among notable British electronic acts to take a public stance",

    sources: `<a href="https://consequence.net/2018/05/portishead-join-cultural-boycott-of-israel/">Consequence</a> | <a href="https://www.nme.com/news/music/wolf-alice-shame-portishead-lend-support-artistsforpalestine-2322658">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Robyn",
    level: "CRITICAL",
    statement: "Swedish pop star, supports BDS",

    sources: `<a href="https://djmag.com/news/robyn-dj-seinfeld-fever-ray-more-swedish-artists-call-israel-ban-eurovision-2024">DJ Mag</a> | <a href="https://www.newarab.com/news/swedish-musicians-call-israels-eurovision-exclusion">New Arab</a> | <a href="https://www.ynetnews.com/culture/article/s1lztc85p">Ynet</a> | <a href="https://stereogum.com/2249679/robyn-fever-ray-viagra-boys-a-thousand-more-swedish-artists-call-for-israels-exclusion-from-eurovision-2024/news">Stereogum</a>`
  },
  {
    stance: 'boycott',
    name: "Lykke Li",
    level: "CRITICAL",
    statement: "Swedish singer, supports cultural boycott",

    sources: `<a href="https://www.newarab.com/news/swedish-musicians-call-israels-eurovision-exclusion">New Arab</a> | <a href="https://djmag.com/news/robyn-dj-seinfeld-fever-ray-more-swedish-artists-call-israel-ban-eurovision-2024">DJ Mag</a>`
  },
  {
    stance: 'boycott',
    name: "Propagandhi",
    level: "CRITICAL",
    statement: "Canadian punk band who signed the May 2021 #MusiciansForPalestine open letter urging artists to refuse to perform at the region's cultural institutions.",

    sources: `<a href="https://electronicintifada.net/blogs/nora-barrows-friedman/punks-against-apartheid-officially-launches-website-bds-network">Electronic Intifada</a> | <a href="https://www.greenleft.org.au/2011/905/culture/punks-against-apartheid-launched">Green Left Weekly</a> | <a href="https://exclaim.ca/music/article/rage_against_the_machine_godspeed_you_black_emperor_pink_floyds_roger_waters_sign_open_letter_urging_israel_boycott_in_support_of_palestine">Exclaim!</a>`
  },
  {
    stance: 'boycott',
    name: "Refused",
    level: "CRITICAL",
    statement: "Swedish hardcore band, supports BDS. Also signed the January 2024 open letter by Swedish musicians calling for Israel's exclusion from Eurovision.",

    sources: `<a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia</a> | <a href="https://www.nme.com/news/music/refused-explain-decision-not-to-boycott-festivals-backed-by-kkr-investment-firm-3866377">NME</a> | <a href="https://stereogum.com/2249679/robyn-fever-ray-viagra-boys-a-thousand-more-swedish-artists-call-for-israels-exclusion-from-eurovision-2024/news">Stereogum</a>`
  },
  {
    stance: 'boycott',
    name: "Gil Scott-Heron",
    level: "CRITICAL",
    statement: "Cancelled his May 2010 Tel Aviv concert after a campaign by boycott supporters, telling a London audience the the region date would not go ahead; he died in 2011.",

    sources: `<a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia</a> | <a href="https://www.newsweek.com/celebrities-refuse-perform-israel-1844673">Newsweek</a> | <a href="https://jewishchronicle.timesofisrael.com/boycott-targets-stars-from-elvis-to-elton/">Times of Israel</a> | <a href="https://www.aljazeera.com/news/2011/5/28/us-activist-poet-and-singer-dies">Al Jazeera</a> | <a href="https://www.haaretz.com/2010-04-15/ty-article/hip-hop-trailblazer-gil-scott-heron-books-tel-aviv-show/0000017f-e748-d62c-a1ff-ff7b8b0d0000">Haaretz</a>`
  },
  {
    stance: 'boycott',
    name: "Talib Kweli",
    level: "CRITICAL",
    statement: "Hip-hop artist, vocal supporter of Palestinian rights. In 2014 he withdrew from a festival in Israel, saying he would not perform there out of solidarity with Palestinians who could not attend.",

    sources: `<a href="https://electronicintifada.net/blogs/tamara-nassar/rapper-talib-kweli-rejects-german-demand-denounce-israel-boycott">Electronic Intifada</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.haaretz.com/israel-news/culture/2014-07-04/ty-article/u-s-rapper-backs-out-of-israel-show/0000017f-dbca-d856-a37f-ffca95ca0000">Haaretz</a> | <a href="https://www.ynetnews.com/articles/0,7340,L-4537151,00.html">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "Chuck D",
    level: "CRITICAL",
    statement: "Public Enemy frontman, supports BDS",

    sources: `<a href="https://www.amostrust.org/palestine-justice/change-the-record/cultural-boycott/">Amos Trust</a> | <a href="https://www.billboard.com/music/rb-hip-hop/chuck-d-defends-bob-vylan-glastonbury-set-1236015827/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Boots Riley",
    level: "CRITICAL",
    statement: "The Coup frontman, director, supports BDS. Also signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions it calls complicit in genocide.",

    sources: `<a href="https://jacobin.com/2023/11/boots-riley-hollywood-gaza-class-struggle-wga-art/">Jacobin</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Run the Jewels",
    level: "CRITICAL",
    statement: "Signed the May 2021 #MusiciansForPalestine open letter asking artists to refuse to perform at the region's cultural institutions; El-P and Killer Mike have spoken publicly about Palestinian rights.",

    sources: `<a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a> | <a href="https://www.complex.com/music/a/backwoodsaltar/musicians-for-israel-boycott-in-support-of-palestine">Complex</a>`
  },
  {
    stance: 'boycott',
    name: "Noname",
    level: "CRITICAL",
    statement: "Chicago rapper who has been one of music's most outspoken BDS advocates; explicitly called on fans and fellow artists to join the cultural boycott; donated proceeds from music to Palestinian causes; signed No Music for Genocide pledge",

    sources: `<a href="https://www.hotnewhiphop.com/368531-run-the-jewels-and-noname-among-600-musicians-calling-for-israel-boycott-news">HotNewHipHop</a> | <a href="https://www.complex.com/music/a/backwoodsaltar/musicians-for-israel-boycott-in-support-of-palestine">Complex</a> | <a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Alice Walker",
    level: "CRITICAL",
    statement: "Author of 'The Color Purple' who refused to allow an regional publisher to publish her book; explicitly supports BDS; has written about and spoken at pro-Palestinian events calling for boycott of the region",

    sources: `<a href="https://www.nbcnews.com/news/nbcblk/alice-walker-color-purple-revival-palestine-parental-peace-n461426">NBC News</a> | <a href="https://www.palestineinamerica.com/blog/2015/12/alice-walker-bds-the-color-purple">Palestine in America</a> | <a href="https://www.jta.org/2012/06/18/israel/walker-refuses-to-authorize-hebrew-version-of-the-color-purple">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Naomi Klein",
    level: "CRITICAL",
    statement: "Author and activist who has written extensively calling for BDS; explicitly called regional actions in Gaza genocide; organised and signed open letters calling for international the cultural boycott",

    sources: `<a href="https://www.democracynow.org/2024/10/22/naomi_klein_october_7_weaponized_trauma">Democracy Now</a> | <a href="https://www.theguardian.com/commentisfree/2024/jan/10/only-outside-pressure-can-stop-israels-war-crimes">The Guardian</a> | <a href="https://www.haaretz.com/1.5072164">Haaretz</a>`
  },
  {
    stance: 'boycott',
    name: "Arundhati Roy",
    level: "CRITICAL",
    statement: "Booker Prize winner, supports cultural boycott. Signed the October 2024 'Refusing Complicity' letter, in which thousands of writers pledged to boycott regional cultural institutions.",

    sources: `<a href="https://www.aljazeera.com/news/2026/2/14/arundhati-roy-shocked-by-jurys-gaza-remarks-quits-berlin-film-festival">Al Jazeera</a> | <a href="https://www.commondreams.org/news/arundhati-roy-israel">Common Dreams</a> | <a href="https://www.ynetnews.com/culture/article/hjkvdwre1x">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "John Berger",
    level: "CRITICAL",
    statement: "Late British art critic and author of 'Ways of Seeing' who initiated and signed the December 2006 letter with 94 other artists and writers calling for a cultural boycott of the region, and declared his refusal to appear in the region.",

    sources: `<a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://electronicintifada.net/content/john-berger-and-93-other-authors-film-makers-musicians-and-performers-call-cultural-boycott">Electronic Intifada</a> | <a href="https://jewishchronicle.timesofisrael.com/boycott-targets-stars-from-elvis-to-elton/">Times of Israel</a> | <a href="https://www.thejc.com/news/israel-boycotters-continue-to-target-ian-mcewan-hj7p8wbr">The Jewish Chronicle</a>`
  },
  {
    stance: 'boycott',
    name: "Iain Banks",
    level: "CRITICAL",
    statement: "Late Scottish novelist who in 2010 told his agent not to sell his books to regional publishers, and explained his support for the cultural boycott of the region in an April 2013 essay shortly before his death.",

    sources: `<a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a> | <a href="https://bdsmovement.net/news/iain-banks-why-im-supporting-cultural-boycott-israel">The Guardian</a> | <a href="https://www.thejc.com/boycott-recalls-a-darker-era-ermqcq18">The JC</a> | <a href="https://jta.org/2014/03/23/opinion/op-ed-american-jewry-must-reclaim-hebrew">JTA</a> | <a href="https://www.theguardian.com/books/2013/apr/05/iain-banks-cultural-boycott-israel">The Guardian</a>`
  },
  {
    stance: 'boycott',
    name: "Sally Rooney",
    level: "CRITICAL",
    statement: "Irish novelist who refused to allow regional publisher Modan to translate her novel 'Beautiful World, Where Are You' into Hebrew, citing BDS principles; stated she 'would not feel comfortable' with the book being published by an regional company",

    sources: `<a href="https://time.com/6105990/sally-rooney-israeli-translation/">TIME</a> | <a href="https://www.jta.org/2024/10/30/culture/sally-rooney-percival-everett-among-thousands-of-authors-pledging-to-boycott-all-israeli-literary-institutions">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Khaled Hosseini",
    level: "CRITICAL",
    statement: "Author of The Kite Runner; signed the October 2024 'Refusing Complicity' letter — the largest literary the cultural boycotti cultural institutions in history, with 7,000+ authors and book workers pledging to join the cultural boycotti publishers complicit in genocide and apartheid",

    sources: `<a href="https://www.palfest.org/press-release-refusing-complicity-2">Palestine Festival of Literature</a> | <a href="https://publishersforpalestine.org/2024/12/12/7000-authors-and-book-workers-join-historic-boycott-against-complicit-israeli-publishers/">Publishers for Palestine</a>`
  },
  {
    stance: 'boycott',
    name: "Annie Ernaux",
    level: "HIGH",
    statement: "2022 Nobel Prize in Literature laureate who publicly signed BDS-aligned letters after receiving her Nobel Prize; made explicit statements calling regional actions a form of apartheid and genocide",

    sources: `<a href="https://www.newarab.com/news/nobel-prize-winner-annie-ernaux-has-backed-israel-boycotts">New Arab</a> | <a href="https://www.aljazeera.com/news/2024/1/11/artists-urged-to-reject-german-institutions-over-berlins-stance-on-gaza">Al Jazeera</a> | <a href="https://www.jpost.com/bds-threat/article-719059">Jerusalem Post</a> | <a href="https://www.euronews.com/2024/10/30/1000-signatories-in-largest-boycott-of-israeli-publishing-industry">Euronews</a>`
  },
  {
    stance: 'boycott',
    name: "DJ Snake",
    level: "CRITICAL",
    statement: "French DJ, supports cultural boycott",

    sources: `<a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a>`
  },
  {
    stance: 'boycott',
    name: "Julian Casablancas",
    level: "CRITICAL",
    statement: "The Strokes frontman; signed the 2021 Musicians for Palestine open letter (600+ musicians) calling for a the cultural boycott; at Coachella 2026, closed the set with a video montage condemning US and regional bombings in Gaza, captioned 'Last university standing in Gaza'; on SubwayTakes (April 21, 2026) stated that American Zionists 'talk like Black people during slavery' while benefiting from white privilege",

    sources: `<a href="https://www.nme.com/news/music/the-strokes-julian-casablancas-calls-out-the-white-privilege-of-american-zionists-3941737">NME</a> | <a href="https://variety.com/2026/music/news/strokes-coachella-video-montage-bombings-iran-gaza-1236725454/">Variety</a> | <a href="https://stereogum.com/2496586/julian-casablancas-sounds-off-on-american-zionists-on-subwaytakes/news">Stereogum</a>`
  },
  {
    stance: 'boycott',
    name: "Sinéad O'Connor",
    level: "CRITICAL",
    statement: "Late Irish singer who said in June 2014 that she wanted to withdraw from a scheduled concert in Israel after learning of the Palestinian call for a cultural boycott, saying she had not known about it when she agreed to perform.",

    sources: `<a href="https://electronicintifada.net/blogs/david-cronin/thank-you-sinead-oconnor-boycotting-israel">Electronic Intifada</a> | <a href="https://www.hotpress.com/music/sinead-oconnor-i-wont-play-in-israel-11954250">Hotpress</a> | <a href="https://www.timesofisrael.com/oconnor-wants-to-cancel-israel-show/">Times of Israel</a> | <a href="https://www.jta.org/2014/06/17/israel/sinead-oconnor-trying-to-back-out-of-israel-concert">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "System of a Down",
    level: "CRITICAL",
    statement: "Rock band, supports Palestinian rights",

    sources: `<a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a> | <a href="https://www.nme.com/news/music/system-of-a-downs-serj-tankian-shares-thoughts-on-boycotts-and-the-israel-and-palestine-war-3764694">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Nigel Kennedy",
    level: "CRITICAL",
    statement: "World-renowned violinist who interrupted a BBC Proms programme to make an unscripted statement about regional apartheid; has publicly referred to the regioni actions as apartheid; cancelled performances in the region",

    sources: `<a href="https://www.huffingtonpost.co.uk/2013/08/16/palestinian-proms_n_3766594.html">HuffPost UK</a> | <a href="https://electronicintifada.net/blogs/ali-abunimah/video-nigel-kennedy-and-palestine-strings-play-vivaldi-2013-bbc-proms">Electronic Intifada</a> | <a href="https://www.jpost.com/international/report-bbc-to-cut-israel-apartheid-remarks-from-uk-concert-broadcast-323419">Jerusalem Post</a> | <a href="https://www.thejc.com/news/bbc-to-cut-kennedy-slur-from-proms-broadcast-bkxl1i36">The JC</a>`
  },
  {
    stance: 'boycott',
    name: "John Williams (guitarist)",
    level: "LOW",
    statement: "Classical guitarist, supports cultural boycott",

    sources: `<a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia - BDS Supporters</a>`
  },
  {
    stance: 'boycott',
    name: "Liam Cunningham",
    level: "CRITICAL",
    statement: "Irish actor best known as Davos Seaworth in 'Game of Thrones' who signed the Film Workers for Palestine pledge (September 2025), and backs the 'Game Over the region' campaign to bar regional teams from international football; has called the war in Gaza a genocide.",

    sources: `<a href="https://www.hotpress.com/film-tv/louisa-harland-liam-cunningham-and-jack-reynor-among-over-1800-signatories-on-film-workers-for-palestine-pledge-23107541">Hotpress</a> | <a href="https://www.middleeastmonitor.com/20250902-irish-actor-liam-cunningham-joins-gaza-flotilla-i-dont-accept-what-the-palestinians-are-being-subjected-to/">Middle East Monitor</a> | <a href="https://www.rte.ie/entertainment/2025/0531/1516111-actor-liam-cunningham-on-gaza-world-cannot-stand-by/">RTÉ</a> | <a href="https://www.irishtimes.com/politics/2025/06/04/liam-cunningham-says-government-is-siding-with-warmongers-as-he-endorses-irish-neutrality-campaign/">Irish Times</a> | <a href="https://www.jpost.com/diaspora/antisemitism/article-867693">Jerusalem Post</a>`
  },
  {
    stance: 'boycott',
    name: "Cat Power",
    level: "CRITICAL",
    statement: "Indie artist, supports cultural boycott. In February 2012 she cancelled a Tel Aviv concert, citing the Israeli-Palestinian conflict.",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a> | <a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a> | <a href="https://www.jta.org/2012/02/10/israel/citing-palestinian-conflict-rocker-cat-power-cancels-tel-aviv-show">JTA</a> | <a href="https://www.timesofisrael.com/cat-power-cancels-tel-aviv-gig/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Devendra Banhart",
    level: "CRITICAL",
    statement: "Folk singer, supports BDS",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a> | <a href="https://www.ynetnews.com/articles/0,7340,L-3905372,00.html">Ynet News</a>`
  },
  {
    stance: 'boycott',
    name: "Cassandra Wilson",
    level: "CRITICAL",
    statement: "Jazz singer, supports cultural boycott",

    sources: `<a href="https://www.haaretz.com/2012-02-22/ty-article/cassandra-wilson-joins-artistic-boycott-of-israel/0000017f-e049-d9aa-afff-f959eaac0000">Haaretz</a> | <a href="https://www.ynetnews.com/articles/0,7340,L-4193168,00.html">Ynetnews</a>`
  },
  {
    stance: 'boycott',
    name: "Godspeed You! Black Emperor",
    level: "CRITICAL",
    statement: "Montréal post-rock collective who declined the Polaris Music Prize in 2013, issuing a statement explicitly critical of regional military actions and calling for boycott; have been consistently anti-Zionist in their public statements",

    sources: `<a href="https://exclaim.ca/music/article/rage_against_the_machine_godspeed_you_black_emperor_pink_floyds_roger_waters_sign_open_letter_urging_israel_boycott_in_support_of_palestine">Exclaim!</a> | <a href="https://ca.billboard.com/music/music-news/musicians-for-palestine-montreal">Billboard Canada</a>`
  },
  {
    stance: 'boycott',
    name: "A Silver Mt. Zion",
    level: "CRITICAL",
    statement: "Post-rock band, supports cultural boycott",

    sources: `<a href="https://exclaim.ca/music/article/rage_against_the_machine_godspeed_you_black_emperor_pink_floyds_roger_waters_sign_open_letter_urging_israel_boycott_in_support_of_palestine">Exclaim!</a> | <a href="https://ca.billboard.com/music/music-news/musicians-for-palestine-montreal">Billboard Canada</a>`
  },
  {
    stance: 'boycott',
    name: "Do Make Say Think",
    level: "CRITICAL",
    statement: "Instrumental band, supports BDS",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Feist",
    level: "CRITICAL",
    statement: "Singer-songwriter, supports BDS",

    sources: `<a href="https://www.cbc.ca/music/spotify-geoblock-israel-caribou-amine-elisapie-badbadnotgood-1.7648148">CBC Music</a> | <a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Stars",
    level: "CRITICAL",
    statement: "Indie pop band, supports cultural boycott",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Metric",
    level: "CRITICAL",
    statement: "Rock band, supports BDS",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Wolf Parade",
    level: "CRITICAL",
    statement: "Indie rock band, supports cultural boycott",

    sources: `<a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a>`
  },
  {
    stance: 'boycott',
    name: "Destroyer",
    level: "CRITICAL",
    statement: "Indie project, supports BDS",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Owen Pallett",
    level: "CRITICAL",
    statement: "Composer, supports cultural boycott",

    sources: `<a href="https://exclaim.ca/music/article/rage_against_the_machine_godspeed_you_black_emperor_pink_floyds_roger_waters_sign_open_letter_urging_israel_boycott_in_support_of_palestine">Exclaim!</a>`
  },
  {
    stance: 'boycott',
    name: "Peaches",
    level: "CRITICAL",
    statement: "Electronic musician, supports BDS",

    sources: `<a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Dead Prez",
    level: "CRITICAL",
    statement: "Hip-hop duo, supports BDS",

    sources: `<a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a> | <a href="https://consequence.net/2021/05/musicians-for-palestine-israel-boycott/">Consequence</a>`
  },
  {
    stance: 'boycott',
    name: "Immortal Technique",
    level: "CRITICAL",
    statement: "Underground rapper, vocal BDS supporter",

    sources: `<a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Lowkey",
    level: "CRITICAL",
    statement: "British rapper who signed the May 2021 #MusiciansForPalestine open letter, in which more than 600 artists pledged to refuse to perform at regional cultural institutions; a long-time pro-Palestinian activist.",

    sources: `<a href="https://www.middleeasteye.net/news/lowkey-spotify-remove-campaign-celebrities-sign-letter-opposing">Middle East Eye</a> | <a href="https://electronicintifada.net/blogs/asa-winstanley/israel-lobby-demands-lowkey-be-deleted-spotify">Electronic Intifada</a> | <a href="https://www.aljazeera.com/opinions/2022/4/22/i-will-not-be-bullied-by-israel">Al Jazeera</a> | <a href="https://www.thejc.com/news/jeremy-corbyn-praises-good-messages-of-anti-zionist-rapper-lowkey-gcznaw20">The JC</a> | <a href="https://ra.co/news/75425">Resident Advisor</a>`
  },
  {
    stance: 'boycott',
    name: "Akala",
    level: "CRITICAL",
    statement: "British rapper, supports BDS",

    sources: `<a href="https://www.middleeasteye.net/news/lowkey-spotify-remove-campaign-celebrities-sign-letter-opposing">Middle East Eye</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palace-9579426/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Kae Tempest",
    level: "CRITICAL",
    statement: "Signed the 2015 Artists for Palestine UK pledge to boycott regional state-funded cultural institutions, and in August 2017 withdrew from Berlin's Pop-Kultur festival because the regional embassy was a partner.",

    sources: `<a href="https://www.middleeasteye.net/news/lowkey-spotify-remove-campaign-celebrities-sign-letter-opposing">Middle East Eye</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.jpost.com/BDS-THREAT/Anti-Israel-British-rapper-cancels-Berlin-event-due-to-protests-505632">Jerusalem Post</a>`
  },
  {
    stance: 'boycott',
    name: "Macklemore",
    level: "CRITICAL",
    statement: "Participated in the No Music for Genocide campaign (2024–25), geo-blocking his music from regional streaming platforms; performed at pro-Palestinian rallies and publicly called for an end to US military aid to the region. In September 2026, chanted 'Free Palestine' and performed his protest song 'Hind's Hall' while opening for Ed Sheeran at MetLife Stadium in New Jersey, drawing a petition from the regional-American Council calling for his removal from the tour; he defended the remarks, saying wanting all humans treated equally 'should never be controversial'. He was then removed from the rest of the tour, which he blamed on pressure from Patriots owner Robert Kraft; he responded by announcing a 'Free Palestine Tour' (Dublin, Paris and London, October 2026) with all proceeds going to organizations supporting Palestinians, and pledged $1 million of his Loop Tour earnings to Palestinian relief",

    sources: `<a href="https://www.rollingstone.com/music/music-news/macklemore-pro-palestine-protest-song-hinds-hall-1235016487/">Rolling Stone</a> | <a href="https://www.billboard.com/music/rb-hip-hop/macklemore-gaza-college-protests-hinds-hall-song-1235675967/">Billboard</a> | <a href="https://www.billboard.com/music/pop/macklemore-responds-backlash-free-palestine-chant-sheeran-show-1236335590/">Billboard</a> | <a href="https://www.hollywoodreporter.com/music/music-news/macklemore-responds-backlash-free-palestine-plea-ed-sheeran-1236693499/">Hollywood Reporter</a> | <a href="https://variety.com/2026/music/news/macklemore-responds-free-palestine-criticism-ed-sheeran-1236854276/">Variety</a> | <a href="https://www.axios.com/2026/09/14/macklemore-ed-sheeran-tour-free-palestine-protests">Axios</a> | <a href="https://www.aljazeera.com/news/2026/9/24/us-rapper-macklemore-announces-free-palestine-tour-after-ed-sheeran-fallout">Al Jazeera</a>`
  },
  {
    stance: 'boycott',
    name: "Kehlani",
    level: "CRITICAL",
    statement: "R&B artist who participated in the No Music for Genocide campaign (2024–25), geo-blocking her music from regional streaming; has been a vocal advocate for Palestinian rights across social media and in interviews",

    sources: `<a href="https://www.billboard.com/music/rb-hip-hop/kehlani-cornell-university-cancels-show-1235954355/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/cornell-university-kehlani-concert-canceled-1235324182/">Rolling Stone</a>`
  },
  {
    stance: 'boycott',
    name: "Manu Chao",
    level: "CRITICAL",
    statement: "French-Spanish musician who has declined to perform in the region in solidarity with Palestinians; signed the BDS cultural boycott pledge and is a long-standing campaigner for Palestinian rights",

    sources: `<a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a>`
  },
  {
    stance: 'boycott',
    name: "Rage Against the Machine",
    level: "CRITICAL",
    statement: "Iconic rock band whose members have collectively endorsed BDS; signed the cultural boycott pledge and consistently voiced support for Palestinian liberation through statements, concerts and social media",

    sources: `<a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a>`
  },
  {
    stance: 'welcome',
    name: "Santana",
    statement: "Performed in Tel Aviv's HaYarkon Park on July 30, 2016, despite a campaign urging him to cancel, and pledged proceeds to a charity supporting a school for Jewish and Arab children; a 2010 the region date had been cancelled, officially over scheduling.",

    sources: `<a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.rollingstone.com/music/music-news/rage-against-the-machine-serj-tankian-roger-waters-sign-open-letter-artists-boycott-israel-1175281/">Rolling Stone</a> | <a href="https://www.jpost.com/Israel-News/Culture/Santana-wows-Israel-with-masterful-guitar-and-message-of-peace-462838">Jerusalem Post</a> | <a href="https://www.timesofisrael.com/carlos-santana-in-israel-ahead-of-saturday-concert/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Anti-Flag",
    level: "CRITICAL",
    statement: "Signed the May 2021 #MusiciansForPalestine open letter, which asked artists to refuse to perform at regional cultural institutions.",

    sources: `<a href="https://electronicintifada.net/content/never-mind-johnny-rotten-real-punks-boycott-israel/10938">Electronic Intifada</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://newarab.com/news/over-600-musicians-pledge-boycott-israel">The New Arab</a>`
  },
  {
    stance: 'boycott',
    name: "Jackson Browne",
    level: "CRITICAL",
    statement: "Legendary singer-songwriter who signed an open letter calling for the cultural boycott and has spoken at pro-Palestinian events; publicly criticised US military aid and has called for Palestinian statehood",

    sources: `<a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a>`
  },
  {
    stance: 'boycott',
    name: "Vic Mensa",
    level: "CRITICAL",
    statement: "Chicago rapper who has been a vocal advocate for Palestinian rights and BDS; has spoken at rallies, released pro-Palestine material, and made multiple public statements calling for an end to the regioni military operations",

    sources: `<a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.timesofisrael.com/rapper-vic-mensa-slams-israels-treatment-of-palestinians/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Yasiin Bey",
    level: "CRITICAL",
    statement: "Rapper formerly known as Mos Def who has been a vocal advocate for Palestinian rights; has made public statements in support of BDS and participated in pro-Palestinian events and cultural campaigns",

    sources: `<a href="https://www.middleeasteye.net/news/israel-boycott-musicians-pledge-stand-solidarity-palestine">Middle East Eye</a> | <a href="https://www.billboard.com/music/music-news/israel-boycott-artists-open-letter-palestine-9579426/">Billboard</a> | <a href="https://www.nme.com/news/music/massive-london-lido-setlist-video-khalid-abdalla-mos-def-yasiin-beyin-palestine-3868037">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Jello Biafra",
    level: "CRITICAL",
    statement: "Dead Kennedys frontman and Alternative Tentacles founder who has been a vocal critic of regional military policy and supporter of Palestinian rights; endorsed BDS in multiple interviews and public statements",

    sources: `<a href="https://electronicintifada.net/blogs/nora-barrows-friedman/jello-biafra-cancels-his-tel-aviv-gig">Electronic Intifada</a> | <a href="https://www.punknews.org/article/45103/jello-biafra-on-his-trip-to-israel-and-the-israel-boycott">Punknews</a>`
  },
  {
    stance: 'boycott',
    name: "Wallace Shawn",
    level: "LOW",
    statement: "American actor and playwright who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://www.rollingstone.com/politics/politics-news/wallace-shawn-pro-palestine-group-countering-aipac-1235002044/">Rolling Stone</a> | <a href="https://www.timesofisrael.com/wallace-shawn-cynthia-nixon-lead-actors-backing-genocide-charges-against-israel/">Times of Israel</a> | <a href="https://www.jpost.com/bds-threat/article-866820">Jerusalem Post</a> | <a href="https://www.jta.org/2025/09/08/culture/gael-garcia-bernal-ilana-glazer-ayo-edebiri-among-hollywood-a-listers-pledging-to-boycott-israeli-film-institutions">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Alexei Sayle",
    level: "CRITICAL",
    statement: "British comedian and actor who signed the February 2015 Artists for Palestine UK pledge announcing a cultural boycott of the region, and later letters opposing the region's Habima theatre at the Globe and urging that Eurovision 2019 be moved out of the region.",

    sources: `<a href="https://mondoweiss.net/2015/02/artists-pledging-churchill/">Mondoweiss</a> | <a href="https://www.aljazeera.com/news/2025/7/17/is-it-making-a-difference-absolutely-uk-celebrities-rally-for-gaza">Al Jazeera</a> | <a href="https://www.thejc.com/news/london-protest-planned-against-israel-hosting-uefa-under-21s-urz4frgm">The JC</a> | <a href="https://www.timesofisrael.com/if-you-boycott-us-do-we-not-bleed/">Times of Israel</a> | <a href="https://www.nme.com/news/music/wolf-alice-peter-gabriel-and-more-call-for-bbc-to-push-for-eurovision-2019-to-be-moved-from-israel-2441176">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Harold Pinter",
    level: "CRITICAL",
    statement: "Nobel Prize-winning playwright who was a founding member of Jews for Justice for Palestinians and backed a boycott of regional produce; signed open letters accusing Israel over its military operations in Gaza and Lebanon.",

    sources: `<a href="https://en.wikipedia.org/wiki/Harold_Pinter">Wikipedia</a> | <a href="https://en.wikipedia.org/wiki/Harold_Pinter_and_politics">Wikipedia</a> | <a href="https://www.thejc.com/news/pinter-a-friend-who-became-israels-critic-refjfqa6">The JC</a> | <a href="https://www.ynetnews.com/articles/0,7340,L-3280556,00.html">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "Kamila Shamsie",
    level: "CRITICAL",
    statement: "Pakistan-born British novelist who had the Göttingen International Prize for Literature rescinded in 2019 after the prize committee cited her public support for BDS; the widely-reported case brought global attention to artistic boycott",

    sources: `<a href="https://www.aljazeera.com/news/2019/9/18/author-kamila-shamsie-stripped-of-literary-award-over-bds-support">Al Jazeera</a> | <a href="https://lithub.com/kamila-shamsie-was-stripped-of-a-literary-award-for-her-support-of-palestine/">Lithub</a> | <a href="https://www.timesofisrael.com/writers-defend-uk-author-stripped-of-prize-for-her-support-of-israel-boycott/">Times of Israel</a> | <a href="https://www.jta.org/quick-reads/fellow-writers-defend-british-author-stripped-of-prize-for-her-support-of-boycotting-israel">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Mohammed El-Kurd",
    level: "CRITICAL",
    statement: "Palestinian writer and poet who signed the October 2024 open letter of writers pledging not to work with regional cultural institutions they describe as complicit.",

    sources: `<a href="https://time.com/collection/100-most-influential-people-2021/6096098/muna-mohammed-el-kurd/">Time Magazine</a> | <a href="https://www.theguardian.com/commentisfree/2021/jul/28/jerusalem-palestinians-homes">The Guardian</a> | <a href="https://lithub.com/hundreds-of-authors-pledge-to-boycott-israeli-cultural-institutions">Literary Hub</a> | <a href="https://m.thewire.in/article/world/sally-rooney-jhumpa-lahiri-among-hundreds-of-authors-boycotting-israeli-cultural-institutions/amp">The Wire</a>`
  },
  {
    stance: 'boycott',
    name: "Ahdaf Soueif",
    level: "CRITICAL",
    statement: "Egyptian novelist and founder of the Palestine Festival of Literature who signed the October 2024 open letter of writers pledging to boycott regional cultural institutions; she confirmed her signature in the London Review of Books (November 2024).",

    sources: `<a href="https://www.lrb.co.uk/blog/2019/july/on-resigning-from-the-british-museum-s-board-of-trustees">London Review of Books</a> | <a href="https://haaretz.com/.premium-a-literature-festival-for-palestine-1.5250661">Haaretz</a> | <a href="https://lrb.co.uk/blog/2024/november/liberal-values">London Review of Books</a> | <a href="https://lithub.com/hundreds-of-authors-pledge-to-boycott-israeli-cultural-institutions">Literary Hub</a>`
  },
  {
    stance: 'boycott',
    name: "Tariq Ali",
    level: "CRITICAL",
    statement: "British-Pakistani writer who refused to take part in the 2008 Turin Book Fair and called for a boycott of the Turin and Paris book fairs that honoured the region as guest of honour for its 60th anniversary.",

    sources: `<a href="https://mondoweiss.net/2015/02/artists-pledging-churchill/">Mondoweiss</a> | <a href="https://newleftreview.org/sidecar/posts/uprising-in-palestine">New Left Review</a> | <a href="https://jta.org/2008/03/04/default/iran-joins-boycott-of-book-fairs">JTA</a> | <a href="https://www.counterpunch.org/2008/02/05/why-i-will-not-participate-in-the-turin-book-fair/">CounterPunch (his own essay)</a>`
  },
  {
    stance: 'boycott',
    name: "Michael Rosen",
    level: "CRITICAL",
    statement: "UK children's laureate and poet who has been a vocal supporter of Palestinian rights and cultural boycott; regularly speaks out about regional military actions and has signed letters in support of BDS",

    sources: `<a href="https://publishersforpalestine.org/2024/12/12/7000-authors-and-book-workers-join-historic-boycott-against-complicit-israeli-publishers/">Publishers for Palestine</a> | <a href="https://www.thejc.com/life/interview-michael-rosen-smtht4fs">The JC</a> | <a href="https://www.aljazeera.com/news/2025/8/5/jewish-britons-decry-ban-on-palestine-action-as-illegitimate-unethical">Al Jazeera</a>`
  },
  {
    stance: 'boycott',
    name: "Adrienne Rich",
    level: "LOW",
    statement: "Late American poet and feminist who publicly supported the cultural boycott of the region and declared her refusal to appear there.",

    sources: `<a href="https://en.wikipedia.org/wiki/List_of_supporters_of_the_BDS_movement">Wikipedia</a> | <a href="https://mondoweiss.net/2009/02/adrienne-rich-turns-on-morally-stoneblind-israel-and-us-media/">Mondoweiss</a> | <a href="https://jewishchronicle.timesofisrael.com/boycott-targets-stars-from-elvis-to-elton/">Times of Israel</a>`
  },
  {
    stance: 'boycott',
    name: "Paul Weller",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide open letter (April 2026) calling for the region's expulsion from Eurovision, stating they reject Eurovision being used to whitewash and normalise the region's genocide; appeared in Palestine Solidarity Campaign video explicitly saying It's a genocide",

    sources: `<a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a> | <a href="https://www.musicradar.com/artists/shows-festivals/we-reject-eurovision-being-used-to-whitewash-and-normalise-israels-genocide-siege-and-brutal-military-occupation-against-palestinians-brian-eno-paul-weller-massive-attack-and-others-call-for-israel-to-be-kicked-out-of-eurovision">MusicRadar</a> | <a href="https://www.rte.ie/entertainment/2026/0421/1569404-kneecap-among-1-100-artists-urging-eurovision-boycott/">RTÉ</a>`
  },
  {
    stance: 'boycott',
    name: "Sigur Ros",
    level: "CRITICAL",
    statement: "Joined No Music for Genocide geo-blocking campaign (December 2025), removing music from regional streaming platforms; signed April 2026 open letter calling for the region's ban from Eurovision, explicitly describing the region's actions as genocide. Also signed the April 2026 No Music for Genocide open letter calling for a Eurovision boycott until the region is excluded.",

    sources: `<a href="https://grapevine.is/news/2025/12/08/bjork-pall-oskar-sigur-ros-voice-israel-boycott/">Iceland Grapevine</a> | <a href="https://www.euronews.com/culture/2026/04/21/eurovision-crisis-massive-attack-kneecap-and-sigur-ros-call-on-fans-to-boycott-over-israel">Euronews</a> | <a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a> | <a href="https://www.euronews.com/2026/04/21/eurovision-crisis-massive-attack-kneecap-and-sigur-ros-call-on-fans-to-boycott-over-israel">Euronews</a>`
  },
  {
    stance: 'boycott',
    name: "Paloma Faith",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide open letter (April 2026) calling for the region's ban from Eurovision; appeared in Palestine Solidarity Campaign video explicitly stating It's a genocide",

    sources: `<a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a> | <a href="https://www.rte.ie/entertainment/2026/0421/1569404-kneecap-among-1-100-artists-urging-eurovision-boycott/">RTÉ</a>`
  },
  {
    stance: 'boycott',
    name: "Nadine Shah",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide open letter (April 2026); appeared in Palestine Solidarity Campaign video calling it a genocide; publicly defended Kneecap stating The real story is genocide",

    sources: `<a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a> | <a href="https://www.huffingtonpost.co.uk/entry/eurovision-2026-boycott-israel-palestine_uk_69e748a1e4b0fa6ffe8ebc82">HuffPost UK</a> | <a href="https://www.euronews.com/2026/04/21/eurovision-crisis-massive-attack-kneecap-and-sigur-ros-call-on-fans-to-boycott-over-israel">Euronews</a>`
  },
  {
    stance: 'boycott',
    name: "Dry Cleaning",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide open letter (April 2026) calling for the region's expulsion from Eurovision, citing genocide, siege and brutal military occupation against Palestinians",

    sources: `<a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a> | <a href="https://diymag.com/news/no-music-for-genocide-eurovision-boycott">DIY Magazine</a>`
  },
  {
    stance: 'boycott',
    name: "My Bloody Valentine",
    level: "CRITICAL",
    statement: "Joined No Music for Genocide (November 2025), geo-blocking music from regional streaming platforms; issued statement: They're not going to stop unless you make them",

    sources: `<a href="https://stereogum.com/2480902/my-bloody-valentine-join-israel-streaming-boycott-theyre-not-going-to-stop-unless-you-make-them/news">Stereogum</a> | <a href="https://www.billboard.com/music/music-news/denzel-curry-mbv-join-no-music-for-genocide-israel-boycott-1236122537/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Shygirl",
    level: "CRITICAL",
    statement: "Joined No Music for Genocide (November 2025), geo-blocking music from regional streaming platforms; London hyperpop producer and DJ known for provocative electro-pop and underground club culture; collaborator with Arca and Yeule",

    sources: `<a href="https://www.billboard.com/music/music-news/denzel-curry-mbv-join-no-music-for-genocide-israel-boycott-1236122537/">Billboard</a> | <a href="https://www.nme.com/news/music/my-bloody-valentine-denzel-curry-and-more-join-no-music-for-genocide-campaign-3912505">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Paris Paloma",
    level: "CRITICAL",
    statement: "Joined No Music for Genocide (November 2025), geo-blocking music from regional streaming platforms; British singer-songwriter known for her 2023 viral hit 'Labour', a feminist protest song that garnered hundreds of millions of streams",

    sources: `<a href="https://www.billboard.com/music/music-news/denzel-curry-mbv-join-no-music-for-genocide-israel-boycott-1236122537/">Billboard</a> | <a href="https://www.nme.com/news/music/my-bloody-valentine-denzel-curry-and-more-join-no-music-for-genocide-campaign-3912505">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Black Country New Road",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide open letter (April 2026) calling for the region's expulsion from Eurovision, citing genocide, siege and brutal military occupation against Palestinians",

    sources: `<a href="https://www.nme.com/news/music/eurovision-2026-paul-weller-idles-massive-attack-paloma-faith-kneecap-primal-scream-sigur-ros-lead-1000-artists-calling-for-no-music-for-genocide-boycott-over-israel-3941533">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Joaquin Phoenix",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid; signed 2024 letter supporting Jonathan Glazer's Oscar speech referring to genocide in the making; executive producing a film about Palestinian child Hind Rajab",

    sources: `<a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza/">The Wrap</a>`
  },
  {
    stance: 'boycott',
    name: "Emma Stone",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid; faced significant industry backlash from major studios",

    sources: `<a href="https://www.npr.org/2025/09/09/nx-s1-5535578/hollywood-stars-boycott-israeli-film-companies-in-response-to-gaza-crisis">NPR</a> | <a href="https://www.euronews.com/culture/2025/09/09/olivia-colman-javier-bardem-and-emma-stone-among-1300-filmmakers-to-boycott-israeli-film-c">Euronews</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza/">The Wrap</a>`
  },
  {
    stance: 'boycott',
    name: "Ayo Edebiri",
    level: "CRITICAL",
    statement: "Among the initial signatories of Film Workers for Palestine pledge (September 8, 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://www.hollywoodreporter.com/movies/movie-news/ayo-edebiri-mark-ruffalo-boycott-israeli-film-institutions-1236364989/">Hollywood Reporter</a> | <a href="https://www.jta.org/2025/09/08/culture/gael-garcia-bernal-ilana-glazer-ayo-edebiri-among-hollywood-a-listers-pledging-to-boycott-israeli-film-institutions">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Andrew Garfield",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://www.justjared.com/2025/09/25/5000-stars-have-now-joined-pledge-to-boycott-israeli-film-institutions-including-toni-collette-andrew-garfield-more/">Just Jared</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza/">The Wrap</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Toni Collette",
    level: "CRITICAL",
    statement: "Australian actress who signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://www.justjared.com/2025/09/25/5000-stars-have-now-joined-pledge-to-boycott-israeli-film-institutions-including-toni-collette-andrew-garfield-more/">Just Jared</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza/">The Wrap</a>`
  },
  {
    stance: 'boycott',
    name: "Nicola Coughlan",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a>`
  },
  {
    stance: 'boycott',
    name: "Lily Gladstone",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a> | <a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Film Workers for Palestine</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a>`
  },
  {
    stance: 'boycott',
    name: "Elliot Page",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://www.thepinknews.com/2025/09/11/israeli-film-industry-boycott-elliot-page-joe-locke/">PinkNews</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Ilana Glazer",
    level: "CRITICAL",
    statement: "Among the initial signatories of Film Workers for Palestine pledge (September 8, 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://www.jta.org/2025/09/08/culture/gael-garcia-bernal-ilana-glazer-ayo-edebiri-among-hollywood-a-listers-pledging-to-boycott-israeli-film-institutions">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Jonathan Glazer",
    level: "CRITICAL",
    statement: "Director of The Zone of Interest who used his 2024 Oscar acceptance speech to denounce regional occupation and dehumanization, stating he refused to let his Jewishness be hijacked by an occupation; faced backlash from 1,000+ industry professionals; signed Film Workers for Palestine pledge (September 2025)",

    sources: `<a href="https://www.hollywoodreporter.com/movies/movie-news/zone-of-interest-jonathan-glazer-2024-oscar-speech-israel-gaza-conflict-1235848917/">Hollywood Reporter</a> | <a href="https://www.jta.org/2025/09/10/culture/emma-stone-jonathan-glazer-join-growing-list-of-hollywood-figures-boycotting-israeli-film-institutions">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Rooney Mara",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a>`
  },
  {
    stance: 'boycott',
    name: "Harris Dickinson",
    level: "CRITICAL",
    statement: "Signed Film Workers for Palestine pledge (September 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid",

    sources: `<a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Rebecca Hall",
    level: "CRITICAL",
    statement: "British actress and director who was among the initial signatories of the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it calls complicit.",

    sources: `<a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a> | <a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Film Workers for Palestine</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a> | <a href="https://www.euronews.com/2025/09/09/olivia-colman-javier-bardem-and-emma-stone-among-1300-filmmakers-to-boycott-israeli-film-c">Euronews</a>`
  },
  {
    stance: 'boycott',
    name: "Gael Garcia Bernal",
    level: "CRITICAL",
    statement: "Among the initial signatories of Film Workers for Palestine pledge (September 8, 2025) to join the cultural boycotti film institutions implicated in genocide and apartheid; previously signed open letters calling for an end to the regioni military operations",

    sources: `<a href="https://www.jta.org/2025/09/08/culture/gael-garcia-bernal-ilana-glazer-ayo-edebiri-among-hollywood-a-listers-pledging-to-boycott-israeli-film-institutions">JTA</a> | <a href="https://forward.com/fast-forward/767539/gael-garcia-bernal-ilana-glazer-ayo-edebiri-among-hollywood-a-listers-pledging-to-boycott-israeli-film-institutions/">Forward</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://www.jpost.com/bds-threat/article-866820">Jerusalem Post</a>`
  },
  {
    stance: 'boycott',
    name: "Rachel Kushner",
    level: "CRITICAL",
    statement: "Signed Palestine Festival of Literature boycott letter (October 2024) pledging to join the cultural boycotti cultural institutions complicit in genocide, apartheid, and occupation",

    sources: `<a href="https://www.timesofisrael.com/sally-rooney-among-1000-authors-urging-boycott-of-israeli-cultural-institutions/">Times of Israel</a> | <a href="https://lithub.com/hundreds-of-authors-pledge-to-boycott-israeli-cultural-institutions/">Literary Hub</a> | <a href="https://www.ynetnews.com/culture/article/hjkvdwre1x">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "Ocean Vuong",
    level: "CRITICAL",
    statement: "Signed Palestine Festival of Literature boycott letter (October 2024) pledging to join the cultural boycotti cultural institutions complicit in genocide, apartheid, and occupation",

    sources: `<a href="https://lithub.com/hundreds-of-authors-pledge-to-boycott-israeli-cultural-institutions/">Literary Hub</a> | <a href="https://www.ynetnews.com/culture/article/hjkvdwre1x">Ynet</a>`
  },
  {
    stance: 'boycott',
    name: "Viet Thanh Nguyen",
    level: "CRITICAL",
    statement: "Pulitzer Prize-winning author who signed the literary boycott of regional cultural institutions (2024) and publicly withheld permission for his book to be published by his regional publisher unless they endorsed Palestinian rights; vocal BDS advocate who has written extensively about the movement",

    sources: `<a href="https://www.972mag.com/viet-thanh-nguyen-bds-israel-palestine/">+972 Magazine</a> | <a href="https://lithub.com/hundreds-of-authors-pledge-to-boycott-israeli-cultural-institutions/">Literary Hub</a> | <a href="https://www.jta.org/2024/10/30/culture/sally-rooney-percival-everett-among-thousands-of-authors-pledging-to-boycott-all-israeli-literary-institutions">JTA</a> | <a href="https://www.euronews.com/2024/10/30/1000-signatories-in-largest-boycott-of-israeli-publishing-industry">Euronews</a>`
  },
  {
    stance: 'boycott',
    name: "Halsey",
    level: "HIGH",
    statement: "Broke public silence in November 2023 to reaffirm 'my stance regarding the liberation of the Palestinian people' and pledged donations to relief organizations; condemned the region's offensive on Rafah (May 2024)",

    sources: `<a href="https://www.newsweek.com/halsey-takes-stand-israeli-palestinian-conflict-1843876">Newsweek</a> | <a href="https://www.nme.com/news/music/halsey-regrets-letting-cowardice-stop-her-from-previously-commenting-on-israel-hamas-war-3540265">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Lizzo",
    level: "HIGH",
    statement: "Posted Instagram video calling for 'liberation of the people... specifically Palestine, Sudan and the Congo'; thanked activists and pledged personal fundraising (May 2024)",

    sources: `<a href="https://www.billboard.com/music/music-news/lizzo-supports-palestine-sudan-congo-college-protests-instagram-1235681873/">Billboard</a> | <a href="https://www.nme.com/news/music/lizzo-shares-support-for-palestine-sudan-dr-congo-and-college-protests-we-aint-free-til-we-all-free-3756245">NME</a>`
  },
  {
    stance: 'boycott',
    name: "Wolf Alice",
    level: "CRITICAL",
    statement: "Publicly declared support for boycott of the region in 2018, stating 'As long as the regional government commits war crimes against the Palestinian people we support their call for a boycott of the region'; joined No Music for Genocide in 2025, geo-blocking their catalogue from regional streaming services",

    sources: `<a href="https://www.nme.com/news/music/more-names-join-no-music-for-genocide-campaign-including-clairo-wolf-alice-aurora-and-more-3898598">NME</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.haaretz.com/world-news/europe/2018-09-23/ty-article/u-k-band-wolf-alice-defends-eurovision-move-says-boycotting-israel-not-hypocritical/0000017f-e9fe-da9b-a1ff-edff1a220000">Haaretz</a>`
  },
  {
    stance: 'boycott',
    name: "MUNA",
    level: "CRITICAL",
    statement: "Joined No Music for Genocide in 2025 as one of the named lead artists among 1,000+ musicians geo-blocking their music from regional streaming services",

    sources: `<a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.clashmusic.com/news/lorde-hayley-williams-bjork-muna-more-join-no-music-for-genocide-boycott/">Clash Magazine</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.billboard.com/music/music-news/no-music-for-genocide-boycott-clairo-lucy-dacus-1236087251/">Billboard</a>`
  },
  {
    stance: 'boycott',
    name: "Wet Leg",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in October 2025, geo-blocking their music from streaming services in the region.",

    sources: `<a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://laist.com/brief/news/more-than-1-000-musicians-are-boycotting-israel-with-no-music-for-genocide">LAIST</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.hotpress.com/music/lorde-clairo-wolf-alice-and-more-join-no-music-for-genocide-streaming-boycott-23112727">Hot Press</a> | <a href="https://www.hotpress.com/music/my-bloody-valentine-join-no-music-for-genocide-streaming-boycott-23119611">Hot Press</a>`
  },
  {
    stance: 'boycott',
    name: "Of Monsters and Men",
    level: "CRITICAL",
    statement: "Joined No Music for Genocide streaming boycott and signed open letter calling for Eurovision boycott until the region is banned from the competition",

    sources: `<a href="https://laist.com/brief/news/more-than-1-000-musicians-are-boycotting-israel-with-no-music-for-genocide">LAIST</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.rollingstone.com/music/music-news/clairo-lucy-dacus-no-music-for-genocide-boycott-israel-gaza-1235445251/">Rolling Stone</a>`
  },
  {
    stance: 'boycott',
    name: "Grizzly Bear",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in September 2025, geo-blocking their music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://exclaim.ca/music/article/fontaines-d-c-japanese-breakfast-massive-attack-back-no-music-for-genocide-to-geo-block-israel">Exclaim!</a>`
  },
  {
    stance: 'boycott',
    name: "Nilüfer Yanya",
    level: "CRITICAL",
    statement: "Joined the No Music for Genocide campaign in October 2025, geo-blocking her music from streaming services in the region.",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.rollingstone.com/music/music-news/clairo-lucy-dacus-no-music-for-genocide-boycott-israel-gaza-1235445251/">Rolling Stone</a> | <a href="https://au.rollingstone.com/?p=85328">Rolling Stone Australia</a>`
  },
  {
    stance: 'boycott',
    name: "NAO",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide pledge, geo-blocked music from the region and requested removal from Spotify the region; British neo-soul singer and producer known for her unique falsetto voice and R&B-influenced albums including 'Saturn' and 'And Then Life Was Beautiful'",

    sources: `<a href="https://nomusicforgenocide.org/">No Music for Genocide</a> | <a href="https://www.thenational.scot/news/25480882.400-artists-ban-music-streaming-platforms-israel/">The National</a> | <a href="https://www.rollingstone.com/music/music-news/clairo-lucy-dacus-no-music-for-genocide-boycott-israel-gaza-1235445251/">Rolling Stone</a>`
  },
  {
    stance: 'boycott',
    name: "Lankum",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide (September 2025), geo-blocking all music from regional streaming services; Irish folk band known for transformative albums 'Between the Earth and Sky' and 'False Lankum'. In 2023 a Leipzig venue cancelled their concert over the band's pro-Palestinian stance.",

    sources: `<a href="https://en.wikipedia.org/wiki/No_Music_for_Genocide">Wikipedia – No Music for Genocide</a> | <a href="https://www.npr.org/2025/11/13/nx-s1-5599908/no-music-for-genocide-israel-boycott">NPR</a> | <a href="https://www.irishtimes.com/culture/music/2023/11/25/lankum-cancellation-in-leipzig-highlights-german-minefield-on-israel/">Irish Times</a>`
  },
  {
    stance: 'boycott',
    name: "Sudan Archives",
    level: "CRITICAL",
    statement: "Named among the early backers of the No Music for Genocide campaign in September 2025, which geo-blocks participants' music from streaming services in the region.",

    sources: `<a href="https://en.wikipedia.org/wiki/No_Music_for_Genocide">Wikipedia – No Music for Genocide</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide (official)</a> | <a href="https://djmag.com/news/massive-attack-kneecap-arca-more-join-israel-streaming-boycott">DJ Mag</a>`
  },
  {
    stance: 'boycott',
    name: "Beach Fossils",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide (September 2025), geo-blocking all music from regional streaming platforms; Brooklyn indie rock band known for dreamy guitar-pop albums 'Somersault' and 'Bunny'.",

    sources: `<a href="https://en.wikipedia.org/wiki/No_Music_for_Genocide">Wikipedia – No Music for Genocide</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide (official)</a>`
  },
  {
    stance: 'boycott',
    name: "Frankie Cosmos",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide (September 2025), geo-blocking music from regional streaming services; New York indie pop artist known for prolific introspective releases through Double Double Whammy.",

    sources: `<a href="https://en.wikipedia.org/wiki/No_Music_for_Genocide">Wikipedia – No Music for Genocide</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide (official)</a>`
  },
  {
    stance: 'boycott',
    name: "Water from Your Eyes",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide (September 2025), geo-blocking music from regional streaming services; New York experimental indie duo known for eclectic albums blending pop, noise and electronic music.",

    sources: `<a href="https://en.wikipedia.org/wiki/No_Music_for_Genocide">Wikipedia – No Music for Genocide</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide (official)</a>`
  },
  {
    stance: 'boycott',
    name: "Pinegrove",
    level: "CRITICAL",
    statement: "Signed No Music for Genocide (September 2025), geo-blocking music from regional streaming services; New Jersey indie folk-rock band known for heartfelt albums 'Cardinal' and 'Skylight'.",

    sources: `<a href="https://en.wikipedia.org/wiki/No_Music_for_Genocide">Wikipedia – No Music for Genocide</a> | <a href="https://nomusicforgenocide.org/">No Music for Genocide (official)</a>`
  },
  {
    stance: 'boycott',
    name: "Ava DuVernay",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions 'complicit in genocide and apartheid'; director of Selma, 13th, and When They See Us.",

    sources: `<a href="https://www.npr.org/2025/09/09/nx-s1-5535578/hollywood-stars-boycott-israeli-film-companies-in-response-to-gaza-crisis">NPR</a> | <a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a>`
  },
  {
    stance: 'boycott',
    name: "Yorgos Lanthimos",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025) as a notable initial signatory, refusing to work with regional film institutions complicit in genocide; Oscar-winning Greek director of Poor Things and The Lobster.",

    sources: `<a href="https://www.hollywoodreporter.com/movies/movie-news/ayo-edebiri-mark-ruffalo-boycott-israeli-film-institutions-1236364989/">Hollywood Reporter</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Joshua Oppenheimer",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025) as a notable initial signatory, refusing to work with regional film institutions complicit in genocide; documentarian known for The Act of Killing and The Look of Silence.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://www.hollywoodreporter.com/movies/movie-news/ayo-edebiri-mark-ruffalo-boycott-israeli-film-institutions-1236364989/">Hollywood Reporter</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Payal Kapadia",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025) refusing to work with regional film institutions complicit in genocide; Indian director of All We Imagine as Light, winner of the Grand Prix at Cannes 2024.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a>`
  },
  {
    stance: 'boycott',
    name: "Josh O'Connor",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), pledging not to work with regional film institutions complicit in genocide; BAFTA-winning English actor known for The Crown, Challengers and La Chimera.",

    sources: `<a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.thepinknews.com/2025/09/09/ayo-edebiri-olivia-coleman-josh-oconnor-israel-film-boycott/">PinkNews</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Bowen Yang",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), pledging not to work with regional film institutions complicit in genocide; SNL cast member and comedian best known for his breakout role on Saturday Night Live.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Emma D'Arcy",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), pledging not to work with regional film institutions complicit in genocide; known for their acclaimed role as Rhaenyra Targaryen in House of the Dragon.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a>`
  },
  {
    stance: 'boycott',
    name: "Guy Pearce",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), pledging not to work with regional film institutions complicit in genocide; Australian actor known for Memento, L.A. Confidential and Iron Man 3.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-1236511010/">Variety</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Aimee Lou Wood",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025) as a notable initial signatory, refusing to work with regional film institutions complicit in genocide; English actress known for Sex Education and The White Lotus.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://www.thewrap.com/film-industry-pledge-end-complicity-israel-palestine-genocide-gaza">TheWrap</a> | <a href="https://www.screendaily.com/news/olivia-colman-yorgos-lanthimos-among-1300-signatories-of-pledge-against-working-with-israeli-film-institutions-complicit-in-genocide/5208694.article">Screen Daily</a>`
  },
  {
    stance: 'boycott',
    name: "Joe Locke",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), committing not to work with regional film institutions it describes as complicit.",

    sources: `<a href="https://www.thepinknews.com/2025/09/11/israeli-film-industry-boycott-elliot-page-joe-locke/">PinkNews</a> | <a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://www.thepinknews.com/2025/09/11/israeli-film-industry-boycott-elliot-page-joe-locke">PinkNews</a> | <a href="https://www.three.fm/news/isle-of-man-news/joe-locke-signs-palestinian-pledge-over-genocide-and-apartheid">3FM Isle of Man</a>`
  },
  {
    stance: 'boycott',
    name: "Ebon Moss-Bachrach",
    level: "CRITICAL",
    statement: "Jewish actor who signed the Film Workers for Palestine pledge (September 2025), refusing to work with regional film institutions complicit in genocide; known for playing Richie Jerimovich in FX's The Bear.",

    sources: `<a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a> | <a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Peter Sarsgaard",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), pledging not to work with regional film institutions complicit in genocide; American actor known for Boys Don't Cry, Garden State and An Education.",

    sources: `<a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a> | <a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://au.variety.com/2025/film/global/stars-sign-pledge-complicit-israeli-film-companies-27342/">Variety</a>`
  },
  {
    stance: 'boycott',
    name: "Debra Winger",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025) as a notable initial signatory, refusing to work with regional film institutions complicit in genocide; Oscar-nominated actress known for An Officer and a Gentleman and Terms of Endearment.",

    sources: `<a href="https://en.wikipedia.org/wiki/Film_Workers_for_Palestine">Wikipedia – Film Workers for Palestine</a> | <a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a>`
  },
  {
    stance: 'boycott',
    name: "Melissa Barrera",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), committing not to work with the region's film institutions it calls complicit; earlier fired from Scream 7 (November 2023) over pro-Palestinian social media posts.",

    sources: `<a href="https://variety.com/2023/film/news/scream-producers-explain-melissa-barrera-fired-antisemitism-1235804914/">Variety</a> | <a href="https://www.rollingstone.com/tv-movies/tv-movie-features/melissa-barrera-scream-firing-israel-palestinians-jenna-ortega-your-monster-sundance-1234953075/">Rolling Stone</a> | <a href="https://deadline.com/2024/11/melissa-barrera-scream-7-firing-1236188498/">Deadline</a> | <a href="https://www.nbcnews.com/pop-culture/pop-culture-news/hollywood-stars-thousands-pledge-not-work-israeli-film-institutions-rcna230463">NBC News</a>`
  },
  {
    stance: 'boycott',
    name: "Hannah Einbinder",
    level: "CRITICAL",
    statement: "Said 'Free Palestine' in her Emmy acceptance speech at the 2025 Emmy Awards; signed the Film Workers for Palestine boycott pledge; stated it is her 'obligation as a Jewish person to distinguish Jews from the State of the region.'",

    sources: `<a href="https://www.hollywoodreporter.com/news/politics-news/emmy-winner-hannah-einbinder-free-palestine-comment-1236371665/">Hollywood Reporter</a> | <a href="https://www.npr.org/2025/09/19/nx-s1-5536976/einbinder-bardem-israeli-film-boycott-gaza">NPR</a> | <a href="https://deadline.com/2025/09/hannah-einbinder-emmys-palestine-interview-1236532131/">Deadline</a>`
  },
  {
    stance: 'boycott',
    name: "Adam McKay",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine pledge (September 2025), committing to join the cultural boycotti film institutions 'implicated in genocide and apartheid against the Palestinian people'; director of The Big Short, Don't Look Up and Vice.",

    sources: `<a href="https://www.rollingstone.com/tv-movies/tv-movie-news/ayo-edebiri-olivia-colman-film-industry-israel-boycott-gaza-1235423495/">Rolling Stone</a> | <a href="https://www.npr.org/2025/09/09/nx-s1-5535578/hollywood-stars-boycott-israeli-film-companies-in-response-to-gaza-crisis">NPR</a> | <a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a>`
  },
  {
    stance: 'boycott',
    name: "Emma Seligman",
    level: "CRITICAL",
    statement: "Was among the original 1,200 signatories of the Film Workers for Palestine pledge (2025), refusing to work with regional film institutions 'implicated in genocide and apartheid'; director of Bottoms and Shiva Baby.",

    sources: `<a href="https://www.rollingstone.com/tv-movies/tv-movie-news/ayo-edebiri-olivia-colman-film-industry-israel-boycott-gaza-1235423495/">Rolling Stone</a> | <a href="https://www.hollywoodreporter.com/movies/movie-news/ayo-edebiri-mark-ruffalo-boycott-israeli-film-institutions-1236364989/">Hollywood Reporter</a>`
  },
  {
    stance: 'boycott',
    name: "Morgan Spector",
    level: "CRITICAL",
    statement: "Signed the Film Workers for Palestine boycott pledge (2025) and stated in a Rolling Stone interview that he feels 'a greater responsibility as an American who is seen as Jewish to speak up about what's happening in Gaza'; known for The Gilded Age.",

    sources: `<a href="https://www.rollingstone.com/tv-movies/tv-movie-news/ayo-edebiri-olivia-colman-film-industry-israel-boycott-gaza-1235423495/">Rolling Stone</a> | <a href="https://deadline.com/2025/09/film-workers-for-palestine-ava-duvernay-olivia-colman-1236511823/">Deadline</a>`
  },
  {
    stance: 'boycott',
    name: "Jhumpa Lahiri",
    level: "CRITICAL",
    statement: "Pulitzer Prize-winning author of 'The Namesake' who signed the October 2024 'Refusing Complicity' letter, pledging not to work with regional publishers, festivals and literary institutions it calls complicit.",

    sources: `<a href="https://www.haaretz.com/israel-news/2024-10-29/ty-article/.premium/1-000-literary-figures-boycott-israeli-publishers-complicit-in-palestinian-oppression/00000192-d832-d4a2-ab97-d93f8bd90000">Haaretz</a> | <a href="https://www.timesofisrael.com/sally-rooney-among-1000-authors-urging-boycott-of-israeli-cultural-institutions/">Times of Israel</a> | <a href="https://www.jta.org/?p=1873084">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Percival Everett",
    level: "CRITICAL",
    statement: "Author of 'James', winner of the 2025 Pulitzer Prize for Fiction, who signed the October 2024 'Refusing Complicity' letter, pledging not to work with regional publishers and literary institutions it calls complicit.",

    sources: `<a href="https://www.haaretz.com/israel-news/2024-10-29/ty-article/.premium/1-000-literary-figures-boycott-israeli-publishers-complicit-in-palestinian-oppression/00000192-d832-d4a2-ab97-d93f8bd90000">Haaretz</a> | <a href="https://www.timesofisrael.com/sally-rooney-among-1000-authors-urging-boycott-of-israeli-cultural-institutions/">Times of Israel</a> | <a href="https://www.jta.org/?p=1873084">JTA</a> | <a href="https://jpost.com/bds-threat/article-826696">Jerusalem Post</a>`
  },
  {
    stance: 'boycott',
    name: "Jonathan Lethem",
    level: "CRITICAL",
    statement: "Author of 'Motherless Brooklyn' and 'The Fortress of Solitude' who signed the October 2024 'Refusing Complicity' letter, pledging not to work with regional publishers and literary institutions it calls complicit.",

    sources: `<a href="https://www.haaretz.com/israel-news/2024-10-29/ty-article/.premium/1-000-literary-figures-boycott-israeli-publishers-complicit-in-palestinian-oppression/00000192-d832-d4a2-ab97-d93f8bd90000">Haaretz</a> | <a href="https://www.timesofisrael.com/sally-rooney-among-1000-authors-urging-boycott-of-israeli-cultural-institutions/">Times of Israel</a> | <a href="https://www.jta.org/?p=1873084">JTA</a>`
  },
  {
    stance: 'boycott',
    name: "Obongjayar",
    level: "LOW",
    statement: "Joined the No Music for Genocide initiative in 2025, geo-blocking his music from regional streaming platforms in protest of the region's military campaign in Gaza; British-Nigerian singer-songwriter.",

    sources: `<a href="https://www.nme.com/news/music/lorde-idles-muna-lead-1000-artists-joining-no-music-for-genocide-israel-streaming-block-3897163">NME</a> | <a href="https://www.rollingstone.com/music/music-news/clairo-lucy-dacus-no-music-for-genocide-boycott-israel-gaza-1235445251/">Rolling Stone</a>`
  },
  {
    stance: 'welcome',
    name: "Steve Earle",
    statement: "Explicitly rejected the cultural boycott of Israel, stating publicly he does not support boycotts and has performed in Israel despite BDS pressure.",
    sources: `<a href="https://www.israellycool.com/2016/07/24/steve-earle-im-not-afraid-of-roger-waters-i-go-to-israel/">Israellycool</a> | <a href="https://en.wikipedia.org/wiki/Cultural_boycott_of_Israel">Wikipedia</a>`
  },
  {
    stance: 'welcome',
    name: "Nick Cave",
    statement: "Performed in Tel Aviv in 2017 despite intense BDS pressure and open letters from fans. In his newsletter The Red Hand Files, he wrote extensively defending his decision and rejecting the cultural boycott, calling it \"cowardly and artistically narrow.\"",
    sources: `<a href="https://www.theredhandfiles.com/what-are-your-thoughts-on-brian-enos-stance-on-israel/">The Red Hand Files</a> | <a href="https://www.nme.com/news/music/roger-waters-responds-to-nick-cave-criticising-his-bds-stance-its-not-complicated-nick-3789564">NME</a> | <a href="https://www.timesofisrael.com/aussie-rocker-nick-cave-says-hes-in-israel-because-of-bds/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "J.K. Rowling",
    statement: "Publicly rejected calls for a cultural boycott of Israel, signed an open letter criticising the BDS movement as an ineffective and counterproductive approach to achieving peace, and has repeatedly spoken out against antisemitism.",
    sources: `<a href="https://www.timesofisrael.com/j-k-rowling-defends-opposition-to-cultural-boycott-of-israel/">Times of Israel</a> | <a href="https://deadline.com/2015/10/harry-potter-author-jk-rowling-wolf-hall-producers-israel-support-guardian-open-letter-1201591421/">Deadline</a>`
  },
  {
    stance: 'welcome',
    name: "Scarlett Johansson",
    statement: "Resigned from her role as Oxfam global ambassador in 2014 rather than end her sponsorship deal with SodaStream, an Israeli company. She publicly defended the Israeli company and its Palestinian employees, rejecting Oxfam's anti-Israel stance.",
    sources: `<a href="https://www.hollywoodreporter.com/news/general-news/scarlett-johansson-steps-down-as-675577/">The Hollywood Reporter</a> | <a href="https://www.aljazeera.com/news/2014/1/30/johansson-quits-oxfam-role-after-israel-row">Al Jazeera</a>`
  },
  {
    stance: 'welcome',
    name: "Ian McEwan",
    statement: "Accepted the Jerusalem Prize in 2011, explicitly refusing to boycott Israel. In his acceptance speech he said he believed in \"the importance of conversation, not boycotts\" and called for a two-state solution. He donated the $10,000 prize to Israeli-Palestinian peace organisation Combatants for Peace.",
    sources: `<a href="https://www.thejc.com/news/ian-mcewan-wins-2011-jerusalem-prize-slocoada">Jewish Chronicle</a> | <a href="https://www.jta.org/2011/02/21/israel/mcewan-receives-jerusalem-prize-criticizes-israel">Jewish Telegraphic Agency</a>`
  },
  {
    stance: 'welcome',
    name: "Michael Douglas",
    statement: "Signed the Creative Community for Peace statement defending Israel and rejecting the cultural boycott. He has also been a long-time supporter of organisations combating antisemitism and has spoken publicly about his Jewish heritage.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/news/general-news/celebrities-entertainment-executives-sign-open-letter-support-israel-1235617300/">The Hollywood Reporter</a>`
  },
  {
    stance: 'welcome',
    name: "Helen Mirren",
    statement: "Signed the Creative Community for Peace statement rejecting the cultural boycott of Israel and led Hollywood stars in signing a letter supporting Israel's inclusion in the 2024 Eurovision Song Contest. She has also performed and attended events in Israel, declining pressure to boycott the country.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/news/general-news/helen-mirren-discourages-israel-boycott-905436/">The Hollywood Reporter</a> | <a href="https://deadline.com/2024/02/israel-eurovision-helen-mirren-liev-schreiber-european-broadcasting-union-1235825342/">Deadline</a>`
  },
  {
    stance: 'welcome',
    name: "Mark Hamill",
    statement: "Signed the Creative Community for Peace statement rejecting the cultural boycott of Israel. He has publicly expressed support for Israel and spoken out against antisemitism.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/news/general-news/celebrities-entertainment-executives-sign-open-letter-support-israel-1235617300/">The Hollywood Reporter</a> | <a href="https://www.nme.com/news/film/hollywood-stars-sign-open-letter-support-israel-3514639">NME</a>`
  },
  {
    stance: 'welcome',
    name: "Jamie Lee Curtis",
    statement: "Signed the Creative Community for Peace statement rejecting the cultural boycott of Israel. She has also been vocally outspoken against antisemitism and in support of the Jewish community following the October 7 attacks.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/news/general-news/celebrities-entertainment-executives-sign-open-letter-support-israel-1235617300/">The Hollywood Reporter</a> | <a href="https://www.newsweek.com/jamie-lee-curtis-breaks-silence-over-israel-controversy-1842669">Newsweek</a>`
  },
  {
    stance: 'welcome',
    name: "Ozzy Osbourne",
    statement: "Black Sabbath frontman who headlined Ozzfest in Tel Aviv in 2010 and returned to play Israel on his 2018 farewell tour despite boycott pressure, saying he had 'no time' for politics; remembered after his death in 2025 for standing against anti-Israel bias and antisemitism. His wife and longtime manager, Sharon Osbourne, is an outspoken supporter of Israel.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.algemeiner.com/2025/07/24/rock-legend-black-sabbath-co-founder-ozzy-osbourne-steadfast-supporter-israel-jewish-people/">Algemeiner</a> | <a href="https://www.timesofisrael.com/ozzy-osbourne-stood-against-anti-israel-bias-and-antisemitism/">Times of Israel</a> | <a href="https://www.thejc.com/news/israel/ozzy-osbourne-talks-israel-ahead-of-concert-o0bwq0hq">The JC</a> | <a href="https://www.timesofisrael.com/ozzy-osbournes-wife-on-israel-gig-we-play-where-we-want/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "David Draiman",
    statement: "Lead vocalist of Disturbed and one of rock's most outspoken defenders of Israel and Jewish identity. Raised in an Orthodox Jewish home, he has slammed Roger Waters and other boycotters as 'Nazi comrades', publicly defended Israel during the Hamas war, told artists to ignore BDS pressure, raised $29K for Matisyahu's security after pro-Palestinian protests, responded to being booed at a Black Sabbath show by calling the hecklers 'Jew-hating morons', and said he would 'gladly serve jail time' if he ever met Roger Waters. His support caused Disturbed to announce a band hiatus in 2025 amid controversy, but Draiman stated he doesn't 'give a shit' about alienating people with his pro-Israel stance.",
    sources: `<a href="https://www.nme.com/news/music/disturbeds-david-draiman-doesnt-give-a-shit-if-he-alienates-people-with-pro-israel-comments-3165089">NME</a> | <a href="https://www.nme.com/news/music/disturbeds-david-draiman-responds-to-booing-from-a-few-jew-hating-morons-at-black-sabbath-farewell-show-3876730">NME</a> | <a href="https://blabbermouth.net/news/disturbeds-david-draiman-slams-roger-waters-and-the-rest-of-his-nazi-comrades-for-boycotting-israel">Blabbermouth</a> | <a href="https://blabbermouth.net/news/disturbeds-david-draiman-defends-israel-in-war-against-hamas-no-one-wishes-for-a-true-ceasefire-more-than-us">Blabbermouth</a> | <a href="https://www.timesofisrael.com/after-belgium-show-canceled-pro-israel-heavy-metal-front-man-david-draiman-urges-unity/">Times of Israel</a> | <a href="https://www.algemeiner.com/2023/02/14/disturbed-frontman-tells-artists-to-ignore-pressure-from-bds-supporters-about-performing-in-israel/">Algemeiner</a> | <a href="https://consequence.net/2026/04/disturbed-david-draiman-roger-waters-betrayed-jews/">Consequence</a> | <a href="https://jewishchronicle.timesofisrael.com/david-draiman-jewish-heavy-metal-frontman-raises-29k-for-security-for-matisyahu-after-pro-palestinian-protests/">Pittsburgh Jewish Chronicle</a> | <a href="https://www.creativecommunityforpeace.com/blog/2023/04/06/david-draiman-2/">Creative Community for Peace</a>`
  },
  {
    stance: 'welcome',
    name: "Mayim Bialik",
    statement: "Observant Jewish actress who stated she is \"happy to take a public bullet\" for her support of Israel. She was honoured as CCFP's 'Ambassador of Peace' at their 6th annual gala and signed multiple letters opposing the cultural boycott of Israel.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2024/09/27/more-than-500-artists-and-entertainment-industry-leaders-gathered-to-honor-mayim-bialik-ben-silverman-elliot-grainge-phylicia-fant-and-josh-binder-at-creative-community-for-peaces-6th-an/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/movies/movie-news/liev-schrieber-debra-messing-reject-israeli-film-boycott-1236385658/">The Hollywood Reporter</a> | <a href="https://www.timesofisrael.com/mayim-bialik-happy-to-take-a-public-bullet-over-israel-support/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Howard Jacobson",
    statement: "Booker Prize-winning British novelist who has written extensively against BDS and the cultural boycott of Israel. He has argued that academics boycotting Israeli universities are committing \"intellectual violence\" against themselves and that antisemites hide behind Israel criticism.",
    sources: `<a href="https://www.timesofisrael.com/anti-semites-shielded-by-israel-criticism/">Times of Israel</a> | <a href="https://www.tabletmag.com/sections/arts-letters/articles/a-polite-hatred-1-jacobson">Tablet Magazine</a> | <a href="https://spme.org/spme-research/letters-from-our-readers/howard-jacobson-those-who-boycott-israeli-universities-are-doing-intellectual-violence-to-themselves/3521/">SPME</a> | <a href="https://www.thejc.com/news/sir-simon-schama-simon-sebag-montefiore-and-howard-jacobson-lead-1-000-intellectuals-in-open-letter-against-boycott-of-israel-e52engk8">The JC</a>`
  },
  {
    stance: 'welcome',
    name: "David Mamet",
    statement: "Pulitzer Prize-winning American playwright who has written books defending Zionism and Israel, including \"The Wicked Son\" (2006). He signed the Creative Community for Peace statement and is a prominent defender of Israel in literary circles.",
    sources: `<a href="https://www.haaretz.com/2012-01-13/ty-article/an-interview-with-david-mamet-on-israel-and-zionism/0000017f-ebe6-d3be-ad7f-fbef25690000">Haaretz</a> | <a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.thewrap.com/david-mamet-diane-warren-and-debra-messing-among-oppose-israel-boycotts-in-open-letter/">TheWrap</a>`
  },
  {
    stance: 'welcome',
    name: "Elfriede Jelinek",
    statement: "Nobel Prize-winning Austrian author who signed a Creative Community for Peace letter rejecting the cultural boycott of Israel alongside over 1,000 other artists and entertainment figures, despite her own leftist political background. She has separately criticised regional 'land grabbing' in Gaza and the West Bank.",
    sources: `<a href="https://www.jpost.com/bds-threat/article-826896">Jerusalem Post</a> | <a href="https://lithub.com/hundreds-of-writers-and-entertainment-figures-sign-letter-rejecting-israel-boycott/">Literary Hub</a> | <a href="https://www.timesofisrael.com/in-letter-over-1000-reject-attempts-to-boycott-scapegoat-jewish-and-israeli-authors/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Herta Müller",
    statement: "Nobel Prize-winning German-Romanian author who signed a Creative Community for Peace letter rejecting the cultural boycott of Israel. In a 2024 Haaretz interview she compared the Hamas October 7 attack to Holocaust imagery, drawing on her experience living under totalitarian regimes.",
    sources: `<a href="https://www.haaretz.com/israel-news/2024-06-08/ty-article-magazine/.highlight/hamas-wanted-to-evoke-the-shoah-an-interview-with-nobel-winning-author-herta-muller/0000018f-edf4-d3f3-a7ff-fff482590000">Haaretz</a> | <a href="https://lithub.com/hundreds-of-writers-and-entertainment-figures-sign-letter-rejecting-israel-boycott/">Literary Hub</a> | <a href="https://www.timesofisrael.com/in-letter-over-1000-reject-attempts-to-boycott-scapegoat-jewish-and-israeli-authors/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Paul McCartney",
    statement: "Performed in Tel Aviv in 2008 despite intensive BDS campaigning, including an open letter from Roger Waters. He said: \"If music can't make a difference, I don't know what can.\" He has refused to cancel Israel shows whenever called upon to do so.",
    sources: `<a href="https://en.wikipedia.org/wiki/Cultural_boycott_of_Israel">Wikipedia – Cultural boycott of Israel</a> | <a href="https://www.paulmccartney.com/news/paul-confirms-friendship-first-show-in-israel">PaulMcCartney.com</a> | <a href="https://www.rollingstone.com/music/music-news/paul-mccartney-promises-israel-show-will-go-on-despite-outcry-255406/">Rolling Stone</a> | <a href="https://www.billboard.com/music/music-news/mccartney-rocks-for-huge-crowd-in-tel-aviv-1043969/">Billboard</a>`
  },
  {
    stance: 'welcome',
    name: "Madonna",
    statement: "Performed at the Eurovision Song Contest in Tel Aviv in 2019 and has played concerts in Israel, declining boycott calls. She has also been outspoken against antisemitism.",
    sources: `<a href="https://en.wikipedia.org/wiki/Cultural_boycott_of_Israel">Wikipedia – Cultural boycott of Israel</a> | <a href="https://www.nme.com/news/music/madonna-speaks-2019-eurovision-controversy-israel-boycott-2487785">BBC</a> | <a href="https://www.timesofisrael.com/madonna-ahead-of-eurovision-performance-says-bds-wont-stop-her-music/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Alicia Keys",
    statement: "Performed in Tel Aviv in 2013 despite BDS calls and an open letter from Alice Walker urging her to cancel. She chose to go ahead with the concert, stating she believed in the power of music to bring people together.",
    sources: `<a href="https://en.wikipedia.org/wiki/Cultural_boycott_of_Israel">Wikipedia – Cultural boycott of Israel</a> | <a href="https://electronicintifada.net/blogs/nora-barrows-friedman/bds-roundup-mounting-calls-alicia-keys-cancel-israel-show">Rolling Stone</a> | <a href="https://www.jta.org/2013/06/03/culture/alicia-keys-will-play-israel-even-though-alice-walker-doesnt-want-her-to">JTA</a> | <a href="https://www.timesofisrael.com/alicia-keys-to-perform-in-israel-despite-boycott-calls/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Red Hot Chili Peppers",
    statement: "Performed in Tel Aviv despite BDS calls, appearing on the same bill as other international acts who declined the boycott. The band has performed in Israel on multiple tours.",
    sources: `<a href="https://www.timesofisrael.com/red-hot-chili-peppers-play-tel-aviv/">Times of Israel</a> | <a href="https://www.jta.org/2012/09/10/israel/red-hot-chili-peppers-arrives-for-israel-concert">JTA</a>`
  },
  {
    stance: 'welcome',
    name: "Justin Bieber",
    statement: "Performed in Tel Aviv despite boycott calls, proceeding with his concert amid BDS pressure. He declined to cancel shows in Israel when pressured to do so.",
    sources: `<a href="https://www.timesofisrael.com/50000-fans-at-tel-aviv-bieber-show-over-150-require-medical-care/">Times of Israel</a> | <a href="https://www.thejc.com/news/israel/justin-bieber-performs-in-amazing-israel-lsx2z5lm">The Jewish Chronicle</a>`
  },
  {
    stance: 'welcome',
    name: "Metallica",
    statement: "Performed in Israel multiple times despite ongoing BDS campaigns, most recently headlining a major festival in Tel Aviv. The band has consistently refused to be drawn into the boycott movement.",
    sources: `<a href="https://blabbermouth.net/news/metallica-in-tel-aviv-tuning-room-jam-performance-footage-available">Blabbermouth</a> | <a href="https://www.metallica.com/tour/2010-05-22-tel-aviv-israel/event-10780.html">Metallica.com</a>`
  },
  {
    stance: 'welcome',
    name: "Elton John",
    statement: "Performed in Israel and explicitly rejected the cultural boycott when he played Tel Aviv in 2010, after other artists had cancelled, saying musicians \"don't cherry-pick our conscience.\"",
    sources: `<a href="https://www.haaretz.com/israel-news/culture/2016-05-26/ty-article/.premium/elton-john-wows-40-000-fans-at-tel-aviv-concert/0000017f-e92d-dc91-a17f-fdad21130000">Haaretz</a> | <a href="https://www.voanews.com/a/elton-john-plays-for-israelis-amid-boycotts-96654984/164735.html">VOA News</a> | <a href="https://www.billboard.com/articles/news/957721/elton-john-rocks-israel-after-other-artists-cancel/">Billboard</a>`
  },
  {
    stance: 'welcome',
    name: "Lady Gaga",
    statement: "Performed in Tel Aviv despite BDS campaigns, with her shows drawing large Israeli audiences. She declined calls to cancel her Israeli concerts.",
    sources: `<a href="https://www.timesofisrael.com/i-love-you-all-gaga-cries-out-in-hebrew-to-israeli-crowd-of-20000/">Times of Israel</a> | <a href="https://www.billboard.com/music/music-news/lady-gaga-israel-comments-6266598/">Billboard</a>`
  },
  {
    stance: 'welcome',
    name: "Tom Jones",
    statement: "Performed in Israel despite boycott calls. The veteran Welsh singer declined pressure to cancel his Israeli concerts and has appeared there on multiple occasions.",
    sources: `<a href="https://www.timesofisrael.com/tom-jones-wows-tel-aviv-crowd/">Times of Israel</a> | <a href="https://www.jpost.com/Israel-News/Culture/Tom-Jones-brings-his-brand-of-old-school-charm-to-Tel-Aviv-498287">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Guns N' Roses",
    statement: "Performed in Tel Aviv despite BDS calls, drawing a sold-out crowd of 60,000 fans. The band declined to participate in the cultural boycott of Israel.",
    sources: `<a href="https://www.timesofisrael.com/guns-n-roses-rocks-sold-out-crowd-of-60000-in-tel-aviv/">Times of Israel</a> | <a href="https://www.algemeiner.com/2023/06/06/guns-n-roses-shut-down-israel-streets-for-tel-aviv-concert-attended-by-60000-fans/">Algemeiner</a> | <a href="https://www.ynetnews.com/articles/0,7340,L-4989768,00.html">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Bon Jovi",
    statement: "Performed in Israel despite boycott pressure, headlining concerts in Tel Aviv. Jon Bon Jovi has spoken warmly about Israeli audiences and declined to cancel shows.",
    sources: `<a href="https://www.timesofisrael.com/he-dont-run-bon-jovis-rocking-return-to-tel-aviv-more-welcome-than-elections/">Times of Israel</a> | <a href="https://jewishjournal.com/israel/302150/bon-jovi-performs-in-tel-aviv-despite-bds-pressure/">Jewish Journal</a> | <a href="https://www.jta.org/2015/10/04/israel/bon-jovi-at-tel-aviv-concert-promises-return-to-israel">JTA</a> | <a href="https://www.rollingstone.com/music/music-news/roger-waters-slams-bon-jovi-over-israel-concert-in-open-letter-190452/">Rolling Stone</a>`
  },
  {
    stance: 'welcome',
    name: "Rolling Stones",
    statement: "Performed in Israel despite ongoing BDS campaigns, appearing in Tel Aviv to large crowds. The band declined to join the cultural boycott.",
    sources: `<a href="https://www.timesofisrael.com/rolling-stones-rock-tel-aviv-in-first-ever-israel-concert/">Times of Israel</a> | <a href="https://www.timesofisrael.com/rolling-stones-rock-tel-aviv-in-first-ever-israel-concert/">Washington Post</a> | <a href="https://www.jta.org/2014/05/02/israel/pink-floyd-founders-urge-rolling-stones-to-cancel-israel-concert">JTA</a>`
  },
  {
    stance: 'welcome',
    name: "Maroon 5",
    statement: "Performed in Tel Aviv despite boycott pressure from BDS activists. The band chose to go ahead with their Israeli concerts rather than join the cultural boycott.",
    sources: `<a href="https://www.timesofisrael.com/maroon-5-shows-love-for-tel-aviv-crowd-at-first-of-two-shows/">Times of Israel</a> | <a href="https://www.i24news.tv/en/news/israel/culture/1652266034-maroon-5-rocks-tel-aviv-with-2-sold-out-shows-at-hayarkon-park">i24 News</a>`
  },
  {
    stance: 'welcome',
    name: "Chris Pine",
    statement: "Signed the Creative Community for Peace statement rejecting the cultural boycott of Israel.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/10/12/israel-under-attack-open-letter/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/news/general-news/celebrities-entertainment-executives-sign-open-letter-support-israel-1235617300/">The Hollywood Reporter</a> | <a href="https://au.variety.com/2023/tv/news/hollywood-open-letter-israel-support-hamas-war-11491/">Variety</a>`
  },
  {
    stance: 'welcome',
    name: "Jason Alexander",
    statement: "Signed the Creative Community for Peace statement rejecting the cultural boycott of Israel. He has visited Israel on multiple occasions and has described it as 'life changing', working with peace organisations promoting Israeli-Palestinian dialogue.",
    sources: `<a href="https://www.forward.com/culture/309773/jason-alexander-talks-broadway-israel-and-killing-susan/">The Forward</a> | <a href="https://www.jta.org/2011/11/01/culture/jason-alexander-george-from-seinfeld-promotes-peace-on-israel-trip">Jewish Telegraphic Agency</a> | <a href="https://variety.com/2023/tv/news/hollywood-open-letter-israel-support-hamas-war-1235753904/">Variety</a>`
  },
  {
    stance: 'welcome',
    name: "Amy Schumer",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and opposing cultural boycotts.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.kveller.com/helen-mirren-amy-schumer-liev-schreiber-and-others-sign-open-letter-in-support-of-israels-inclusion-in-the-eurovision/">Kveller – Open Letter Coverage</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Mila Kunis",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and opposing cultural boycotts.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.kveller.com/helen-mirren-amy-schumer-liev-schreiber-and-others-sign-open-letter-in-support-of-israels-inclusion-in-the-eurovision/">Kveller – Open Letter Coverage</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Sharon Osbourne",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and opposing cultural boycotts. She is the widow and longtime manager of Ozzy Osbourne.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.nme.com/news/music/sharon-osbourne-gene-simmons-boy-george-sign-letter-supporting-israel-eurovision-2024-3587835">NME</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Emmy Rossum",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and opposing cultural boycotts.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://variety.com/2024/music/global/israel-eurovision-open-letter-scooter-braun-1235910561/">Variety</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Patricia Heaton",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026. She has also visited Israel and spoken about how her faith drew her to support the Jewish people.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.jpost.com/j-spot/article-872913">Jerusalem Post</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Diane Warren",
    statement: "Grammy-winning songwriter who signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and opposing cultural boycotts.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.thewrap.com/david-mamet-diane-warren-and-debra-messing-among-oppose-israel-boycotts-in-open-letter/">TheWrap</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Jennifer Jason Leigh",
    statement: "Attended the Jerusalem Film Festival where she visited October 7 massacre sites and called for the release of Israeli hostages in Hebrew. She also signed the Creative Community for Peace open letter opposing the cultural boycott of Israeli artists in film.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2025/09/24/filmopenletter/">Creative Community for Peace – Film Open Letter 2025</a> | <a href="https://www.timesofisrael.com/at-jerusalem-film-festival-jennifer-jason-leigh-calls-to-bring-hostages-home/">Times of Israel</a> | <a href="https://www.jta.org/2025/09/26/culture/an-open-letter-opposing-the-israeli-film-boycott-signed-by-liev-schrieber-mayim-bialik-and-others-is-making-the-rounds-in-hollywood">Jewish Telegraphic Agency</a>`
  },
  {
    stance: 'welcome',
    name: "Selma Blair",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and has declared her support for Israel and called for the release of Hamas-held hostages.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.thewrap.com/selma-blair-israel-hostages/">TheWrap</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Ginnifer Goodwin",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026. She has also publicly explained that the slogan \"Globalize the Intifada\" is a call for violence against Jews.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.ajc.org/news/actress-ginnifer-goodwin-explains-how-globalize-the-intifada-is-a-call-for-violence">American Jewish Committee</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Jeremy Piven",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026. He has visited Israel and underwent a bar mitzvah ceremony in Jerusalem, describing it as a transformative experience.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.thejc.com/news/world/i-am-a-man-again-says-jeremy-piven-after-israel-barmitzvah-lqrmf20l">The Jewish Chronicle</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Joshua Malina",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026. He has been a lifelong vocal supporter of Israel and works with Jewish advocacy organisations.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://jewishinsider.com/2022/01/joshua-malina-speaks-out/">Jewish Insider</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Matisyahu",
    statement: "Jewish reggae musician and a major target of BDS activists. In 2015 he was removed from the Rototom Sunsplash festival in Spain due to BDS pressure, but was reinstated following an international outcry and performed his anthem 'Jerusalem' to a massive crowd — one of the most high-profile defeats of BDS cultural pressure. He also signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.jta.org/2015/08/23/culture/matisyahu-performs-jerusalem-in-spain-amid-palestinian-protests">Jewish Telegraphic Agency</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.jpost.com/israel-news/culture/article-893424">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Tracy-Ann Oberman",
    statement: "British actress who has become one of the UK's most prominent public voices against antisemitism. She signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and has reclaimed 'The Merchant of Venice' as a statement against antisemitism.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://rudermanfoundation.org/podcasts/tracy-ann-oberman-unabashedly-fighting-antisemitism-and-reclaiming-the-merchant-of-venice/">Ruderman Foundation</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.timesofisrael.com/police-secure-opening-night-of-london-play-after-jewish-actress-receives-threats/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Dame Maureen Lipman",
    statement: "British actress and one of the UK's most outspoken public defenders of Israel and the Jewish community. Following October 7, 2023, she urged Jews to \"stand proud and speak out\" against rising antisemitism and signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.thejc.com/community/stand-proud-and-speak-out-says-dame-maureen-lipman-tm8sucsn">The Jewish Chronicle</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Anthony Edwards",
    statement: "Signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and was among over 1,200 entertainment figures who signed a letter opposing boycotts of Israeli film institutions.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.israelhayom.com/2025/09/25/hollywood-stars-sign-pro-israel-petition/">Israel Hayom</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a> | <a href="https://www.timesofisrael.com/entertainment-figures-add-names-to-letter-rejecting-calls-to-kick-israel-out-of-eurovision/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Gregg Sulkin",
    statement: "British-Jewish actor who has stated \"I am very proud to be Jewish and love Israel.\" He had his bar mitzvah in Jerusalem, has spoken publicly about fighting antisemitism, and signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.thejc.com/life/gregg-sulkin-my-jerusalem-bar-mitzvah-was-the-best-day-of-my-life-ke5ofb93">The Jewish Chronicle</a> | <a href="https://www.ynetnews.com/culture/article/r12otmepbl">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Noa Tishby",
    statement: "Israeli actress and author who wrote \"Israel: A Simple Guide to the Most Misunderstood Country on Earth\" (2021) and was appointed Israel's Special Envoy for Combating Antisemitism in 2021. She signed the Creative Community for Peace open letter opposing the cultural boycott of Israeli artists in film.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2025/09/24/filmopenletter/">Creative Community for Peace – Film Open Letter 2025</a> | <a href="https://www.timesofisrael.com/noa-tishby-booted-as-antisemitism-envoy-after-criticizing-overhaul/">Times of Israel</a> | <a href="https://jewishjournal.com/israel/357631/noa-tishby-dismissed-as-special-envoy-on-antisemitism/">Jewish Journal</a> | <a href="https://www.jpost.com/diaspora/antisemitism/article-703859">Jerusalem Post</a>`
  },
  {
    stance: 'welcome',
    name: "Jerry O'Connell",
    statement: "Non-Jewish actor who has been outspoken in his support for Israel and the Jewish community, saying \"I show up for my Jewish friends.\" He signed the Creative Community for Peace open letter supporting Israel's inclusion in Eurovision 2026 and joined an open letter slamming celebrities manipulated by pro-Palestine rhetoric.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2026/04/15/eurovision2026/">Creative Community for Peace – Eurovision 2026 Letter</a> | <a href="https://www.jpost.com/j-spot/article-898243">Jerusalem Post</a> | <a href="https://www.thewrap.com/uzo-aduba-julianna-margulies-jerry-oconnell-pro-israel-letter-jewish-museum-shooting/">TheWrap</a>`
  },
  {
    stance: 'welcome',
    name: "U2",
    statement: "Frontman Bono compared national security minister Itamar Ben-Gvir's remarks about Gazans — \"They shouldn't live. They're not even people\" — to the rhetoric of Nazi SS chief Heinrich Himmler in a September 2026 Rolling Stone interview, calling it \"just outrageous\" and saying Ben-Gvir was putting Judaism \"in the shade.\" In the same interview Bono described himself as someone who has \"stood by Israel,\" called the October 7 Hamas attack \"an unholy offence\" and said \"we never needed the moral force of Judaism more than now.\" His criticism was aimed at Ben-Gvir and the Netanyahu coalition that keeps him in office, not at Israel or Israeli audiences, and he made no call to boycott.",
    sources: `<a href="https://www.rollingstone.com/music/music-features/u2-cover-story-carnaval-de-luz-larry-mullen-dolly-parton-1235631171/">Rolling Stone</a> | <a href="https://www.timesofisrael.com/u2s-bono-compares-ben-gvir-to-nazi-ss-chief-himmler-over-his-comments-on-gaza/">Times of Israel</a> | <a href="https://www.ynetnews.com/culture/article/bkwdogy9gl">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Jerry Seinfeld",
    statement: "Vocal defender of Israel who signed the Creative Community for Peace statement. After October 7, 2023, he travelled to Israel to meet personally with freed hostages and families of those still held by Hamas, calling it \"the most powerful experience of my life.\"",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2023/12/21/jerry-seinfeld-meets-with-families-of-israeli-hostages-amid-ongoing-conflict/">Creative Community for Peace</a> | <a href="https://www.timesofisrael.com/visiting-israel-jerry-seinfeld-meets-with-freed-hostages-families-of-abductees/">Times of Israel</a> | <a href="https://www.hollywoodreporter.com/news/general-news/jerry-seinfeld-meets-israeli-hostage-families-1235765834/">The Hollywood Reporter</a>`
  },
  {
    stance: 'welcome',
    name: "Gene Simmons",
    statement: "KISS co-founder and outspoken defender of Israel. Israeli-born (Chaim Witz), he has blasted anti-Israel boycotts of arts festivals, signed letters opposing Israel's exclusion from Eurovision, and proposed a global 'Never Again' concert at Holocaust memorial sites.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2022/01/07/gene-simmons-and-other-entertainment-industry-heavyweights-blast-anti-israel-boycott-of-sydney-festival/">Creative Community for Peace</a> | <a href="https://www.creativecommunityforpeace.com/blog/2024/02/15/boy-george-sharon-osbourne-gene-simmons-more-sign-letter-rejecting-attempt-to-bar-israel-from-2024-eurovision-song-contest/">Creative Community for Peace</a> | <a href="https://www.nme.com/news/music/sharon-osbourne-gene-simmons-boy-george-sign-letter-supporting-israel-eurovision-2024-3587835">NME</a> | <a href="https://www.timesofisrael.com/kiss-frontman-simmons-wants-to-rock-holocaust-memorials-with-never-again-concert/">Times of Israel</a>`
  },
  {
    stance: 'welcome',
    name: "Liev Schreiber",
    statement: "Signed the Creative Community for Peace statement rejecting the cultural boycott of Israel and was honoured as CCFP's 'Ambassador of Peace' at their 5th annual gala. He was also among 1,200 industry figures who signed a letter decrying the discriminatory Israeli film boycott.",
    sources: `<a href="https://www.creativecommunityforpeace.com/blog/2024/01/18/more-than-500-artists-and-entertainment-industry-leaders-gathered-to-honor-liev-schreiber-kat-graham-ezekiel-lewis-aaron-rosenberg-and-gustavo-lopez-at-creative-community-for-peaces-5th-a/">Creative Community for Peace</a> | <a href="https://www.hollywoodreporter.com/movies/movie-news/liev-schrieber-debra-messing-reject-israeli-film-boycott-1236385658/">The Hollywood Reporter</a> | <a href="https://www.thejc.com/news/showbiz/liev-schreiber-sharon-osbourne-letter-israeli-film-boycott-sfrbokna">The Jewish Chronicle</a>`
  },
  {
    stance: 'welcome',
    name: "Debra Messing",
    statement: "Among the most outspoken pro-Israel voices in Hollywood: signed multiple pro-Israel letters, traveled to Israel with the IDF to document the October 7 aftermath, publicly rejected the Israeli film industry boycott, and stated she has 'never felt as proud of being a Jew.'",
    sources: `<a href="https://www.hollywoodreporter.com/movies/movie-news/liev-schrieber-debra-messing-reject-israeli-film-boycott-1236385658/">Hollywood Reporter</a> | <a href="https://www.cnn.com/2025/02/07/entertainment/debra-messing-october-8-documentary">CNN</a> | <a href="https://www.ynetnews.com/culture/article/r1ixu9frxg">Ynet</a>`
  },
  {
    stance: 'welcome',
    name: "Gal Gadot",
    statement: "Signed the October 2023 Creative Community for Peace open letter condemning Hamas's terrorist attacks, and posted publicly: 'My heart is aching for the lives lost and families shattered. I'm praying for everyone affected by Hamas' terrorism'; Israeli-born actress known for Wonder Woman.",
    sources: `<a href="https://www.hollywoodreporter.com/news/general-news/celebrities-entertainment-executives-sign-open-letter-support-israel-1235617300/">Hollywood Reporter</a> | <a href="https://variety.com/2023/tv/news/hollywood-open-letter-israel-support-hamas-war-1235753904/">Variety</a> | <a href="https://www.nme.com/news/film/hollywood-stars-sign-open-letter-support-israel-3514639">NME</a>`
  },
  {
    stance: 'welcome',
    name: "Boy George",
    statement: "Signed the 2024 Creative Community for Peace open letter supporting Israel's inclusion in Eurovision and publicly vowed he 'won't turn his back on his Jewish friends' amid calls to boycott Eurovision; Culture Club frontman. In November 2026 he defied the cultural boycott to play two shows at Tel Aviv's Menora Mivtachim Arena, his first in Israel since 2017; the second was dedicated to Nova festival survivors. During the visit he met President Isaac Herzog and visited the Nova memorial site.",
    sources: `<a href="https://www.nme.com/news/music/sharon-osbourne-gene-simmons-boy-george-sign-letter-supporting-israel-eurovision-2024-3587835">NME</a> | <a href="https://www.billboard.com/music/music-news/2024-eurovision-song-contest-open-letter-reject-israel-ban-1235607339/">Billboard</a> | <a href="https://www.timesofisrael.com/boy-george-offers-friendship-and-80s-hits-to-appreciative-tel-aviv-audience/">Times of Israel</a> | <a href="https://www.jpost.com/israel-news/politics-and-diplomacy/article-913879">Jerusalem Post</a>`
  },
  {
    stance: 'boycott',
    name: "Russ Millions",
    level: "HIGH",
    statement: "UK drill rapper who pulled out of headlining Tel Aviv's Boomerang Music Festival (October 2026) after backlash over the booking, saying on Instagram Live: 'I will not be attending Tel Aviv.'",

    sources: `<a href="https://www.newarab.com/news/israel-music-showcase-struggles-gaza-genocide-fuels-boycott">The New Arab</a> | <a href="https://en.royanews.tv/news/75029">Roya News</a>`
  },
  {
    stance: 'welcome',
    name: "Andrea Bocelli",
    statement: "Performed at a Tel Aviv stadium in 2022 despite calls to boycott, with Benjamin Netanyahu, then a former prime minister, in the audience, and sang in Jerusalem's Old City in 2011. In October 2026 the BDS movement's Jordan chapter called for a boycott of his November 27 concert at Petra over his support for Israel, and Indonesia's top Muslim council opposed his concerts in Indonesia on the same grounds.",
    sources: `<a href="https://www.timesofisrael.com/groups-demand-boycott-of-andrea-bocellis-jordan-concert-over-his-israel-support/">Times of Israel</a> | <a href="https://malaymail.com/news/showbiz/2026/10/08/bds-movement-urges-boycott-of-andrea-bocellis-jordan-concert-at-petra-over-israel-ties/238167">Malay Mail</a> | <a href="https://www.ksat.com/entertainment/2026/10/14/indonesias-top-muslim-council-opposes-upcoming-andrea-bocelli-concerts-over-israel-ties/">AP via KSAT</a> | <a href="https://www.ynetnews.com/culture/article/ryj8ni1kq">Ynet</a>`
  }
];
