(()=>{"use strict";
const main=document.querySelector("main.article");
if(!main)return;
const box=document.createElement("section");
box.className="category-search";
box.setAttribute("aria-label","Suche in diesem Ratgeber");
const label=document.createElement("label");
label.textContent="In diesem Ratgeber suchen";
const input=document.createElement("input");
input.type="search";
input.placeholder="Begriff eingeben …";
input.autocomplete="off";
input.setAttribute("aria-label","Suchbegriff in diesem Ratgeber");
const status=document.createElement("p");
status.className="category-search-status";
status.setAttribute("aria-live","polite");
status.textContent="Durchsuche nur diesen Ratgeber.";
box.append(label,input,status);
const h1=main.querySelector("h1");
if(h1)h1.after(box);else main.prepend(box);
const norm=s=>String(s||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const tokens=s=>norm(s).split(/\s+/).filter(Boolean);
const aliases={

 dog:["dog","dogs","puppy","puppies","canine","canines","hund","hunde","welpe","welpen","hundewelpe","haustierhund"],
 hund:["hund","hunde","dog","dogs","puppy","puppies","welpe","welpen","canine","canines"],
 cat:["cat","cats","kitten","kittens","feline","felines","katze","katzen","kätzchen","kaetzchen"],
 katze:["katze","katzen","cat","cats","kitten","kittens","kätzchen","kaetzchen","feline","felines"],
 bird:["bird","birds","avian","fowl","vogel","vögel","voegel","vögeln","voegeln","küken","kueken"],
 vogel:["vogel","vögel","voegel","bird","birds","avian","fowl","küken","kueken"],
 elephant:["elephant","elephants","elefant","elefanten","rüssel","ruessel","pachyderm"],
 elefant:["elefant","elefanten","elephant","elephants","rüssel","ruessel","pachyderm"],
 animal:["animal","animals","tier","tiere","wildlife","fauna","creature","creatures","haustier","haustiere"],
 tier:["tier","tiere","animal","animals","wildlife","fauna","creature","creatures","haustier","haustiere"],
 pet:["pet","pets","haustier","haustiere","companion animal","companion animals","hund","katze","vogel"],
 haustier:["haustier","haustiere","pet","pets","companion animal","companion animals","hund","katze","vogel"]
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
 pencil:["pencil","pencils","stift","stifte","bleistift","bleistifte","graphite pencil","graphitstift","drawing pencil"],
 bleistift:["bleistift","bleistifte","pencil","pencils","stift","stifte","graphitstift","drawing pencil"]
};
const queryGroups=value=>tokens(value).map(term=>aliases[term]||[term]);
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
 const needle=norm(term);
 if(!needle)return false;
 if(text.includes(needle))return true;
 if(needle.includes(" ")||needle.length<5)return false;
 return text.split(/\s+/).some(word=>Math.abs(word.length-needle.length)<=1&&editDistance(word,needle)<=1);
};
const groups=[];
let current=null;
[...main.children].forEach(node=>{
 if(node===box||node===h1||node.tagName==="SCRIPT")return;
 if(node.tagName==="H2"){
  current={nodes:[node],text:""};
  groups.push(current);
 }else{
  if(!current){current={nodes:[],text:""};groups.push(current);}
  current.nodes.push(node);
 }
});
groups.forEach(group=>group.text=norm(group.nodes.map(node=>node.innerText||node.textContent||"").join(" ")));
const run=()=>{
 const query=queryGroups(input.value);
 let count=0;
 groups.forEach(group=>{
  const show=!query.length||query.every(terms=>terms.some(term=>hasMatch(group.text,term)));
  group.nodes.forEach(node=>{node.hidden=!show;});
  if(show)count++;
 });
 status.textContent=query?(count?count+" passende Abschnitte":"Keine Treffer. Bitte anderen Begriff versuchen."):"Durchsuche nur diesen Ratgeber.";
};
input.addEventListener("input",run);
const query=new URLSearchParams(window.location.search).get("q");
if(query){input.value=query;run();}
})();