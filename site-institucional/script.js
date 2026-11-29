var SABORES = [['Morango','#ff6f91','Cremoso, com pedaços de fruta.','cremoso',8],['Chocolate','#7b4a32','Cacau intenso e raspas crocantes.','cremoso',9],['Baunilha','#f6dd9a','O clássico que combina com tudo.','cremoso',7],['Pistache','#9ccc65','Suave, com pistache torrado.','cremoso',11],['Limão','#d4e157','Sorbet refrescante.','sorbet',7],['Flocos','#cfd8dc','Creme com flocos de chocolate.','cremoso',8],['Maracujá','#ffc83d','Sorbet azedinho e tropical.','sorbet',7],['Coco','#f4efe6','Leve, com coco ralado.','cremoso',8]];

var filtro='todos';
function lista(){var f=document.getElementById('filtros');f.innerHTML='';
 [['todos','Todos'],['cremoso','Cremosos'],['sorbet','Sorbets']].forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c[1];b.className=filtro===c[0]?'on':'sec';b.onclick=function(){filtro=c[0];lista()};f.appendChild(b)});
 var g=document.getElementById('lista');g.innerHTML='';
 SABORES.filter(function(s){return filtro==='todos'||s[3]===filtro}).forEach(function(s){var a=document.createElement('article');a.className='card';a.style.cursor='pointer';
  a.innerHTML='<div class="bola" style="background:'+s[1]+'"></div><h3>'+s[0]+'</h3><p class="mut">'+s[2]+'</p>';a.onclick=function(){detalhe(s)};g.appendChild(a)})}
function detalhe(s){var d=document.getElementById('detalhe');d.hidden=false;d.innerHTML='<h3>'+s[0]+' ('+(s[3]==='sorbet'?'sorbet':'cremoso')+')</h3><p>'+s[2]+' A partir de R$ '+s[4].toFixed(2).replace('.',',')+' a bola.</p>';d.scrollIntoView({behavior:'smooth',block:'nearest'})}
function sortear(){var a=SABORES.slice().sort(function(){return Math.random()-.5});document.getElementById('sugestao').textContent=a[0][0]+' + '+a[1][0]+' 🍨'}
function enviar(){var n=document.getElementById('nome').value.trim();document.getElementById('ok').textContent=n?'Obrigado, '+n+'! Mensagem de demonstração (não foi enviada).':'Digite seu nome.'}
(function(){var h=new Date().getHours(),aberto=h>=11&&h<22,s=document.getElementById('status');s.textContent=aberto?'Aberto agora · fecha às 22h':'Fechado agora · abre às 11h';if(!aberto)s.className='badge off'})();
lista();
