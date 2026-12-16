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
const look=p=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GID[p.n]?p.n:p.n+" "+p.a)}${GID[p.n]?`&query_place_id=${GID[p.n]}`:""}`;
const phrases=[["これは動きますか？","Kore wa ugokimasu ka?","Does this work?"],["箱と説明書はありますか？","Hako to setsumeisho wa arimasu ka?","Does it have the box and manual?"],["免税できますか？","Menzei dekimasu ka?","Can I buy this tax-free?"],["レコードはどこですか？","Rekōdo wa doko desu ka?","Where are the records?"],["アニメのサントラはありますか？","Anime no santora wa arimasu ka?","Do you have anime soundtracks?"],["カードで払えますか？","Kādo de haraemasu ka?","Can I pay by card?"],["これをください","Kore o kudasai","I'll take this, please"],["ありがとうございます","Arigatō gozaimasu","Thank you"]];

const CAT={games:"Games",vinyl:"Vinyl",anime:"Anime",pokemon:"Pokémon",gundam:"Gundam",digimon:"Digimon",museum:"Museum",movies:"Movies",electronics:"Electronics"};
const CC={games:"#e2412c",vinyl:"#1f9e8f",anime:"#7b4fd6",pokemon:"#d99a00",gundam:"#2f6fd6",digimon:"#e8731c",museum:"#c2408a",movies:"#444a5e",electronics:"#3a4a85"};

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
let tripData=null,people=[],syncState="",syncErr="";
let unsubs=[];
const SYNC=!!(window.TripSync&&TripSync.init());

const others=()=>people.filter(p=>p.id!==ME);
const favBy=n=>(myFav[n]?["You"]:[]).concat(others().filter(p=>(p.fav||[]).includes(n)).map(p=>p.name||"Someone"));
const seenBy=n=>(mySeen[n]?["You"]:[]).concat(others().filter(p=>(p.seen||[]).includes(n)).map(p=>p.name||"Someone"));
const hotelFor=k=>(tripData&&tripData.hotels&&tripData.hotels[k])||ls.get("jgh-hotel-"+k,null);
const origin=k=>{const h=hotelFor(k);return h?{...h,label:"your stay"}:{...D[k].center,label:D[k].center.n}};
const pass=(p,f)=>f==="all"||(f==="fav"?favBy(p.n).length>0:p.c===f);

function saveMine(){
  ls.set("jgh-fav",myFav);ls.set("jgh-seen",mySeen);
  if(trip&&SYNC)TripSync.savePerson(trip.code,ME,{name:trip.name,fav:Object.keys(myFav),seen:Object.keys(mySeen)}).catch(e=>{syncErr=e.message;redraw()});
}
function connect(){
  unsubs.forEach(u=>u());unsubs=[];tripData=null;people=[];syncErr="";
  if(!trip||!SYNC)return;
  syncState="Connecting…";
  unsubs.push(TripSync.watchTrip(trip.code,d=>{tripData=d;syncState=d?"Synced":"Trip not found";redraw()},e=>{syncErr=e.message;redraw()}));
  unsubs.push(TripSync.watchPeople(trip.code,l=>{people=l;redraw()},e=>{syncErr=e.message;redraw()}));
  saveMine();
}
let rt=0;function redraw(){clearTimeout(rt);rt=setTimeout(()=>{if(cur)draw(true)},120)}

/* ---------- small UI pieces ---------- */
const starBtn=(p,cls)=>`<button class="star ${cls||""}" data-fav="${esc(p.n)}" aria-pressed="${!!myFav[p.n]}" aria-label="Favorite ${esc(p.n)}">${myFav[p.n]?"★":"☆"}</button>`;
function whoLine(p){
  const f=favBy(p.n),s=seenBy(p.n).filter(x=>x!=="You"),o=[];
  if(f.length&&(trip||f.some(x=>x!=="You")))o.push(`<b>★</b> ${esc(f.join(", "))}`);
  if(s.length)o.push(`✓ ${esc(s.join(", "))} visited`);
  return o.length?`<div class="who">${o.join(" · ")}</div>`:"";
}

/* ---------- map ---------- */
let LM=null,LMkey=null;
const DARK=matchMedia("(prefers-color-scheme: dark)");
function pinIcon(p,i){
  const star=favBy(p.n).length?`<circle cx="27" cy="5" r="8" fill="#f5b301" stroke="#fff" stroke-width="2"/><text x="27" y="9" text-anchor="middle" font-size="11" fill="#fff">★</text>`:"";
  return L.divIcon({className:"lpin",iconSize:[30,40],iconAnchor:[15,40],
    html:`<svg width="30" height="40" viewBox="0 0 30 40"><path d="M15 39 L3 22 a14 14 0 1 1 24 0 z" fill="${CC[p.c]}" stroke="#fff" stroke-width="2.5"/><text x="15" y="19" text-anchor="middle" fill="#fff">${i+1}</text>${star}</svg>`});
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
function addBase(map){
  if(!L.maplibreGL)return;
  styleFor(DARK.matches).then(st=>{if(LM!==map)return;L.maplibreGL({style:st,attribution:ATTR}).addTo(map)})
    .catch(()=>{const el=document.getElementById("lmap");if(el&&LM===map)map.attributionControl.addAttribution("Street map unavailable offline")});
}
function initMap(key,list,keepView){
  const el=document.getElementById("lmap");if(!el||!window.L)return;
  let view=null;if(LM){if(keepView&&LMkey===key)view={c:LM.getCenter(),z:LM.getZoom()};LM.remove();LM=null}
  LM=L.map(el,{zoomSnap:0.5,tap:true});LMkey=key;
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
  const c=D[curKey],p=c.places[i],m=document.getElementById("mcard");if(!m)return;
  const o=origin(curKey);
  m.innerHTML=`<div class="row"><div class="num" style="background:${CC[p.c]}">${i+1}</div><div><b><a class="nlink" href="${look(p)}" target="_blank" rel="noopener">${esc(p.n)}</a></b><div class="meta">${CAT[p.c]} · ${km(o,p).toFixed(1)} km from ${esc(o.label)} · ${esc(p.h)}</div>${whoLine(p)}</div>${starBtn(p,"sm")}<button class="x" aria-label="Close">×</button></div><div class="acts"><a class="btn go" href="${dir(p,c.mode)}" target="_blank" rel="noopener">Directions</a><button class="btn alt" data-more="${i}">Details</button></div>`;
  m.hidden=false;m.dataset.i=i;
  m.querySelector(".x").onclick=hideCard;m.querySelector("[data-more]").onclick=()=>jump(i);
}
function hideCard(){const m=document.getElementById("mcard");if(m){m.hidden=true;delete m.dataset.i}}

/* ---------- lists ---------- */
function placesHTML(key){
  const list=D[key].places,o0=origin(key),mode=D[key].mode;
  const filt=ls.get("jgh-f-"+key,"all");
  const vis=list.map((p,i)=>({p,i})).filter(x=>pass(x.p,filt));
  const cats=[...new Set(list.map(p=>p.c))];
  let o=`<div class="chips">`+["all","fav",...cats].map(c=>`<button class="chip${c==="fav"?" favchip":""}" data-f="${c}" aria-pressed="${filt===c}">${c==="all"?"All":c==="fav"?`★ Favorites (${list.filter(p=>favBy(p.n).length).length})`:CAT[c]}</button>`).join("")+`</div>`;
  o+=`<div class="cards">`+vis.map(({p,i})=>{
    const sn=!!mySeen[p.n];
    return `<article class="card" id="c-${key}-${i}"><div class="row"><div class="num" style="background:${CC[p.c]}">${i+1}</div><div style="flex:1"><h3><a class="nlink" href="${look(p)}" target="_blank" rel="noopener">${esc(p.n)}</a></h3><span class="tag">${CAT[p.c]}</span><span class="meta"> · <span class="dist">${km(o0,p).toFixed(1)} km</span> from ${esc(o0.label)}</span>${whoLine(p)}</div>${starBtn(p)}</div>
    <p>${esc(p.d)}</p><div class="meta">📍 ${esc(p.a)}<br>🕒 ${esc(p.h)}</div>
    <div class="acts"><a class="btn go" href="${dir(p,mode)}" target="_blank" rel="noopener">Directions</a><a class="btn alt" href="${look(p)}" target="_blank" rel="noopener">☆ Save in Google Maps</a><button class="btn ${sn?"seen":"alt"}" data-seen="${esc(p.n)}">${sn?"✓ Visited":"Mark visited"}</button></div></article>`}).join("")+(vis.length?"":`<p class="note">${filt==="fav"?"No favorites yet. Tap the ☆ on any place to save it here.":"Nothing in this category."}</p>`)+`</div>`;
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
   after(t,keep){if(t==="map"){const f=ls.get("jgh-f-"+key,"all");initMap(key,c.places.map((p,i)=>({...p,_i:i})).filter(p=>pass(p,f)),keep)}}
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
  tabs:[["yen","Yen"],["phrases","Phrases"],["trip","Trip"]],
  render(t){
    if(t==="yen"){const r=ls.get("jgh-rate",150);return `<div class="conv"><div class="g"><div><label for="jpy">Yen ¥</label><input id="jpy" inputmode="decimal" value="5000"></div><div><label for="usd">Your currency</label><input id="usd" inputmode="decimal"></div></div><div class="rate"><label for="rate">¥ per 1 unit of your currency</label><input id="rate" inputmode="decimal" value="${r}"></div></div><p class="note">The default rate is a placeholder — set today's rate once and it's remembered on this device.</p><div class="sec"><h2>Quick prices</h2><ul class="list" id="quick"></ul></div>`}
    if(t==="trip")return tripHTML();
    return `<div class="phr">${phrases.map(p=>`<div><div class="jp" lang="ja">${p[0]}</div><div class="ro">${p[1]}</div><div class="meta">${p[2]}</div></div>`).join("")}</div><p class="note">Tip: show the Japanese line on your screen to staff.</p><div class="sec"><h2>Emergency</h2><div class="sos"><div><b>110</b> Police</div><div><b>119</b> Ambulance / fire</div></div></div>`;
  },
  after(t){if(t==="yen")conv()}
};

/* ---------- shell ---------- */
const view=document.getElementById("view"),home=document.getElementById("home"),tabsEl=document.getElementById("tabs"),panel=document.getElementById("panel"),top=document.getElementById("topbar");
let cur=null,curKey=null,curTab=null;

function show(key){
  if(!key||!(key==="tokyo"||key==="kyoto"||key==="other")){home.style.display="";view.style.display="none";cur=null;if(LM){LM.remove();LM=null}return}
  curKey=key;cur=key==="other"?otherView:cityView(key);
  const col=key==="tokyo"?["#ffc23d","#1d2a52"]:key==="kyoto"?["#e2412c","#fff"]:["#1f9e8f","#fff"];
  top.style.background=col[0];top.style.color=col[1];
  document.getElementById("vtitle").textContent=key==="other"?"Other":D[key].name;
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
  const f=e.target.closest("[data-f]");if(f){ls.set("jgh-f-"+curKey,f.dataset.f);draw(true);return}
  const s=e.target.closest("[data-seen]");if(s){const n=s.dataset.seen;if(mySeen[n])delete mySeen[n];else mySeen[n]=true;saveMine();draw(true);return}
  const ac=e.target.closest("[data-act]");if(ac){tripAction(ac.dataset.act);return}
  const hs=e.target.closest("[data-hotel]");if(hs){const k=hs.dataset.hotel,v=document.getElementById("hp-"+k).value,l=document.getElementById("hl-"+k).value.trim(),old=hotelFor(k);
    const loc=v.trim()?parseLoc(v):old;if(!loc){alert(v.trim()?"Couldn't read a location in Japan from that. Paste a long Google Maps link or numbers like 35.68, 139.76.":"Add a location first.");return}
    setHotel(k,{lat:loc.lat,lng:loc.lng,a:l||"Your stay"});return}
  const hh=e.target.closest("[data-here]");if(hh){const k=hh.dataset.here;
    navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{const l=document.getElementById("hl-"+k);setHotel(k,{lat:p.coords.latitude,lng:p.coords.longitude,a:(l&&l.value.trim())||"Your stay"})},err=>alert("Couldn't get your location: "+err.message),{enableHighAccuracy:true,timeout:15000}):alert("Location isn't available on this device.");return}
  const uh=e.target.closest("[data-unhotel]");if(uh){if(confirm("Clear this stay"+(trip?" for everyone in the trip":"")+"?"))setHotel(uh.dataset.unhotel,null);return}
});
panel.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="tname"){const b=panel.querySelector("[data-act=create],[data-act=join]");b&&b.click()}});
function jump(i){
  ls.set("jgh-f-"+curKey,"all");
  if(document.querySelector(`.chip[aria-pressed=true]`)?.dataset.f!=="all")draw(true);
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
DARK.addEventListener&&DARK.addEventListener("change",()=>{if(curTab==="map")draw(true)});
connect();route();

if("serviceWorker" in navigator&&window.isSecureContext){
  // When a new version installs, reload once so it shows right away.
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded){reloaded=true;location.reload()}});
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{});
}
}
