(()=>{"use strict";
const section=document.querySelector(".site-search");
if(!section)return;
const input=section.querySelector('input[type="search"]');
const status=section.querySelector(".search-status");
if(!input||!status)return;
const cards=[...document.querySelectorAll("#ratgeber .cards article")];
const normalize=value=>String(value||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const stopWords=new Set("a an the and or but for to of in on at by with from as is are was were be been being do does did can could would should will what which who whom where when why how i me my mine we us our you your yours he she it they them their this that these those please want need looking find get make help show tell about into onto over under after before up down out not no best better good right suitable recommended recommend recommendation which kind type used uses use using use for bestes beste besten bester gutes gute guter passenden passende passender welcher welche welches wieviel wie viele wo kann der die das den dem des ein eine einer eines einem einen und oder aber fuer fur mochte mochten konnen zum zur vom zu von im am auf bei mit als ist sind war waren sein haben hat ich mich mir mein meine wir uns unser du dich dir dein deine sie ihr ihre es was welche wer wen wo wann warum wie kann koennen moechte moechten brauche brauchen bitte suche suchst suchen finde finden zeig zeigen etwas alle jede jeder jeden".split(/\s+/));
const tokens=value=>normalize(value).split(/\s+/).filter(term=>term&&!stopWords.has(term));
const riceTerms=["rice","reis","rices","reiskorn","reiskoerner","reiskörner","basmati","basmatireis","jasmine rice","jasminreis","long grain rice","langkornreis","short grain rice","rundkornreis","brown rice","wholegrain rice","vollkornreis","naturreis","white rice","weisser reis","weißer reis","parboiled rice","parboiled reis","risotto rice","risottoreis","arborio","carnaroli","sushi rice","sushireis","rice pudding","milchreis","fried rice","gebratener reis","rice cooker","reiskocher","rice cooking","reis kochen","cooked rice","gekochter reis","rice storage","reis aufbewahren"];
const aliases={
 apple:["apple","mac","macbook","macbook air","macbook pro","macos","m series","apple silicon"],
 mac:["mac","apple","macbook","macbook air","macbook pro","macos","apple silicon"],
 macbook:["macbook","macbook air","macbook pro","apple","mac","macos"],
 windows:["windows","windows laptop","pc laptop","microsoft"],
 chromebook:["chromebook","chromeos","chrome os","google laptop"],
 buy:["buy","buying","purchase","purchasing","shop","shopping","kaufen","kauf","käufe","erwerben","anschaffen","price comparison","preisvergleich"],
 purchase:["purchase","purchasing","buy","buying","kaufen","kauf","erwerben","anschaffen"],
 compare:["compare","comparison","comparing","vergleich","vergleichen","gegenüberstellen","gegenueberstellen"],
 rice:riceTerms,
 reis:riceTerms,
 basmati:riceTerms,
 basamti:riceTerms,
 basmatireis:riceTerms,
 jasminreis:riceTerms,
 "jasmine rice":riceTerms,
 "brown rice":riceTerms,
 vollkornreis:riceTerms,
 "rice cooker":riceTerms,
 reiskocher:riceTerms,
 risotto:riceTerms,
 risottoreis:riceTerms,
 "sushi rice":riceTerms,
 sushireis:riceTerms,
 horsebit:["horsebit","horsebits","horse bit","horse bits","equine bit","equine bits","bit for horse","bits for horses","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","zaumzeug","snaffle","snaffle bit","snaffle bits","curb bit","curb bits","pelham","kimblewick","gag bit","double bridle","kandare","kandarengebiss","wassertrense","d-ring","eggbutt","loose ring","baucher"],
 horsebits:["horsebits","horsebit","horse bits","horse bit","equine bits","pferdegebisse","pferdegebiss","gebisse","gebiss","trensen","trense","snaffle bits","curb bits"],
 pferdegebiss:["pferdegebiss","pferdegebisse","gebiss","gebisse","horse bit","horse bits","horsebit","horsebits","equine bit","snaffle","trense","trensen","kandare","kandarengebiss"],
 gebiss:["gebiss","gebisse","pferdegebiss","pferdegebisse","horse bit","horse bits","horsebit","horsebits","snaffle","snaffle bit","trense","trensen","kandare","kandarengebiss"],
 trense:["trense","trensen","snaffle","snaffle bit","snaffle bits","horse bit","horse bits","pferdegebiss","pferdegebisse","gebiss","gebisse","zaumzeug"],
 snaffle:["snaffle","snaffles","snaffle bit","snaffle bits","horse bit","horse bits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen"],
 kandare:["kandare","kandaren","kandarengebiss","curb bit","curb bits","horse bit","horse bits","pferdegebiss","gebiss"],
 bit:["bit","bits","horse bit","horse bits","horsebit","horsebits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","snaffle","snaffle bit","curb bit","pelham","kandare","horse bit","horse bits","horsebit","horsebits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","snaffle","snaffle bit","curb bit","pelham","kandare","screwdriver bit","screwdriver bits","driver bit","driver bits","insert bit","insert bits","bit insert","bit inserts","screw bit","screw bits","drill bit","drill bits","impact bit","impact bits","torx bit","torx bits","phillips bit","pozidriv bit","hex bit","bit holder","bit set","bitsets","bitsatz","bitset","schrauberbit","schrauberbits","schraubbit","schraubbits","schraubendreherbit","schraubendreherbits","einsatz","schraubendrehereinsatz","bitsatz","werkzeugbit"],
 bits:["bits","bit","horse bits","horse bit","horsebits","horsebit","pferdegebisse","pferdegebiss","gebisse","gebiss","trensen","trense","snaffle bits","snaffle bit","curb bits","pelham","kandare","horse bits","horse bit","horsebits","horsebit","pferdegebisse","pferdegebiss","gebisse","gebiss","trensen","trense","snaffle bits","snaffle bit","curb bits","pelham","kandare","screwdriver bits","driver bits","insert bits","bit inserts","screw bits","drill bits","impact bits","torx bits","phillips bits","pozidriv bits","hex bits","bit holder","bit set","bitsets","bitsatz","bitset","schrauberbits","schrauberbit","schraubendreherbits","schraubendreherbit","werkzeugbits","einsatzbits"],
 schrauberbit:["schrauberbit","schrauberbits","bit","bits","screwdriver bit","screwdriver bits","driver bit","driver bits","schraubendreherbit","schraubendreherbits","bitsatz","bitset"],
 schrauberbits:["schrauberbits","schrauberbit","bits","bit","screwdriver bits","driver bits","schraubendreherbits","bitsatz","bitset"],
 bohrer:["bohrer","bohrersatz","bohrerbits","drill","drills","drill bit","drill bits","bohrbit","bohrbits","spiralbohrer","holzbohrer","metallbohrer","steinbohrer"],
 drill:["drill","drills","drill bit","drill bits","bohrer","bohrbit","bohrbits","bohrerbits","spiralbohrer","holzbohrer","metallbohrer","steinbohrer"],
 insert:["insert","inserts","insert bit","insert bits","bit insert","bit inserts","screwdriver bit","screwdriver bits","driver bit","driver bits","einsatz","einsätze","werkzeugeinsatz","schraubendrehereinsatz"],
 bitsatz:["bitsatz","bitset","bitsets","bit set","bit sets","screwdriver set","screwdriver bits","driver bits","schrauberbits","schrauberbit","werkzeugbits"],
 bitset:["bitset","bitsets","bit set","bit sets","bitsatz","screwdriver set","screwdriver bits","driver bits","schrauberbits","werkzeugbits"],
 screwdriver:["screwdriver","screwdrivers","screw driver","screw drivers","screwdriver tool","hand screwdriver","manual screwdriver","screwdriver bit","driver bit","bit driver","bit holder","screwdriver set","screwdriver handle","screwdriver tip","flathead","flat head","slotted screwdriver","slotted driver","Phillips","Phillips head","crosshead","cross head","Pozidriv","Torx","star driver","hex screwdriver","Allen screwdriver","Robertson","square drive","precision screwdriver","jewellers screwdriver","electric screwdriver","powered screwdriver","cordless screwdriver","Schraubendreher","Schraubendreher","Schraubenzieher","Schraubendreherbits","Schrauberbit","Bit Schraubendreher","Schlitzschraubendreher","Kreuzschlitzschraubendreher","Pozidriv Schraubendreher","Torx Schraubendreher","Sechskant Schraubendreher","Inbusschraubendreher","Präzisionsschraubendreher","Elektrischer Schraubendreher","Akkuschrauber","Handschraubendreher","Dreher","Schraubwerkzeug"],
 schraubendreher:["schraubendreher","schraubenzieher","screwdriver","screwdrivers","schlitzschraubendreher","kreuzschlitzschraubendreher","torx schraubendreher","pozidriv schraubendreher","inbusschraubendreher","sechskant schraubendreher","praezisionsschraubendreher","elektrischer schraubendreher","handschraubendreher","schrauberbit","bit schraubendreher","akkuschrauber"],
 schraubenzieher:["schraubenzieher","schraubendreher","screwdriver","screwdrivers","schlitzschraubendreher","kreuzschlitzschraubendreher","torx schraubendreher","inbusschraubendreher","praezisionsschraubendreher","akkuschrauber"],
 flathead:["flathead","flat head","slotted","slotted screwdriver","flat blade","flat blade screwdriver","schlitz","schlitzschraubendreher","screwdriver","schraubendreher"],
 slotted:["slotted","slotted screwdriver","flathead","flat head","flat blade","schlitz","schlitzschraubendreher","screwdriver","schraubendreher"],
 phillips:["phillips","phillips head","crosshead","cross head","cross point","crosspoint","kreuzschlitz","kreuzschlitzschraubendreher","screwdriver","schraubendreher"],
 torx:["torx","star drive","star bit","torx bit","torx screwdriver","torx schraubendreher","screwdriver","schraubendreher"],
 pozidriv:["pozidriv","pozidrive","pozi","pzd","pozidriv screwdriver","pozidriv schraubendreher","kreuzschlitz","screwdriver","schraubendreher"],
 hex:["hex","hex head","hex screwdriver","hex driver","allen","allen key","inbus","inbusschluessel","inbusschraubendreher","sechskant","sechskantschluessel","screwdriver","schraubendreher"],
 inbus:["inbus","inbusschluessel","inbusschraubendreher","allen","allen key","hex key","hex screwdriver","sechskant","screwdriver","schraubendreher"],
 akkuschrauber:["akkuschrauber","cordless screwdriver","cordless drill","electric screwdriver","power screwdriver","bohrschrauber","akku bohrschrauber","elektrischer schraubendreher","screwdriver","schraubendreher"],
 driver:["driver","screwdriver","screw driver","bit driver","screwdriver bit","driver bit","schraubendreher","schraubenzieher","schrauberbit"],
 dog:["dog","dogs","puppy","puppies","canine","canines","hund","hunde","welpe","welpen","hundewelpe","haustierhund"],
 hund:["hund","hunde","dog","dogs","puppy","puppies","welpe","welpen","canine","canines"],
 puppy:["puppy","puppies","dog","dogs","welpe","welpen","junghund"],
 cat:["cat","cats","kitten","kittens","feline","felines","katze","katzen","katzchen","kaetzchen"],
 katze:["katze","katzen","cat","cats","kitten","kittens","katzchen","kaetzchen","feline","felines"],
 katzchen:["katzchen","kaetzchen","kitten","kittens","cat","cats","katze","katzen"],
 kitten:["kitten","kittens","cat","cats","kaetzchen","katzchen","katze","katzen"],
 bird:["bird","birds","avian","fowl","vogel","vogel","vogelarten","singvogel","singvoegel","wildvogel","wildvoegel","poultry","gefluegel"],
 vogel:["vogel","vogel","vogelarten","singvogel","singvoegel","wildvogel","wildvoegel","bird","birds","avian","fowl","gefluegel"],
 elephant:["elephant","elephants","elefant","elefanten","ruessel","pachyderm"],
 elefant:["elefant","elefanten","elephant","elephants","ruessel","pachyderm"],
 horse:["horse","horses","equine","mare","stallion","foal","pferd","pferde","stute","hengst","fohlen","horsebit","horsebits","horse bit","horse bits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","zaumzeug","snaffle","snaffle bit","curb bit","pelham","kandare"],
 pferd:["pferd","pferde","horse","horses","equine","stute","hengst","fohlen","horsebit","horsebits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","zaumzeug","snaffle","kandare"],
 rabbit:["rabbit","rabbits","bunny","bunnies","hare","hares","kaninchen","hase","hasen"],
 kaninchen:["kaninchen","rabbit","rabbits","bunny","bunnies","hase","hasen"],
 fish:["fish","fishes","aquatic animal","aquatic animals","fisch","fische","zierfisch","zierfische"],
 fisch:["fisch","fische","fish","fishes","zierfisch","zierfische"],
 reptile:["reptile","reptiles","reptilian","reptilien","reptil","reptilien"],
 reptilien:["reptilien","reptil","reptile","reptiles","reptilian"],
 snake:["snake","snakes","serpent","serpents","schlange","schlangen"],
 schlange:["schlange","schlangen","snake","snakes","serpent"],
 lizard:["lizard","lizards","eidechse","eidechsen"],
 eidechse:["eidechse","eidechsen","lizard","lizards"],
 turtle:["turtle","turtles","tortoise","tortoises","schildkroete","schildkroeten"],
 schildkroete:["schildkroete","schildkroeten","turtle","turtles","tortoise","tortoises"],
 cow:["cow","cows","cattle","bull","calf","rind","rinder","kuh","kuehe","bulle","kalb","kaelber"],
 kuh:["kuh","kuehe","rind","rinder","cow","cows","cattle","bulle","kalb","kaelber"],
 sheep:["sheep","lamb","lambs","schaf","schafe","lamm","laemmer"],
 schaf:["schaf","schafe","sheep","lamm","laemmer"],
 goat:["goat","goats","kid","kids","ziege","ziegen","ziegenbock"],
 ziege:["ziege","ziegen","goat","goats","ziegenbock"],
 pig:["pig","pigs","swine","hog","hogs","schwein","schweine","ferkel"],
 schwein:["schwein","schweine","pig","pigs","swine","hog","ferkel"],
 chicken:["chicken","chickens","hen","hens","rooster","roosters","huhn","huehner","hahn","haehne"],
 huhn:["huhn","huehner","chicken","chickens","hen","hens","rooster","hahn","haehne"],
 duck:["duck","ducks","ente","enten","drake"],
 ente:["ente","enten","duck","ducks","drake"],
 animal:["animal","animals","tier","tiere","wildlife","fauna","creature","creatures","haustier","haustiere"],
 animals:["animals","animal","tiere","tier","wildlife","fauna","creatures","creature","pets","haustiere"],
 tier:["tier","tiere","animal","animals","wildlife","fauna","creature","creatures","haustier","haustiere"],
 pet:["pet","pets","haustier","haustiere","companion animal","companion animals","domestic animal","domestic animals"],
 haustier:["haustier","haustiere","pet","pets","companion animal","companion animals","domestic animal","domestic animals"]
,

 kubel:["kubel","kuebel","kübel","bucket","buckets","pail","eimer","bottich","wanne","behalter","behälter","container","tub"],
 behalter:["behalter","behälter","behaelter","bucket","buckets","pail","eimer","kubel","kübel","bottich","wanne","container","tub"],

 bucket:["bucket","buckets","pail","pails","eimer","eimer","kuebel","kübel","bottich","bottiche","wanne","wannen","behaelter","behälter","container","containers","tub","tubs","vat","vats","wasserbehaelter","wasserbehälter","eimerchen"],
 buckets:["buckets","bucket","pail","pails","eimer","kuebel","kübel","bottich","wanne","behaelter","behälter","container","tub","vat"],
 pail:["pail","pails","bucket","buckets","eimer","kuebel","kübel","bottich","wanne","behälter","container","tub"],
 eimer:["eimer","bucket","buckets","pail","kuebel","kübel","bottich","wanne","behälter","container","tub"],
 kübel:["kübel","kuebel","bucket","buckets","pail","eimer","bottich","wanne","behälter","container","tub"],
 kuebel:["kuebel","kübel","bucket","buckets","pail","eimer","bottich","wanne","behaelter","behälter","container","tub"],
 tub:["tub","tubs","bucket","buckets","pail","eimer","kübel","kuebel","bottich","wanne","container","vat"],
 container:["container","containers","bucket","buckets","pail","eimer","kübel","kuebel","bottich","wanne","tub","behälter","behaelter"],
 nagel:["nagel","naegel","nails","nail","drahtstift","drahtstifte","zimmermannsnagel","baunagel","stauchkopfnagel","breitkopfnagel","stiftnagel","fastener","krallen","claws","claw"],
 nails:["nails","nail","nagel","naegel","drahtstift","drahtstifte","zimmermannsnagel","baunagel","stauchkopfnagel","breitkopfnagel","stiftnagel","fastener","krallen","claws"],
 nail:["nail","nails","nagel","naegel","drahtstift","drahtstifte","zimmermannsnagel","baunagel","stauchkopfnagel","breitkopfnagel","stiftnagel","fastener","krallen","claws"],
 fastener:["fastener","fasteners","befestigung","befestigungsmittel","nagel","naegel","nail","nails"],
 kohle:["kohle","coal","charcoal","zeichenkohle","holzkohle","grillkohle","drawing charcoal","charcoal stick"],
 charcoal:["charcoal","kohle","coal","zeichenkohle","holzkohle","drawing charcoal","charcoal stick"],
 coal:["coal","kohle","charcoal","holzkohle"],
 stift:["stift","stifte","pencil","pencils","bleistift","bleistifte","graphitstift","schreibstift","pen","pens","kugelschreiber","filzstift","marker"],
 besen:["besen","broom","sweeping brush","push broom","hand broom","kehrbesen","zimmerbesen","straßenbesen","strassenbesen","handfeger","kehrset"],
 broom:["broom","besen","sweeping brush","push broom","hand broom","kehrbesen","zimmerbesen","handfeger","kehrset"],
 pencil:["pencil","pencils","stift","stifte","bleistift","bleistifte","graphite pencil","graphitstift","drawing pencil"],
 bleistift:["bleistift","bleistifte","pencil","pencils","stift","stifte","graphitstift","drawing pencil"]
};
const phraseAliases={
 "horse bit":["horse bit","horse bits","horsebit","horsebits","equine bit","equine bits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","zaumzeug","snaffle","snaffle bit","snaffle bits","curb bit","curb bits","pelham","kimblewick","gag bit","kandare","kandarengebiss","wassertrense"],
 "horse bits":["horse bits","horse bit","horsebits","horsebit","equine bits","equine bit","pferdegebisse","pferdegebiss","gebisse","gebiss","trensen","trense","zaumzeug","snaffle bits","snaffle bit","curb bits","curb bit","pelham","kimblewick","gag bit","kandare","kandarengebiss","wassertrense"],
 "equine bit":["equine bit","equine bits","horse bit","horse bits","horsebit","horsebits","pferdegebiss","pferdegebisse","gebiss","gebisse","trense","trensen","snaffle","curb bit","pelham"],
 "equine bits":["equine bits","equine bit","horse bits","horse bit","horsebits","horsebit","pferdegebisse","pferdegebiss","gebisse","gebiss","trensen","trense","snaffle bits","curb bits","pelham"],
 "cook rice":["rice","reis","cooking rice","rice cooking","how to cook rice","cooked rice","reis kochen","reis zubereiten","wie koche ich reis","wie bereite ich reis zu","zubereitung von reis","kochreis"],
 "how to cook rice":["rice","reis","cooking rice","rice cooking","cook rice","cooked rice","reis kochen","reis zubereiten","wie koche ich reis","zubereitung von reis"],
 "how do i cook rice":["rice","reis","cooking rice","rice cooking","cook rice","cooked rice","reis kochen","reis zubereiten","wie koche ich reis","zubereitung von reis"],
 "cooking rice":["rice","reis","cook rice","how to cook rice","cooked rice","reis kochen","reis zubereiten","wie koche ich reis"],
 "rice recipe":["rice","reis","rice recipes","recipe for rice","cooking rice","reis kochen","reis zubereiten"],
 "rice recipes":["rice","reis","rice recipe","recipe for rice","cooking rice","reis kochen","reis zubereiten"],
 "reis kochen":["reis","rice","cook rice","cooking rice","how to cook rice","wie koche ich reis","reis zubereiten"],
 "wie koche ich reis":["reis","rice","cook rice","cooking rice","how to cook rice","reis kochen","reis zubereiten"],
 "reis zubereiten":["reis","rice","cook rice","cooking rice","how to cook rice","reis kochen","wie koche ich reis"],
 "buy rice":["rice","reis","buying rice","buy rice","rice buying guide","beim kauf","reis kaufen","reiskauf"],
 "where can i buy rice":["rice","reis","buying rice","rice buying guide","reis kaufen","reiskauf","beim kauf"]
};
const queryGroups=value=>{const phrase=normalize(value);if(phraseAliases[phrase])return [phraseAliases[phrase]];return tokens(value).map(term=>aliases[term]||[term]);};
const editDistance=(a,b)=>{
 if(Math.abs(a.length-b.length)>1)return 2;
 let previous=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const current=[i];
  for(let j=1;j<=b.length;j++)current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
  previous=current;
 }
 return previous[b.length];
};
const hasMatch=(text,term)=>{
 const needle=normalize(term);
 if(!needle)return false;
 if(text.includes(needle))return true;
 if(needle.includes(" ")||needle.length<6)return false;
 return text.split(/\s+/).some(word=>Math.abs(word.length-needle.length)<=1&&editDistance(word,needle)<=1);
};
const searchForm=document.createElement("form");
searchForm.className="site-search-form";
searchForm.setAttribute("role","search");
input.setAttribute("aria-label",document.documentElement.lang==="en"?"Search Taskz topics":"Taskz-Themen durchsuchen");
input.placeholder=document.documentElement.lang==="en"?"Search a topic, question or goal …":"Thema, Frage oder Ziel eingeben …";
section.insertBefore(searchForm,input);
searchForm.append(input);
const submit=document.createElement("button");
submit.type="submit";
submit.className="site-search-submit";
submit.textContent=document.documentElement.lang==="en"?"Search":"Suchen";
searchForm.append(submit);
const results=document.createElement("div");
results.className="site-search-results";
results.setAttribute("aria-live","polite");
status.after(results);
let indexPromise=null;
const loadIndex=()=>{
 if(indexPromise)return indexPromise;
 status.textContent="Suchindex wird geladen …";
 indexPromise=(async()=>{
  const sitemap=await fetch("/sitemap.xml",{cache:"no-cache",credentials:"same-origin"});
  if(!sitemap.ok)throw new Error("Sitemap konnte nicht geladen werden");
  const xml=new DOMParser().parseFromString(await sitemap.text(),"application/xml");
  if(xml.querySelector("parsererror"))throw new Error("Sitemap ist ungültig");
  const urls=[...xml.getElementsByTagNameNS("*","loc")].map(node=>node.textContent.trim()).filter(value=>{
   try{return new URL(value,location.href).origin===location.origin;}catch{return false;}
  });
  const pages=await Promise.all(urls.map(async url=>{
   try{
    const response=await fetch(url,{cache:"no-cache",credentials:"same-origin"});
    if(!response.ok)return null;
    const doc=new DOMParser().parseFromString(await response.text(),"text/html");
    const main=doc.querySelector("main");
    if(!main)return null;
    const title=(main.querySelector("h1")?.textContent||doc.title||url).trim();
    const contentNodes=[...main.querySelectorAll("p,li,h2,h3")].filter(node=>!node.closest("nav,footer,aside,.site-search,.goal-planner,.partner-status-panel"));
    const content=contentNodes.map(node=>node.textContent.trim()).filter(text=>text.length>24);
    const body=normalize((doc.title||"")+" "+title+" "+content.join(" "));
    const headings=normalize([...main.querySelectorAll("h1,h2,h3")].map(node=>node.textContent).join(" "));
    const imageNode=main.querySelector("img[src]");
    const image=imageNode?new URL(imageNode.getAttribute("src"),url).href:(doc.querySelector('meta[property="og:image"]')?.content||"");
    const priceText=(main.innerText||"").match(/(?:ab\s*)?\d{1,5}(?:[.,]\d{1,2})?\s?(?:€|EUR)/i)?.[0]||"";
    return {url,title,body,headings,content,image,priceText};
   }catch{return null;}
  }));
  return pages.filter(Boolean);
 })().catch(error=>{indexPromise=null;throw error;});
 return indexPromise;
};
let sequence=0;
const update=async()=>{
 const queryText=input.value.trim();
 const query=queryGroups(queryText);
 const current=++sequence;
 results.replaceChildren();
 if(!query.length){
  cards.forEach(card=>card.hidden=false);
  status.textContent="Durchsuche alle Ratgeber und Kategorien.";
  return;
 }
 cards.forEach(card=>card.hidden=true);
 const normalizedQuery=normalize(queryText);
 const localTerms=["baum fallung","baum faellung","baumfallung","baumfaellung","problem baum","problembaum","baumfaeller","baumfaller","baumschnitt","baumfaellung","baumpflege","baum schneiden","baum faellen","baum entfernen","baumstumpf","faellarbeiten","handwerker","notdienst","reparatur","elektriker","klempner","sanitaer","dachdecker","gartenbau","gartenpflege","schluesseldienst","umzug","reinigung","heizung","installateur","tierarzt","zahnarzt","friseur","werkstatt","autowerkstatt","rohrreinigung","kanalreinigung","schimmelbeseitigung","kammerjaeger","kammerjäger","plumber","electrician","roofer","tree removal","tree surgeon","local service","near me","nearby","emergency plumber","locksmith"];
 const localIntent=localTerms.some(term=>normalizedQuery.includes(normalize(term)));
 const shoppingTerms=["kaufen","kauf","preis","preise","preisvergleich","vergleich","vergleichen","angebot","angebote","buy","buying","price","prices","shop","shopping","deal","deals","bestes produkt","best product","test","tests","review","reviews","bewertung","bewertungen","produkt"];
 const productTerms=["laptop","notebook","bohrmaschine","akkuschrauber","schlagschrauber","hammer","werkzeug","hundebett","hundefutter","katzenfutter","smartphone","handy","fernseher","tv","kopfhörer","kopfhoerer","drucker","staubsauger","waschmaschine","kühlschrank","kuehlschrank","fahrrad","e-bike","matratze","schuhe","jacke","reiskocher","rice cooker"];
 const shoppingIntent=shoppingTerms.some(term=>normalizedQuery.includes(normalize(term)))||productTerms.some(term=>normalizedQuery.split(" ").includes(normalize(term)));
 const addExternalSearchPanel=(kind)=>{
  const panel=document.createElement("section");
  panel.className="search-local-panel search-discovery-panel";
  const heading=document.createElement("h3");
  const copy=document.createElement("p");
  const links=document.createElement("div");
  links.className="search-discovery-links";
  if(kind==="local"){
   heading.textContent=document.documentElement.lang==="en"?"Find local providers":"Lokale Anbieter finden";
   copy.textContent=document.documentElement.lang==="en"?"This is a local service search. Open current nearby listings with photos, reviews, directions and contact details. Service prices vary by job; request a written quote.":"Das ist eine Suche nach einem lokalen Dienstleister. Die Kartensuche zeigt aktuelle Anbieter mit Fotos, Bewertungen, Route und Kontaktdaten. Dienstleistungspreise hängen vom Auftrag ab – bitte schriftlichen Kostenvoranschlag anfragen.";
   const placeLabel=document.createElement("label");
   placeLabel.textContent=document.documentElement.lang==="en"?"Town or postcode (optional)":"Ort oder PLZ (optional)";
   const place=document.createElement("input");
   place.type="text";place.className="search-local-place";
   place.placeholder=document.documentElement.lang==="en"?"Town or postcode":"Ort oder PLZ";
   place.autocomplete="address-level2";
   const action=document.createElement("a");
   action.className="search-result-action search-local-action";
   action.target="_blank";action.rel="noopener noreferrer";
   action.textContent=document.documentElement.lang==="en"?"View nearby providers on map →":"Anbieter mit Fotos auf der Karte ansehen →";
   const updateMapLink=()=>{const q=[queryText,place.value.trim()].filter(Boolean).join(" ");action.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);};
   place.addEventListener("input",updateMapLink);updateMapLink();
   panel.append(heading,copy,placeLabel,place,action);
  }else{
   heading.textContent=document.documentElement.lang==="en"?"Compare current products and prices":"Produkte und aktuelle Preise vergleichen";
   copy.textContent=document.documentElement.lang==="en"?"Taskz22 guide pages do not contain a live product catalogue. These comparison searches open current external listings; check seller, delivery, warranty and returns before buying.":"Taskz22 hat derzeit keinen Live-Produktkatalog. Diese Preisvergleichs-Suchen öffnen aktuelle externe Angebote. Bitte Händler, Versand, Garantie und Rückgabe vor dem Kauf prüfen.";
   const destinations=[
    ["Google Shopping","https://www.google.com/search?tbm=shop&q="],
    ["Idealo","https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q="],
    ["Google Bilder","https://www.google.com/search?tbm=isch&q="]
   ];
   destinations.forEach(([label,base])=>{const link=document.createElement("a");link.href=base+encodeURIComponent(queryText);link.target="_blank";link.rel="noopener noreferrer";link.textContent=label+" →";links.append(link);});
   panel.append(heading,copy,links);
  }
  results.prepend(panel);
 };
 if(localIntent){
  addExternalSearchPanel("local");
  status.textContent=document.documentElement.lang==="en"?"Local provider search – no guide article is presented as a business.":"Lokale Anbietersuche – Ratgeber werden nicht als Betriebe ausgegeben.";
  return;
 }
 if(shoppingIntent)addExternalSearchPanel("shopping");
 status.textContent=document.documentElement.lang==="en"?"Searching published guides …":"Durchsuche veröffentlichte Ratgeber …";
 try{
  const pages=await loadIndex();
  if(current!==sequence)return;
  const excluded=/\/(impressum|datenschutz|legal-notice|privacy-notice|affiliate-disclosure|partnerstatus)(\.html)?$/i;
  const ranked=pages.filter(page=>!excluded.test(new URL(page.url).pathname)).map(page=>{
   const title=normalize(page.title);
   const matched=query.map(terms=>{
    const inTitle=terms.some(term=>hasMatch(title,term));
    const inHeading=terms.some(term=>hasMatch(page.headings,term));
    const inBody=terms.some(term=>hasMatch(page.body,term));
    return {terms,inTitle,inHeading,inBody,matched:inTitle||inHeading||inBody};
   }).filter(group=>group.matched);
   if(!matched.length)return {...page,score:0,coverage:0};
   const score=matched.reduce((total,group)=>{
    const best=group.inTitle?16:group.inHeading?9:group.inBody?2:0;
    return total+best;
   },0);
   const phrase=normalize(input.value);
   const phraseBonus=phrase.length>2&&title.includes(phrase)?12:0;
   const languageBonus=(document.documentElement.lang==="en")===page.url.includes("/en/")?2:0;
   return {...page,score:score+phraseBonus+languageBonus,coverage:matched.length/query.length};
  }).filter(page=>page.score>0)
   .sort((a,b)=>b.coverage-a.coverage||b.score-a.score||a.title.localeCompare(b.title,"de"));
  status.textContent=ranked.length?(document.documentElement.lang==="en"?ranked.length+" relevant guide articles":ranked.length+" passende Ratgeber"):(document.documentElement.lang==="en"?"No matching Taskz22 articles. Use the external search options above for live products or local providers.":"Keine passenden Taskz22-Ratgeber. Nutze die externen Suchoptionen für aktuelle Produkte oder lokale Anbieter.");
  ranked.slice(0,12).forEach((page,index)=>{
   const card=document.createElement("article");
   card.className="search-result-card";
   card.setAttribute("role","listitem");
   if(page.image){
    const image=document.createElement("img");
    image.className="search-result-image";
    image.src=page.image;
    image.alt="";
    image.loading="lazy";
    image.decoding="async";
    card.append(image);
   }
   const meta=document.createElement("p");
   meta.className="search-result-meta";
   meta.textContent=page.url.includes("/guides/")?(document.documentElement.lang==="en"?"GUIDE ARTICLE":"RATGEBER"):(document.documentElement.lang==="en"?"TASKZ TOPIC":"TASKZ-THEMA");
   const link=document.createElement("a");
   link.className="search-result-title";
   link.href=page.url;
   link.textContent=page.title;
   const excerpt=document.createElement("p");
   excerpt.className="search-result-excerpt";
   const terms=query.flat();
   const best=page.content.find(text=>terms.some(term=>hasMatch(normalize(text),term)))||page.content[0]||"";
   excerpt.textContent=best.length>210?best.slice(0,207).trimEnd()+"…":best;
   const details=document.createElement("p");
   details.className="search-result-details";
   details.textContent=page.priceText?(document.documentElement.lang==="en"?"Price reference in article: ":"Preisangabe im Ratgeber: ")+page.priceText:(document.documentElement.lang==="en"?"No current product price stored":"Kein aktueller Produktpreis hinterlegt");
   const action=document.createElement("a");
   action.className="search-result-action";
   action.href=page.url;
   action.textContent=document.documentElement.lang==="en"?"Open guide →":"Ratgeber öffnen →";
   card.append(meta,link,excerpt,details,action);
   results.append(card);
  });
 }catch(error){
  if(current===sequence)status.textContent="Suche momentan nicht verfügbar. Bitte erneut versuchen.";
 }
};
input.addEventListener("input",update);
searchForm.addEventListener("submit",event=>{event.preventDefault();update();});
})();