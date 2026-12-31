(()=>{"use strict";
document.querySelectorAll("form.category-card-search").forEach(form=>{
 form.addEventListener("submit",event=>{
  event.preventDefault();
  const card=form.closest("article");
  const link=card&&card.querySelector("a[href]");
  if(!link)return;
  const url=new URL(link.getAttribute("href"),window.location.href);
  const input=form.querySelector('input[type="search"]');
  const query=input?input.value.trim():"";
  if(query)url.searchParams.set("q",query);else url.searchParams.delete("q");
  window.location.assign(url.href);
 });
});
})();