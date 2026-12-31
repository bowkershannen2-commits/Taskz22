(()=>{"use strict";
const form=document.querySelector(".site-search");
if(!form)return;
const input=form.querySelector('input[type="search"]');
const status=form.querySelector(".search-status");
const cards=[...document.querySelectorAll("#ratgeber .cards article")];
const normalize=value=>String(value||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/[\s-]+/g,"");
const results=document.createElement("ul");
results.className="site-search-results";
results.setAttribute("aria-live","polite");
status.after(results);
let indexPromise=null;
const loadIndex=()=>{
 if(indexPromise)return indexPromise;
 status.textContent="Suchindex wird geladen …";
 indexPromise=(async()=>{
  const sitemap=await fetch("/sitemap.xml",{cache:"no-cache"});
  if(!sitemap.ok)throw new Error("Sitemap konnte nicht geladen werden");
  const xml=new DOMParser().parseFromString(await sitemap.text(),"application/xml");
  const urls=Array.from(xml.getElementsByTagNameNS("*","loc")).map(node=>node.textContent.trim()).filter(url=>new URL(url,location.href).origin===location.origin);
  const pages=await Promise.all(urls.map(async url=>{
   try{
    const response=await fetch(url,{cache:"no-cache"});
    if(!response.ok)return null;
    const doc=new DOMParser().parseFromString(await response.text(),"text/html");
    const main=doc.querySelector("main");
    const title=(main?.querySelector("h1")?.textContent||doc.title||url).trim();
    const text=normalize((doc.title||"")+" "+title+" "+(main?.textContent||""));
    return {url,title,text};
   }catch{return null;}
  }));
  return pages.filter(Boolean);
 })();
 return indexPromise;
};
let sequence=0;
const update=async()=>{
 const raw=input.value.trim();
 const current=++sequence;
 results.replaceChildren();
 if(!raw){
  cards.forEach(card=>card.hidden=false);
  status.textContent="Durchsuche alle Ratgeber und Kategorien.";
  return;
 }
 const terms=raw.toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").trim().split(/[\s-]+/).filter(Boolean).map(normalize);
 cards.forEach(card=>card.hidden=true);
 status.textContent="Suche läuft …";
 try{
  const pages=await loadIndex();
  if(current!==sequence)return;
  const matches=pages.filter(page=>terms.every(term=>page.text.includes(term)));
  status.textContent=matches.length?(matches.length+" passende Treffer"):"0 passende Treffer";
  matches.slice(0,12).forEach(page=>{
   const li=document.createElement("li");
   const link=document.createElement("a");
   link.href=page.url;
   link.textContent=page.title;
   li.append(link);
   results.append(li);
  });
 }catch(error){
  if(current===sequence)status.textContent="Suche momentan nicht verfügbar. Bitte später erneut versuchen.";
 }
};
input.addEventListener("input",update);
})();