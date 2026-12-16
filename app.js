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
}};

const GID={"Surugaya Akihabara (game store)":"ChIJ3xEG1x2MGGARg82UkZdwYqo","Super Potato":"ChIJcUJuHqeOGGARd-7iN1Ijt2k","Retro Game Camp":"ChIJVVVVVRyMGGAR8QB6o6jL2og","Mandarake Nakano":"ChIJe68Dxs7zGGARjszCU53Vjyc","Mandarake Shibuya":"ChIJF2HRSKiMGGAR1qOAPQK1yko","Tower Records Shibuya":"ChIJ1Ya6fqiMGGAR8FTtP_6yeMg","Bic Camera Shibuya East":"ChIJ96xsBliLGGARbRP7edDwwog","Pokémon Center Mega Tokyo":"ChIJJWdNBG-NGGARVcT12Z5mXFw","Pokémon Center Tokyo DX & Pokémon Café":"ChIJCVAO3leJGGARvCoZ_hJkye4","Shibuya PARCO: Pokémon, Nintendo & Gundam":"ChIJm2vuYQCNGGARgIyy4mCFk88","THE GUNDAM BASE TOKYO":"ChIJIy1S0_mJGGAR2d0UgvPKUPg","Hikarigaoka (Digimon Adventure)":"ChIJ61_u4zDtGGARJdls-6VmOF0","animate Ikebukuro":"ChIJi0VhQ2-NGGARGsbajebyPVA","Ghibli Museum":"ChIJLYwD5TTuGGARBZKEP5BV4U0","Shin-Bungeiza":"ChIJvSWGGGeNGGARuxkd_FzsKwc","Shinjuku Wald 9":"ChIJSZWNWtuMGGARreT4_9UTBzg","Suruga-ya Kyoto Teramachi":"ChIJmZEAEb4IAWARsM8HNlc2lFw","Nintendo KYOTO":"ChIJ3dxPvegJAWARjuprBYA4hJE","Mandarake Kyoto":"ChIJPcvYqC8JAWARAxqMk9rhHOc","TOWER VINYL Kyoto":"ChIJt-Hr4RAJAWARrtbIXPpa-yM","Jet Set Kyoto":"ChIJTUHy95IIAWARRBqu7ixLkFI","BOOKOFF (Sanjo)":"ChIJ_aKMkOwIAWARSd32vjbIvnU","Pokémon Center Kyoto":"ChIJVVVVVZQIAWARUox_Y6uZHzw","Kyoto International Manga Museum":"ChIJh1qJf4YIAWARTAOFMHrSHvI","Demachiza":"ChIJEVPGZmgIAWARlmkd2cbpCbw","MOVIX Kyoto":"ChIJk2Q_t5MIAWARUmAO-4GNNFk"};
const look=p=>p.id?(p.link||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.n+" "+(p.a||p.lat+","+p.lng))}`):`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GID[p.n]?p.n:p.n+" "+p.a)}${GID[p.n]?`&query_place_id=${GID[p.n]}`:""}`;
const phrases=[["これは動きますか？","Kore wa ugokimasu ka?","Does this work?"],["箱と説明書はありますか？","Hako to setsumeisho wa arimasu ka?","Does it have the box and manual?"],["免税できますか？","Menzei dekimasu ka?","Can I buy this tax-free?"],["レコードはどこですか？","Rekōdo wa doko desu ka?","Where are the records?"],["アニメのサントラはありますか？","Anime no santora wa arimasu ka?","Do you have anime soundtracks?"],["カードで払えますか？","Kādo de haraemasu ka?","Can I pay by card?"],["これをください","Kore o kudasai","I'll take this, please"],["ありがとうございます","Arigatō gozaimasu","Thank you"]];

const CAT={games:"Games",vinyl:"Vinyl & music",anime:"Anime & figures",pokemon:"Pokémon",gundam:"Gundam",digimon:"Digimon",electronics:"Electronics",arcade:"Arcades",books:"Books & manga",
  movies:"Movies",museum:"Museums",shrine:"Shrines & history",sight:"Sights & views",nature:"Parks & nature",onsen:"Onsen & baths",
  food:"Food",cafe:"Cafés & sweets",bar:"Bars & nightlife",clothing:"Clothing",shop:"Shopping",other:"Other"};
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
const ME=ls.get("jgh-me",null)||rid(12);ls.set("jgh-me",ME);
let myFav=ls.get("jgh-fav",{}),mySeen=ls.get("jgh-seen",{});
let trip=ls.get("jgh-trip",null);          // {code,name} once joined
let tripData=null,people=[],added=[],placesOff=false,events=[],eventsOff=false,pendingCard=null,syncState="",syncErr="";
let unsubs=[];
const SYNC=!!(window.TripSync&&TripSync.init());

const pk=p=>p.id?"u:"+p.id:p.n;
const others=()=>people.filter(p=>p.id!==ME);
const favBy=p=>{const n=pk(p);return (myFav[n]?["You"]:[]).concat(others().filter(p=>(p.fav||[]).includes(n)).map(p=>p.name||"Someone"))};
const seenBy=p=>{const n=pk(p);return (mySeen[n]?["You"]:[]).concat(others().filter(p=>(p.seen||[]).includes(n)).map(p=>p.name||"Someone"))};
const hotelFor=k=>(tripData&&tripData.hotels&&tripData.hotels[k])||ls.get("jgh-hotel-"+k,null);
const origin=k=>{const h=hotelFor(k);return h?{...h,label:"your stay"}:{...D[k].center,label:D[k].center.n}};
const tms=x=>x&&x.toMillis?x.toMillis():Date.now();
const placesOf=k=>D[k].places.concat(added.filter(p=>p.city===k).sort((a,b)=>tms(a.created)-tms(b.created)));
const pass=(p,f)=>f==="all"||(f==="fav"?favBy(p).length>0:p.c===f);

function saveMine(){
  ls.set("jgh-fav",myFav);ls.set("jgh-seen",mySeen);
  if(trip&&SYNC)TripSync.savePerson(trip.code,ME,{name:trip.name,fav:Object.keys(myFav),seen:Object.keys(mySeen)}).catch(e=>{syncErr=e.message;redraw()});
}
function connect(){
  unsubs.forEach(u=>u());unsubs=[];tripData=null;people=[];added=[];events=[];syncErr="";
  if(!trip||!SYNC)return;
  syncState="Connecting…";
  unsubs.push(TripSync.watchTrip(trip.code,d=>{tripData=d;syncState=d?"Synced":"Trip not found";redraw()},e=>{syncErr=e.message;redraw()}));
  unsubs.push(TripSync.watchPlaces(trip.code,l=>{added=l;placesOff=false;redraw()},e=>{added=[];placesOff=true;redraw()}));
  unsubs.push(TripSync.watchItems(trip.code,"events",l=>{events=l;eventsOff=false;redraw()},e=>{events=[];eventsOff=true;redraw()}));
  unsubs.push(TripSync.watchPeople(trip.code,l=>{people=l;redraw()},e=>{syncErr=e.message;redraw()}));
  saveMine();
}
let rt=0;function redraw(){clearTimeout(rt);rt=setTimeout(()=>{if(cur)draw(true)},120)}

/* ---------- small UI pieces ---------- */
const starBtn=(p,cls)=>`<button class="star ${cls||""}" data-fav="${esc(pk(p))}" aria-pressed="${!!myFav[pk(p)]}" aria-label="Favorite ${esc(p.n)}">${myFav[pk(p)]?"★":"☆"}</button>`;
function whoLine(p){
  const f=favBy(p),s=seenBy(p).filter(x=>x!=="You"),o=[];
  if(p.id)o.push(`➕ Added by ${p.byId===ME?"you":esc(p.by||"someone")}`);
  if(f.length&&(trip||f.some(x=>x!=="You")))o.push(`<b>★</b> ${esc(f.join(", "))}`);
  if(s.length)o.push(`✓ ${esc(s.join(", "))} visited`);
  return o.length?`<div class="who">${o.join(" · ")}</div>`:"";
}

/* ---------- map ---------- */
let LM=null,LMkey=null;
const DARK=matchMedia("(prefers-color-scheme: dark)");
function pinIcon(p,i){
  const star=favBy(p).length?`<circle cx="27" cy="5" r="8" fill="#f5b301" stroke="#fff" stroke-width="2"/><text x="27" y="9" text-anchor="middle" font-size="11" fill="#fff">★</text>`:"";
  return L.divIcon({className:"lpin",iconSize:[30,40],iconAnchor:[15,40],
    html:`<svg width="30" height="40" viewBox="0 0 30 40"><path d="M15 39 L3 22 a14 14 0 1 1 24 0 z" fill="${CC[p.c]||CC.other}" stroke="#fff" stroke-width="2.5"/><text x="15" y="19" text-anchor="middle" fill="#fff">${i+1}</text>${star}</svg>`});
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
function initMap(key,list,keepView){
  const el=document.getElementById("lmap");if(!el||!window.L)return;
  let view=null;if(LM){if(keepView&&LMkey===key)view={c:LM.getCenter(),z:LM.getZoom()};LM.remove();LM=null}
  LM=L.map(el,{zoomSnap:0.5,tap:true,attributionControl:false});LMkey=key;miniCredit(LM);
  addBase(LM);
  const h=hotelFor(key),pts=[];
  if(h){L.marker([h.lat,h.lng],{icon:hotelIcon(),title:"Your stay",zIndexOffset:-100}).addTo(LM);pts.push([h.lat,h.lng])}
  list.forEach(p=>{L.marker([p.lat,p.lng],{icon:pinIcon(p,p._i),title:p.n,keyboard:true}).on("click",()=>showCard(p._i)).addTo(LM);pts.push([p.lat,p.lng])});
  const fit=()=>{if(pts.length>1)LM.fitBounds(pts,{padding:[30,30],maxZoom:16});else if(pts.length)LM.setView(pts[0],15);else LM.setView([D[key].center.lat,D[key].center.lng],13)};
  if(view)LM.setView(view.c,view.z,{animate:false});else fit();
  const Fit=L.Control.extend({onAdd(){const d=L.DomUtil.create("div","leaflet-bar");d.innerHTML=`<a href="#" role="button" class="mfit" title="Show all pins" aria-label="Show all pins">⤢</a>`;
    L.DomEvent.on(d.firstChild,"click",e=>{L.DomEvent.preventDefault(e);L.DomEvent.stopPropagation(e);fit()});return d}});
  new Fit({position:"topright"}).addTo(LM);
  LM.on("click",hideCard);
}
function showCard(i){
  const c=D[curKey],p=placesOf(curKey)[i],m=document.getElementById("mcard");if(!m)return;
  const o=origin(curKey);
  m.innerHTML=`<div class="row"><div class="num" style="background:${CC[p.c]||CC.other}">${i+1}</div><div><b><a class="nlink" href="${look(p)}" target="_blank" rel="noopener">${esc(p.n)}</a></b><div class="meta">${CAT[p.c]||"Other"} · ${km(o,p).toFixed(1)} km from ${esc(o.label)}${p.h?" · "+esc(p.h):""}</div>${whoLine(p)}</div>${starBtn(p,"sm")}<button class="x" aria-label="Close">×</button></div><div class="acts"><a class="btn go" href="${dir(p,c.mode)}" target="_blank" rel="noopener">Directions</a><button class="btn alt" data-more="${i}">Details</button><button class="btn alt" data-cal="${esc(pk(p))}">＋ Calendar</button></div>`;
  m.hidden=false;m.dataset.i=i;
  m.querySelector(".x").onclick=hideCard;m.querySelector("[data-more]").onclick=()=>jump(i);
}
function hideCard(){const m=document.getElementById("mcard");if(m){m.hidden=true;delete m.dataset.i}}

/* ---------- lists ---------- */
function placesHTML(key){
  const list=placesOf(key),o0=origin(key),mode=D[key].mode;
  const filt=ls.get("jgh-f-"+key,"all");
  const vis=list.map((p,i)=>({p,i})).filter(x=>pass(x.p,filt));
  const n=c=>list.filter(p=>p.c===c).length,cats=Object.keys(CAT),has=cats.filter(n),none=cats.filter(c=>!n(c));
  const opt=(v,t)=>`<option value="${v}"${filt===v?" selected":""}>${esc(t)}</option>`;
  let o=`<div class="filterbar"><label class="sr" for="filt-${key}">Show</label><select class="filt" id="filt-${key}" data-filt="${key}">`
    +opt("all",`All places (${list.length})`)+opt("fav",`★ Favorites (${list.filter(p=>favBy(p).length).length})`)
    +`<optgroup label="Types">${has.map(c=>opt(c,`${CAT[c]} (${n(c)})`)).join("")}</optgroup>`
    +(none.length?`<optgroup label="Nothing yet">${none.map(c=>opt(c,CAT[c]+" (0)")).join("")}</optgroup>`:"")
    +`</select><button class="btn go" data-add="${key}">＋ Add</button></div>`;
  o+=`<div class="cards">`+vis.map(({p,i})=>{
    const sn=!!mySeen[pk(p)];
    return `<article class="card" id="c-${key}-${i}"><div class="row"><div class="num" style="background:${CC[p.c]||CC.other}">${i+1}</div><div style="flex:1"><h3><a class="nlink" href="${look(p)}" target="_blank" rel="noopener">${esc(p.n)}</a></h3><span class="tag">${CAT[p.c]||"Other"}</span><span class="meta"> · <span class="dist">${km(o0,p).toFixed(1)} km</span> from ${esc(o0.label)}</span>${whoLine(p)}</div>${starBtn(p)}</div>
    ${p.d?`<p>${esc(p.d)}</p>`:""}<div class="meta">${p.a?`📍 ${esc(p.a)}`:""}${p.a&&p.h?"<br>":""}${p.h?`🕒 ${esc(p.h)}`:""}</div>
    <div class="acts"><a class="btn go" href="${dir(p,mode)}" target="_blank" rel="noopener">Directions</a><a class="btn alt" href="${look(p)}" target="_blank" rel="noopener">☆ Save in Google Maps</a><button class="btn ${sn?"seen":"alt"}" data-seen="${esc(pk(p))}">${sn?"✓ Visited":"Mark visited"}</button><button class="btn alt" data-cal="${esc(pk(p))}">＋ Calendar</button>${p.id&&p.byId===ME?`<button class="btn alt" data-unadd="${esc(p.id)}">Remove</button>`:""}</div></article>`}).join("")+(vis.length?"":`<p class="note">${filt==="fav"?"No favorites yet. Tap the ☆ on any place to save it here.":"Nothing in this category."}</p>`)+`</div>`;
  return o;
}

function cityView(key){
  const c=D[key];
  return {
   tabs:[["map","Map"],["places","Places"],["know","Know before you go"]],
   render(t){
     if(t==="map")return `<div class="mapbox"><div id="lmap"></div><div class="mcard" id="mcard" hidden></div></div>${placesHTML(key)}`;
     if(t==="places")return placesHTML(key);
     const h=hotelFor(key);
     return `<div class="sec"><h2>${esc(c.name)} tips</h2><ul class="list">${c.tips.map(x=>`<li><b>${esc(x[0])}</b>${esc(x[1])}</li>`).join("")}</ul><h2>Your stay</h2><ul class="list"><li>${h?`<b>${esc(h.a||"Your stay")}</b><a class="btn go" style="margin-top:8px" href="https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}&travelmode=${c.mode}" target="_blank" rel="noopener">Directions back to your stay</a>`:`<b>Not set yet</b>Add it under Other → Trip to see distances from your stay and a way back.`}</li></ul></div>`;
   },
   after(t,keep){if(t==="map"){const f=ls.get("jgh-f-"+key,"all");initMap(key,placesOf(key).map((p,i)=>({...p,_i:i})).filter(p=>pass(p,f)),keep)}}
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
function tripHTML(){
  let o=`<div class="trip">`;
  if(!SYNC)o+=`<div class="box"><h3>Sharing is not set up</h3><p class="note">Favorites, visited places and your stay are saved on this phone only. Add the Firebase settings to <code>firebase-config.js</code> to share them with the group.</p></div>`;
  else if(!trip){
    o+=`<div class="box"><h3>${pendingJoin?"Join this trip":"Share with your group"}</h3><p class="note">${pendingJoin?"You were invited to a shared trip.":"Everyone in a trip sees each other's ★ favorites, visited places and the hotels."}</p>
      <label for="tname">Your name</label><input id="tname" autocomplete="given-name" maxlength="24" value="${esc(ls.get("jgh-name",""))}">
      ${pendingJoin?`<label for="tcode">Trip code</label><input id="tcode" value="${esc(pendingJoin)}">`:""}
      <div class="acts">${pendingJoin?`<button class="btn go" data-act="join">Join trip</button><button class="btn alt" data-act="cancel">Cancel</button>`:`<button class="btn go" data-act="create">Start a shared trip</button><button class="btn alt" data-act="havecode">I have a code</button>`}</div>
      ${tripMsg?`<p class="err">${esc(tripMsg)}</p>`:""}</div>`;
  } else {
    const st=syncErr?`<span class="err">Problem: ${esc(syncErr)}</span>`:`<span class="ok">${esc(syncState)}</span>${navigator.onLine?"":" · offline, changes will sync later"}`;
    o+=`<div class="box"><h3>Shared trip</h3><div class="meta">${st}</div>
      <p class="note">You are <b>${esc(trip.name)}</b>. Send this link to people coming on the trip:</p><div class="code">${esc(shareLink())}</div>
      <div class="acts"><button class="btn go" data-act="share">Share invite link</button></div>
      <div class="ppl">${people.length?people.map(p=>`<span>${esc(p.id===ME?p.name+" (you)":p.name||"Someone")}</span>`).join(""):""}</div>
      ${tripMsg?`<p class="ok">${esc(tripMsg)}</p>`:""}</div>`;
  }
  ["tokyo","kyoto"].forEach(k=>{const h=hotelFor(k);
    o+=`<div class="box"><h3>${D[k].name} stay</h3><div class="meta">${h?`${esc(h.a||"Set")} · ${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}`:"Not set"}</div>
      <label for="hl-${k}">Name or note</label><input id="hl-${k}" maxlength="80" placeholder="e.g. Hotel name" value="${esc(h&&h.a||"")}">
      <label for="hp-${k}">Location</label><input id="hp-${k}" placeholder="Google Maps link or 35.68, 139.76">
      <div class="acts"><button class="btn go" data-hotel="${k}">Save</button><button class="btn alt" data-here="${k}">Use where I am now</button>${h?`<button class="btn alt" data-unhotel="${k}">Clear</button>`:""}</div>
      <p class="note">${trip?"Shared with everyone in the trip.":"Saved on this phone."} Short maps.app.goo.gl links don't work here: open the place in Google Maps on a computer and copy the long link, or long-press the spot in Google Maps and copy the numbers.</p></div>`});
  if(trip)o+=`<div class="box"><h3>Leave trip</h3><p class="note">Your favorites stay on this phone.</p><div class="acts"><button class="btn alt" data-act="leave">Leave this trip</button></div></div>`;
  return o+`</div>`;
}
async function tripAction(a){
  tripMsg="";
  const nm=(document.getElementById("tname")||{}).value;
  if(a==="havecode"){pendingJoin=" ";draw();document.getElementById("tcode").value="";document.getElementById("tcode").focus();return}
  if(a==="cancel"){pendingJoin=null;draw();return}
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
  if(trip&&SYNC){TripSync.setHotel(trip.code,k,h).catch(e=>{syncErr=e.message;redraw()});tripData={...(tripData||{}),hotels:{...((tripData||{}).hotels||{}),[k]:h}}}
  if(h)ls.set("jgh-hotel-"+k,h);else ls.del("jgh-hotel-"+k);
  draw();
}

const otherView={
  tabs:[["yen","Yen"],["phrases","Phrases"],["trip","Trip"],["settings","Settings"]],
  render(t){
    if(t==="yen"){const r=ls.get("jgh-rate",150);return `<div class="conv"><div class="g"><div><label for="jpy">Yen ¥</label><input id="jpy" inputmode="decimal" value="5000"></div><div><label for="usd">Your currency</label><input id="usd" inputmode="decimal"></div></div><div class="rate"><label for="rate">¥ per 1 unit of your currency</label><input id="rate" inputmode="decimal" value="${r}"></div></div><p class="note">The default rate is a placeholder — set today's rate once and it's remembered on this device.</p><div class="sec"><h2>Quick prices</h2><ul class="list" id="quick"></ul></div>`}
    if(t==="trip")return tripHTML();
    if(t==="settings"){const cur=themeId();return `<div class="sec" style="margin-top:0"><h2 style="margin-top:4px">Theme</h2><p class="note">Colors for this phone only.</p><div class="themes">${Object.entries(THEMES).map(([id,t])=>{
      const v=t.v||{},pv=t.preview||[v.bg,v.home||v.ind||"#1d2a52",v.tokyo||"#ffc23d",v.kyoto||"#e2412c",v.other||"#1f9e8f"];
      return `<button class="th" data-theme-id="${id}" aria-pressed="${id===cur}"><span class="sw">${pv.map(c=>`<i style="background:${c}"></i>`).join("")}</span><span><b>${esc(t.name)}</b>${t.note?`<small>${esc(t.note)}</small>`:""}</span></button>`}).join("")}</div></div>`}
    return `<div class="phr">${phrases.map(p=>`<div><div class="jp" lang="ja">${p[0]}</div><div class="ro">${p[1]}</div><div class="meta">${p[2]}</div></div>`).join("")}</div><p class="note">Tip: show the Japanese line on your screen to staff.</p><div class="sec"><h2>Emergency</h2><div class="sos"><div><b>110</b> Police</div><div><b>119</b> Ambulance / fire</div></div></div>`;
  },
  after(t){if(t==="yen")conv()}
};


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
const cityOf=s=>/kyoto|京都/i.test(s||"")?"kyoto":/tokyo|東京/i.test(s||"")?"tokyo":null;
const nearestCity=l=>{const d=["tokyo","kyoto"].map(k=>[k,km(l,D[k].center)]).sort((a,b)=>a[1]-b[1])[0];return d[1]<80?d[0]:null};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// OpenStreetMap search (Nominatim): by name first, then by neighbourhood. At most one request a second.
async function geocode(name,addr,city){
  const C=D[city].center,town=city==="tokyo"?"Tokyo":"Kyoto",vb=[C.lng-.4,C.lat+.3,C.lng+.4,C.lat-.3].join(",");
  const simp=String(addr||"").replace(/\b\d+\s*Chome[-\d\s]*/ig,"").replace(/〒?\s*\d{3}-\d{4}/g,"").replace(/,?\s*Japan\s*$/i,"").replace(/^[\s\d\-,]+/,"").trim();
  const tries=[];
  if(name)tries.push(name+", "+town);
  if(name&&simp)tries.push(name+", "+simp);
  if(simp)tries.push(simp);
  if(name)tries.push(name);
  for(let i=0;i<tries.length;i++){
    if(i)await wait(1100);
    const u="https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=jp&accept-language=en&viewbox="+vb+"&q="+encodeURIComponent(tries[i]);
    const r=await fetch(u).then(x=>x.json());
    if(r&&r[0])return {lat:+r[0].lat,lng:+r[0].lon,label:r[0].display_name,exact:i<2&&!!name};
  }
  return null;
}

let AP=null; // the open "add a place" sheet
function closeAdd(){if(!AP)return;if(AP.map)AP.map.remove();AP.el.remove();AP=null;document.body.style.overflow=""}
function openAdd(city,text){
  closeAdd();
  const el=document.createElement("div");el.className="sheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","Add a place");
  const can=SYNC&&trip&&!placesOff;
  el.innerHTML=`<div class="sheet-in"><div class="row"><h2 style="flex:1">Add a place</h2><button class="x" data-ap="close" aria-label="Close">×</button></div>
  ${can?`<p class="note">Everyone in the trip will see it, marked as added by you.</p>
  <label for="ap-text">Paste a Google Maps link, or what Maps shares</label>
  <textarea id="ap-text" rows="3" placeholder="In Google Maps: open the place → Share → Copy, then paste here. A place name works too.">${esc(text||"")}</textarea>
  <div class="acts"><button class="btn go" data-ap="find">Find it</button><button class="btn alt" data-ap="here">Use where I am now</button></div>
  <p id="ap-msg" class="note" aria-live="polite"></p>
  <div id="ap-map" class="apmap" hidden></div>
  <label for="ap-name">Name</label><input id="ap-name" maxlength="80">
  <div class="g2"><div><label for="ap-city">City</label><select id="ap-city">${["tokyo","kyoto"].map(k=>`<option value="${k}"${k===city?" selected":""}>${D[k].name}</option>`).join("")}</select></div>
  <div><label for="ap-cat">Type</label><select id="ap-cat">${Object.keys(CAT).map(k=>`<option value="${k}"${k==="other"?" selected":""}>${CAT[k]}</option>`).join("")}</select></div></div>
  <label for="ap-note">Note (optional)</label><input id="ap-note" maxlength="300" placeholder="Why it's worth a visit">
  <div class="acts"><button class="btn go" id="ap-save" data-ap="save" disabled>Add for everyone</button></div>`
  :`<p>${placesOff&&trip?"Adding places needs a one-time update to the trip's Firebase rules. Ask whoever set up the trip.":SYNC?"Join the shared trip first, so everyone sees what you add.":"Sharing isn't set up in this copy of the app."}</p>${SYNC&&!trip?`<div class="acts"><button class="btn go" data-ap="trip">Go to Trip</button></div>`:""}`}</div>`;
  document.body.appendChild(el);document.body.style.overflow="hidden";
  AP={el,loc:null,link:"",addr:"",map:null,marker:null};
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
  if(a==="close")return closeAdd();
  if(a==="trip"){closeAdd();ls.set("jgh-tab-other","trip");location.hash="other";if(curKey==="other"){curTab="trip";show("other")}return}
  if(a==="here"){
    if(!navigator.geolocation){apMsg("Location isn't available on this device.","err");return}
    apMsg("Getting your location…");
    navigator.geolocation.getCurrentPosition(p=>{apMsg("Pin set where you are. Drag it if needed.","ok");apSetLoc({lat:p.coords.latitude,lng:p.coords.longitude})},
      err=>apMsg("Couldn't get your location: "+err.message,"err"),{enableHighAccuracy:true,timeout:15000});return}
  if(a==="find"){
    const t=$ap("ap-text").value,s=parseShare(t);
    if(!t.trim()){apMsg("Paste a link or type a place name first.","err");return}
    AP.link=s.link;AP.addr=s.addr;
    if(s.name&&!$ap("ap-name").value.trim())$ap("ap-name").value=s.name;
    const city=cityOf(s.addr)||cityOf(s.name)||$ap("ap-city").value;$ap("ap-city").value=city;
    if(s.loc){apMsg("Found the spot from the link. Drag the pin if it's off.","ok");apSetLoc(s.loc);return}
    if(!s.name&&!s.addr){apMsg("That link doesn't say where the place is. Type the place name in the box and tap Find it again, or tap the map to drop the pin.","err");apSetLoc(D[city].center,13);AP.loc=null;apCheck();return}
    apMsg("Looking it up…");
    try{
      const g=await geocode(s.name,s.addr,city);if(!AP)return;
      if(g){apMsg((g.exact?"Found: ":"Closest match: ")+g.label.split(",").slice(0,3).join(",")+". Check the pin and drag it if it's off.",g.exact?"ok":"note");apSetLoc(g,g.exact?17:15)}
      else{apMsg("Couldn't find it on the map. Tap the map where it is, or use \"Use where I am now\" when you're there.","err");apSetLoc(D[city].center,13);AP.loc=null;apCheck()}
    }catch(e){apMsg("Couldn't search right now"+(navigator.onLine?"":" (you're offline)")+". Tap the map where it is instead.","err");apSetLoc(D[city].center,13);AP.loc=null;apCheck()}
    return}
  if(a==="save"){
    const n=$ap("ap-name").value.trim(),city=$ap("ap-city").value;if(!n||!AP.loc)return;
    const place={city,n,c:$ap("ap-cat").value,lat:+AP.loc.lat.toFixed(6),lng:+AP.loc.lng.toFixed(6),a:AP.addr||"",d:$ap("ap-note").value.trim(),link:AP.link||"",by:trip.name,byId:ME};
    TripSync.addPlace(trip.code,place).catch(e=>alert("Couldn't add the place: "+e.message));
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
const CITY_NAME={tokyo:"Tokyo",kyoto:"Kyoto",other:"Elsewhere"};
function findPlace(ref){for(const k of ["tokyo","kyoto"]){const l=placesOf(k),i=l.findIndex(p=>pk(p)===ref);if(i>=0)return{k,i,p:l[i]}}return null}
function evLoc(ev){
  const f=ev.place?findPlace(ev.place):null;
  if(f)return{name:f.p.n,lat:f.p.lat,lng:f.p.lng,link:look(f.p),k:f.k,i:f.i,c:f.p.c};
  if(ev.lat!=null)return{name:ev.ln||ev.a||"Location",lat:ev.lat,lng:ev.lng,link:ev.link||`https://www.google.com/maps/search/?api=1&query=${ev.lat},${ev.lng}`};
  return null;
}

// Stickers: picked by the person, or guessed from the title / the place's type.
const STICKERS=["🍜","🍣","🍡","🍵","☕","🍻","🎮","🕹️","💿","🎤","🎬","⛩️","🏯","🗼","🌸","🦌","♨️","🛍️","👕","📚","✨","🚄","✈️","🏨","🎌","🎁"];
const CAT_EMOJI={games:"🎮",vinyl:"💿",anime:"✨",pokemon:"⚡",gundam:"🤖",digimon:"🦖",electronics:"🔌",arcade:"🕹️",books:"📚",movies:"🎬",museum:"🏛️",shrine:"⛩️",sight:"🗼",nature:"🌳",onsen:"♨️",food:"🍜",cafe:"☕",bar:"🍻",clothing:"👕",shop:"🛍️",other:"📍"};
const WORD_EMOJI=[[/ramen|noodle|udon|soba\b/i,"🍜"],[/sushi|sashimi/i,"🍣"],[/dango|sweets?\b|dessert|mochi/i,"🍡"],[/matcha|tea ceremony/i,"🍵"],[/coffee|caf[eé]|breakfast|brunch/i,"☕"],[/\b(beer|bars?|izakaya|drinks|sake|pub)\b/i,"🍻"],[/dinner|lunch|\beat\b|food|yakitori|tonkatsu/i,"🍱"],
  [/karaoke/i,"🎤"],[/arcade/i,"🕹️"],[/\bgames?\b|retro/i,"🎮"],[/record|vinyl/i,"💿"],[/movie|cinema|\bfilm/i,"🎬"],[/shrine|temple|-dera\b|-ji\b|jinja|inari/i,"⛩️"],[/castle/i,"🏯"],[/\btower\b|\bview/i,"🗼"],[/\bdeer\b|\bnara\b/i,"🦌"],[/onsen|\bbaths?\b|sento/i,"♨️"],
  [/\bshop|\bmall\b|market/i,"🛍️"],[/manga|\bbooks?\b/i,"📚"],[/\btrain|shinkansen|travel to|bullet/i,"🚄"],[/flight|\bfly\b|airport|\bplane/i,"✈️"],[/hotel|check.?in|check.?out/i,"🏨"],[/museum|ghibli/i,"🏛️"],[/pok[eé]mon/i,"⚡"],[/gundam/i,"🤖"],[/gift|souvenir/i,"🎁"],[/\bpark\b|garden|\bwalk|\bhike/i,"🌳"]];
function guessSticker(title,placeRef){
  for(const[r,e] of WORD_EMOJI)if(r.test(title||""))return e;
  const f=placeRef&&findPlace(placeRef);if(f)return CAT_EMOJI[f.p.c]||"📍";
  return "🎌";
}
const FUN=["#ff6b8b","#ff9f43","#2ec4b6","#4d96ff","#9b5de5","#f15bb5","#00a6c7","#e2412c","#3bb273","#ff7a59"];
function evColor(ev){const L=evLoc(ev);if(L&&L.c&&CC[L.c])return CC[L.c];let h=0;for(const ch of ev.title||"")h=(h*31+ch.charCodeAt(0))>>>0;return FUN[h%FUN.length]}
const evSticker=ev=>ev.e||guessSticker(ev.title,ev.place);

// Trip countdown / day number, from the first planned day.
function tripDayLabel(d){
  const days=events.map(e=>e.date).sort();if(!days.length)return"";
  const start=days[0],n=dayDiff(start,d);
  if(n<0){const k=-n;return k===1?"1 sleep until Japan ✈️":`${k} sleeps until Japan ✈️`}
  return `Day ${n+1} in Japan 🎌`;
}
const IDLE=["Free day! Wander somewhere 🍡","No plans yet. Ramen crawl? 🍜","Open day: arcade time? 🕹️","Nothing booked. Get lost in a side street 🏮","Free! Maybe a temple at sunrise ⛩️","Blank page. Record digging? 💿"];
const idleFor=d=>IDLE[(+d.replace(/-/g,""))%IDLE.length];

let calDay=null,calScroll=null;
const calSel=()=>calDay||(calDay=ls.get("jgh-cal-day",null)||todayJP());
const setCalDay=d=>{calDay=d;ls.set("jgh-cal-day",d)};
const weekStart=d=>addDays(d,-dObj(d).getUTCDay());   // weeks start on Sunday
const evsOn=d=>events.filter(e=>e.date===d);

// Lays out timed events like Google Calendar: overlapping ones share the width.
function layout(list){
  const t=list.filter(e=>e.time).map(e=>{const s=toMin(e.time);let en=e.end?toMin(e.end):s+60;if(en<=s)en=s+60;return{ev:e,s,en}}).sort((a,b)=>a.s-b.s||b.en-a.en);
  let group=[],end=-1;const out=[];
  const flush=()=>{const cols=[];group.forEach(g=>{let c=cols.findIndex(x=>x<=g.s);if(c<0){c=cols.length;cols.push(0)}cols[c]=g.en;g.col=c});group.forEach(g=>{g.n=cols.length;out.push(g)});group=[]};
  t.forEach(g=>{if(g.s>=end&&group.length)flush();group.push(g);end=Math.max(end,g.en)});
  if(group.length)flush();return out;
}
function hourRange(list){
  let a=7,b=23;list.forEach(e=>{if(!e.time)return;const s=Math.floor(toMin(e.time)/60);let en=e.end?Math.ceil(toMin(e.end)/60):s+1;if(en<=s)en=s+1;a=Math.min(a,s);b=Math.max(b,Math.min(24,en))});
  return[a,b];
}
const textOn=hex=>{const c=parseInt(hex.slice(1),16),r=c>>16,g=(c>>8)&255,b=c&255;return(r*299+g*587+b*114)/1000>170?"#1d2a52":"#fff"};

function gridHTML(days,compact){
  const all=days.flatMap(evsOn),[h0,h1]=hourRange(all),H=compact?46:60,today=todayJP();
  let o=`<div class="cg${compact?" wk":""}" style="--H:${H}px;--n:${days.length}" data-h0="${h0}">`;
  if(compact)o+=`<div class="cg-head"><div></div>${days.map(d=>`<button class="cg-dh${d===today?" today":""}${d===calSel()?" sel":""}" data-cal-day="${d}"><span>${fmtShort(d,{weekday:"narrow"})}</span><b>${dObj(d).getUTCDate()}</b></button>`).join("")}</div>`;
  if(!compact&&!evsOn(days[0]).length)o+=`<div class="idle">${esc(idleFor(days[0]))}<small>Tap any time below to plan something</small></div>`;
  const allDay=days.map(d=>evsOn(d).filter(e=>!e.time));
  if(allDay.some(a=>a.length))o+=`<div class="cg-all"><div class="cg-lbl">all day</div>${allDay.map(a=>`<div class="cg-allc">${a.map(e=>`<button class="sticker" data-ev-open="${esc(e.id)}" style="--c:${evColor(e)};color:${textOn(evColor(e))}">${evSticker(e)} ${compact?"":esc(e.title)}</button>`).join("")}</div>`).join("")}</div>`;
  o+=`<div class="cg-scroll"><div class="cg-body" style="height:${(h1-h0)*H}px"><div class="cg-hours">`;
  for(let h=h0;h<h1;h++)o+=`<div style="top:${(h-h0)*H}px">${h===12?"noon":fmtTime(String(h).padStart(2,"0")+":00")}</div>`;
  o+=`</div>`;
  days.forEach(d=>{
    o+=`<div class="cg-col${d===today?" today":""}" data-cal-slot="${d}">`;
    layout(evsOn(d)).forEach(g=>{const e=g.ev,c=evColor(e),top=(g.s/60-h0)*H,ht=Math.max((g.en-g.s)/60*H-3,compact?22:28),L=evLoc(e);
      o+=`<button class="blk" data-ev-open="${esc(e.id)}" style="top:${top}px;height:${ht}px;left:calc(${g.col}*100%/${g.n} + 2px);width:calc(100%/${g.n} - 4px);--c:${c};color:${textOn(c)}">
        <span class="bs">${evSticker(e)}</span>${compact&&g.n>1?"":`<span class="bt">${esc(e.title)}</span>`}${compact?"":`<span class="bm">${esc(fmtTime(e.time))}${e.end?"–"+esc(fmtTime(e.end)):""}${L?" · "+esc(L.name):""}</span>`}</button>`});
    if(d===today){const m=nowMinJP();if(m>=h0*60&&m<=h1*60)o+=`<div class="now" style="top:${(m/60-h0)*H}px"><i></i></div>`}
    o+=`</div>`});
  return o+`</div></div></div>`;
}
function calNav(label,sub){return `<div class="cnav"><button class="cbtn" data-cal-step="-1" aria-label="Previous">‹</button><div class="ctitle"><b>${label}</b>${sub?`<small>${sub}</small>`:""}</div><button class="cbtn" data-cal-step="1" aria-label="Next">›</button></div>
  <div class="cnav2"><button class="chipb" data-cal-today>Today</button><button class="btn go" data-ev-new="">＋ Add</button></div>`}
function stripHTML(sel){
  const t=todayJP(),start=addDays(sel,-3);let o=`<div class="strip">`;
  for(let i=0;i<10;i++){const d=addDays(start,i),n=evsOn(d).length;
    o+=`<button class="sday${d===sel?" sel":""}${d===t?" today":""}" data-cal-day="${d}"><span>${fmtShort(d,{weekday:"short"})}</span><b>${dObj(d).getUTCDate()}</b><i>${n?"•".repeat(Math.min(n,3)):"&nbsp;"}</i></button>`}
  return o+`</div>`;
}
function listHTML(){
  const today=todayJP(),list=[...events].sort((a,b)=>a.date.localeCompare(b.date)||(a.time||"").localeCompare(b.time||""));
  if(!list.length)return `<div class="box"><p class="note">No plans yet. Tap ＋ Add, or ＋ Calendar on any place.</p></div>`;
  let day="",o=`<div class="agenda">`;
  list.forEach(ev=>{if(ev.date!==day){if(day)o+=`</div>`;day=ev.date;o+=`<div class="day${ev.date===today?" today":""}${ev.date<today?" past":""}" id="ld-${ev.date}"><h3>${esc(fmtDay(ev.date))}${ev.date===today?` <span class="tnow">Today</span>`:""}</h3>`}
    const L=evLoc(ev),c=evColor(ev);
    o+=`<button class="ev" data-ev-open="${esc(ev.id)}" style="--c:${c}"><span class="evs">${evSticker(ev)}</span><span class="evb"><b>${esc(ev.title)}</b><small>${ev.time?esc(fmtTime(ev.time))+(ev.end?"–"+esc(fmtTime(ev.end)):""):"All day"}${L?" · "+esc(L.name):""}</small></span></button>`});
  return o+`</div></div>`;
}
function calHTML(mode){
  if(!SYNC||!trip)return `<div class="box"><h3>Shared calendar</h3><p class="note">Join the shared trip first (Other → Trip), so everyone sees the same plans.</p><div class="acts"><button class="btn go" data-ap="trip">Go to Trip</button></div></div>`;
  if(eventsOff)return `<div class="box"><h3>Shared calendar</h3><p class="note">The calendar needs a one-time update to the trip's Firebase rules. Ask whoever set up the trip.</p></div>`;
  const sel=calSel();
  if(mode==="week"){const ws=weekStart(sel),days=[...Array(7)].map((_,i)=>addDays(ws,i));
    return calNav(`${fmtShort(ws,{month:"short",day:"numeric"})} – ${fmtShort(days[6],{month:days[6].slice(5,7)!==ws.slice(5,7)?"short":undefined,day:"numeric"})}`,tripDayLabel(sel))+gridHTML(days,true)}
  if(mode==="list")return `<div class="cnav2"><span class="note" style="flex:1">Every plan · Japan time</span><button class="btn go" data-ev-new="">＋ Add</button></div>`+listHTML();
  return calNav(fmtDay(sel),tripDayLabel(sel))+stripHTML(sel)+gridHTML([sel],false);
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
  const L=evLoc(ev),mine=ev.byId===ME,c=evColor(ev);
  const el=document.createElement("div");el.className="sheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",ev.title);
  el.innerHTML=`<div class="sheet-in evd" style="--c:${c}"><div class="row"><span class="bigst">${evSticker(ev)}</span><h2 style="flex:1">${esc(ev.title)}</h2><button class="x" data-evf="close" aria-label="Close">×</button></div>
    <p class="when">${esc(fmtDay(ev.date))} · ${ev.time?esc(fmtTime(ev.time))+(ev.end?" – "+esc(fmtTime(ev.end)):""):"All day"}</p>
    ${L?`<p>📍 <a class="nlink" href="${L.link}" target="_blank" rel="noopener">${esc(L.name)}</a></p>`:""}${ev.d?`<p>${esc(ev.d)}</p>`:""}
    <div class="who">➕ Added by ${mine?"you":esc(ev.by||"someone")}</div>
    <div class="acts">${L?`<a class="btn go" href="${dir(L,"transit")}" target="_blank" rel="noopener">Directions</a>`:""}${L&&L.k?`<button class="btn alt" data-ev-show="${L.k}:${L.i}">On the map</button>`:""}${mine?`<button class="btn alt" data-ev-edit="${esc(ev.id)}">Edit</button><button class="btn alt" data-ev-del="${esc(ev.id)}">Remove</button>`:""}</div></div>`;
  document.body.appendChild(el);document.body.style.overflow="hidden";EV={el,detail:true};
  el.addEventListener("click",e=>{if(e.target===el){closeEv();return}
    const b=e.target.closest("[data-evf=close]");if(b){closeEv();return}
    const ed=e.target.closest("[data-ev-edit]");if(ed){openEv({id:ed.dataset.evEdit});return}
    const dl=e.target.closest("[data-ev-del]");if(dl){if(confirm("Remove this event for everyone?")){TripSync.removeItem(trip.code,"events",dl.dataset.evDel).catch(er=>alert("Couldn't remove it: "+er.message));closeEv()}return}
    const sh=e.target.closest("[data-ev-show]");if(sh){closeEv();const[k,i]=sh.dataset.evShow.split(":");ls.set("jgh-tab-"+k,"map");ls.set("jgh-f-"+k,"all");pendingCard=+i;location.hash=k}});
  el.addEventListener("keydown",e=>{if(e.key==="Escape")closeEv()});
}

// Event form (add or edit). `pre` can carry {place}, {date,time} or an existing event's {id}.
let EV=null;
function closeEv(){if(!EV)return;EV.el.remove();EV=null;document.body.style.overflow=""}
function placeOptions(sel){
  return ["tokyo","kyoto"].map(k=>`<optgroup label="${D[k].name}">${placesOf(k).map((p,i)=>`<option value="${esc(pk(p))}"${pk(p)===sel?" selected":""}>${i+1}. ${esc(p.n)}</option>`).join("")}</optgroup>`).join("");
}
function openEv(pre){
  if(!SYNC||!trip||eventsOff){location.hash="cal";return}
  closeEv();pre=pre||{};
  const ex=pre.id?events.find(e=>e.id===pre.id):null,v=ex||pre;
  const custom=!!(ex&&!ex.place&&ex.lat!=null);
  const el=document.createElement("div");el.className="sheet";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",ex?"Edit event":"Add event");
  const day=v.date||(curKey==="cal"?calSel():(()=>{const t=todayJP();const next=[...events].map(e=>e.date).filter(d=>d>=t).sort()[0];return next||t})());
  const title=v.title||(pre.place&&findPlace(pre.place)?findPlace(pre.place).p.n:"");
  el.innerHTML=`<div class="sheet-in"><div class="row"><h2 style="flex:1">${ex?"Edit plan":"New plan"}</h2><button class="x" data-evf="close" aria-label="Close">×</button></div>
  <label for="ev-title">What's the plan?</label><input id="ev-title" maxlength="100" placeholder="e.g. Ramen in Shibuya" value="${esc(title)}">
  <label>Sticker</label><div class="stk" role="radiogroup" aria-label="Sticker">${STICKERS.map(s=>`<button type="button" role="radio" data-stk="${s}" aria-checked="false">${s}</button>`).join("")}</div>
  <div class="g3"><div><label for="ev-date">Day</label><input id="ev-date" type="date" value="${esc(day)}"></div>
  <div><label for="ev-time">Starts</label><input id="ev-time" type="time" value="${esc(v.time||"")}"></div>
  <div><label for="ev-end">Ends</label><input id="ev-end" type="time" value="${esc(v.end||"")}"></div></div>
  <label for="ev-place">Where</label><select id="ev-place"><option value="">No location</option>${placeOptions(custom?"":(v.place||""))}<option value="__other"${custom?" selected":""}>Somewhere else…</option></select>
  <div id="ev-other"${custom?"":" hidden"}><label for="ev-q">Paste a Maps link or type a place name</label><div class="filterbar" style="margin:0"><input id="ev-q" value="${esc(custom?(ex.ln||""):"")}"><button class="btn alt" data-evf="find">Find</button></div><p id="ev-msg" class="note">${custom?"📍 "+esc(ex.ln||ex.a||"Set"):""}</p></div>
  <label for="ev-note">Note (optional)</label><input id="ev-note" maxlength="300" value="${esc(v.d||"")}" placeholder="Reservation number, who's going…">
  <div class="acts"><button class="btn go" id="ev-save" data-evf="save">${ex?"Save changes":"Add for everyone"}</button></div>
  <p id="ev-err" class="err"></p></div>`;
  document.body.appendChild(el);document.body.style.overflow="hidden";
  EV={el,id:ex&&ex.id,stk:ex&&ex.e||"",loc:custom?{lat:ex.lat,lng:ex.lng,ln:ex.ln||"",a:ex.a||"",link:ex.link||""}:null};
  const paint=()=>{const cur=EV.stk||guessSticker(el.querySelector("#ev-title").value,el.querySelector("#ev-place").value);
    el.querySelectorAll("[data-stk]").forEach(b=>{b.setAttribute("aria-checked",b.dataset.stk===cur);b.classList.toggle("auto",!EV.stk&&b.dataset.stk===cur)})};
  if(!STICKERS.includes(EV.stk||guessSticker(title,v.place))){const s=EV.stk||guessSticker(title,v.place);el.querySelector(".stk").insertAdjacentHTML("afterbegin",`<button type="button" role="radio" data-stk="${s}" aria-checked="false">${s}</button>`)}
  paint();
  el.addEventListener("click",e=>{if(e.target===el){closeEv();return}const s=e.target.closest("[data-stk]");if(s){EV.stk=s.dataset.stk;paint();return}const b=e.target.closest("[data-evf]");if(b)evAction(b.dataset.evf)});
  el.addEventListener("input",e=>{if(e.target.id==="ev-title")paint()});
  el.addEventListener("change",e=>{if(e.target.id==="ev-place"){el.querySelector("#ev-other").hidden=e.target.value!=="__other";paint()}});
  el.addEventListener("keydown",e=>{if(e.key==="Escape")closeEv()});
  el.querySelector("#ev-title").focus();
}
async function evAction(a){
  const $=id=>EV&&EV.el.querySelector("#"+id);
  if(a==="close")return closeEv();
  if(a==="find"){
    const s=parseShare($("ev-q").value),msg=$("ev-msg");
    if(!$("ev-q").value.trim()){msg.textContent="Paste a link or type a name first.";return}
    const cityGuess=cityOf(s.addr)||cityOf(s.name)||(curKey==="kyoto"?"kyoto":"tokyo");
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
    if(sel&&sel!=="__other"){const f=findPlace(sel);if(f){ev.place=sel;ev.ln=f.p.n.slice(0,100);ev.city=f.k;ev.lat=f.p.lat;ev.lng=f.p.lng}}
    else if(sel==="__other"){if(!EV.loc){err.textContent="Tap Find to locate the place, or choose No location.";return}
      Object.assign(ev,{lat:EV.loc.lat,lng:EV.loc.lng,ln:(EV.loc.ln||"").slice(0,100),a:(EV.loc.a||"").slice(0,200),link:(EV.loc.link||"").slice(0,500),city:nearestCity(EV.loc)||"other"})}
    ev.e=EV.stk||guessSticker(ev.title,ev.place);
    const id=EV.id;
    if(id){const old=events.find(e=>e.id===id);ev.by=old?old.by:ev.by;ev.byId=old?old.byId:ev.byId;
      if(old&&old.created)ev.created=old.created;
      TripSync.setItem(trip.code,"events",id,ev).catch(e=>alert("Couldn't save: "+e.message));
    }else TripSync.addItem(trip.code,"events",ev).catch(e=>alert("Couldn't add the plan: "+e.message));
    closeEv();setCalDay(date);
    if(curKey!=="cal")location.hash="cal";else draw(true);
    return}
}

/* ---------- shell ---------- */
const view=document.getElementById("view"),home=document.getElementById("home"),tabsEl=document.getElementById("tabs"),panel=document.getElementById("panel"),top=document.getElementById("topbar");
let cur=null,curKey=null,curTab=null;

function show(key){
  if(!key||!(key==="tokyo"||key==="kyoto"||key==="other"||key==="cal")){home.style.display="";view.style.display="none";cur=null;if(LM){LM.remove();LM=null}return}
  curKey=key;cur=key==="other"?otherView:key==="cal"?calView:cityView(key);
  top.style.background=`var(--${key})`;top.style.color=`var(--${key}-ink)`;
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
  const th=e.target.closest("[data-theme-id]");if(th){applyTheme(th.dataset.themeId);draw();return}
  const ce=e.target.closest("[data-cal]");if(ce){openEv({place:ce.dataset.cal});return}
  const en=e.target.closest("[data-ev-new]");if(en){openEv();return}
  const eo=e.target.closest("[data-ev-open]");if(eo){openEvDetail(eo.dataset.evOpen);return}
  const cs=e.target.closest("[data-cal-step]");if(cs){calStep(+cs.dataset.calStep);return}
  if(e.target.closest("[data-cal-today]")){setCalDay(todayJP());draw();return}
  const cd=e.target.closest("[data-cal-day]");if(cd){setCalDay(cd.dataset.calDay);if(curTab==="week"){curTab="day";ls.set("jgh-tab-cal","day")}draw();return}
  const sl=e.target.closest("[data-cal-slot]");if(sl){const r=sl.getBoundingClientRect(),g=sl.closest(".cg"),H=parseFloat(getComputedStyle(g).getPropertyValue("--H")),
    m=Math.floor(((e.clientY-r.top)/H+ +g.dataset.h0)*2)/2,h=Math.min(23,Math.floor(m)),mm=m%1?"30":"00";openEv({date:sl.dataset.calSlot,time:String(h).padStart(2,"0")+":"+mm});return}
  const ee=e.target.closest("[data-ev-edit]");if(ee){openEv({id:ee.dataset.evEdit});return}
  const ed=e.target.closest("[data-ev-del]");if(ed){if(confirm("Remove this event for everyone?"))TripSync.removeItem(trip.code,"events",ed.dataset.evDel).catch(er=>alert("Couldn't remove it: "+er.message));return}
  const es=e.target.closest("[data-ev-show]");if(es){const[k,i]=es.dataset.evShow.split(":");ls.set("jgh-tab-"+k,"map");ls.set("jgh-f-"+k,"all");pendingCard=+i;location.hash=k;return}
  const tp=e.target.closest("[data-ap=trip]");if(tp){apAction("trip");return}
  const ad=e.target.closest("[data-add]");if(ad){openAdd(ad.dataset.add);return}
  const un=e.target.closest("[data-unadd]");if(un){if(confirm("Remove this place for everyone?"))TripSync.removePlace(trip.code,un.dataset.unadd).catch(er=>alert("Couldn't remove it: "+er.message));return}
  const ac=e.target.closest("[data-act]");if(ac){tripAction(ac.dataset.act);return}
  const hs=e.target.closest("[data-hotel]");if(hs){const k=hs.dataset.hotel,v=document.getElementById("hp-"+k).value,l=document.getElementById("hl-"+k).value.trim(),old=hotelFor(k);
    const loc=v.trim()?parseLoc(v):old;if(!loc){alert(v.trim()?"Couldn't read a location in Japan from that. Paste a long Google Maps link or numbers like 35.68, 139.76.":"Add a location first.");return}
    setHotel(k,{lat:loc.lat,lng:loc.lng,a:l||"Your stay"});return}
  const hh=e.target.closest("[data-here]");if(hh){const k=hh.dataset.here;
    navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{const l=document.getElementById("hl-"+k);setHotel(k,{lat:p.coords.latitude,lng:p.coords.longitude,a:(l&&l.value.trim())||"Your stay"})},err=>alert("Couldn't get your location: "+err.message),{enableHighAccuracy:true,timeout:15000}):alert("Location isn't available on this device.");return}
  const uh=e.target.closest("[data-unhotel]");if(uh){if(confirm("Clear this stay"+(trip?" for everyone in the trip":"")+"?"))setHotel(uh.dataset.unhotel,null);return}
});
panel.addEventListener("change",e=>{const f=e.target.closest("[data-filt]");if(f){ls.set("jgh-f-"+curKey,f.value);draw(true)}});
panel.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="tname"){const b=panel.querySelector("[data-act=create],[data-act=join]");b&&b.click()}});
function jump(i){
  ls.set("jgh-f-"+curKey,"all");
  if(document.querySelector(".filt")?.value!=="all")draw(true);
  const el=document.getElementById(`c-${curKey}-${i}`);if(!el)return;
  document.querySelectorAll(".card.hl").forEach(x=>x.classList.remove("hl"));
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
