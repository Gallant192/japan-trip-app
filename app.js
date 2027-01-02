"use strict";
{
const D={
tokyo:{
  name:"Tokyo",color:"#ffc23d",ink:"#1d2a52",mode:"transit",
  center:{n:"Shinjuku Station",lat:35.6896,lng:139.7006},
  places:[
  {n:"disk union Anime Song Game Music Store",c:"vinyl",lat:35.690641,lng:139.703855,a:"Yamada Bldg. 1F, 3-31-4 Shinjuku, Shinjuku-ku",h:"About 12–8pm weekdays, 11am–8pm weekends",d:"The only disk union branch dedicated to anime and game soundtracks, on vinyl and CD. A Showa-era pop shop upstairs on 2F also has used anime and game CDs. 1 min from Shinjuku-sanchome Station."},
  {n:"Surugaya Akihabara (game store)",c:"games",lat:35.70183,lng:139.7711118,a:"Le Plateau Kyowa 2F, 3-15-4 Sotokanda, Chiyoda",h:"11am–9pm weekdays, 10am–9pm weekends",d:"Good prices and a big selection, from Famicom to Switch. Small and up a flight of stairs. Several Surugaya branches are nearby; this one is the game store."},
  {n:"Super Potato",c:"games",lat:35.6993952,lng:139.7707154,a:"Kitabayashi Bldg. 3F–5F, 1-11-2 Sotokanda, Chiyoda",h:"11am–8pm daily",d:"The most famous retro shop and the biggest selection, but the highest prices. Clear labels on whether items work and are boxed. Retro candy on the top floor."},
  {n:"Retro Game Camp",c:"games",lat:35.7011989,lng:139.7712715,a:"Shin-Suehiro Bldg., 3-14-7 Sotokanda, Chiyoda",h:"11am–8pm (8:20pm weekends)",d:"Tiny and cramped but packed with retro games and tech. Good selection; go earlier than the original blogger, who arrived just before closing."},
  {n:"Mandarake Nakano",c:"anime",lat:35.7089689,lng:139.6657328,a:"Nakano Broadway, 5-52-15 Nakano, Nakano City",h:"12–8pm daily",d:"Mandarake's home base: many small shops spread through the Nakano Broadway mall, including games and music. A calmer alternative to Akihabara."},
  {n:"Mandarake Shibuya",c:"anime",lat:35.6615247,lng:139.6977267,a:"Shibuya BEAM B2F, 31-2 Udagawacho, Shibuya",h:"12–8pm daily",d:"Mostly used anime and manga with a small used-game section, on one large basement floor."},
  {n:"Tower Records Shibuya",c:"vinyl",lat:35.6619049,lng:139.7010906,a:"1-22-14 Jinnan, Shibuya",h:"11am–10pm daily",d:"Several floors of new music including vinyl. Tax-free for visitors."},
  {n:"Bic Camera Shibuya East",c:"electronics",lat:35.6599174,lng:139.7020684,a:"Shibuya Toei Plaza 1F–5F, 1-24-12 Shibuya",h:"10am–10pm daily",d:"Modern consoles and new games rather than retro. Handy for chargers and adapters too."},
  {n:"Pokémon Center Mega Tokyo",c:"pokemon",lat:35.7289056,lng:139.7193245,a:"Sunshine City Alpa 2F, 3-1-2 Higashi-Ikebukuro, Toshima",h:"10am–8pm daily",d:"Japan's largest Pokémon Center, with Pikachu Sweets café, a Pokémon GO Lab and a card-game area. It reopened in August 2026 after a long closure and may limit entry, so check the official site before going."},
  {n:"Pokémon Center Tokyo DX & Pokémon Café",c:"pokemon",lat:35.6802902,lng:139.7742695,a:"Nihonbashi Takashimaya S.C. East Bldg. 5F, 2-11-2 Nihonbashi, Chuo",h:"10:30am–9pm daily",d:"Big, usually calmer flagship store. The Pokémon Café next door needs a reservation made well in advance online."},
  {n:"Shibuya PARCO: Pokémon, Nintendo & Gundam",c:"gundam",lat:35.6620484,lng:139.6987767,a:"Shibuya PARCO, 15-1 Udagawacho, Shibuya (Pokémon Center 6F, Gundam Base 5F)",h:"Pokémon 10am–9pm · Gundam Base 11am–9pm",d:"One building for three fandoms: Pokémon Center Shibuya with its life-size Mewtwo, Nintendo TOKYO, and THE GUNDAM BASE SHIBUYA, which opened on Nov 20, 2026. A short walk from Mandarake and Tower Records."},
  {n:"THE GUNDAM BASE TOKYO",c:"gundam",lat:35.6254768,lng:139.7761383,a:"DiverCity Tokyo Plaza 7F, 1-1-10 Aomi, Koto (Odaiba)",h:"11am–8pm weekdays, 10am–9pm weekends",d:"The main Gunpla store: over 2,000 kits for sale, Base-limited kits and huge model displays. The life-size Unicorn Gundam outside was retired in August 2026. Odaiba is also where Digimon Adventure's finale is set."},
  {n:"Hikarigaoka (Digimon Adventure)",c:"digimon",lat:35.766377,lng:139.629484,a:"Hikarigaoka Park, 4-1-1 Hikarigaoka, Nerima",h:"Open 24 hours",d:"The housing estates and streets around here are Taichi and Hikari's neighbourhood from Digimon Adventure (1999). A pilgrimage walk rather than a shop. There's no permanent Digimon store, so watch for pop-ups at Animate, Odaiba malls and Shibuya 109."},
  {n:"animate Ikebukuro",c:"anime",lat:35.7311443,lng:139.7154592,a:"1-20-7 Higashi-Ikebukuro, Toshima",h:"10am–9pm daily",d:"The flagship of Japan's biggest anime chain: many floors of new manga, figures and character goods. Pair it with Pokémon Center Mega Tokyo and Shin-Bungeiza, all in Ikebukuro."},
  {n:"Ghibli Museum",c:"museum",lat:35.696238,lng:139.5704317,a:"1-1-83 Shimorenjaku, Mitaka",h:"10am–6pm, closed Tuesdays",d:"Studio Ghibli's own museum, with an exclusive short film you can only see here. Tickets must be bought in advance online and sell out fast, so book as soon as you know your dates."},
  {n:"Shin-Bungeiza",c:"movies",lat:35.7325666,lng:139.7137396,a:"Maruhan Ikebukuro Bldg. 3F, 1-43-5 Higashi-Ikebukuro, Toshima",h:"Check schedule",d:"Ikebukuro revival house showing older films, anime regularly among them, as double bills and Saturday all-nighters (about 10pm–6am). Check shin-bungeiza.com for the programme. Screenings are in Japanese with no English subtitles."},
  {n:"Shinjuku Wald 9",c:"movies",lat:35.6901053,lng:139.7058564,a:"Shinjuku Sanchome East Bldg. 9F, 3-1-26 Shinjuku",h:"Early morning to late night",d:"Big modern cinema near the disk union anime shop that shows the current anime releases. Book seats online in advance for popular films."}
  ],
  tips:[
   ["Akihabara in one go","Surugaya, Super Potato and Retro Game Camp are all within a few minutes' walk of each other near JR Akihabara Station."],
   ["Shinjuku pair","The disk union anime/game shop and Shinjuku Wald 9 cinema are a few minutes apart near Shinjuku-sanchome Station."],
   ["Shibuya cluster","Mandarake, Tower Records and Bic Camera are all a short walk from Shibuya Station."],
   ["Shops open late","Most open around 11am or noon, so plan mornings for sightseeing and afternoons for digging."],
   ["Ikebukuro day","Pokémon Center Mega Tokyo, animate's flagship and Shin-Bungeiza cinema are all a short walk apart."],
   ["Book ahead","Ghibli Museum tickets and Pokémon Café seats are reservation-only and go fast."],
   ["Movies are in Japanese","Anime in Japanese cinemas almost never has English subtitles. Older films you already know are the easiest pick."]
  ]
},
kyoto:{
  name:"Kyoto",color:"#e2412c",ink:"#ffffff",mode:"walking",
  center:{n:"Shijo-Kawaramachi",lat:35.0036,lng:135.7690},
  places:[
  {n:"Suruga-ya Kyoto Teramachi",c:"games",lat:35.0010287,lng:135.7669623,a:"534-2 Ebisunocho, Shimogyo Ward",h:"12–10pm weekdays, 10am–10pm weekends",d:"The biggest shop in the original blog post. Three floors of retro and current games, figures and models. Prices on some collectibles run high."},
  {n:"Nintendo KYOTO",c:"games",lat:35.0035271,lng:135.768255,a:"Kyoto Takashimaya S.C. T8 7F, 2-35 Otabicho, Shimogyo Ward",h:"10:30am–8pm daily",d:"Official Nintendo store with Kyoto-exclusive merch. Good for new amiibo and controllers."},
  {n:"Mandarake Kyoto",c:"anime",lat:35.0034769,lng:135.7686392,a:"Kyoto Takashimaya S.C. T8 4F, 52 Shincho, Shimogyo Ward",h:"12–8pm daily",d:"Same building as Nintendo Kyoto. Retro games, figures and vinyl records."},
  {n:"TOWER VINYL Kyoto",c:"vinyl",lat:35.0045951,lng:135.7691023,a:"Kawaramachi OPA 5F, 385 Komeyacho, Nakagyo Ward",h:"11am–9pm daily",d:"Tower Records' vinyl-only shop, about 20,000 new and used records with Japanese pressings. Regular Tower Records is on 9F."},
  {n:"Jet Set Kyoto",c:"vinyl",lat:35.0097812,lng:135.7687414,a:"Unity Kawaramachi Bldg. 4F, 410 Shimomaruyacho, Nakagyo Ward",h:"12–8pm daily",d:"Small, well-organised record shop with a turntable to test used vinyl. Broader music, not anime-focused."},
  {n:"BOOKOFF (Sanjo)",c:"games",lat:35.0093045,lng:135.7725507,a:"117 Ohashicho, Higashiyama Ward",h:"10am–11pm daily",d:"Cheap used games, figures and manga next to Sanjo Station. Best guess for the bargain Book Off from the blog."},
  {n:"Pokémon Center Kyoto",c:"pokemon",lat:35.0034167,lng:135.7583839,a:"SUINA Muromachi 2F, 78 Kankobokocho, Shimogyo Ward",h:"10am–8pm daily",d:"Kyoto-themed store with a Pikachu in kimono mascot and local-only goods. Near Shijo Station, about 10 minutes' walk west of Kawaramachi."},
  {n:"Kyoto International Manga Museum",c:"museum",lat:35.0118576,lng:135.7594192,a:"452 Kinbukicho, Nakagyo Ward",h:"10am–5pm, closed Wednesdays · closed Dec 26–Jan 6",d:"Shelves of manga you can pull out and read, in several languages, plus an exhibit on manga history. Closed over New Year, so plan around that."},
  {n:"Demachiza",c:"movies",lat:35.0302152,lng:135.7690268,a:"133 Miyoshicho, Kamigyo Ward (Demachi Masugata arcade)",h:"Check schedule",d:"Small independent cinema with a café and bookshop. It sometimes runs anime retrospectives. Tickets at the door. Films are in Japanese."},
  {n:"MOVIX Kyoto",c:"movies",lat:35.0082553,lng:135.7677166,a:"400 Sakuranocho, Nakagyo Ward (Shinkyogoku arcade)",h:"Check schedule",d:"Main cinema near the Kawaramachi shops, with the current anime releases and bilingual ticket machines."}
  ],
  tips:[
   ["Walk it","Most Kyoto stops on the list sit around Shijo-Kawaramachi and Teramachi, all within a short walk of each other."],
   ["One building, two stops","Nintendo KYOTO (7F) and Mandarake (4F) share the Takashimaya T8 building."],
   ["Go early for temples","Shops open late, so mornings are best for sights like Kiyomizu-dera before crowds."]
  ]
},
osaka:{
  name:"Osaka",color:"#2f6fd6",ink:"#ffffff",mode:"transit",
  center:{n:"Namba Station",lat:34.6666,lng:135.5009},
  places:[
  ],
  tips:[
   ["Getting there","From Kyoto, the JR Special Rapid to Osaka Station takes about 30 minutes; the Hankyu line from Kawaramachi to Osaka-umeda about 45. Expo '70 Park is out in Suita: Osaka Monorail to Banpaku-kinen-koen."],
   ["Eat your way through","Osaka is known as the city of kuidaore, eat until you drop. Try takoyaki, okonomiyaki and kushikatsu around Dotonbori."],
   ["Stand on the right","Unlike Tokyo and Kyoto, people in Osaka stand on the right side of escalators."]
  ]
},
nara:{
  name:"Nara",color:"#3f8f3f",ink:"#ffffff",mode:"walking",
  center:{n:"Kintetsu-Nara Station",lat:34.6844,lng:135.8270},
  places:[
  ],
  tips:[
   ["Getting there","Kintetsu Limited Express from Kyoto Station to Kintetsu-Nara takes about 35 minutes; the regular express about 45. Everything here is walkable from the station."],
   ["Deer manners","Hold crackers up and bow; give them all out, then show empty hands. Keep maps and paper bags away, as deer eat paper. Watch out for headbutts in the autumn rut."],
   ["Closing time","Temples close around 5pm in winter, so do Todai-ji and Kasuga Taisha first and save Naramachi's shops for later."]
  ]
}};

const GID={"Surugaya Akihabara (game store)":"ChIJ3xEG1x2MGGARg82UkZdwYqo","Super Potato":"ChIJcUJuHqeOGGARd-7iN1Ijt2k","Retro Game Camp":"ChIJVVVVVRyMGGAR8QB6o6jL2og","Mandarake Nakano":"ChIJe68Dxs7zGGARjszCU53Vjyc","Mandarake Shibuya":"ChIJF2HRSKiMGGAR1qOAPQK1yko","Tower Records Shibuya":"ChIJ1Ya6fqiMGGAR8FTtP_6yeMg","Bic Camera Shibuya East":"ChIJ96xsBliLGGARbRP7edDwwog","Pokémon Center Mega Tokyo":"ChIJJWdNBG-NGGARVcT12Z5mXFw","Pokémon Center Tokyo DX & Pokémon Café":"ChIJCVAO3leJGGARvCoZ_hJkye4","Shibuya PARCO: Pokémon, Nintendo & Gundam":"ChIJm2vuYQCNGGARgIyy4mCFk88","THE GUNDAM BASE TOKYO":"ChIJIy1S0_mJGGAR2d0UgvPKUPg","Hikarigaoka (Digimon Adventure)":"ChIJ61_u4zDtGGARJdls-6VmOF0","animate Ikebukuro":"ChIJi0VhQ2-NGGARGsbajebyPVA","Ghibli Museum":"ChIJLYwD5TTuGGARBZKEP5BV4U0","Shin-Bungeiza":"ChIJvSWGGGeNGGARuxkd_FzsKwc","Shinjuku Wald 9":"ChIJSZWNWtuMGGARreT4_9UTBzg","Suruga-ya Kyoto Teramachi":"ChIJmZEAEb4IAWARsM8HNlc2lFw","Nintendo KYOTO":"ChIJ3dxPvegJAWARjuprBYA4hJE","Mandarake Kyoto":"ChIJPcvYqC8JAWARAxqMk9rhHOc","TOWER VINYL Kyoto":"ChIJt-Hr4RAJAWARrtbIXPpa-yM","Jet Set Kyoto":"ChIJTUHy95IIAWARRBqu7ixLkFI","BOOKOFF (Sanjo)":"ChIJ_aKMkOwIAWARSd32vjbIvnU","Pokémon Center Kyoto":"ChIJVVVVVZQIAWARUox_Y6uZHzw","Kyoto International Manga Museum":"ChIJh1qJf4YIAWARTAOFMHrSHvI","Demachiza":"ChIJEVPGZmgIAWARlmkd2cbpCbw","MOVIX Kyoto":"ChIJk2Q_t5MIAWARUmAO-4GNNFk"};
// Links people add only ever become plain web links; anything else (javascript:, data:, odd quotes) is dropped.
const okUrl=u=>typeof u==="string"&&/^https?:\/\/[^\s"'<>`]+$/i.test(u.trim())?esc(u.trim()):"";
const look=p=>p.id?(okUrl(p.link)||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.n+" "+(p.a||p.lat+","+p.lng))}`):`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GID[p.n]?p.n:p.n+" "+p.a)}${GID[p.n]?`&query_place_id=${GID[p.n]}`:""}`;
const phrases=[["これは動きますか？","Kore wa ugokimasu ka?","Does this work?"],["箱と説明書はありますか？","Hako to setsumeisho wa arimasu ka?","Does it have the box and manual?"],["免税できますか？","Menzei dekimasu ka?","Can I buy this tax-free?"],["レコードはどこですか？","Rekōdo wa doko desu ka?","Where are the records?"],["アニメのサントラはありますか？","Anime no santora wa arimasu ka?","Do you have anime soundtracks?"],["カードで払えますか？","Kādo de haraemasu ka?","Can I pay by card?"],["これをください","Kore o kudasai","I'll take this, please"],["ありがとうございます","Arigatō gozaimasu","Thank you"]];

const CAT={games:"Games",vinyl:"Vinyl & music",anime:"Anime & figures",pokemon:"Pokémon",gundam:"Gundam",digimon:"Digimon",electronics:"Electronics",arcade:"Arcades",books:"Books & manga",
  movies:"Movies",museum:"Museums",shrine:"Shrines & history",sight:"Sights & views",nature:"Parks & nature",onsen:"Onsen & baths",
  food:"Food",cafe:"Cafés & sweets",bar:"Bars & nightlife",clothing:"Clothing",shop:"Shopping",other:"Other"};
// Little drawings for each place type, in a 24×24 box. Used on map pins and next to type names.
const ICON={
games:`<path d="M7 7h10a5 5 0 0 1 5 5v1.5a3.5 3.5 0 0 1-6.3 2.1L15 15H9l-.7.6A3.5 3.5 0 0 1 2 13.5V12a5 5 0 0 1 5-5z" fill="#3d4150"/><path d="M6 10.2h1.6v1.6h1.6v1.6H7.6V15H6v-1.6H4.4v-1.6H6z" fill="#fff"/><circle cx="16.4" cy="10.6" r="1.3" fill="#ff5a4e"/><circle cx="18.8" cy="13" r="1.3" fill="#3ba7ff"/>`,
vinyl:`<circle cx="12" cy="12" r="10" fill="#1d1d22"/><circle cx="12" cy="12" r="7.3" fill="none" stroke="#4a4a55" stroke-width=".8"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#4a4a55" stroke-width=".8"/><circle cx="12" cy="12" r="3.4" fill="#1fb3a1"/><circle cx="12" cy="12" r=".9" fill="#fff"/><path d="M5.5 7.5a8 8 0 0 1 3-2.6" stroke="#8a8a99" stroke-width="1" fill="none" stroke-linecap="round"/>`,
anime:`<ellipse cx="12" cy="21.3" rx="6.5" ry="1.7" fill="#9aa0ad"/><path d="M8.2 20.5 12 12.5l3.8 8z" fill="#7b4fd6"/><circle cx="12" cy="9" r="5.3" fill="#ffe0c8"/><path d="M6.4 9.6C6 4.8 8.8 3 12 3s6 1.8 5.6 6.6c-1-2.4-2.6-3-3.4-3.2-.4 1-1.6 1.6-3 1.6-1.6 0-2.9.4-4.8 1.6z" fill="#f05a9b"/><circle cx="10" cy="10.2" r="1" fill="#3a2a5a"/><circle cx="14" cy="10.2" r="1" fill="#3a2a5a"/>`,
pokemon:`<circle cx="12" cy="12" r="10" fill="#fff" stroke="#222" stroke-width="1.6"/><path d="M2.8 11.2a9.2 9.2 0 0 1 18.4 0z" fill="#ee1c25"/><path d="M2 12h20" stroke="#222" stroke-width="2"/><circle cx="12" cy="12" r="3.3" fill="#fff" stroke="#222" stroke-width="1.8"/><circle cx="12" cy="12" r="1.3" fill="#fff" stroke="#bbb" stroke-width=".6"/>`,
gundam:`<path d="M3.5 2.5 12 10l8.5-7.5-1.2-.2L12 7.6 4.7 2.3z" fill="#ffc400" stroke="#b88a00" stroke-width=".5"/><path d="M6.5 9.5Q12 6 17.5 9.5V17l-2.5 4h-6L6.5 17z" fill="#f4f6fa" stroke="#2f5fb8" stroke-width="1.1"/><rect x="11" y="6.8" width="2" height="3.4" fill="#e23b2e"/><path d="M7.4 12.3h9.2v2.2H7.4z" fill="#1d2a52"/><path d="M8.4 13l2.4.8M15.6 13l-2.4.8" stroke="#3dff7a" stroke-width="1.2" stroke-linecap="round"/><path d="M10 17.6h4l-.6 2.2h-2.8z" fill="#e23b2e"/>`,
digimon:`<rect x="4" y="2.5" width="16" height="19" rx="6" fill="#eef1f6" stroke="#2b2f3a" stroke-width="1.3"/><rect x="7" y="5.5" width="10" height="7.5" rx="1.2" fill="#2b2f3a"/><rect x="8.2" y="6.7" width="7.6" height="5.1" fill="#a6c94a"/><path d="M10 10.5v-2h1v1h1v-1h1v2" stroke="#2f3b12" stroke-width=".8" fill="none"/><circle cx="8.6" cy="16.6" r="1.5" fill="#2f6fd6"/><circle cx="15.4" cy="16.6" r="1.5" fill="#2f6fd6"/><rect x="10.8" y="15.6" width="2.4" height="2" rx=".6" fill="#e8731c"/><path d="M12 21.5v1.5" stroke="#2b2f3a" stroke-width="1.6"/>`,
electronics:`<rect x="5" y="5" width="14" height="14" rx="2" fill="#2e3a6e"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="#6fd3ff"/><path d="M8 2v3M12 2v3M16 2v3M8 19v3M12 19v3M16 19v3M2 8h3M2 12h3M2 16h3M19 8h3M19 12h3M19 16h3" stroke="#9aa6c8" stroke-width="1.5" stroke-linecap="round"/>`,
arcade:`<path d="M3 16.5h18l-1.5 5h-15z" fill="#d6336c"/><rect x="3" y="14" width="18" height="3" rx="1" fill="#ff5c93"/><path d="M12 14V8" stroke="#3d4150" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="6" r="3.6" fill="#ff3b30"/><circle cx="11" cy="5" r="1" fill="#fff" opacity=".7"/><circle cx="17.5" cy="15.5" r="1" fill="#ffd60a"/>`,
books:`<rect x="3" y="16" width="18" height="4.5" rx="1" fill="#2f6fd6"/><rect x="4.5" y="11" width="15" height="5" rx="1" fill="#e2412c"/><rect x="3.5" y="6" width="14" height="5" rx="1" fill="#f5b301"/><path d="M5 18.2h14M6.5 13.5h11M5.5 8.5h10" stroke="#fff" stroke-width=".9" opacity=".8"/>`,
movies:`<rect x="3" y="9.5" width="18" height="11.5" rx="1.5" fill="#2b2f3a"/><path d="M2.6 5.6 19.9 2.5l.6 3.4-17.3 3.1z" fill="#2b2f3a"/><path d="M5.5 5.1 7.6 8M10 4.3l2.1 2.9M14.5 3.5l2.1 2.9" stroke="#fff" stroke-width="1.5"/><path d="M3 12.5h18" stroke="#fff" stroke-width="1"/><path d="M10 14.3v4.6l4-2.3z" fill="#ffc23d"/>`,
museum:`<path d="M12 2.5 2.5 8h19z" fill="#c2408a"/><rect x="3" y="8" width="18" height="1.8" fill="#9c2f6e"/><path d="M5 10.5v7M9.7 10.5v7M14.3 10.5v7M19 10.5v7" stroke="#c9a7b9" stroke-width="2.2"/><rect x="2.5" y="18" width="19" height="3" rx=".5" fill="#9c2f6e"/>`,
shrine:`<path d="M2 4.8Q12 6.8 22 4.8L21.3 7.6H2.7z" fill="#e0301e"/><rect x="2" y="3.6" width="20" height="1.5" rx=".7" fill="#2b2b2b"/><rect x="4" y="10" width="16" height="1.8" fill="#e0301e"/><path d="M6.3 7.5v14M17.7 7.5v14" stroke="#e0301e" stroke-width="2.4"/><rect x="11" y="7.5" width="2" height="2.5" fill="#e0301e"/><path d="M5 21.5h2.6M16.4 21.5H19" stroke="#2b2b2b" stroke-width="1.4"/>`,
sight:`<path d="M12 1.5 9.5 12 6 22.5h3.4l1.4-5h2.4l1.4 5H18L14.5 12z" fill="#ff4a2b"/><path d="M10.4 8.5h3.2M9.2 13.5h5.6M7.8 18.5h8.4" stroke="#fff" stroke-width="1.6"/><path d="M12 1.5v-1" stroke="#ff4a2b" stroke-width="1"/>`,
nature:`<rect x="10.8" y="14" width="2.4" height="8" rx="1" fill="#8a5a2b"/><circle cx="12" cy="8.5" r="6.5" fill="#3f9a3f"/><circle cx="7.8" cy="12" r="4.2" fill="#4cae4c"/><circle cx="16.2" cy="12" r="4.2" fill="#358535"/><circle cx="10" cy="6.5" r="1.6" fill="#7fd07f" opacity=".7"/>`,
onsen:`<path d="M4 13.5a8 8 0 0 0 16 0" stroke="#e0301e" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M8 11c-1.6-2 1.6-3-.2-5.5M12 11c-1.6-2.2 1.6-3.4-.2-6.5M16 11c-1.6-2 1.6-3-.2-5.5" stroke="#e0301e" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
food:`<path d="M3 11.5h18a9 9 0 0 1-18 0z" fill="#e8731c"/><path d="M3.8 11.5c2-1.6 4-1.6 6 0s4 1.6 6 0 3-1.2 4.4 0" stroke="#ffe08a" stroke-width="1.6" fill="none"/><circle cx="15" cy="9.5" r="2.2" fill="#fff"/><circle cx="15" cy="9.5" r="1" fill="#ffb300"/><path d="M8 13.5h8" stroke="#fff" stroke-width="1" opacity=".5"/><path d="M13 2 8.5 10M17 2.5l-5 8" stroke="#8a5a2b" stroke-width="1.4" stroke-linecap="round"/>`,
cafe:`<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#a0522d"/><path d="M17 10.5h1.2a2.8 2.8 0 0 1 0 5.6H16.6" stroke="#a0522d" stroke-width="1.8" fill="none"/><path d="M5 8.8h11" stroke="#6b3518" stroke-width="1.4"/><path d="M8 6.5c-1-1.3 1-2-.1-3.5M12 6.5c-1-1.3 1-2-.1-3.5" stroke="#b9a08f" stroke-width="1.3" fill="none" stroke-linecap="round"/><rect x="3" y="20.5" width="15" height="1.5" rx=".7" fill="#6b3518"/>`,
bar:`<rect x="4" y="7.5" width="11.5" height="14" rx="1.5" fill="#ffb300"/><path d="M15.5 10h2a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-2.5 2.5h-2" stroke="#c98a00" stroke-width="1.8" fill="none"/><path d="M3.5 8a2.5 2.5 0 0 1 2.4-4.2A3 3 0 0 1 11 3a2.7 2.7 0 0 1 4.6 1.8A2 2 0 0 1 16 9H3.5z" fill="#fff" stroke="#e8d6a5" stroke-width=".6"/><path d="M7.5 11v8M11.8 11v8" stroke="#fff" stroke-width="1.2" opacity=".6"/>`,
clothing:`<path d="M8.5 4 3 7l2 5 2.5-1V22h9V11l2.5 1 2-5-5.5-3a3.5 3.5 0 0 1-7 0z" fill="#00897b"/><path d="M8.5 4a3.5 3.5 0 0 0 7 0" stroke="#00594f" stroke-width="1.2" fill="none"/><path d="M7.5 16h9" stroke="#7fe0d4" stroke-width="1.4"/>`,
shop:`<path d="M5 8h14l1 13.5H4z" fill="#9c4dcc"/><path d="M8.7 10V6.5a3.3 3.3 0 0 1 6.6 0V10" stroke="#6d2f94" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="8.7" cy="10.3" r=".9" fill="#fff"/><circle cx="15.3" cy="10.3" r=".9" fill="#fff"/><path d="M12 14.2l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="#ffd60a"/>`,
other:`<path d="M12 22s-7-7.2-7-12.2a7 7 0 0 1 14 0C19 14.8 12 22 12 22z" fill="#6b7280"/><circle cx="12" cy="9.8" r="2.8" fill="#fff"/>`
};
const catName=c=>CAT[c]||"Other";
const catIcon=c=>`<svg class="ci" viewBox="0 0 24 24" aria-hidden="true">${ICON[c]||ICON.other}</svg>`;
const catTag=c=>catIcon(c)+" "+esc(catName(c));
const CC={games:"#e2412c",vinyl:"#1f9e8f",anime:"#7b4fd6",pokemon:"#d99a00",gundam:"#2f6fd6",digimon:"#e8731c",electronics:"#3a4a85",arcade:"#d6336c",books:"#8a5a2b",
  movies:"#444a5e",museum:"#c2408a",shrine:"#b3261e",sight:"#2e8b57",nature:"#3f8f3f",onsen:"#4a90a4",
  food:"#c9611a",cafe:"#a0522d",bar:"#6a3d9a",clothing:"#00897b",shop:"#9c4dcc",other:"#6b7280"};

const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const km=(a,b)=>{const r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r,h=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(h))};
// Directions start from wherever the phone is (Google Maps uses the current location when no origin is given).
const dir=(p,m)=>`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=${m}`;
const rid=n=>{const a="abcdefghijkmnpqrstuvwxyz23456789",b=crypto.getRandomValues(new Uint8Array(n));return[...b].map(x=>a[x%a.length]).join("")};

/* ---------- personal + shared state ---------- */
// ME is the person this phone is signed in as. It can change when someone signs in as themselves from another phone.
let ME=ls.get("jgh-me",null)||rid(12);ls.set("jgh-me",ME);
const DEV=ls.get("jgh-dev",null)||rid(10);ls.set("jgh-dev",DEV);   // this phone, to tell our own saves from another phone's
const isMe=id=>!!id&&(id===ME||people.some(p=>p.id===id&&p.merged===ME));
let myFav=ls.get("jgh-fav",{}),mySeen=ls.get("jgh-seen",{}),myGoing=ls.get("jgh-going",{});
let goingOff=false; // true while the trip's rules don't accept "going" yet: it's kept on this phone
let trip=ls.get("jgh-trip",null);          // {code,name} once joined
let tripData=null,people=[],added=[],placesOff=false,events=[],eventsOff=false,pendingCard=null,syncState="",syncErr="";
let unsubs=[];
const SYNC=!!(window.TripSync&&TripSync.init());

const pk=p=>p.id?"u:"+p.id:p.n;
const others=()=>people.filter(p=>p.id!==ME&&!p.merged);
const favBy=p=>{const n=pk(p);return (myFav[n]?["You"]:[]).concat(others().filter(p=>(p.fav||[]).includes(n)).map(p=>p.name||"Someone"))};
const seenBy=p=>{const n=pk(p);return (mySeen[n]?["You"]:[]).concat(others().filter(p=>(p.seen||[]).includes(n)).map(p=>p.name||"Someone"))};
// A stay's address can sit on this phone only (jgh-hoteladdr-*) until the trip's rules accept the "ad" field.
const hotelFor=k=>{const h=(tripData&&tripData.hotels&&tripData.hotels[k])||ls.get("jgh-hotel-"+k,null);if(!h)return null;const ad=h.ad||ls.get("jgh-hoteladdr-"+k,"");return ad?{...h,ad}:h};
// Osaka and Nara are day trips from the Kyoto stay.
const STAY={tokyo:"tokyo",kyoto:"kyoto",osaka:"kyoto",nara:"kyoto"};
const stayFor=k=>STAY[k]?hotelFor(STAY[k]):null;
const origin=k=>{const h=stayFor(k);return h?{...h,label:STAY[k]===k?"stay":D[STAY[k]].name+" stay",stay:true}:{...D[k].center,label:D[k].center.n}};
const inJapan=l=>l&&l.lat>20&&l.lat<50&&l.lng>120&&l.lng<150;
// Rough door-to-door guess from straight-line distance. Google Maps has the real times (routeUrl()).
function est(a,b){
  const d=km(a,b);
  if(d<=1.3)return{d,walk:true,min:Math.max(1,Math.round(d*1.3/4.8*60))};
  const m=d<=15?10+d*2.4:46+(d-15)*0.9;
  return{d,walk:false,min:Math.round(m/5)*5};
}
const durTxt=m=>m<60?m+" min":Math.floor(m/60)+" hr"+(m%60?" "+m%60+" min":"");
const estTxt=e=>`${e.d<1?Math.round(e.d*1000/10)*10+" m":e.d.toFixed(1)+" km"} · ~${durTxt(e.min)} ${e.walk?"walk":"by train"}`;
const routeUrl=(a,b,walk)=>`https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${b.lat},${b.lng}&travelmode=${walk?"walking":"transit"}`;
const tms=x=>x&&x.toMillis?x.toMillis():Date.now();
const CITIES=["tokyo","kyoto","osaka","nara"];
const EVC=["tokyo","kyoto"]; // calendar events keep city tokyo/kyoto/other (Osaka and Nara events are "other")
// Firestore rules accept these cities for places and events (osaka/nara once the pending rule update is published).
const placesOf=k=>D[k].places.concat(added.filter(p=>p.city===k).sort((a,b)=>tms(a.created)-tms(b.created)));
// Place filter per city: any number of types (none = all types), optionally favorites only.
const getF=k=>{const v=ls.get("jgh-f-"+k,null);if(v&&typeof v==="object")return{t:Array.isArray(v.t)?v.t:[],fav:!!v.fav};
  return v==="fav"?{t:[],fav:true}:v&&v!=="all"&&CAT[v]?{t:[v],fav:false}:{t:[],fav:false}};
const resetF=k=>ls.set("jgh-f-"+k,{t:[],fav:false});
const pass=(p,f)=>(!f.fav||favBy(p).length>0)&&(!f.t.length||f.t.includes(p.c));
let filtOpen=false;

let peopleIn=false,pinOff=false;   // pinOff: the trip's rules don't take PINs yet
function saveMine(){
  ls.set("jgh-fav",myFav);ls.set("jgh-seen",mySeen);ls.set("jgh-going",myGoing);
  if(!trip||!SYNC||!peopleIn)return;   // wait until we've seen our own record (it may have moved to another id)
  const going=Object.keys(myGoing).filter(id=>events.some(e=>e.id===id)||!events.length).slice(-300);
  const base={name:trip.name,fav:Object.keys(myFav).slice(-200),seen:Object.keys(mySeen).slice(-200),going};
  const err=e=>{syncErr=e.message;redraw()};
  if(pinOff)return TripSync.savePerson(trip.code,ME,base).catch(err);
  TripSync.savePerson(trip.code,ME,{...base,dev:DEV}).catch(e=>{if(/permission/i.test(e.message)){pinOff=true;redraw();return TripSync.savePerson(trip.code,ME,base).catch(err)}err(e)});
}
// Another phone signed in as me saved newer picks: take them. A record merged into another: follow it.
function onPeople(l){
  people=l;const mine=l.find(p=>p.id===ME);
  if(mine&&mine.merged&&l.some(p=>p.id===mine.merged)){adopt(mine.merged,{keepLocal:true});return}
  if(mine&&mine.dev&&mine.dev!==DEV){myFav=Object.fromEntries((mine.fav||[]).map(n=>[n,true]));mySeen=Object.fromEntries((mine.seen||[]).map(n=>[n,true]));
    myGoing=Object.fromEntries((mine.going||[]).map(n=>[n,1]));ls.set("jgh-fav",myFav);ls.set("jgh-seen",mySeen);ls.set("jgh-going",myGoing)}
  if(mine&&mine.name&&trip&&mine.name!==trip.name){trip={...trip,name:mine.name};ls.set("jgh-trip",trip)}
  const first=!peopleIn;peopleIn=true;if(first)saveMine();
  redraw();
}
// Become another person record (signing in on a new phone, or following a merge). keepLocal adds this phone's picks to theirs.
function adopt(id,o){
  const p=people.find(x=>x.id===id),add=(a,b)=>Object.fromEntries([...(p&&p[a]||[]),...(o&&o.keepLocal?Object.keys(b):[])].map(n=>[n,a==="going"?1:true]));
  myFav=add("fav",myFav);mySeen=add("seen",mySeen);myGoing=add("going",myGoing);
  ME=id;ls.set("jgh-me",ME);if(p&&p.name&&trip){trip={...trip,name:p.name};ls.set("jgh-trip",trip)}
  peopleIn=true;saveMine();redraw();
}
const pinHash=async(id,pin)=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(trip.code+":"+id+":"+pin));return[...new Uint8Array(b)].slice(0,16).map(x=>x.toString(16).padStart(2,"0")).join("")};
// One entry per person (merged records hidden), for the members list and the sign-in picker.
const members=l=>(l||people).filter(p=>!p.merged&&p.name);
function connect(){
  unsubs.forEach(u=>u());unsubs=[];tripData=null;people=[];added=[];events=[];syncErr="";
  if(!trip||!SYNC)return;
  syncState="Connecting…";
  unsubs.push(TripSync.watchTrip(trip.code,d=>{tripData=d;syncState=d?"Synced":"Trip not found";redraw()},e=>{syncErr=e.message;redraw()}));
  unsubs.push(TripSync.watchPlaces(trip.code,l=>{added=l;placesOff=false;redraw()},e=>{added=[];placesOff=true;redraw()}));
  unsubs.push(TripSync.watchItems(trip.code,"events",l=>{events=l;eventsOff=false;redraw()},e=>{events=[];eventsOff=true;redraw()}));
  peopleIn=false;
  unsubs.push(TripSync.watchPeople(trip.code,onPeople,e=>{syncErr=e.message;redraw()}));
}
let rt=0;function redraw(){clearTimeout(rt);rt=setTimeout(()=>{if(cur)draw(true)},120)}

/* ---------- small UI pieces ---------- */
const starBtn=(p,cls)=>`<button class="star ${cls||""}" data-fav="${esc(pk(p))}" aria-pressed="${!!myFav[pk(p)]}" aria-label="Favorite ${esc(p.n)}">${myFav[pk(p)]?"★":"☆"}</button>`;
function whoLine(p){
  const f=favBy(p),s=seenBy(p).filter(x=>x!=="You"),o=[];
  if(p.id||p.by)o.push(`➕ Added by ${isMe(p.byId)?"you":esc(p.by||"someone")}`);
  if(f.length&&(trip||f.some(x=>x!=="You")))o.push(`<b>★</b> ${esc(f.join(", "))}`);
  if(s.length)o.push(`✓ ${esc(s.join(", "))} visited`);
  return o.length?`<div class="who">${o.join(" · ")}</div>`:"";
}

/* ---------- map ---------- */
let LM=null,LMkey=null;
const DARK=matchMedia("(prefers-color-scheme: dark)");
// Pin: the type's icon on a white disc inside a pin of the type's colour; list number in a small badge, ★ if anyone saved it.
function pinIcon(p,i){
  const col=CC[p.c]||CC.other;
  const star=favBy(p).length?`<circle cx="36" cy="5" r="8" fill="#f5b301" stroke="#fff" stroke-width="2"/><text x="36" y="9" text-anchor="middle" font-size="11" fill="#fff">★</text>`:"";
  return L.divIcon({className:"lpin",iconSize:[40,52],iconAnchor:[20,52],
    html:`<svg width="40" height="52" viewBox="0 0 40 52"><path d="M20 51 L4 28.5 a18.5 18.5 0 1 1 32 0 z" fill="${col}" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="18.5" r="14" fill="#fff"/><g transform="translate(9 7.5) scale(.9167)">${ICON[p.c]||ICON.other}</g><circle cx="4.5" cy="5.5" r="7.5" fill="${col}" stroke="#fff" stroke-width="2"/><text class="pn" x="4.5" y="9" text-anchor="middle" fill="#fff">${i+1}</text>${star}</svg>`});
}
const hotelIcon=()=>L.divIcon({className:"lpin",iconSize:[32,32],iconAnchor:[16,16],
  html:`<svg width="32" height="32" viewBox="-16 -16 32 32"><rect x="-14" y="-14" width="28" height="28" rx="8" fill="#1d2a52" stroke="#fff" stroke-width="3"/><path d="M-8 6V-2L0 -9L8 -2V6Z" fill="#ffc23d"/></svg>`});
// Street map: OpenFreeMap vector tiles (free, no key), labels in English with the Japanese below.
const ATTR='<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>';
const STYLES={};
function englishLabels(st){
  const en=["coalesce",["get","name:en"],["get","name_en"],["get","name:latin"],["get","name"]];
  st.layers.forEach(l=>{const t=l.layout&&l.layout["text-field"];if(!t||!JSON.stringify(t).includes("name"))return;
    l.layout["text-field"]=["case",["has","name:nonlatin"],["concat",en,"\n",["get","name:nonlatin"]],en]});
  return st;
}
function styleFor(dark){
  const k=dark?"dark":"liberty";
  return STYLES[k]||(STYLES[k]=fetch("https://tiles.openfreemap.org/styles/"+k).then(r=>r.json()).then(englishLabels).catch(e=>{delete STYLES[k];throw e}));
}
// Map credit (required by OpenStreetMap's license): shown briefly, then folds into a small ⓘ you can tap.
function miniCredit(map){
  const c=L.control.attribution({prefix:false,position:"bottomright"}).addTo(map),el=c.getContainer();
  map.attributionControl=c;el.classList.add("credit");
  const fold=()=>el.classList.add("mini");setTimeout(fold,5000);
  L.DomEvent.on(el,"click",e=>{if(e.target.closest("a"))return;L.DomEvent.stop(e);el.classList.toggle("mini")});
}
function addBase(map,live=()=>LM===map){
  if(!L.maplibreGL)return;
  styleFor(themeDark()).then(st=>{if(!live())return;L.maplibreGL({style:st,attribution:ATTR}).addTo(map)})
    .catch(()=>{const el=document.getElementById("lmap");if(live())map.attributionControl.addAttribution("Street map unavailable offline")});
}
/* ---------- train overlay on the places map ---------- */
const TRAIN_SVG=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 10h14" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="13.5" r="1.3" fill="currentColor"/><circle cx="15" cy="13.5" r="1.3" fill="currentColor"/><path d="M8 17l-2.5 4M16 17l2.5 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
let OV=null; // {key,map,t:transitLayers result}
// Stored per city: {on:bool, off:[line names hidden]}. Names, not indexes, so edits to transit.js don't scramble it.
const getOv=k=>{const v=ls.get("jgh-ov-"+k,null);return{on:!!(v&&v.on),off:v&&Array.isArray(v.off)?v.off:[]}};
const setOv=(k,v)=>ls.set("jgh-ov-"+k,v);
function ovHTML(k){
  const T=window.TRANSIT&&TRANSIT[k];if(!T)return "";const o=getOv(k);
  return `<div class="ovleg" id="ovleg"${o.on?"":" hidden"}><div class="ovhead"><b>Train lines</b><span><button class="lnk" data-ovall="1">All</button><button class="lnk" data-ovall="0">None</button></span></div>
  <div class="tleg" role="group" aria-label="Train lines on the map">${T.lines.map(l=>`<button class="tchip" data-ovl="${esc(l.n)}" aria-pressed="${!o.off.includes(l.n)}"><i style="background:${l.c}"></i>${esc(l.n)}</button>`).join("")}</div></div>`;
}
function applyOv(k){
  if(!LM||LMkey!==k)return;const T=TRANSIT[k],o=getOv(k),el=document.getElementById("lmap");if(!T||!el)return;
  if(OV&&OV.map!==LM)OV=null;
  if(o.on&&!OV)OV={map:LM,t:transitLayers(LM,k,el,{small:true})};
  if(!o.on&&OV){OV.t.off();OV=null}
  el.classList.toggle("tov",o.on);
  const b=el.querySelector(".mtrain");if(b){b.classList.toggle("on",o.on);b.setAttribute("aria-pressed",o.on)}
  const lg=document.getElementById("ovleg");if(lg){lg.hidden=!o.on;lg.querySelectorAll("[data-ovl]").forEach(x=>x.setAttribute("aria-pressed",!o.off.includes(x.dataset.ovl)))}
  if(!OV)return;
  const vis=T.lines.map(l=>!o.off.includes(l.n)),{layers,marks,lineOf}=OV.t;
  layers.forEach((g,i)=>{if(vis[i])g.addTo(LM);else g.remove()});
  marks.forEach((m,j)=>{if(lineOf[j].some(i=>vis[i]))m.addTo(LM);else m.remove()});
  OV.t.zl();
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-ovl],[data-ovall]");if(!b||!b.closest("#ovleg"))return;
  const k=curKey,T=TRANSIT[k],o=getOv(k);
  if(b.dataset.ovall)o.off=b.dataset.ovall==="1"?[]:T.lines.map(l=>l.n);
  else{const n=b.dataset.ovl;o.off=o.off.includes(n)?o.off.filter(x=>x!==n):[...o.off,n]}
  setOv(k,o);applyOv(k);
});
const stayPop=(h,mode)=>`<b>${esc(h.a||"Your stay")}</b>${h.ad?`<div class="meta" style="margin-top:4px">${esc(h.ad)}</div>`:""}<a class="btn go" style="min-height:36px;margin-top:8px" href="${dir(h,mode)}" target="_blank" rel="noopener">Directions to your stay</a>`;
function initMap(key,list,keepView){
  const el=document.getElementById("lmap");if(!el||!window.L)return;
  let view=null;if(LM){if(keepView&&LMkey===key)view={c:LM.getCenter(),z:LM.getZoom()};LM.remove();LM=null}
  LM=L.map(el,{zoomSnap:0.5,tap:true,attributionControl:false});LMkey=key;miniCredit(LM);
  addBase(LM);
  const h=hotelFor(key),pts=[];
  if(h){L.marker([h.lat,h.lng],{icon:hotelIcon(),title:"Your stay",zIndexOffset:-100}).bindPopup(stayPop(h,D[key].mode),{maxWidth:260}).addTo(LM);pts.push([h.lat,h.lng])}
  list.forEach(p=>{L.marker([p.lat,p.lng],{icon:pinIcon(p,p._i),title:p.n,keyboard:true}).on("click",()=>showCard(p._i)).addTo(LM);pts.push([p.lat,p.lng])});
  const fit=()=>{if(pts.length>1)LM.fitBounds(pts,{padding:[30,30],maxZoom:16});else if(pts.length)LM.setView(pts[0],15);else LM.setView([D[key].center.lat,D[key].center.lng],13)};
  if(view)LM.setView(view.c,view.z,{animate:false});else fit();
  const Fit=L.Control.extend({onAdd(){const d=L.DomUtil.create("div","leaflet-bar");d.innerHTML=`<a href="#" role="button" class="mfit" title="Show all pins" aria-label="Show all pins">⤢</a>`;
    L.DomEvent.on(d.firstChild,"click",e=>{L.DomEvent.preventDefault(e);L.DomEvent.stopPropagation(e);fit()});return d}});
  new Fit({position:"topright"}).addTo(LM);
  if(window.TRANSIT&&TRANSIT[key]){
    const Tr=L.Control.extend({onAdd(){const d=L.DomUtil.create("div","leaflet-bar");const on=getOv(key).on;
      d.innerHTML=`<a href="#" role="button" class="mtrain${on?" on":""}" title="Show train lines" aria-label="Show train lines" aria-pressed="${on}">${TRAIN_SVG}</a>`;
      L.DomEvent.on(d.firstChild,"click",e=>{L.DomEvent.preventDefault(e);L.DomEvent.stopPropagation(e);const o=getOv(key);o.on=!o.on;setOv(key,o);applyOv(key)});return d}});
    new Tr({position:"topright"}).addTo(LM);
  }
  OV=null;applyOv(key);
  LM.on("click",hideCard);
}
// "2.3 km · ~20 min by train from your stay", linked to the route in Google Maps.
function distHTML(o,p){
  if(!o.stay)return `<span class="dist">${km(o,p).toFixed(1)} km</span> from ${esc(o.label)}`;
  const e=est(o,p);return `<a class="dist rt" href="${routeUrl(o,p,e.walk)}" target="_blank" rel="noopener" title="Rough guess. Tap for the real route">${estTxt(e)}</a> from ${esc(o.label)}`;
}
const fromStay=(o,p)=>o.stay?`<a class="btn alt" href="${routeUrl(o,p,est(o,p).walk)}" target="_blank" rel="noopener">From stay</a>`:"";
function showCard(i){
  const c=D[curKey],p=placesOf(curKey)[i],m=document.getElementById("mcard");if(!m)return;
  const o=origin(curKey);
  m.innerHTML=`<div class="row"><div class="num" style="background:${CC[p.c]||CC.other}">${i+1}</div><div><b><a class="nlink" href="${look(p)}" target="_blank" rel="noopener">${esc(p.n)}</a></b><div class="meta">${catTag(p.c)} · ${distHTML(o,p)}${p.h?" · "+esc(p.h):""}</div>${whoLine(p)}</div>${starBtn(p,"sm")}<button class="x" aria-label="Close">×</button></div><div class="acts"><a class="btn go" href="${dir(p,c.mode)}" target="_blank" rel="noopener">Directions</a>${fromStay(o,p)}<button class="btn alt" data-more="${i}">Details</button><button class="btn alt" data-cal="${esc(pk(p))}">＋ Calendar</button></div>`;
  m.hidden=false;m.dataset.i=i;
  m.querySelector(".x").onclick=hideCard;m.querySelector("[data-more]").onclick=()=>jump(i);
}
function hideCard(){const m=document.getElementById("mcard");if(m){m.hidden=true;delete m.dataset.i}}

/* ---------- lists ---------- */
function placesHTML(key){
  const list=placesOf(key),o0=origin(key),mode=D[key].mode;
  const filt=getF(key);
  const vis=list.map((p,i)=>({p,i})).filter(x=>pass(x.p,filt));
  const n=c=>list.filter(p=>p.c===c).length,cats=Object.keys(CAT),has=cats.filter(n),none=cats.filter(c=>!n(c));
  const nf=list.filter(p=>favBy(p).length).length,on=filt.t.length||filt.fav;
  const label=!on?`All places (${list.length})`:[filt.fav?"★ Favorites":"",filt.t.length===1?catName(filt.t[0]):filt.t.length?filt.t.length+" types":""].filter(Boolean).join(" · ")+` (${vis.length})`;
  let o=`<div class="filterbar"><button class="filt" data-filtbtn aria-expanded="${filtOpen}" aria-controls="fp-${key}">${esc(label)}</button><button class="btn go" data-add="${key}">＋ Add</button></div>`
    +`<div class="fpanel" id="fp-${key}"${filtOpen?"":" hidden"}><div class="fchips">`
    +`<button class="fchip fav" data-ff="fav" aria-pressed="${filt.fav}">★ Favorites <small>${nf}</small></button>`
    +has.map(c=>`<button class="fchip" data-ff="${c}" aria-pressed="${filt.t.includes(c)}">${catIcon(c)} ${esc(catName(c))} <small>${n(c)}</small></button>`).join("")
    +`</div><div class="facts"><button class="lnk" data-ff="clear"${on?"":" disabled"}>Show all</button><button class="lnk" data-ff="done">Done</button></div></div>`;
  o+=`<div class="cards">`+vis.map(({p,i})=>{
    const sn=!!mySeen[pk(p)];
    const info=!!(p.d||p.a||p.h),op=info&&openInfo.has(pk(p));
    return `<article class="card${info?" fold":""}${op?" open":""}" id="c-${key}-${i}"${info?` data-fold="${esc(pk(p))}"`:""}><div class="row"><div class="num" style="background:${CC[p.c]||CC.other}">${i+1}</div><div style="flex:1"><h3><a class="nlink" href="${look(p)}" target="_blank" rel="noopener">${esc(p.n)}</a></h3><span class="tag">${catTag(p.c)}</span><div class="meta" style="margin-top:4px">${distHTML(o0,p)}</div>${whoLine(p)}</div><div class="side">${starBtn(p)}${info?`<button class="chev" aria-expanded="${op}" aria-controls="i-${key}-${i}" aria-label="About ${esc(p.n)}"></button>`:""}</div></div>
    ${info?`<div class="info" id="i-${key}-${i}"${op?"":" hidden"}>${p.d?`<p>${esc(p.d)}</p>`:""}<div class="meta">${p.a?`📍 ${esc(p.a)}`:""}${p.a&&p.h?"<br>":""}${p.h?`🕒 ${esc(p.h)}`:""}</div></div>`:""}
    <div class="acts"><a class="btn go" href="${dir(p,mode)}" target="_blank" rel="noopener">Directions</a>${fromStay(o0,p)}<button class="btn ${sn?"seen":"alt"}" data-seen="${esc(pk(p))}">${sn?"✓ Visited":"Mark visited"}</button><button class="btn alt" data-cal="${esc(pk(p))}">＋ Calendar</button>${p.id?`<button class="btn alt" data-editp="${esc(p.id)}">Edit</button>`:""}${p.id&&isMe(p.byId)?`<button class="btn alt" data-unadd="${esc(p.id)}">Remove</button>`:""}</div></article>`}).join("")+(vis.length?"":`<p class="note">${filt.fav&&!list.some(p=>favBy(p).length)?"No favorites yet. Tap the ☆ on any place to save it here.":"Nothing matches these filters."}</p>`)+`</div>`;
  return o;
}

function cityView(key){
  const c=D[key];
  return {
   tabs:[["map","Map"],["places","Places"],["metro",key==="nara"?"Trains":"Subway map"],["know","Know before you go"]],
   render(t){
     if(t==="metro")return transitHTML(key);
     if(t==="map")return `<div class="mapbox"><div id="lmap"></div><div class="mcard" id="mcard" hidden></div></div>${ovHTML(key)}${placesHTML(key)}`;
     if(t==="places")return placesHTML(key);
     const h=stayFor(key),sk=STAY[key],away=sk&&sk!==key;
     return `<div class="sec"><h2>${esc(c.name)} tips</h2><ul class="list">${c.tips.map(x=>`<li><b>${esc(x[0])}</b>${esc(x[1])}</li>`).join("")}</ul><h2>${away?"Your "+D[sk].name+" stay":"Your stay"}</h2><ul class="list"><li>${h?`<b>${esc(h.a||"Your stay")}</b>${h.ad?`<span style="display:block">${esc(h.ad)}</span>`:""}${away?`<span class="meta" style="display:block">${estTxt(est(h,c.center))} to ${esc(c.center.n)}</span>`:""}<a class="btn go" style="margin-top:8px" href="https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}&travelmode=${away?"transit":c.mode}" target="_blank" rel="noopener">Directions back to your stay</a>`:`<b>Not set yet</b>Add it under Other → Trip to see distances from your stay and a way back.`}</li></ul></div>`;
   },
   after(t,keep){if(t==="metro")initTransit(key);if(t==="map"){const f=getF(key);initMap(key,placesOf(key).map((p,i)=>({...p,_i:i})).filter(p=>pass(p,f)),keep)}}
  };
}

/* ---------- Other: yen, phrases, trip ---------- */
function parseLoc(s){
  s=String(s||"").trim();
  const m=s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||s.match(/[?&](?:q|query|ll|destination)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i)||s.match(/^(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)$/);
  if(!m)return null;const lat=+m[1],lng=+m[2];
  return lat>20&&lat<50&&lng>120&&lng<150?{lat,lng}:null;
}
const shareLink=()=>location.origin+location.pathname+"#join="+trip.code;
let pendingJoin=null,tripMsg="";
// Signing in as someone already in the trip: {code, list, pick, msg}
let SIGN=null;
function signHTML(){
  const S=SIGN;let o=`<div class="box" id="signbox"><h3>Sign in as yourself</h3>`;
  if(!S.list)return o+`<p class="note">Loading who's in the trip…</p></div>`;
  if(!S.pick)return o+`<p class="note">Who are you?</p><div class="ppl pick">${members(S.list).map(p=>`<button class="chipb" data-signas="${esc(p.id)}">${esc(p.name)}</button>`).join("")}</div>${S.msg?`<p class="err">${esc(S.msg)}</p>`:""}</div>`;
  const p=S.list.find(x=>x.id===S.pick);
  return o+`<p class="note">${p.pin?`Enter ${esc(p.name)}'s PIN.`:`${esc(p.name)} has no PIN yet. Choose one now, and use it on every phone from here on.`}</p>
    <label for="spin">PIN</label><input id="spin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="4 digits">
    <div class="acts"><button class="btn go" data-act="signin">Sign in</button><button class="btn alt" data-act="signback">Back</button></div>${S.msg?`<p class="err">${esc(S.msg)}</p>`:""}</div>`;
}
function tripHTML(){
  let o=`<div class="trip">`;
  if(!SYNC)o+=`<div class="box"><h3>Sharing is not set up</h3><p class="note">Favorites, visited places and your stay are saved on this phone only. Add the Firebase settings to <code>firebase-config.js</code> to share them with the group.</p></div>`;
  else if(!trip){
    o+=`<div class="box"><h3>${pendingJoin?"Join this trip":"Share with your group"}</h3><p class="note">${pendingJoin?"You were invited to a shared trip.":"Everyone in a trip sees each other's ★ favorites, visited places and the hotels."}</p>
      <label for="tname">Your name</label><input id="tname" autocomplete="given-name" maxlength="24" value="${esc(ls.get("jgh-name",""))}">
      ${pendingJoin?`<label for="tcode">Trip code</label><input id="tcode" value="${esc(pendingJoin)}">`:""}
      <div class="acts">${pendingJoin?`<button class="btn go" data-act="join">Join trip</button><button class="btn alt" data-act="before">I've joined before</button><button class="btn alt" data-act="cancel">Cancel</button>`:`<button class="btn go" data-act="create">Start a shared trip</button><button class="btn alt" data-act="havecode">I have a code</button>`}</div>
      ${tripMsg?`<p class="err">${esc(tripMsg)}</p>`:""}</div>`;
    if(SIGN)o+=signHTML();
  } else {
    const st=syncErr?`<span class="err">Problem: ${esc(syncErr)}</span>`:`<span class="ok">${esc(syncState)}</span>${navigator.onLine?"":" · offline, changes will sync later"}`;
    o+=`<div class="box"><h3>Shared trip</h3><div class="meta">${st}</div>
      <p class="note">You are <b>${esc(trip.name)}</b>. Send this link to people coming on the trip:</p><div class="code">${esc(shareLink())}</div>
      <div class="acts"><button class="btn go" data-act="share">Share invite link</button></div>
      <div class="ppl">${members().map(p=>`<span>${esc(p.id===ME?p.name+" (you)":p.name||"Someone")}</span>`).join("")}</div>
      ${tripMsg?`<p class="ok">${esc(tripMsg)}</p>`:""}</div>`;
  }
  ["tokyo","kyoto"].forEach(k=>{const h=hotelFor(k);
    o+=`<div class="box"><h3>${D[k].name} stay</h3><div class="meta">${h?`${esc(h.a||"Set")}${h.ad?" · "+esc(h.ad):""} · ${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}`:"Not set"}</div>
      <label for="hl-${k}">Name or note</label><input id="hl-${k}" maxlength="80" placeholder="e.g. Hotel name" value="${esc(h&&h.a||"")}">
      <label for="ha-${k}">Address</label><input id="ha-${k}" maxlength="200" placeholder="Street address" value="${esc(h&&h.ad||"")}">
      <label for="hp-${k}">Location</label><input id="hp-${k}" placeholder="Google Maps link or 35.68, 139.76">
      <div class="acts"><button class="btn go" data-hotel="${k}">Save</button><button class="btn alt" data-here="${k}">Use where I am now</button>${h?`<button class="btn alt" data-unhotel="${k}">Clear</button>`:""}</div>
      <p class="note">${trip?"Shared with everyone in the trip.":"Saved on this phone."} Short maps.app.goo.gl links don't work here: open the place in Google Maps on a computer and copy the long link, or long-press the spot in Google Maps and copy the numbers.</p></div>`});
  if(trip&&SYNC){const me=people.find(p=>p.id===ME),has=!!(me&&me.pin);
    o+=`<div class="box" id="pinbox"><h3>Your PIN</h3><p class="note">${has?"PIN set. On another phone, open the invite link, tap <b>I've joined before</b>, pick your name and enter this PIN. Your favorites and plans follow you.":"Set a 4-digit PIN so you can use the app as yourself on another phone, instead of joining again as a new person."}</p>
      <label for="pin1">${has?"New PIN":"PIN"}</label><input id="pin1" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="4 digits">
      <div class="acts"><button class="btn go" data-act="setpin">${has?"Change PIN":"Save PIN"}</button></div>${pinOff?`<p class="err">PINs need a one-time update to the trip's Firebase rules.</p>`:""}</div>`}
  if(trip)o+=`<div class="box"><h3>Leave trip</h3><p class="note">Your favorites stay on this phone.</p><div class="acts"><button class="btn alt" data-act="leave">Leave this trip</button></div></div>`;
  return o+`</div>`;
}
async function tripAction(a){
  tripMsg="";
  const nm=(document.getElementById("tname")||{}).value;
  if(a==="havecode"){pendingJoin=" ";draw();document.getElementById("tcode").value="";document.getElementById("tcode").focus();return}
  if(a==="cancel"){pendingJoin=null;SIGN=null;draw();return}
  if(a==="before"){const code=(document.getElementById("tcode").value||"").trim().replace(/^.*#join=/,"").toLowerCase();
    if(!/^[a-z0-9]{16}$/.test(code)){tripMsg="Check the trip code first.";draw();return}
    SIGN={code};draw();
    try{if(!await TripSync.getTrip(code)){SIGN=null;tripMsg="No trip with that code. Check the link and try again.";draw();return}
      SIGN.list=await TripSync.getPeople(code)}catch(e){SIGN=null;tripMsg="Couldn't reach the trip: "+e.message}
    draw();return}
  if(a==="signback"){SIGN.pick=null;SIGN.msg="";draw();return}
  if(a==="signin"){const pin=(document.getElementById("spin").value||"").trim(),p=SIGN.list.find(x=>x.id===SIGN.pick);
    if(!/^\d{4}$/.test(pin)){SIGN.msg="The PIN is 4 digits.";draw();return}
    trip={code:SIGN.code,name:p.name};   // pinHash reads trip.code
    const h=await pinHash(p.id,pin);
    if(p.pin&&p.pin!==h){trip=null;SIGN.msg="That PIN doesn't match. Try again.";draw();return}
    ls.set("jgh-name",p.name);ls.set("jgh-trip",trip);pendingJoin=null;
    const local={fav:myFav,seen:mySeen,going:myGoing};people=SIGN.list;SIGN=null;
    adopt(p.id,{keepLocal:true});connect();
    if(!p.pin)TripSync.savePerson(trip.code,ME,{name:p.name,pin:h}).catch(e=>{if(/permission/i.test(e.message))pinOff=true});
    tripMsg="Signed in as "+p.name+".";draw();return}
  if(a==="setpin"){const pin=(document.getElementById("pin1").value||"").trim();
    if(!/^\d{4}$/.test(pin)){tripMsg="";alert("The PIN is 4 digits.");return}
    const h=await pinHash(ME,pin);
    try{await TripSync.savePerson(trip.code,ME,{name:trip.name,pin:h,dev:DEV});tripMsg="PIN saved. Use it to sign in on another phone."}
    catch(e){if(/permission/i.test(e.message))pinOff=true;tripMsg="Couldn't save the PIN"+(pinOff?": the trip's rules need an update first.":": "+e.message)}
    draw();return}
  if(a==="create"||a==="join"){
    const name=(nm||"").trim();if(!name){tripMsg="Enter your name first.";draw();return}
    ls.set("jgh-name",name);
    try{
      let code;
      if(a==="create"){code=rid(16);const hotels={};["tokyo","kyoto"].forEach(k=>{const h=ls.get("jgh-hotel-"+k,null);if(h)hotels[k]=h});await TripSync.createTrip(code,{hotels})}
      else{code=document.getElementById("tcode").value.trim().replace(/^.*#join=/,"").toLowerCase();if(!await TripSync.getTrip(code)){tripMsg="No trip with that code. Check the link and try again.";draw();return}}
      trip={code,name};ls.set("jgh-trip",trip);pendingJoin=null;connect();tripMsg=a==="create"?"Trip started. Share the link with your group.":"Joined!";
    }catch(e){tripMsg="Couldn't reach the trip: "+e.message+(navigator.onLine?"":" (you're offline)")}
    draw();return;
  }
  if(a==="share"){const url=shareLink();
    if(navigator.share){navigator.share({title:"Japan trip",text:"Join our Japan trip app",url}).catch(()=>{});return}
    try{await navigator.clipboard.writeText(url);tripMsg="Link copied."}catch(e){tripMsg="Copy the link above."}draw();return}
  if(a==="leave"){if(!confirm("Leave this shared trip on this phone?"))return;trip=null;ls.del("jgh-trip");connect();draw();return}
}
function setHotel(k,h){
  if(h&&h.ad)ls.set("jgh-hoteladdr-"+k,h.ad);else ls.del("jgh-hoteladdr-"+k);
  if(trip&&SYNC){TripSync.setHotel(trip.code,k,h).catch(e=>{
      // Until the rules allow "ad", save the shared part without it; the address stays on this phone.
      if(h&&h.ad&&/permission/i.test(e.message)){const {ad,...rest}=h;TripSync.setHotel(trip.code,k,rest).catch(e2=>{syncErr=e2.message;redraw()});return}
      syncErr=e.message;redraw()});tripData={...(tripData||{}),hotels:{...((tripData||{}).hotels||{}),[k]:h}}}
  if(h)ls.set("jgh-hotel-"+k,h);else ls.del("jgh-hotel-"+k);
  draw();
}

const otherView={
  tabs:[["yen","Yen"],["phrases","Phrases"],["shinkansen","Shinkansen"],["trip","Trip"],["settings","Settings"]],
  render(t){
    if(t==="shinkansen")return transitHTML("shinkansen");
    if(t==="yen"){const r=ls.get("jgh-rate",150);return `<div class="conv"><div class="g"><div><label for="jpy">Yen ¥</label><input id="jpy" inputmode="decimal" value="5000"></div><div><label for="usd">Your currency</label><input id="usd" inputmode="decimal"></div></div><div class="rate"><label for="rate">¥ per 1 unit of your currency</label><input id="rate" inputmode="decimal" value="${r}"></div></div><p class="note">The default rate is a placeholder — set today's rate once and it's remembered on this device.</p><div class="sec"><h2>Quick prices</h2><ul class="list" id="quick"></ul></div>`}
    if(t==="trip")return tripHTML();
    if(t==="settings"){const cur=themeId();return `<div class="sec" style="margin-top:0"><h2 style="margin-top:4px">Theme</h2><p class="note">Colors for this phone only.</p><div class="themes">${Object.entries(THEMES).map(([id,t])=>{
      const v=t.v||{},pv=t.preview||[v.bg,v.home||v.ind||"#1d2a52",v.tokyo||"#ffc23d",v.kyoto||"#e2412c",v.other||"#1f9e8f"];
      return `<button class="th" data-theme-id="${id}" aria-pressed="${id===cur}"><span class="sw">${pv.map(c=>`<i style="background:${c}"></i>`).join("")}</span><span><b>${esc(t.name)}</b>${t.note?`<small>${esc(t.note)}</small>`:""}</span></button>`}).join("")}</div></div>`}
    return `<div class="phr">${phrases.map(p=>`<div><div class="jp" lang="ja">${p[0]}</div><div class="ro">${p[1]}</div><div class="meta">${p[2]}</div></div>`).join("")}</div><p class="note">Tip: show the Japanese line on your screen to staff.</p><div class="sec"><h2>Emergency</h2><div class="sos"><div><b>110</b> Police</div><div><b>119</b> Ambulance / fire</div></div></div>`;
  },
  after(t){if(t==="yen")conv();if(t==="shinkansen")initTransit("shinkansen")}
};

/* ---------- train maps (subway per city, Shinkansen in Other) ---------- */
let TM=null,TMfocus=null;
const TVIEW={tokyo:[35.685,139.745,12.5],kyoto:[35.0,135.765,12.5],osaka:[34.685,135.505,12.5],nara:[34.8,135.68,10],shinkansen:[36.2,137.8,5.5]};
function transitHTML(k){
  const T=window.TRANSIT&&TRANSIT[k];if(!T)return `<p class="note">The train map didn't load. Check your connection and reopen this tab.</p>`;
  const v=TVIEW[k];
  return `<div class="mapbox tbox"><div id="tmap" class="tmap"></div></div>
  <div class="tleg" role="group" aria-label="Lines">${T.lines.map((l,i)=>`<button class="tchip" data-tl="${i}" aria-pressed="false"><i style="background:${l.c}"></i>${esc(l.n)}</button>`).join("")}</div>
  <p class="note">Tap a station to see its lines, or a line above to highlight it. ${k==="nara"?"Nara has no subway: these are the trains from Kyoto and Osaka, and around Nara. ":k==="shinkansen"?"Dashed lines are mini-Shinkansen that share tracks with regular trains. ":""}Lines are drawn station to station, so the shapes are approximate.</p>
  <div class="acts"><a class="btn alt" href="https://www.google.com/maps/@${v[0]},${v[1]},${Math.round(v[2]+1)}z/data=!5m1!1e2" target="_blank" rel="noopener">Live transit in Google Maps</a></div>
  <p class="note" style="font-size:12px">Map data: Mini Tokyo 3D (Tokyo), japan-train-data and © OpenStreetMap contributors.</p>`;
}
// Draws a train network onto a Leaflet map. Used by the train-map tabs and the overlay on the places map.
function transitLayers(me,k,el,o){
  const T=TRANSIT[k],sm=!!o.small;
  // Own panes so the lines sit above the street map (which draws into the overlay pane).
  if(!me.getPane("tl")){me.createPane("tl").style.zIndex=450;me.createPane("ts").style.zIndex=460}
  const css=getComputedStyle(document.documentElement),casing=css.getPropertyValue("--card").trim()||"#fff";
  const pts=i=>[T.st[i][2],T.st[i][3]];
  const lineOf=T.st.map(()=>[]);T.lines.forEach((l,li)=>l.s.forEach(i=>{if(!lineOf[i].includes(li))lineOf[i].push(li)}));
  const layers=T.lines.map(l=>{
    const ll=l.s.map(pts);
    return L.layerGroup([L.polyline(ll,{pane:"tl",color:casing,weight:sm?7:9,opacity:.9,interactive:false}),
      L.polyline(ll,{pane:"tl",color:l.c,weight:sm?4:5,opacity:1,dashArray:l.mini?"9 7":null,lineCap:"round",lineJoin:"round",interactive:!sm})]).addTo(me)});
  const marks=T.st.map((s,i)=>{
    const lines=lineOf[i],x=lines.length>=2,c=T.lines[lines[0]].c;
    const m=L.circleMarker([s[2],s[3]],{pane:"ts",radius:sm?(x?5:3.5):(x?6.5:4.5),color:x?"#1d2a52":c,weight:sm?2:2.5,fillColor:"#fff",fillOpacity:1,bubblingMouseEvents:false}).addTo(me);
    m.bindTooltip(esc(s[0]),{permanent:true,direction:"right",offset:[7,0],className:"stl"+(x?" int":"")});
    m.bindPopup(`<b>${esc(s[0])}</b> <span lang="ja">${esc(s[1])}</span><div class="tpl">${lines.map(li=>`<span><i style="background:${T.lines[li].c}"></i>${esc(T.lines[li].n)}</span>`).join("")}</div><a class="btn go" style="min-height:36px;margin-top:8px" href="https://www.google.com/maps/dir/?api=1&destination=${s[2]},${s[3]}&travelmode=transit" target="_blank" rel="noopener">Directions here</a>`,{maxWidth:260});
    return m});
  // Station names: all of them when zoomed in, only interchanges in the middle, none when far out.
  const zl=()=>{const z=me.getZoom(),a=k==="shinkansen"?[7,5]:k==="nara"?[12.5,10.5]:sm?[15,13.5]:[14,12.5];
    el.classList.toggle("lab-all",z>=a[0]);el.classList.toggle("lab-int",z>=a[1]&&z<a[0])};
  me.on("zoomend",zl);me.whenReady(zl);
  const off=()=>{me.off("zoomend",zl);layers.forEach(g=>g.remove());marks.forEach(m=>m.remove());el.classList.remove("lab-all","lab-int")};
  return {layers,marks,lineOf,pts,zl,off};
}
function initTransit(k){
  const el=document.getElementById("tmap"),T=window.TRANSIT&&TRANSIT[k];if(!el||!window.L||!T)return;
  if(TM){try{TM.remove()}catch(e){}TM=null}TMfocus=null;
  const me=TM=L.map(el,{zoomSnap:.5,attributionControl:false});miniCredit(me);addBase(me,()=>TM===me);
  const {layers,marks,lineOf,pts}=transitLayers(me,k,el,{});
  const h=TVIEW[k]&&D[k]?hotelFor(k):null;
  if(h)L.marker([h.lat,h.lng],{icon:hotelIcon(),title:"Your stay",interactive:false}).addTo(me);
  const all=T.st.map(s=>[s[2],s[3]]),v=TVIEW[k];
  if(k==="shinkansen"||!v)me.fitBounds(all,{padding:[16,16]});else me.setView([v[0],v[1]],v[2]);
  const leg=document.querySelector(".tleg");
  leg&&leg.addEventListener("click",e=>{const b=e.target.closest("[data-tl]");if(!b)return;const i=+b.dataset.tl;
    TMfocus=TMfocus===i?null:i;
    layers.forEach((g,j)=>g.eachLayer(p=>p.setStyle({opacity:TMfocus==null||TMfocus===j?(p.options.weight>6?.9:1):.12})));
    marks.forEach((m,j)=>m.setStyle({opacity:TMfocus==null||lineOf[j].includes(TMfocus)?1:.15,fillOpacity:TMfocus==null||lineOf[j].includes(TMfocus)?1:.15}));
    el.classList.toggle("focus",TMfocus!=null);marks.forEach((m,j)=>{const t=m.getTooltip();t&&t.getElement()&&t.getElement().classList.toggle("dim",TMfocus!=null&&!lineOf[j].includes(TMfocus))});
    if(TMfocus!=null){layers[i].eachLayer(p=>p.bringToFront());me.fitBounds(T.lines[i].s.map(pts),{padding:[24,24]})}
    leg.querySelectorAll("[data-tl]").forEach(x=>x.setAttribute("aria-pressed",TMfocus!=null&&+x.dataset.tl===TMfocus))});
}


/* ---------- add a place (shared with the trip) ---------- */
// Reads what Google Maps / Apple Maps share: "Name\nAddress\nhttps://maps.app.goo.gl/…", a long link, or plain coordinates.
function parseShare(t){
  t=String(t||"").trim();
  const urls=t.match(/https?:\/\/\S+/g)||[],link=urls[0]||"";
  const lines=t.replace(/https?:\/\/\S+/g,"").split(/\n+/).map(x=>x.trim().replace(/^["“]|["”]$/g,"")).filter(Boolean);
  let name=lines[0]||"",addr=lines.slice(1).join(", "),loc=null;
  for(const u of urls){
    loc=loc||parseLoc(u);
    let m=u.match(/\/place\/([^/@?]+)/);
    if(!m){const q=u.match(/[?&](?:q|query|name)=([^&]+)/);if(q&&!/^-?\d+\.\d+(,|%2C)/i.test(q[1]))m=q}
    if(m&&!name){try{name=decodeURIComponent(m[1].replace(/\+/g," "))}catch(e){name=m[1]}}
  }
  if(!loc&&!urls.length&&parseLoc(t)){loc=parseLoc(t);name="";addr=""}
  return {name:name.slice(0,80),addr:addr.slice(0,200),link:link.slice(0,500),loc};
}
const cityOf=s=>/kyoto|京都/i.test(s||"")?"kyoto":/tokyo|東京/i.test(s||"")?"tokyo":/osaka|大阪/i.test(s||"")?"osaka":/\bnara\b|奈良/i.test(s||"")?"nara":null;
const nearestCity=l=>{const d=CITIES.map(k=>[k,km(l,D[k].center)]).sort((a,b)=>a[1]-b[1])[0];return d[1]<80?d[0]:null};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// OpenStreetMap search (Nominatim): by name first, then by neighbourhood. At most one request a second.
async function geocode(name,addr,city){
  const C=D[city].center,town=D[city].name,vb=[C.lng-.4,C.lat+.3,C.lng+.4,C.lat-.3].join(",");
  const simp=String(addr||"").replace(/\b\d+\s*Chome[-\d\s]*/ig,"").replace(/〒?\s*\d{3}-\d{4}/g,"").replace(/,?\s*Japan\s*$/i,"").replace(/^[\s\d\-,]+/,"").trim();
  const tries=[];
  if(name)tries.push(name+", "+town);
  if(name&&simp)tries.push(name+", "+simp);
  if(simp)tries.push(simp);
  if(name)tries.push(name);
  // Then drop words from the front: "Living Room pug cafe" → "pug cafe, Kyoto". These count as a closest match.
  const w=String(name||"").split(/\s+/).filter(Boolean);
  for(let k=1;k<=w.length-2&&tries.length<7;k++)tries.push(w.slice(k).join(" ")+", "+town);
  for(let i=0;i<tries.length;i++){
    if(i)await wait(1100);
    const u="https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=jp&accept-language=en&viewbox="+vb+"&q="+encodeURIComponent(tries[i]);
    const r=await fetch(u).then(x=>x.json()).catch(()=>null);
    if(r&&r[0])return {lat:+r[0].lat,lng:+r[0].lon,label:r[0].display_name,exact:i<2&&!!name};
  }
  return null;
}

let AP=null; // the open "add a place" sheet
function closeAdd(){if(!AP)return;if(AP.map)AP.map.remove();AP.el.remove();AP=null;document.body.style.overflow=""}
function openAdd(city,text,ex,back){
  closeAdd();if(ex)city=ex.city;
  const el=document.createElement("div");el.className="sheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",ex?"Edit place":"Add a place");
  const can=SYNC&&trip&&!placesOff;
  el.innerHTML=`<div class="sheet-in"><div class="row"><h2 style="flex:1">${ex?"Edit place":"Add a place"}</h2><button class="x" data-ap="close" aria-label="Close">×</button></div>
  ${can?`<p class="note">${ex?"Changes show for everyone. It stays marked as added by "+esc(ex.by||"someone")+". Paste a new link and tap Find it to move it, or drag the pin.":(back?"It's saved to the "+"city's places for everyone (marked as added by you), then put on your plan.":"Everyone in the trip will see it, marked as added by you.")}</p>
  <label for="ap-text">${ex?"New Google Maps link (optional)":"Paste a Google Maps link, or what Maps shares"}</label>
  <textarea id="ap-text" rows="3" placeholder="In Google Maps: open the place → Share → Copy, then paste here. A place name works too.">${esc(text||"")}</textarea>
  <div class="acts"><button class="btn go" data-ap="find">Find it</button><button class="btn alt" data-ap="here">Use where I am now</button></div>
  <p id="ap-msg" class="note" aria-live="polite"></p>
  <div id="ap-map" class="apmap" hidden></div>
  <label for="ap-name">Name</label><input id="ap-name" maxlength="80">
  <div class="g2"><div><label for="ap-city">City</label><select id="ap-city">${CITIES.map(k=>`<option value="${k}"${k===city?" selected":""}>${D[k].name}</option>`).join("")}</select></div>
  <div><label for="ap-cat">Type</label><select id="ap-cat">${Object.keys(CAT).map(k=>`<option value="${k}"${k===(ex&&CAT[ex.c]?ex.c:"other")?" selected":""}>${catName(k)}</option>`).join("")}</select></div></div>
  <label for="ap-note">Note (optional)</label><input id="ap-note" maxlength="300" placeholder="Why it's worth a visit">
  <label for="ap-addr">Address (optional)</label><input id="ap-addr" maxlength="200" placeholder="Filled in when Maps shares it">
  <label for="ap-hours">Hours (optional)</label><input id="ap-hours" maxlength="150" placeholder="e.g. 11am–8pm, closed Tue">
  <div class="acts"><button class="btn go" id="ap-save" data-ap="save" disabled>${ex?"Save changes":"Add for everyone"}</button></div>`
  :`<p>${placesOff&&trip?"Adding places needs a one-time update to the trip's Firebase rules. Ask whoever set up the trip.":SYNC?"Join the shared trip first, so everyone sees what you add.":"Sharing isn't set up in this copy of the app."}</p>${SYNC&&!trip?`<div class="acts"><button class="btn go" data-ap="trip">Go to Trip</button></div>`:""}`}</div>`;
  document.body.appendChild(el);document.body.style.overflow="hidden";
  AP={el,loc:null,link:ex?ex.link||"":"",addr:"",map:null,marker:null,ex:ex||null,back:back||null};
  if(ex&&can){$ap("ap-name").value=ex.n||"";$ap("ap-note").value=ex.d||"";$ap("ap-addr").value=ex.a||"";$ap("ap-hours").value=ex.h||"";apSetLoc({lat:ex.lat,lng:ex.lng});$ap("ap-city").value=ex.city}
  el.addEventListener("click",e=>{if(e.target===el){closeAdd();return}const b=e.target.closest("[data-ap]");if(b)apAction(b.dataset.ap)});
  el.addEventListener("input",apCheck);el.addEventListener("change",e=>{if(e.target.id==="ap-city"&&AP.map&&!AP.loc)AP.map.setView(D[e.target.value].center,13)});
  el.addEventListener("keydown",e=>{if(e.key==="Escape")closeAdd()});
  if(can&&text)apAction("find");else{const f=el.querySelector("textarea,button");f&&f.focus()}
}
const $ap=id=>AP&&AP.el.querySelector("#"+id);
function apMsg(t,cls){const m=$ap("ap-msg");if(m){m.className=cls||"note";m.textContent=t}}
function apCheck(){const s=$ap("ap-save");if(s)s.disabled=!(AP.loc&&$ap("ap-name").value.trim())}
function apSetLoc(l,zoom){
  AP.loc={lat:l.lat,lng:l.lng};const box=$ap("ap-map");box.hidden=false;
  if(!AP.map){
    AP.map=L.map(box,{zoomSnap:.5,attributionControl:false});miniCredit(AP.map);const me=AP.map;addBase(me,()=>AP&&AP.map===me);
    AP.marker=L.marker([l.lat,l.lng],{draggable:true,autoPan:true,icon:L.divIcon({className:"lpin",iconSize:[36,48],iconAnchor:[18,48],
      html:`<svg width="36" height="48" viewBox="0 0 30 40"><path d="M15 39 L3 22 a14 14 0 1 1 24 0 z" fill="#e2412c" stroke="#fff" stroke-width="2.5"/><circle cx="15" cy="14" r="5" fill="#fff"/></svg>`})}).addTo(me);
    AP.marker.on("dragend",()=>{const p=AP.marker.getLatLng();AP.loc={lat:p.lat,lng:p.lng}});
    me.on("click",e=>{AP.marker.setLatLng(e.latlng);AP.loc={lat:e.latlng.lat,lng:e.latlng.lng};apCheck()});
  }
  AP.marker.setLatLng([l.lat,l.lng]);AP.map.setView([l.lat,l.lng],zoom||17);setTimeout(()=>AP&&AP.map&&AP.map.invalidateSize(),50);
  const c=nearestCity(l);if(c)$ap("ap-city").value=c;
  apCheck();
}
async function apAction(a){
  if(a==="close"){const b=AP&&AP.back;closeAdd();if(b)openEv(b);return}
  if(a==="trip"){closeAdd();ls.set("jgh-tab-other","trip");location.hash="other";if(curKey==="other"){curTab="trip";show("other")}return}
  if(a==="here"){
    if(!navigator.geolocation){apMsg("Location isn't available on this device.","err");return}
    apMsg("Getting your location…");
    navigator.geolocation.getCurrentPosition(p=>{apMsg("Pin set where you are. Drag it if needed.","ok");apSetLoc({lat:p.coords.latitude,lng:p.coords.longitude})},
      err=>apMsg("Couldn't get your location: "+err.message,"err"),{enableHighAccuracy:true,timeout:15000});return}
  if(a==="find"){
    const t=$ap("ap-text").value,s=parseShare(t);
    if(!s.name&&$ap("ap-name").value.trim())s.name=$ap("ap-name").value.trim();   // a bare link plus a typed Name
    if(!t.trim()&&!$ap("ap-name").value.trim()){apMsg("Paste a link or type a place name first.","err");return}
    if(s.link)AP.link=s.link;AP.addr=s.addr;if(s.addr)$ap("ap-addr").value=s.addr;
    if(s.name&&!$ap("ap-name").value.trim())$ap("ap-name").value=s.name;
    const city=cityOf(s.addr)||cityOf(s.name)||$ap("ap-city").value;$ap("ap-city").value=city;
    if(s.loc){apMsg("Found the spot from the link. Drag the pin if it's off.","ok");apSetLoc(s.loc);return}
    if(!s.name&&!s.addr){apMsg(/goo\.gl|share\.google/i.test(s.link||"")?"Short links from the Google Maps app don't include the location, and Google won't let this app open them. Type the place's name in Name below (or under the link) and tap Find it again. The link is kept, so the name still opens the Google Maps listing.":"That link doesn't say where the place is. Type the place name in Name below and tap Find it again, or tap the map to drop the pin.","err");apSetLoc(D[city].center,13);AP.loc=null;apCheck();return}
    apMsg("Looking it up…");
    try{
      const g=await geocode(s.name,s.addr,city);if(!AP)return;
      if(g){apMsg((g.exact?"Found: ":"Closest match: ")+g.label.split(",").slice(0,3).join(",")+". Check the pin and drag it if it's off.",g.exact?"ok":"note");apSetLoc(g,g.exact?17:15)}
      else{apMsg("Couldn't find it on the map. Tap the map where it is, or use \"Use where I am now\" when you're there.","err");apSetLoc(D[city].center,13);AP.loc=null;apCheck()}
    }catch(e){apMsg("Couldn't search right now"+(navigator.onLine?"":" (you're offline)")+". Tap the map where it is instead.","err");apSetLoc(D[city].center,13);AP.loc=null;apCheck()}
    return}
  if(a==="save"){
    const n=$ap("ap-name").value.trim(),city=$ap("ap-city").value;if(!n||!AP.loc)return;
    const ex=AP.ex,h=$ap("ap-hours").value.trim();
    const place={city,n,c:$ap("ap-cat").value,lat:+AP.loc.lat.toFixed(6),lng:+AP.loc.lng.toFixed(6),a:$ap("ap-addr").value.trim(),d:$ap("ap-note").value.trim(),link:AP.link||"",by:ex?ex.by:trip.name,byId:ex?ex.byId:ME};
    if(h)place.h=h;
    if(ex){if(ex.created)place.created=ex.created;TripSync.setItem(trip.code,"places",ex.id,place).catch(e=>alert("Couldn't save the changes: "+e.message))}
    else{const back=AP.back;
      TripSync.addPlace(trip.code,place).then(id=>{if(back)openEv({...back,place:"u:"+id})})
        .catch(e=>{alert(/permission/i.test(e.message)&&!["tokyo","kyoto"].includes(city)?"Adding "+D[city].name+" places needs a one-time update to the trip's Firebase rules. Ask whoever set up the trip.":"Couldn't add the place: "+e.message);if(back)openEv(back)});
      closeAdd();if(back)return}
    closeAdd();if(curKey!==city)location.hash=city;
    return}
}


/* ---------- shared calendar ---------- */
const todayJP=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo"}).format(new Date());
const nowMinJP=()=>{const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date()).split(":");return +p[0]*60+ +p[1]};
const dObj=d=>new Date(d+"T12:00:00Z");
const addDays=(d,n)=>new Date(dObj(d).getTime()+n*864e5).toISOString().slice(0,10);
const dayDiff=(a,b)=>Math.round((dObj(b)-dObj(a))/864e5);
const fmtDay=d=>dObj(d).toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric",timeZone:"UTC"});
const fmtShort=(d,o)=>dObj(d).toLocaleDateString("en-US",{...o,timeZone:"UTC"});
const fmtTime=t=>{if(!t)return"";const[h,m]=t.split(":").map(Number);return`${(h%12)||12}${m?":"+String(m).padStart(2,"0"):""}${h<12?"am":"pm"}`};
const toMin=t=>{const[h,m]=t.split(":").map(Number);return h*60+m};
const CITY_NAME={tokyo:"Tokyo",kyoto:"Kyoto",osaka:"Osaka",nara:"Nara",other:"Elsewhere"};
function findPlace(ref){for(const k of CITIES){const l=placesOf(k),i=l.findIndex(p=>pk(p)===ref);if(i>=0)return{k,i,p:l[i]}}return null}
function evLoc(ev){
  const f=ev.place?findPlace(ev.place):null;
  if(f)return{name:f.p.n,lat:f.p.lat,lng:f.p.lng,link:look(f.p),k:f.k,i:f.i,c:f.p.c,d:f.p.d||"",a:f.p.a||"",h:f.p.h||""};
  if(ev.lat!=null)return{name:ev.ln||ev.a||"Location",lat:ev.lat,lng:ev.lng,link:okUrl(ev.link)||`https://www.google.com/maps/search/?api=1&query=${ev.lat},${ev.lng}`};
  return null;
}

const FUN=["#ff6b8b","#ff9f43","#2ec4b6","#4d96ff","#9b5de5","#f15bb5","#00a6c7","#e2412c","#3bb273","#ff7a59"];
/* Who's going: each person keeps a list of plan ids they've joined (people/{id}.going). */
const meGoing=id=>!!myGoing[id];
function goingNames(ev){
  const mine=meGoing(ev.id),me=(trip&&trip.name||"").toLowerCase(),seen=new Set(mine?[me]:[]),out=mine?["You"]:[];
  others().forEach(p=>{const n=(p.name||"Someone").trim(),k=n.toLowerCase();if((p.going||[]).includes(ev.id)&&!seen.has(k)){seen.add(k);out.push(n)}});
  return out;
}
function toggleGoing(id){if(myGoing[id])delete myGoing[id];else myGoing[id]=1;saveMine();draw(true)}
// Everyone in the trip by name (one entry per name, you first).
function crew(){
  const me=(trip&&trip.name||"You"),list=[{name:me,me:true,has:id=>meGoing(id)}],seen=new Set([me.toLowerCase()]);
  others().forEach(p=>{const n=(p.name||"").trim();if(!n||seen.has(n.toLowerCase()))return;seen.add(n.toLowerCase());
    const same=others().filter(q=>(q.name||"").trim().toLowerCase()===n.toLowerCase());list.push({name:n,has:id=>same.some(q=>(q.going||[]).includes(id))})});
  return list;
}
// Little initial bubbles, one colour per person.
// Colours go by everyone's names in A–Z order, so each person keeps the same colour on every phone.
const AVC=["#e2412c","#2f6fd6","#3bb273","#9b5de5","#ff9f43","#00a6c7","#f15bb5","#8a5a2b","#1d2a52","#c9a400"];
function avOf(name){const all=[...new Set([trip&&trip.name,...people.map(p=>p.name)].filter(Boolean).map(n=>n.trim()))].sort((a,b)=>a.localeCompare(b));
  const i=all.indexOf(name.trim());if(i>=0)return AVC[i%AVC.length];let h=0;for(const ch of name)h=(h*31+ch.charCodeAt(0))>>>0;return AVC[h%AVC.length]}
// First names ("Brandon", "Bryan"); the full name when two people share a first name; "You" for you.
function initials(){const c=crew(),out={},first=n=>n.trim().split(/\s+/)[0];
  c.forEach(p=>{const f=first(p.name),dup=c.some(q=>q!==p&&first(q.name).toLowerCase()===f.toLowerCase());out[p.name]=p.me?"You":dup?p.name:f});return out}
function avs(ev,max){
  const ini=initials(),c=crew().filter(p=>p.has(ev.id));if(!c.length)return"";
  const sh=c.slice(0,max||6);
  return `<span class="avs" aria-label="Going: ${esc(c.map(p=>p.me?"you":p.name).join(", "))}">${sh.map(p=>{const col=avOf(p.name);return `<i style="background:${col};color:${textOn(col)}" title="${esc(p.me?"You":p.name)}">${esc(ini[p.name])}</i>`}).join("")}${c.length>sh.length?`<i class="more">+${c.length-sh.length}</i>`:""}</span>`;
}
// Select several plans and join or leave them in one go.
let selMode=false;const selSet=new Set();
function selBar(){
  if(!selMode)return"";const n=selSet.size;
  return `<div class="selbar" role="region" aria-label="Selected plans"><b>${n?n+" selected":"Tap plans to select"}</b>
    <div class="acts"><button class="btn go" data-sel="join"${n?"":" disabled"}>I'm going</button><button class="btn alt" data-sel="leave"${n?"":" disabled"}>Not going</button><button class="btn alt" data-sel="cancel">Done</button></div></div>`;
}
function selAction(a){
  if(a==="start"){selMode=true;selSet.clear();draw(true);return}
  if(a==="cancel"){selMode=false;selSet.clear();draw(true);return}
  if(a==="day"){const l=curTab==="week"?[...Array(7)].map((_,i)=>addDays(weekStart(calSel()),i)).flatMap(evsOn):evsOn(calSel());
    const all=l.every(e=>selSet.has(e.id));l.forEach(e=>all?selSet.delete(e.id):selSet.add(e.id));draw(true);return}
  if(a==="join"||a==="leave"){selSet.forEach(id=>{if(a==="join")myGoing[id]=1;else delete myGoing[id]});saveMine();selMode=false;selSet.clear();draw(true)}
}
// Plans × people for one day: who's going to what, at a glance.
function whoHTML(d){
  const list=evsOn(d).sort((a,b)=>(a.time||"").localeCompare(b.time||""));if(!list.length||!trip)return"";
  const c=crew(),ini=initials();
  return `<div class="who2"><h3>Who's going</h3><div class="wtab" style="--n:${c.length}"><div class="wh"><span></span>${c.map(p=>`<i style="color:${avOf(p.name)}" title="${esc(p.me?"You":p.name)}">${esc(ini[p.name])}</i>`).join("")}</div>
    ${list.map(e=>`<button class="wr" data-ev-open="${esc(e.id)}"><span><b>${esc(e.title)}</b><small>${e.time?esc(fmtTime(e.time)):"All day"}</small></span>${c.map(p=>`<em class="${p.has(e.id)?"y":""}" style="--a:${avOf(p.name)}">${p.has(e.id)?"✓":""}</em>`).join("")}</button>`).join("")}</div>
    </div>`;
}
function freeHTML(d){
  const timed=evsOn(d).filter(e=>e.time);if(!timed.length||!trip)return"";
  const fmt=m=>m>=24*60?"midnight":fmtTime(String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"));
  const rows=[],idle=[];
  crew().forEach(c=>{
    const busy=timed.filter(e=>c.has(e.id)).map(e=>[toMin(e.time),endMin(e)]).sort((a,b)=>a[0]-b[0]);
    if(!busy.length){idle.push(c.me?"you":c.name);return}
    const free=[];let t=8*60;busy.forEach(([a,b])=>{if(a-t>=30)free.push([t,a]);t=Math.max(t,b)});if(24*60-t>=30)free.push([t,24*60]);
    const txt=free.map(([a,b])=>b>=24*60&&a>=17*60?"after "+fmt(a):a===8*60&&b<12*60?"until "+fmt(b):fmt(a)+"–"+fmt(b)).join(", ");
    rows.push(`<li><b>${esc(c.me?"You":c.name)}</b><span>${txt?"Free "+esc(txt):"Busy all day"} · going to ${busy.length}</span></li>`)});
  return `<div class="free"><h3>Who's free</h3>${rows.length?`<ul>${rows.join("")}</ul>`:""}<p class="note" style="font-size:12.5px">${idle.length?esc(idle.join(", "))+(idle.length===1&&idle[0]!=="you"?" hasn't":" haven't")+" joined anything this day yet. ":""}Tap a plan and "I'm going" to join it. Free time counts from 8am.${goingOff?" Your picks are saved on this phone until the trip's rules are updated.":""}</p></div>`;
}

/* Travel between plans: each timed plan with a place links to the next one that day, starting and ending at the stay. */
const WALK_SVG=`<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4" r="2" fill="currentColor"/><path d="M10 21l2-6 3 3v3M9 12l2-4 4 1 2 3M11 8l-1 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const RIDE_SVG=`<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 10h14" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="13.5" r="1.3" fill="currentColor"/><circle cx="15" cy="13.5" r="1.3" fill="currentColor"/><path d="M8 17l-2.5 4M16 17l2.5 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const evEnd=e=>endMin(e);
function legsFor(d){
  const timed=evsOn(d).filter(e=>e.time),list=timed.sort((a,b)=>a.time.localeCompare(b.time)).map(e=>({e,L:evLoc(e)})).filter(x=>x.L);
  if(!list.length)return[];
  const cityK=L=>L.k||nearestCity(L),first=list[0].L,last=list[list.length-1].L;
  const h0=stayFor(cityK(first)),h1=stayFor(cityK(last)),out=[];
  const leg=(a,b,an,bn,o)=>{const x=est(a,b);if(x.d<0.05)return;out.push({an,bn,x,url:routeUrl(a,b,x.walk),...o})};
  if(h0)leg(h0,first,"Your stay",first.name,{to:list[0].e.id,start:true,at:toMin(list[0].e.time)-22});
  for(let i=1;i<list.length;i++){const p=list[i-1],n=list[i],gap=toMin(n.e.time)-evEnd(p.e);
    // Free time = from the last thing that ends before this starts (a plan without a place counts too).
    const st=toMin(n.e.time),busy=Math.max(evEnd(p.e),...timed.filter(e=>e!==n.e&&toMin(e.time)<st).map(e=>Math.min(evEnd(e),st)));
    leg(p.L,n.L,p.L.name,n.L.name,{to:n.e.id,from:p.e.id,gap:Math.min(gap,st-busy),at:st-busy>0?(st+busy)/2:st})}
  if(h1)leg(last,h1,last.name,"Your stay",{from:list[list.length-1].e.id,end:true,at:evEnd(list[list.length-1].e)+22});
  return out;
}
function legHTML(g,cls){
  const tight=g.gap!=null&&g.gap>=0&&g.x.min>g.gap;
  return `<a class="leg${tight?" tight":""}${cls?" "+cls:""}" href="${g.url}" target="_blank" rel="noopener">${g.x.walk?WALK_SVG:RIDE_SVG}<span><b>${esc(g.an)} → ${esc(g.bn)}</b><small>${estTxt(g.x)}${tight?` · only ${g.gap} min between`:g.gap!=null&&g.gap>0?` · ${durTxt(g.gap)} free`:""}</small></span><i>Route</i></a>`;
}
const isTight=g=>g.gap!=null&&g.gap>=0&&g.x.min>g.gap;
const tagTitle=g=>`${g.an} → ${g.bn}: ${estTxt(g.x)}${isTight(g)?`, only ${g.gap} min between`:""}. Tap for the route.`;
function legTag(g,style){
  return `<a class="ltag${isTight(g)?" tight":""}" href="${g.url}" target="_blank" rel="noopener" title="${esc(tagTitle(g))}" aria-label="${esc(tagTitle(g))}"${style?` style="${style}"`:""}>${g.x.walk?WALK_SVG:RIDE_SVG}<b>${esc(durTxt(g.x.min).replace(" hr","h").replace(" min","m"))}</b></a>`;
}
function legRow(g){
  return `<div class="lrow"><a class="ltag wide${isTight(g)?" tight":""}" href="${g.url}" target="_blank" rel="noopener" aria-label="${esc(tagTitle(g))}">${g.x.walk?WALK_SVG:RIDE_SVG}<b>~${esc(durTxt(g.x.min))}</b><small>${g.x.walk?"walk":"train"} · ${g.x.d<1?Math.round(g.x.d*100)*10+" m":g.x.d.toFixed(1)+" km"}${g.start?" from stay":g.end?" back to stay":""}${isTight(g)?` · only ${g.gap} min`:""}</small></a></div>`;
}
/* Mini map under the Day view: the day's plans in order, joined by the legs (walk dashed, train solid). */
let DM=null;
function dayStops(d){
  const list=evsOn(d).filter(e=>e.time).sort((a,b)=>a.time.localeCompare(b.time)).map(e=>({e,L:evLoc(e)})).filter(x=>x.L);
  if(!list.length)return null;
  const ck=L=>L.k||nearestCity(L),h0=stayFor(ck(list[0].L)),h1=stayFor(ck(list[list.length-1].L));
  return{list,h0,h1};
}
function dayMapHTML(d){
  const s=dayStops(d);if(!s)return"";
  const pts=[s.h0,...s.list.map(x=>x.L),s.h1].filter(Boolean),url="https://www.google.com/maps/dir/"+pts.map(p=>p.lat+","+p.lng).join("/");
  return `<div class="daymap"><h3>Day route</h3><div class="mapbox dbox"><div id="dmap"></div></div>
  <div class="acts"><a class="btn alt" href="${url}" target="_blank" rel="noopener">Whole day in Google Maps</a></div>
  <p class="note" style="font-size:12.5px">Lines join the stops in order (dashed: walk, solid: train). They're straight lines, not the exact streets.</p></div>`;
}
function initDayMap(d){
  if(DM){try{DM.remove()}catch(e){}DM=null}
  const el=document.getElementById("dmap"),s=dayStops(d);if(!el||!window.L||!s)return;
  const me=DM=L.map(el,{zoomSnap:.5,attributionControl:false,scrollWheelZoom:false});miniCredit(me);addBase(me,()=>DM===me);
  const ink=getComputedStyle(document.documentElement).getPropertyValue("--ink").trim()||"#1d2a52",all=[];
  legsFor(d).forEach(g=>{const a=g.start?s.h0:s.list.find(x=>x.e.id===g.from).L,b=g.end?s.h1:s.list.find(x=>x.e.id===g.to).L;
    L.polyline([[a.lat,a.lng],[b.lat,b.lng]],{color:"#fff",weight:7,opacity:.9,interactive:false}).addTo(me);
    L.polyline([[a.lat,a.lng],[b.lat,b.lng]],{color:isTight(g)?"#e2412c":ink,weight:4,dashArray:g.x.walk?"2 8":null,lineCap:"round"}).bindTooltip(estTxt(g.x),{sticky:true}).addTo(me)});
  const hs=[...new Set([s.h0,s.h1].filter(Boolean))];
  hs.forEach(h=>{L.marker([h.lat,h.lng],{icon:hotelIcon(),title:"Your stay",zIndexOffset:-100}).bindPopup(stayPop(h,"transit"),{maxWidth:260}).addTo(me);all.push([h.lat,h.lng])});
  s.list.forEach((x,i)=>{const c=evColor(x.e);
    L.marker([x.L.lat,x.L.lng],{icon:L.divIcon({className:"dpin",iconSize:[28,28],iconAnchor:[14,14],html:`<span style="background:${c};color:${textOn(c)}">${i+1}</span>`}),title:x.e.title})
      .bindPopup(`<b>${i+1}. ${esc(x.e.title)}</b><div class="meta">${esc(fmtTime(x.e.time))}${x.e.end?"–"+esc(fmtTime(x.e.end)):""} · ${esc(x.L.name)}</div><button class="btn alt" style="min-height:36px;margin-top:8px" data-ev-open="${esc(x.e.id)}">Details</button>`,{maxWidth:260}).addTo(me);
    all.push([x.L.lat,x.L.lng])});
  if(all.length>1)me.fitBounds(all,{padding:[28,28],maxZoom:16});else me.setView(all[0],15);
}
function legsHTML(d){
  const l=legsFor(d);if(!l.length)return"";
  return `<div class="legs"><h3>Getting around</h3>${l.map(g=>legHTML(g)).join("")}<p class="note">Times are rough guesses from distance. Tap a row for the real route in Google Maps.</p></div>`;
}
function evColor(ev){const L=evLoc(ev);if(L&&L.c&&CC[L.c])return CC[L.c];let h=0;for(const ch of ev.title||"")h=(h*31+ch.charCodeAt(0))>>>0;return FUN[h%FUN.length]}

// Trip countdown / day number, from the first planned day.
function tripDayLabel(d){
  const days=events.map(e=>e.date).sort();if(!days.length)return"";
  const start=days[0],n=dayDiff(start,d);
  if(n<0){const k=-n;return k===1?"1 sleep until Japan":`${k} sleeps until Japan`}
  return `Day ${n+1} in Japan`;
}
const IDLE=["Free day! Wander somewhere","No plans yet. Ramen crawl?","Open day: arcade time?","Nothing booked. Get lost in a side street","Free! Maybe a temple at sunrise","Blank page. Record digging?"];
const idleFor=d=>IDLE[(+d.replace(/-/g,""))%IDLE.length];

let calDay=null,calScroll=null;
const calSel=()=>calDay||(calDay=ls.get("jgh-cal-day",null)||todayJP());
const setCalDay=d=>{calDay=d;ls.set("jgh-cal-day",d)};
const weekStart=d=>addDays(d,-dObj(d).getUTCDay());   // weeks start on Sunday
const evsOn=d=>events.filter(e=>e.date===d);

// Lays out timed events like Google Calendar: overlapping ones share the width.
// End in minutes. An end earlier than the start runs past midnight, so the block goes to the bottom of the day.
const endMin=e=>{const s=toMin(e.time);if(!e.end)return s+60;const en=toMin(e.end);return en>s?en:en<s?24*60:s+60};
const overnight=e=>e.time&&e.end&&toMin(e.end)<toMin(e.time);
function layout(list){
  const t=list.filter(e=>e.time).map(e=>({ev:e,s:toMin(e.time),en:endMin(e)})).sort((a,b)=>a.s-b.s||b.en-a.en);
  let group=[],end=-1;const out=[];
  const flush=()=>{const cols=[];group.forEach(g=>{let c=cols.findIndex(x=>x<=g.s);if(c<0){c=cols.length;cols.push(0)}cols[c]=g.en;g.col=c});group.forEach(g=>{g.n=cols.length;out.push(g)});group=[]};
  t.forEach(g=>{if(g.s>=end&&group.length)flush();group.push(g);end=Math.max(end,g.en)});
  if(group.length)flush();return out;
}
function hourRange(list){
  let a=7,b=23;list.forEach(e=>{if(!e.time)return;const s=Math.floor(toMin(e.time)/60),en=Math.ceil(endMin(e)/60);a=Math.min(a,s);b=Math.max(b,Math.min(24,en))});
  return[a,b];
}
const textOn=hex=>{const c=parseInt(hex.slice(1),16),r=c>>16,g=(c>>8)&255,b=c&255;return(r*299+g*587+b*114)/1000>170?"#1d2a52":"#fff"};

function gridHTML(days,compact){
  const all=days.flatMap(evsOn),[h0,h1]=hourRange(all),H=compact?46:60,today=todayJP();
  let o=`<div class="cg${compact?" wk":""}" style="--H:${H}px;--n:${days.length}" data-h0="${h0}">`;
  if(compact)o+=`<div class="cg-head"><div></div>${days.map(d=>`<button class="cg-dh${d===today?" today":""}${d===calSel()?" sel":""}" data-cal-day="${d}"><span>${fmtShort(d,{weekday:"narrow"})}</span><b>${dObj(d).getUTCDate()}</b></button>`).join("")}</div>`;
  if(!compact&&!evsOn(days[0]).length)o+=`<div class="idle">${esc(idleFor(days[0]))}<small>Tap any time below to plan something</small></div>`;
  const allDay=days.map(d=>evsOn(d).filter(e=>!e.time));
  if(allDay.some(a=>a.length))o+=`<div class="cg-all"><div class="cg-lbl">all day</div>${allDay.map(a=>`<div class="cg-allc">${a.map(e=>`<button class="sticker" data-ev-open="${esc(e.id)}" style="--c:${evColor(e)};color:${textOn(evColor(e))}">${esc(e.title)}</button>`).join("")}</div>`).join("")}</div>`;
  o+=`<div class="cg-scroll"><div class="cg-body" style="height:${(h1-h0)*H}px"><div class="cg-hours">`;
  for(let h=h0;h<h1;h++)o+=`<div style="top:${(h-h0)*H}px">${h===12?"noon":fmtTime(String(h).padStart(2,"0")+":00")}</div>`;
  o+=`</div>`;
  days.forEach(d=>{
    o+=`<div class="cg-col${d===today?" today":""}" data-cal-slot="${d}">`;
    const W=compact?"100%":"(100% - var(--gut))";
    layout(evsOn(d)).forEach(g=>{const e=g.ev,c=evColor(e),top=(g.s/60-h0)*H,ht=Math.max((g.en-g.s)/60*H-3,compact?22:28),L=evLoc(e);
      o+=`<button class="blk${selMode&&selSet.has(e.id)?" picked":""}" data-ev-open="${esc(e.id)}" aria-pressed="${selMode?selSet.has(e.id):""}" style="top:${top}px;height:${ht}px;left:calc(${g.col}*${W}/${g.n} + 2px);width:calc(${W}/${g.n} - 4px);--c:${c};color:${textOn(c)}">
        <span class="bt">${esc(e.title)}</span>${compact?"":`<span class="bm">${esc(fmtTime(e.time))}${e.end?"–"+esc(fmtTime(e.end))+(overnight(e)?" (next day)":""):""}${L?" · "+esc(L.name):""}</span>${avs(e,4)}`}${selMode&&selSet.has(e.id)?`<span class="selck" aria-label="Selected">✓</span>`:meGoing(e.id)&&compact?`<span class="gme" aria-label="You're going">✓</span>`:""}</button>`});
    if(!compact){const max=(h1-h0)*H;legsFor(d).forEach(g=>{const y=Math.min(Math.max((g.at/60-h0)*H,16),max-16);o+=legTag(g,`top:${y}px`)})}
    if(d===today){const m=nowMinJP();if(m>=h0*60&&m<=h1*60)o+=`<div class="now" style="top:${(m/60-h0)*H}px"><i></i></div>`}
    o+=`</div>`});
  return o+`</div></div></div>`;
}
function calNav(label,sub){return `<div class="cnav"><button class="cbtn" data-cal-step="-1" aria-label="Previous">‹</button><div class="ctitle"><b>${label}</b>${sub?`<small>${sub}</small>`:""}</div><button class="cbtn" data-cal-step="1" aria-label="Next">›</button></div>
  <div class="cnav2"><button class="chipb" data-cal-today>Today</button>${selNav()}<button class="btn go" data-ev-new="">＋ Add</button></div>`}
const selNav=()=>selMode?`<button class="chipb" data-sel="day">${curTab==="week"?"Whole week":"Whole day"}</button>`:`<button class="chipb" data-sel="start">Select</button>`;
function stripHTML(sel){
  const t=todayJP(),start=addDays(sel,-3);let o=`<div class="strip">`;
  for(let i=0;i<10;i++){const d=addDays(start,i),n=evsOn(d).length;
    o+=`<button class="sday${d===sel?" sel":""}${d===t?" today":""}" data-cal-day="${d}"><span>${fmtShort(d,{weekday:"short"})}</span><b>${dObj(d).getUTCDate()}</b><i>${n?"•".repeat(Math.min(n,3)):"&nbsp;"}</i></button>`}
  return o+`</div>`;
}
function listHTML(){
  const today=todayJP(),list=[...events].sort((a,b)=>a.date.localeCompare(b.date)||(a.time||"").localeCompare(b.time||""));
  if(!list.length)return `<div class="box"><p class="note">No plans yet. Tap ＋ Add, or ＋ Calendar on any place.</p></div>`;
  let day="",o=`<div class="agenda">`,legs=[];
  const endLeg=()=>{const g=legs.find(g=>g.end);if(g)o+=legRow(g)};
  list.forEach(ev=>{if(ev.date!==day){if(day){endLeg();o+=`</div>`}day=ev.date;legs=legsFor(day);o+=`<div class="day${ev.date===today?" today":""}${ev.date<today?" past":""}" id="ld-${ev.date}"><h3>${esc(fmtDay(ev.date))}${ev.date===today?` <span class="tnow">Today</span>`:""}</h3>`}
    legs.filter(g=>g.to===ev.id).forEach(g=>o+=legRow(g));
    const L=evLoc(ev),c=evColor(ev);
    o+=`<button class="ev${selMode&&selSet.has(ev.id)?" picked":""}" data-ev-open="${esc(ev.id)}" style="--c:${c}"><span class="evb"><b>${esc(ev.title)}</b><small>${ev.time?esc(fmtTime(ev.time))+(ev.end?"–"+esc(fmtTime(ev.end))+(overnight(ev)?" (next day)":""):""):"All day"}${L?" · "+esc(L.name):""}</small>${L&&L.d?`<small class="evd2">${esc(L.d)}</small>`:""}${(()=>{const g=goingNames(ev);return g.length?`<small class="gl">${avs(ev,10)}</small>`:""})()}</span>${selMode&&selSet.has(ev.id)?`<span class="selck" aria-label="Selected">✓</span>`:meGoing(ev.id)?`<span class="gme" aria-label="You're going">✓</span>`:""}</button>`});
  endLeg();return o+`</div></div>`;
}
function calHTML(mode){
  if(!SYNC||!trip)return `<div class="box"><h3>Shared calendar</h3><p class="note">Join the shared trip first (Other → Trip), so everyone sees the same plans.</p><div class="acts"><button class="btn go" data-ap="trip">Go to Trip</button></div></div>`;
  if(eventsOff)return `<div class="box"><h3>Shared calendar</h3><p class="note">The calendar needs a one-time update to the trip's Firebase rules. Ask whoever set up the trip.</p></div>`;
  const sel=calSel();
  if(mode==="week"){const ws=weekStart(sel),days=[...Array(7)].map((_,i)=>addDays(ws,i));
    return calNav(`${fmtShort(ws,{month:"short",day:"numeric"})} – ${fmtShort(days[6],{month:days[6].slice(5,7)!==ws.slice(5,7)?"short":undefined,day:"numeric"})}`,tripDayLabel(sel))+gridHTML(days,true)+selBar()}
  if(mode==="list")return `<div class="cnav2"><span class="note" style="flex:1">Every plan · Japan time</span>${selMode?"":selNav()}<button class="btn go" data-ev-new="">＋ Add</button></div>`+listHTML()+selBar();
  return calNav(fmtDay(sel),tripDayLabel(sel))+stripHTML(sel)+gridHTML([sel],false)+selBar()+whoHTML(sel)+(legsFor(sel).length?`<p class="note" style="font-size:12.5px">Travel times on the right are rough guesses from distance. Tap one for the real route in Google Maps.</p>`:"")+freeHTML(sel)+dayMapHTML(sel);
}
const calView={
  tabs:[["day","Day"],["week","Week"],["list","List"]],
  render(t){return calHTML(t)},
  after(t,keep){
    const sc=panel.querySelector(".cg-scroll");
    if(sc){sc.addEventListener("scroll",()=>{calScroll=sc.scrollTop},{passive:true});if(keep&&calScroll!=null){sc.scrollTop=calScroll}}
    if(sc&&!keep){const h0=+panel.querySelector(".cg").dataset.h0,H=parseFloat(getComputedStyle(panel.querySelector(".cg")).getPropertyValue("--H")),
      mins=evsOn(calSel()).filter(e=>e.time).map(e=>toMin(e.time)),first=calSel()===todayJP()?nowMinJP()-60:(mins.length?Math.min(...mins)-30:9*60);
      sc.scrollTop=Math.max(0,(first/60-h0)*H)}
    if(t==="list"&&!keep){const el=document.getElementById("ld-"+todayJP())||[...panel.querySelectorAll(".day:not(.past)")][0];el&&el.scrollIntoView({block:"start"})}
    const st=panel.querySelector(".strip .sel");st&&st.scrollIntoView({inline:"center",block:"nearest"});
    if(t==="day")initDayMap(calSel());else if(DM){try{DM.remove()}catch(e){}DM=null}
  }
};
// Swipe left / right on the grid to change day or week.
function initCalSwipe(){let sx=null,sy=null;
 panel.addEventListener("touchstart",e=>{if(curKey!=="cal"||!e.target.closest(".cg"))return;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 panel.addEventListener("touchend",e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;
   if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)calStep(dx<0?1:-1)},{passive:true});}
function calStep(n){setCalDay(addDays(calSel(),n*(curTab==="week"?7:1)));draw()}

// Event details
function openEvDetail(id){
  const ev=events.find(e=>e.id===id);if(!ev)return;closeEv();
  const L=evLoc(ev),mine=isMe(ev.byId),c=evColor(ev);
  const el=document.createElement("div");el.className="sheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",ev.title);
  el.innerHTML=`<div class="sheet-in evd" style="--c:${c}"><div class="row"><h2 style="flex:1">${esc(ev.title)}</h2><button class="x" data-evf="close" aria-label="Close">×</button></div>
    <p class="when">${esc(fmtDay(ev.date))} · ${ev.time?esc(fmtTime(ev.time))+(ev.end?" – "+esc(fmtTime(ev.end))+(overnight(ev)?" (next day)":""):""):"All day"}</p>
    ${L?`<p>📍 <a class="nlink" href="${L.link}" target="_blank" rel="noopener">${esc(L.name)}</a></p>`:""}
    ${L&&L.d?`<p class="pdesc">${esc(L.d)}</p>`:""}${L&&(L.a||L.h)?`<div class="meta">${L.a?esc(L.a):""}${L.a&&L.h?"<br>":""}${L.h?"Hours: "+esc(L.h):""}</div>`:""}
    ${ev.d?`<p><b>Note:</b> ${esc(ev.d)}</p>`:""}
    ${(()=>{const g=ev.time?legsFor(ev.date).filter(g=>g.to===ev.id||(g.end&&g.from===ev.id)):[];
      const h=L&&stayFor(L.k||nearestCity(L)),fromStay=h&&!g.some(x=>x.start)?{an:"Your stay",bn:L.name,x:est(h,L),url:routeUrl(h,L,est(h,L).walk)}:null;
      const all=[...g.filter(x=>!x.end),...(fromStay&&fromStay.x.d>=0.05?[fromStay]:[]),...g.filter(x=>x.end)];
      return all.length?`<div class="legs in"><h3>Getting there</h3>${all.map(x=>legHTML(x)).join("")}</div>`:""})()}
    <div class="going"><h3>Who's going</h3><div class="ppl">${(()=>{const g=goingNames(ev);return g.length?g.map(n=>`<span>${esc(n)}</span>`).join(""):`<em class="note">No one yet</em>`})()}</div>
      <button class="btn ${meGoing(ev.id)?"seen":"go"}" data-ev-going="${esc(ev.id)}">${meGoing(ev.id)?"✓ I'm going (tap to leave)":"I'm going"}</button></div>
    <div class="who">➕ Added by ${mine?"you":esc(ev.by||"someone")}</div>
    <div class="acts">${L?`<a class="btn go" href="${dir(L,"transit")}" target="_blank" rel="noopener">Directions</a>`:""}${L&&L.k?`<button class="btn alt" data-ev-show="${L.k}:${L.i}">On the map</button>`:""}${mine?`<button class="btn alt" data-ev-edit="${esc(ev.id)}">Edit</button><button class="btn alt" data-ev-del="${esc(ev.id)}">Remove</button>`:""}</div></div>`;
  document.body.appendChild(el);document.body.style.overflow="hidden";EV={el,detail:true};
  el.addEventListener("click",e=>{if(e.target===el){closeEv();return}
    const b=e.target.closest("[data-evf=close]");if(b){closeEv();return}
    const gg=e.target.closest("[data-ev-going]");if(gg){toggleGoing(gg.dataset.evGoing);openEvDetail(gg.dataset.evGoing);return}
    const ed=e.target.closest("[data-ev-edit]");if(ed){openEv({id:ed.dataset.evEdit});return}
    const dl=e.target.closest("[data-ev-del]");if(dl){if(confirm("Remove this event for everyone?")){TripSync.removeItem(trip.code,"events",dl.dataset.evDel).catch(er=>alert("Couldn't remove it: "+er.message));closeEv()}return}
    const sh=e.target.closest("[data-ev-show]");if(sh){closeEv();const[k,i]=sh.dataset.evShow.split(":");ls.set("jgh-tab-"+k,"map");resetF(k);pendingCard=+i;location.hash=k}});
  el.addEventListener("keydown",e=>{if(e.key==="Escape")closeEv()});
}

// Event form (add or edit). `pre` can carry {place}, {date,time} or an existing event's {id}.
let EV=null;
function closeEv(){if(!EV)return;EV.el.remove();EV=null;document.body.style.overflow=""}
function placeOptions(sel){
  return CITIES.map(k=>`<optgroup label="${D[k].name}">${placesOf(k).map((p,i)=>`<option value="${esc(pk(p))}"${pk(p)===sel?" selected":""}>${i+1}. ${esc(p.n)}</option>`).join("")}</optgroup>`).join("");
}
function openEv(pre){
  if(!SYNC||!trip||eventsOff){location.hash="cal";return}
  closeEv();pre=pre||{};
  const ex=pre.id?events.find(e=>e.id===pre.id):null,v={...(ex||pre),...(pre.draft||{}),...(pre.place&&ex?{place:pre.place}:{})};
  const custom=!!(ex&&!ex.place&&ex.lat!=null&&!pre.place);
  const el=document.createElement("div");el.className="sheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",ex?"Edit event":"Add event");
  const day=v.date||(curKey==="cal"?calSel():(()=>{const t=todayJP();const next=[...events].map(e=>e.date).filter(d=>d>=t).sort()[0];return next||t})());
  const title=v.title||(pre.place&&findPlace(pre.place)?findPlace(pre.place).p.n:"");
  el.innerHTML=`<div class="sheet-in"><div class="row"><h2 style="flex:1">${ex?"Edit plan":"New plan"}</h2><button class="x" data-evf="close" aria-label="Close">×</button></div>
  <label for="ev-title">What's the plan?</label><input id="ev-title" maxlength="100" placeholder="e.g. Ramen in Shibuya" value="${esc(title)}">
  <div class="g3"><div><label for="ev-date">Day</label><input id="ev-date" type="date" value="${esc(day)}"></div>
  <div><label for="ev-time">Starts</label><input id="ev-time" type="time" value="${esc(v.time||"")}"></div>
  <div><label for="ev-end">Ends</label><input id="ev-end" type="time" value="${esc(v.end||"")}"></div></div>
  <label for="ev-place">Where</label><select id="ev-place"><option value="">No location</option>${placeOptions(custom?"":(v.place||""))}<option value="__new">＋ New place (adds it to the city's places)…</option><option value="__other"${custom?" selected":""}>Somewhere else, just for this plan…</option></select><p id="ev-pd" class="note pdesc"></p>
  <div id="ev-other"${custom?"":" hidden"}><label for="ev-q">Paste a Maps link or type a place name</label><div class="filterbar" style="margin:0"><input id="ev-q" value="${esc(custom?(ex.ln||""):"")}"><button class="btn alt" data-evf="find">Find</button></div><p id="ev-msg" class="note">${custom?"📍 "+esc(ex.ln||ex.a||"Set"):""}</p></div>
  <label for="ev-note">Note (optional)</label><input id="ev-note" maxlength="300" value="${esc(v.d||"")}" placeholder="Reservation number, who's going…">
  <div class="acts"><button class="btn go" id="ev-save" data-evf="save">${ex?"Save changes":"Add for everyone"}</button></div>
  <p id="ev-err" class="err"></p></div>`;
  document.body.appendChild(el);document.body.style.overflow="hidden";
  EV={el,id:ex&&ex.id,e:ex&&ex.e||"",loc:custom?{lat:ex.lat,lng:ex.lng,ln:ex.ln||"",a:ex.a||"",link:ex.link||""}:null};
  el.addEventListener("click",e=>{if(e.target===el){closeEv();return}const b=e.target.closest("[data-evf]");if(b)evAction(b.dataset.evf)});
  // Show the place's description under the picker; it also shows on the plan itself.
  const pd=()=>{const f=findPlace(el.querySelector("#ev-place").value),b=el.querySelector("#ev-pd");b.textContent=f&&f.p.d?f.p.d:"";b.hidden=!b.textContent};pd();
  el.addEventListener("change",e=>{if(e.target.id!=="ev-place")return;
    if(e.target.value==="__new"){
      // Keep what's typed so far, add the place, then come back with it picked.
      const q=id=>el.querySelector("#"+id).value,date=q("ev-date");
      const back={id:EV.id||undefined,date,draft:{title:q("ev-title").trim(),date,time:q("ev-time"),end:q("ev-end"),d:q("ev-note")}};
      // Guess the city from the plans on that day, or the closest day that has some.
      const cityOn=d=>evsOn(d).map(evLoc).filter(Boolean).map(L=>L.k||nearestCity(L)).find(Boolean);
      let near=null;for(let i=0;i<=10&&!near;i++)near=cityOn(addDays(date,i))||cityOn(addDays(date,-i));
      closeEv();openAdd(D[curKey]&&CITIES.includes(curKey)?curKey:near||"tokyo","",null,back);return}
    el.querySelector("#ev-other").hidden=e.target.value!=="__other";pd()});
  el.addEventListener("keydown",e=>{if(e.key==="Escape")closeEv()});
  el.querySelector("#ev-title").focus();
}
async function evAction(a){
  const $=id=>EV&&EV.el.querySelector("#"+id);
  if(a==="close")return closeEv();
  if(a==="find"){
    const s=parseShare($("ev-q").value),msg=$("ev-msg");
    if(!$("ev-q").value.trim()){msg.textContent="Paste a link or type a name first.";return}
    const cityGuess=cityOf(s.addr)||cityOf(s.name)||(D[curKey]?curKey:"tokyo");
    if(s.loc){EV.loc={lat:s.loc.lat,lng:s.loc.lng,ln:s.name||"Pinned spot",a:s.addr,link:s.link};msg.textContent="📍 Found from the link"+(s.name?": "+s.name:"");return}
    msg.textContent="Looking it up…";
    try{const g=await geocode(s.name,s.addr,cityGuess);if(!EV)return;
      if(g){EV.loc={lat:g.lat,lng:g.lng,ln:s.name||g.label.split(",")[0],a:s.addr||g.label.split(",").slice(0,3).join(","),link:s.link};msg.textContent="📍 "+(g.exact?"Found: ":"Closest match: ")+g.label.split(",").slice(0,3).join(",")}
      else{EV.loc=null;msg.textContent="Couldn't find it. Try the full name, or add it as a place first (＋ Add on the city page)."}
    }catch(e){msg.textContent="Couldn't search right now"+(navigator.onLine?"":" (you're offline)")+"."}
    return}
  if(a==="save"){
    const title=$("ev-title").value.trim(),date=$("ev-date").value,time=$("ev-time").value,end=$("ev-end").value,sel=$("ev-place").value,err=$("ev-err");
    if(!title){err.textContent="Give the plan a name.";return}
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){err.textContent="Pick a day.";return}
    if(end&&!time){err.textContent="Add a start time, or clear the end time.";return}
    const ev={date,time,end,title:title.slice(0,100),d:$("ev-note").value.trim().slice(0,500),place:"",ln:"",a:"",link:"",city:"other",by:trip.name,byId:ME};
    if(sel&&sel!=="__other"){const f=findPlace(sel);if(f){ev.place=sel;ev.ln=f.p.n.slice(0,100);ev.city=EVC.includes(f.k)?f.k:"other";ev.lat=f.p.lat;ev.lng=f.p.lng}}
    else if(sel==="__other"){if(!EV.loc){err.textContent="Tap Find to locate the place, or choose No location.";return}
      Object.assign(ev,{lat:EV.loc.lat,lng:EV.loc.lng,ln:(EV.loc.ln||"").slice(0,100),a:(EV.loc.a||"").slice(0,200),link:(EV.loc.link||"").slice(0,500),city:nearestCity(EV.loc)||"other"})}
    if(EV.e)ev.e=EV.e;   // keep an old sticker field as is (no longer shown)
    const id=EV.id;
    if(id){const old=events.find(e=>e.id===id);ev.by=old?old.by:ev.by;ev.byId=old?old.byId:ev.byId;
      if(old&&old.created)ev.created=old.created;
      TripSync.setItem(trip.code,"events",id,ev).catch(e=>alert("Couldn't save: "+e.message));
    }else TripSync.addItem(trip.code,"events",ev).then(nid=>{myGoing[nid]=1;saveMine();redraw()}).catch(e=>alert("Couldn't add the plan: "+e.message));
    closeEv();setCalDay(date);
    if(curKey!=="cal")location.hash="cal";else draw(true);
    return}
}

/* ---------- shell ---------- */
const view=document.getElementById("view"),home=document.getElementById("home"),tabsEl=document.getElementById("tabs"),panel=document.getElementById("panel"),top=document.getElementById("topbar");
let cur=null,curKey=null,curTab=null;

// Paint the edges outside the page (safe areas, wide or split screens, overscroll) and the browser bar in the current screen's colour.
function edgeColor(){
  const css=getComputedStyle(document.documentElement),k=!cur?"home":curKey;
  const bar=css.getPropertyValue("--"+k).trim()||css.getPropertyValue("--home").trim();
  document.documentElement.classList.toggle("onhome",!cur);
  const m=document.querySelector('meta[name="theme-color"]');if(m&&bar&&!bar.startsWith("var"))m.content=bar;
}
function show(key){
  if(key!=="cal"){selMode=false;selSet.clear()}
  if(!key||!(D[key]||key==="other"||key==="cal")){home.style.display="";view.style.display="none";cur=null;if(LM){LM.remove();LM=null}if(TM){try{TM.remove()}catch(e){}TM=null}if(DM){try{DM.remove()}catch(e){}DM=null}edgeColor();return}
  curKey=key;cur=key==="other"?otherView:key==="cal"?calView:cityView(key);
  top.style.background=`var(--${key})`;top.style.color=`var(--${key}-ink)`;setTimeout(edgeColor);
  document.getElementById("vtitle").textContent=key==="other"?"Other":key==="cal"?"Calendar":D[key].name;
  home.style.display="none";view.style.display="block";
  curTab=ls.get("jgh-tab-"+key,cur.tabs[0][0]);if(!cur.tabs.some(t=>t[0]===curTab))curTab=cur.tabs[0][0];
  if(key==="other"&&pendingJoin)curTab="trip";
  tabsEl.innerHTML=cur.tabs.map(t=>`<button class="tab" role="tab" data-t="${t[0]}" aria-selected="${t[0]===curTab}">${t[1]}</button>`).join("");
  draw();window.scrollTo(0,0);
}
function draw(keep){
  if(!cur)return;
  // Don't wipe what someone is typing when a remote update arrives.
  const a=document.activeElement;if(keep&&a&&panel.contains(a)&&a.tagName==="INPUT")return;
  // Train maps don't change with live updates: leave them as they are.
  if(keep&&(curTab==="metro"||curTab==="shinkansen")&&document.getElementById("tmap"))return;
  if(TM){try{TM.remove()}catch(e){}TM=null}
  const openCard=keep&&document.getElementById("mcard")?.dataset.i;
  panel.innerHTML=cur.render(curTab);
  [...tabsEl.children].forEach(b=>b.setAttribute("aria-selected",b.dataset.t===curTab));
  cur.after&&cur.after(curTab,keep);
  if(openCard!=null&&openCard!==undefined)showCard(+openCard);
  if(pendingCard!=null&&curTab==="map"){const i=pendingCard;pendingCard=null;setTimeout(()=>{showCard(i);if(LM){const p=placesOf(curKey)[i];p&&LM.setView([p.lat,p.lng],16)}},300)}
}
function conv(){
  const j=document.getElementById("jpy"),u=document.getElementById("usd"),r=document.getElementById("rate"),q=document.getElementById("quick");
  const rate=()=>parseFloat(r.value)||1;
  const fromJ=()=>{u.value=((parseFloat(j.value)||0)/rate()).toFixed(2);list()};
  const fromU=()=>{j.value=Math.round((parseFloat(u.value)||0)*rate());list()};
  const list=()=>{q.innerHTML=[500,1000,3000,5000,10000,30000].map(y=>`<li><b>¥${y.toLocaleString()}</b>≈ ${(y/rate()).toFixed(2)}</li>`).join("")};
  j.addEventListener("input",fromJ);u.addEventListener("input",fromU);r.addEventListener("input",()=>{ls.set("jgh-rate",rate());fromJ()});fromJ();
}

document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{location.hash=b.dataset.go}));
document.getElementById("back").addEventListener("click",()=>{history.length>1&&location.hash?history.back():(location.hash="")});
tabsEl.addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;curTab=b.dataset.t;ls.set("jgh-tab-"+curKey,curTab);tripMsg="";draw()});
document.getElementById("view").addEventListener("click",e=>{
  const st=e.target.closest("[data-fav]");if(st){const n=st.dataset.fav;if(myFav[n])delete myFav[n];else myFav[n]=true;saveMine();draw(true);return}
  if(!panel.contains(e.target))return;
  const s=e.target.closest("[data-seen]");if(s){const n=s.dataset.seen;if(mySeen[n])delete mySeen[n];else mySeen[n]=true;saveMine();draw(true);return}
  const th=e.target.closest("[data-theme-id]");if(th){applyTheme(th.dataset.themeId);draw();edgeColor();return}
  const ce=e.target.closest("[data-cal]");if(ce){openEv({place:ce.dataset.cal});return}
  const en=e.target.closest("[data-ev-new]");if(en){openEv();return}
  const sa=e.target.closest("[data-sel]");if(sa){selAction(sa.dataset.sel);return}
  const eo=e.target.closest("[data-ev-open]");if(eo){if(selMode&&!eo.closest(".who2")){const id=eo.dataset.evOpen;selSet.has(id)?selSet.delete(id):selSet.add(id);draw(true);return}openEvDetail(eo.dataset.evOpen);return}
  const cs=e.target.closest("[data-cal-step]");if(cs){calStep(+cs.dataset.calStep);return}
  if(e.target.closest("[data-cal-today]")){setCalDay(todayJP());draw();return}
  const cd=e.target.closest("[data-cal-day]");if(cd){setCalDay(cd.dataset.calDay);if(curTab==="week"){curTab="day";ls.set("jgh-tab-cal","day")}draw();return}
  if(e.target.closest(".ltag"))return;   // travel tag: just follow the link
  const sl=e.target.closest("[data-cal-slot]");if(sl&&selMode)return;if(sl){const r=sl.getBoundingClientRect(),g=sl.closest(".cg"),H=parseFloat(getComputedStyle(g).getPropertyValue("--H")),
    m=Math.floor(((e.clientY-r.top)/H+ +g.dataset.h0)*2)/2,h=Math.min(23,Math.floor(m)),mm=m%1?"30":"00";openEv({date:sl.dataset.calSlot,time:String(h).padStart(2,"0")+":"+mm});return}
  const ee=e.target.closest("[data-ev-edit]");if(ee){openEv({id:ee.dataset.evEdit});return}
  const ed=e.target.closest("[data-ev-del]");if(ed){if(confirm("Remove this event for everyone?"))TripSync.removeItem(trip.code,"events",ed.dataset.evDel).catch(er=>alert("Couldn't remove it: "+er.message));return}
  const es=e.target.closest("[data-ev-show]");if(es){const[k,i]=es.dataset.evShow.split(":");ls.set("jgh-tab-"+k,"map");resetF(k);pendingCard=+i;location.hash=k;return}
  const tp=e.target.closest("[data-ap=trip]");if(tp){apAction("trip");return}
  const ad=e.target.closest("[data-add]");if(ad){openAdd(ad.dataset.add);return}
  const edp=e.target.closest("[data-editp]");if(edp){const p=added.find(x=>x.id===edp.dataset.editp);if(p)openAdd(p.city,"",p);return}
  const un=e.target.closest("[data-unadd]");if(un){if(confirm("Remove this place for everyone?"))TripSync.removePlace(trip.code,un.dataset.unadd).catch(er=>alert("Couldn't remove it: "+er.message));return}
  const sg=e.target.closest("[data-signas]");if(sg&&SIGN){SIGN.pick=sg.dataset.signas;SIGN.msg="";draw();const i=document.getElementById("spin");i&&i.focus();return}
  const ac=e.target.closest("[data-act]");if(ac){tripAction(ac.dataset.act);return}
  const hs=e.target.closest("[data-hotel]");if(hs){const k=hs.dataset.hotel,v=document.getElementById("hp-"+k).value,l=document.getElementById("hl-"+k).value.trim(),old=hotelFor(k);
    const loc=v.trim()?parseLoc(v):old;if(!loc){alert(v.trim()?"Couldn't read a location in Japan from that. Paste a long Google Maps link or numbers like 35.68, 139.76.":"Add a location first.");return}
    const ad=document.getElementById("ha-"+k).value.trim().slice(0,200);
    setHotel(k,{lat:loc.lat,lng:loc.lng,a:l||"Your stay",...(ad?{ad}:{})});return}
  const hh=e.target.closest("[data-here]");if(hh){const k=hh.dataset.here;
    navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{const l=document.getElementById("hl-"+k),loc={lat:p.coords.latitude,lng:p.coords.longitude};
      if(!inJapan(loc)){alert("You're not in Japan right now, so this would put the stay in the wrong place. Paste a Google Maps link or the numbers instead.");return}
      if(!confirm("Set the "+D[k].name+" stay to where you are now"+(trip?" for everyone":"")+"?"))return;
      const old=hotelFor(k),ad=(document.getElementById("ha-"+k)||{}).value;setHotel(k,{...loc,a:(l&&l.value.trim())||"Your stay",...(ad&&ad.trim()?{ad:ad.trim().slice(0,200)}:{})})},err=>alert("Couldn't get your location: "+err.message),{enableHighAccuracy:true,timeout:15000}):alert("Location isn't available on this device.");return}
  const uh=e.target.closest("[data-unhotel]");if(uh){if(confirm("Clear this stay"+(trip?" for everyone in the trip":"")+"?"))setHotel(uh.dataset.unhotel,null);return}
});
panel.addEventListener("click",e=>{
  if(e.target.closest("[data-filtbtn]")){filtOpen=!filtOpen;draw(true);return}
  const b=e.target.closest("[data-ff]");if(!b)return;const v=b.dataset.ff,f=getF(curKey);
  if(v==="done"){filtOpen=false}else if(v==="clear"){f.t=[];f.fav=false}else if(v==="fav"){f.fav=!f.fav}else{f.t=f.t.includes(v)?f.t.filter(x=>x!==v):f.t.concat(v)}
  ls.set("jgh-f-"+curKey,f);draw(true);
});
panel.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="tname"){const b=panel.querySelector("[data-act=create],[data-act=join]");b&&b.click()}});
// Place descriptions start folded; remember which ones are open so live updates don't close them.
const openInfo=new Set();
function setFold(card,open){
  const k=card.dataset.fold,i=card.querySelector(".info"),c=card.querySelector(".chev");if(!k||!i)return;
  card.classList.toggle("open",open);i.hidden=!open;if(c)c.setAttribute("aria-expanded",open);open?openInfo.add(k):openInfo.delete(k);
}
// Tap anywhere on a place card (not on a link or button) to show or hide its description.
document.addEventListener("click",e=>{
  const card=e.target.closest(".card.fold");if(!card)return;
  const ch=e.target.closest(".chev");
  if(!ch&&(e.target.closest("a,button,input,select,textarea,label")||String(getSelection()).length))return;
  setFold(card,!card.classList.contains("open"));
});
function jump(i){
  const f=getF(curKey);if(f.t.length||f.fav){resetF(curKey);draw(true)}
  const el=document.getElementById(`c-${curKey}-${i}`);if(!el)return;
  document.querySelectorAll(".card.hl").forEach(x=>x.classList.remove("hl"));
  setFold(el,true);
  el.classList.add("hl");el.scrollIntoView({behavior:"smooth",block:"center"});
}
const route=()=>{
  const h=location.hash.slice(1);
  if(h.startsWith("join=")){const c=decodeURIComponent(h.slice(5)).trim().toLowerCase();
    if(trip&&trip.code===c){location.replace("#other");return}
    if(trip){if(!confirm("You're already in another shared trip. Leave it and join this one?")){location.replace("#other");return}trip=null;ls.del("jgh-trip");connect()}
    pendingJoin=c;ls.set("jgh-tab-other","trip");location.replace("#other");return}
  show(h);
};
window.addEventListener("hashchange",route);
addEventListener("online",redraw);addEventListener("offline",redraw);
DARK.addEventListener&&DARK.addEventListener("change",()=>{if(curTab==="map"&&THEMES[themeId()].scheme==="auto")draw(true)});
connect();route();initCalSwipe();
setInterval(()=>{if(curKey==="cal"&&(curTab==="day"||curTab==="week")&&!document.hidden&&!EV)draw(true)},60000);
// Android "Share to Japan trip" (Web Share Target): open the add form with what was shared.
{const q=new URLSearchParams(location.search),t=[q.get("title"),q.get("text"),q.get("url")].filter(Boolean).join("\n");
 if(t){history.replaceState(null,"",location.pathname+location.hash);openAdd(curKey&&curKey!=="other"?curKey:"tokyo",t)}}

if("serviceWorker" in navigator&&window.isSecureContext){
  // When a new version installs, reload once so it shows right away.
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded){reloaded=true;location.reload()}});
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{});
}
}
