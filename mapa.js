{
// Druhy zásahů: název, barva, ikona (SVG cesta 24×24)
const C={fire:['Požár','#d32f2f'],dn:['Dopravní nehoda','#6a1b9a'],asist:['Asistence a dozor','#ef6c00'],tree:['Stromy a větve','#2e7d32'],water:['Voda a čištění','#0277bd'],bug:['Obtížný hmyz','#f9a825'],tech:['Technická pomoc','#795548'],rescue:['Záchrana osob a zvířat','#ad1457'],drill:['Cvičení','#757575']};
const I={fire:'M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z',
water:'M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z',
tree:'M17 12h2L12 2 5.05 12H7l-3.9 6h6.92v4h3.95v-4H21z',
bug:'M20 8h-2.81c-.45-.78-1.07-1.45-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5c-.49 0-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.55 7.26 7.22 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-6 8h-4v-2h4v2zm0-4h-4v-2h4v2z',
asist:'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
dn:'M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z',
tech:'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
rescue:'M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z',
hq:'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z'};I.drill=I.fire;
const badge=(c,s)=>`<svg class="bd" width="${s}" height="${s}" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11" fill="${C[c][1]}" stroke="#fff" stroke-width="1.6"/><path d="${I[c]}" fill="#fff" transform="translate(-7.2 -7.2) scale(.6)"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=d=>{const[y,m,x]=d.split('-');return +x+'. '+(+m)+'. '+y};
const HQ=[49.34417,14.21423];

const map=L.map('map',{scrollWheelZoom:false}).setView(HQ,12);
let bad=0;
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© přispěvatelé <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).on('tileerror',()=>{if(++bad==3)document.getElementById('note').hidden=false}).addTo(map);
map.on('focus',()=>map.scrollWheelZoom.enable());
L.marker(HQ,{icon:L.divIcon({className:'mk',html:`<svg width="30" height="30" viewBox="-12 -12 24 24"><rect x="-11" y="-11" width="22" height="22" rx="6" fill="#18181b" stroke="#fff" stroke-width="1.6"/><path d="${I.hq}" fill="#fff" transform="translate(-8 -8) scale(.667)"/></svg>`,iconSize:[30,30]}),zIndexOffset:1000,title:'Hasičská zbrojnice'}).addTo(map).bindPopup('<b>Hasičská zbrojnice SDH Záhoří</b><br>Horní Záhoří 8');

let D=[],year='all';const off=new Set();const layer=L.layerGroup().addTo(map);
const vis=()=>D.filter(d=>(year=='all'||d.d.startsWith(year))&&!off.has(d.c));
function render(fit){
 const v=vis();layer.clearLayers();
 v.forEach(d=>{d.m=L.marker([d.la,d.lo],{icon:L.divIcon({className:'mk',html:badge(d.c,26),iconSize:[26,26]}),title:fmt(d.d)+' '+d.t}).bindPopup(`<b>${esc(d.t)}</b><br>${fmt(d.d)} · ${esc(C[d.c][0])}<br><small>${esc(d.n)}</small>`);layer.addLayer(d.m)});
 document.getElementById('cnt').textContent=v.length;
 document.getElementById('list').innerHTML=v.map(d=>`<li tabindex="0" data-i="${d.i}">${badge(d.c,22)}<span>${esc(d.t)}<small>${fmt(d.d)} · ${esc(d.n)}</small></span></li>`).join('');
 if(fit&&v.length)map.fitBounds(L.latLngBounds(v.map(d=>[d.la,d.lo])).extend(HQ),{padding:[30,30],maxZoom:14});
}
const pick=i=>{const d=D[i];map.setView([d.la,d.lo],Math.max(map.getZoom(),14));d.m&&d.m.openPopup();document.querySelectorAll('#list li').forEach(l=>l.classList.toggle('on',+l.dataset.i==i))};
document.getElementById('list').addEventListener('click',e=>{const l=e.target.closest('li');if(l)pick(+l.dataset.i)});
document.getElementById('list').addEventListener('keydown',e=>{const l=e.target.closest('li');if(l&&(e.key=='Enter'||e.key==' ')){e.preventDefault();pick(+l.dataset.i)}});
document.getElementById('years').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;year=b.dataset.y;document.querySelectorAll('#years button').forEach(x=>x.setAttribute('aria-pressed',x==b));render(true)});
document.getElementById('legend').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;off.has(c)?off.delete(c):off.add(c);b.setAttribute('aria-pressed',!off.has(c));render(false)});

fetch('zasahy.json').then(r=>r.json()).then(j=>{
 D=j.map((d,i)=>({...d,i}));
 const ys=[...new Set(D.map(d=>d.d.slice(0,4)))].sort().reverse();
 document.getElementById('years').innerHTML=`<button data-y="all" aria-pressed="true">Všechny roky</button>`+ys.map(y=>`<button data-y="${y}" aria-pressed="false">${y}</button>`).join('');
 const used=Object.keys(C).filter(c=>D.some(d=>d.c==c));
 document.getElementById('legend').innerHTML=used.map(c=>`<button data-c="${c}" aria-pressed="true"><i style="background:${C[c][1]}"></i>${C[c][0]}</button>`).join('');
 const cnt={};D.forEach(d=>{const y=d.d.slice(0,4);cnt[y]=(cnt[y]||0)+1});const mx=Math.max(...Object.values(cnt));
 const all=[];for(let y=+ys[ys.length-1];y<=+ys[0];y++)all.push(String(y));
 document.getElementById('bars').innerHTML=all.map(y=>`<div><b>${y}</b>${cnt[y]?`<span style="width:${cnt[y]/mx*100}%"></span>`:'<em>bez záznamu v mapě</em>'}<em>${cnt[y]||''}</em></div>`).join('');
 render(true);
});
}
