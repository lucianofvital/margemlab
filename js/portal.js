'use strict';
const $ = id => document.getElementById(id);
const normalizar = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
$('busca')?.addEventListener('input', e => {
  let total=0;
  document.querySelectorAll('.tool-link').forEach(card=>{
    card.hidden=!normalizar(card.textContent).includes(normalizar(e.target.value.trim()));
    if(!card.hidden) total++;
  });
  $('busca-status').textContent=total+' ferramentas encontradas';
});
$('whatsapp')?.addEventListener('submit',e=>{
  e.preventDefault();
  let n=$('telefone').value.replace(/\D/g,'');
  if(n.length===10||n.length===11)n='55'+n;
  const link=$('wa-link'),copy=$('wa-copy');
  link.hidden=copy.hidden=true;
  if(!/^55[1-9]\d[2-9]\d{7,8}$/.test(n)){ $('wa-status').textContent='Confira o número e o DDD.';return; }
  link.href='https://wa.me/'+n+'?text='+encodeURIComponent($('mensagem').value);
  $('wa-status').textContent=link.href;link.hidden=copy.hidden=false;
});
$('wa-copy')?.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('wa-link').href);$('wa-status').textContent='Link copiado.';}
  catch{$('wa-status').textContent=$('wa-link').href;}
});
$('preco')?.addEventListener('submit',e=>{
  e.preventDefault();
  const c=Number($('custo').value),m=Number($('margem').value)/100,t=Number($('taxa').value)/100;
  if(c<=0||m<0||t<0||m+t>=1){$('preco-status').textContent='Margem e taxas devem somar menos de 100%.';return;}
  const p=Math.ceil(c/(1-m-t)*100)/100;
  const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  $('preco-status').textContent='Preço: '+brl(p)+' | Taxas: '+brl(p*t)+' | Resultado após custos e taxas: '+brl(p-c-p*t);
});
$('imprimir')?.addEventListener('click',()=>window.print());

$('briefing')?.addEventListener('submit',e=>{
 e.preventDefault();
 const msg=['Olá, Banca Criativa! Gostaria de um orçamento.','Nome: '+$('cliente').value,'Negócio: '+$('negocio').value,'Serviço: '+$('servico').value,'Objetivo: '+$('detalhes').value].join('\n');
 location.href='https://wa.me/5581997906297?text='+encodeURIComponent(msg);
});
$('reel-play')?.addEventListener('click',()=>{
 const reel=$('reel-demo');reel.classList.remove('playing');void reel.offsetWidth;reel.classList.add('playing');
});

$('rendimento')?.addEventListener('submit',e=>{
 e.preventDefault();const [w,h,a,b,g]=['folha-w','folha-h','peca-w','peca-h','espaco'].map(id=>Number($(id).value));
 if([w,h,a,b].some(v=>!Number.isFinite(v)||v<=0)||g<0)return;
 const fit=(x,y)=>Math.floor((w+g)/(x+g))*Math.floor((h+g)/(y+g));
 const normal=fit(a,b),rot=fit(b,a);
 $('rendimento-status').textContent='Normal: '+normal+' peças | Giradas: '+rot+' peças | Melhor grade: '+Math.max(normal,rot)+' peças.';
});
$('dtf')?.addEventListener('submit',e=>{
 e.preventDefault();const [p,w,a,b]=['filme','largura-filme','arte-w','arte-h'].map(id=>Number($(id).value));
 if([p,w,a,b].some(v=>!Number.isFinite(v)||v<=0))return;
 if(Math.min(a,b)>w){$('dtf-status').textContent='A arte não cabe na largura útil do filme.';return;}
 $('dtf-status').textContent='Custo proporcional: '+(p*a*b/(100*w)).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
});

document.querySelectorAll('.links a').forEach(a=>{if(a.getAttribute('href')===location.pathname.split('/').pop())a.setAttribute('aria-current','page');});
const catalog=document.querySelectorAll('.tool-link');
if(catalog.length){
 let favorites=[];try{favorites=JSON.parse(localStorage.getItem('banca-favoritos')||'[]');if(!Array.isArray(favorites))favorites=[];}catch{}
 catalog.forEach(a=>{
 const key=a.getAttribute('href');const button=document.createElement('button');button.type='button';button.className='favorito';
 const sync=()=>{const active=favorites.includes(key);button.textContent=active?'★ Salvo':'☆ Salvar';button.setAttribute('aria-pressed',String(active));};sync();
 button.addEventListener('click',()=>{favorites=favorites.includes(key)?favorites.filter(x=>x!==key):[...favorites,key];try{localStorage.setItem('banca-favoritos',JSON.stringify(favorites));}catch{}sync();});
 const wrapper=document.createElement('div');wrapper.className='tool-wrap';a.before(wrapper);wrapper.append(a,button);
 });
 $('busca')?.addEventListener('input',()=>catalog.forEach(a=>a.parentElement.hidden=a.hidden));
}

if(catalog.length && $('busca')){
 const filter=document.createElement('button');filter.type='button';filter.className='acao';filter.textContent='Ver favoritos';filter.setAttribute('aria-pressed','false');$('busca').after(filter);
 let only=false;
 const refresh=()=>{let total=0;catalog.forEach(a=>{const saved=a.parentElement.querySelector('.favorito').getAttribute('aria-pressed')==='true';const visible=normalizar(a.textContent).includes(normalizar($('busca').value.trim()))&&(!only||saved);a.hidden=!visible;a.parentElement.hidden=!visible;if(visible)total++;});$('busca-status').textContent=total+' ferramentas encontradas';};
 filter.addEventListener('click',()=>{only=!only;filter.textContent=only?'Ver todas':'Ver favoritos';filter.setAttribute('aria-pressed',String(only));refresh();});
 $('busca').addEventListener('input',refresh);document.querySelectorAll('.favorito').forEach(b=>b.addEventListener('click',refresh));
}

const nav=document.querySelector('.topo .nav');
if(nav){
 const links=nav.querySelector('.links');
 if(links){
  const toggle=document.createElement('button');toggle.type='button';toggle.className='menu-toggle';toggle.textContent='Menu';links.id='menu-principal';toggle.setAttribute('aria-controls',links.id);nav.insertBefore(toggle,links);nav.classList.add('enhanced');
  const mq=matchMedia('(max-width:760px)');
  const setOpen=open=>{links.hidden=!open;toggle.setAttribute('aria-expanded',String(open));};
  const sync=()=>setOpen(!mq.matches);sync();mq.addEventListener('change',sync);
  toggle.addEventListener('click',()=>setOpen(links.hidden));
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&mq.matches){setOpen(false);toggle.focus();}});
 }
}
