(()=>{"use strict";
const form=document.querySelector("#goal-form");if(!form)return;
const storageKey="taskz22-goals-v1";
const fields={name:form.elements.name,horizon:form.elements.horizon,date:form.elements.date,next:form.elements.next};
const lists={short:document.querySelector("#short-goals"),long:document.querySelector("#long-goals")};
let goals=[];try{const saved=JSON.parse(localStorage.getItem(storageKey)||"[]");if(Array.isArray(saved))goals=saved.filter(g=>g&&typeof g.id==="string"&&typeof g.name==="string"&&["short","long"].includes(g.horizon));}catch{goals=[];}
const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(goals));}catch{announce("Speichern ist in diesem Browser nicht möglich. Exportiere wichtige Ziele daher separat.");}};
const announce=message=>{let node=document.querySelector("#goal-feedback");if(!node){node=document.createElement("p");node.id="goal-feedback";node.setAttribute("role","status");form.after(node);}node.textContent=message;};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const render=()=>{
 for(const key of ["short","long"]){const list=lists[key];list.replaceChildren();const entries=goals.filter(g=>g.horizon===key);if(!entries.length){list.append(el("li","goal-empty",key==="short"?"Noch keine kurzfristigen Ziele.":"Noch keine langfristigen Ziele."));continue;}
 for(const goal of entries){const item=el("li","goal-card"+(goal.done?" is-done":""));const heading=el("h4","",goal.name);item.append(heading);if(goal.date)item.append(el("p","goal-meta","Zieldatum: "+new Date(goal.date+"T12:00:00").toLocaleDateString(document.documentElement.lang||"de")));if(goal.next){const next=el("p","goal-next","Nächster Schritt: "+goal.next);item.append(next);}const label=el("label");const check=el("input");check.type="checkbox";check.checked=!!goal.done;check.addEventListener("change",()=>{goal.done=check.checked;persist();render();});label.append(check,document.createTextNode("Ziel erreicht"));item.append(label);const actions=el("div","goal-card-actions");const remove=el("button","goal-remove","Entfernen");remove.type="button";remove.addEventListener("click",()=>{goals=goals.filter(g=>g.id!==goal.id);persist();render();announce("Ziel entfernt.");});actions.append(remove);item.append(actions);list.append(item);}
 }
};
form.addEventListener("submit",event=>{event.preventDefault();const name=fields.name.value.trim();if(!name)return;goals.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),name,horizon:fields.horizon.value,date:fields.date.value,next:fields.next.value.trim(),done:false});persist();form.reset();render();announce("Ziel hinzugefügt.");});
render();
})();