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
