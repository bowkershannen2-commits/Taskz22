(()=>{"use strict";
const form=document.querySelector(".site-search");
if(!form)return;
const input=form.querySelector('input[type="search"]');
const status=form.querySelector(".search-status");
const cards=[...document.querySelectorAll(".cards article")];
const normalize=value=>String(value||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").trim();
const update=()=>{
 const query=normalize(input.value);
 let count=0;
 for(const card of cards){
  const match=!query||normalize(card.innerText||card.textContent).includes(query);
  card.hidden=!match;
  if(match)count++;
 }
 status.textContent=query?(count===1?"1 passender Treffer":count+" passende Treffer"):"Durchsuche "+cards.length+" Einträge.";
};
input.addEventListener("input",update);
})();
