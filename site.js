{
// Menu na mobilu
const b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b){b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',e=>{if(e.target.closest('a')){n.classList.remove('open');b.setAttribute('aria-expanded',false)}})}

// Zvětšení obrázku (plakáty, prapory)
const lb=document.getElementById('lb');
const open=src=>{lb.querySelector('img').src=src;lb.showModal()};
lb.addEventListener('click',e=>{if(e.target!==lb.querySelector('img'))lb.close()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-zoom]');if(t){e.preventDefault();open(t.dataset.zoom)}});

// Plakáty akcí ze souboru akce.json
const box=document.getElementById('posters');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
const fmt=d=>{if(!d)return'';const[y,m,x]=d.split('-');return +x+'. '+(+m)+'. '+y};
const slot='<div class="poster" style="cursor:default"><img alt="" src="data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297"><rect width="210" height="297" fill="#f4f1ec"/><rect x="8" y="8" width="194" height="281" fill="none" stroke="#c9c3b8" stroke-width="2" stroke-dasharray="8 6"/><text x="105" y="150" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#8b857b">Místo pro plakát</text></svg>')+'"><div><b>Místo pro plakát</b><small>Plakát přidáte do složky plakaty a souboru akce.json</small></div></div>';
if(box){
 fetch('akce.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{
  const list=(j.plakaty||[]).filter(p=>!p.do||p.do>=today).sort((a,b)=>(a.datum||'9').localeCompare(b.datum||'9'));
  box.innerHTML=list.length?list.map(p=>`<button class="poster" type="button" data-zoom="${esc(p.obrazek)}"><img src="${esc(p.obrazek)}" alt="Plakát: ${esc(p.nazev)}" loading="lazy"><div><b>${esc(p.nazev)}</b><small>${esc(fmt(p.datum))}${p.misto?' · '+esc(p.misto):''}</small></div></button>`).join(''):slot.repeat(3);
 }).catch(()=>{box.innerHTML=slot.repeat(3)});
}
}
