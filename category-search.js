(()=>{"use strict";
const main=document.querySelector("main.article");
if(!main)return;
const headings=[...main.querySelectorAll("h2")];
if(!headings.length)return;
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
const norm=s=>String(s||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").trim();
const groups=headings.map(h=>{
 const nodes=[h];let n=h.nextElementSibling;
 while(n&&n.tagName!=="H2"&&n.tagName!=="FOOTER"){nodes.push(n);n=n.nextElementSibling;}
 return{nodes,text:norm(nodes.map(x=>x.innerText||x.textContent||"").join(" "))};
});
const run=()=>{
 const q=norm(input.value);let count=0;
 groups.forEach(g=>{const show=!q||g.text.includes(q);g.nodes.forEach(n=>n.hidden=!show);if(show)count++;});
 status.textContent=q?(count?count+" passende Abschnitte":"Keine Treffer. Bitte anderen Begriff versuchen."):"Durchsuche nur diesen Ratgeber.";
};
input.addEventListener("input",run);
const q=new URLSearchParams(location.search).get("q");
if(q){input.value=q;run();}
})();