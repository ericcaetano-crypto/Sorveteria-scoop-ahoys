var SABORES = [['Morango','#ff6f91','Cremoso, com pedaços de fruta.','cremoso',8],['Chocolate','#7b4a32','Cacau intenso e raspas crocantes.','cremoso',9],['Baunilha','#f6dd9a','O clássico que combina com tudo.','cremoso',7],['Pistache','#9ccc65','Suave, com pistache torrado.','cremoso',11],['Limão','#d4e157','Sorbet refrescante.','sorbet',7],['Flocos','#cfd8dc','Creme com flocos de chocolate.','cremoso',8],['Maracujá','#ffc83d','Sorbet azedinho e tropical.','sorbet',7],['Coco','#f4efe6','Leve, com coco ralado.','cremoso',8]];

var TAM={'Casquinha':0,'Copo':1,'Pote 500 ml':6},tam='Casquinha',cart={},tipo='entrega',reais=function(v){return 'R$ '+v.toFixed(2).replace('.',',')};
try{cart=JSON.parse(localStorage.getItem('sa_cart')||'{}')}catch(e){}
function tamanhos(){var t=document.getElementById('tam');t.innerHTML='';Object.keys(TAM).forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k+(TAM[k]?' (+'+reais(TAM[k])+')':'');b.className=tam===k?'on':'sec';b.onclick=function(){tam=k;tamanhos()};t.appendChild(b)})}
function lista(){var g=document.getElementById('lista');SABORES.forEach(function(s){var a=document.createElement('article');a.className='card';a.innerHTML='<div class="bola" style="background:'+s[1]+'"></div><h3>'+s[0]+'</h3><p class="mut">'+s[2]+'</p><p><b>'+reais(s[4])+'</b></p>';var b=document.createElement('button');b.type='button';b.textContent='Adicionar';b.onclick=function(){add(s)};a.appendChild(b);g.appendChild(a)})}
function add(s){var k=s[0]+' ('+tam+')';if(!cart[k])cart[k]={p:s[4]+TAM[tam],q:0};cart[k].q++;mostrar()}
function mudar(k,d){cart[k].q+=d;if(cart[k].q<=0)delete cart[k];mostrar()}
function modo(m){tipo=m;mostrar()}
function mostrar(){var ul=document.getElementById('itens'),sub=0,n=0;ul.innerHTML='';
 Object.keys(cart).forEach(function(k){var i=cart[k];sub+=i.p*i.q;n+=i.q;var li=document.createElement('li');li.style.margin='6px 0';li.textContent=i.q+'x '+k+' - '+reais(i.p*i.q)+' ';
  [['−',-1],['+',1]].forEach(function(x){var b=document.createElement('button');b.type='button';b.className='sec';b.style.padding='2px 12px';b.textContent=x[0];b.onclick=function(){mudar(k,x[1])};li.appendChild(b);li.appendChild(document.createTextNode(' '))});ul.appendChild(li)});
 if(!n)ul.innerHTML='<li class="mut">Carrinho vazio.</li>';
 if(document.getElementById('cobertura').checked)sub+=2*n;
 var d=document.getElementById('cupom').value.trim().toUpperCase()==='SCOOP10'?sub*.1:0,e=n&&tipo==='entrega'?5:0,t=sub-d+e;
 document.getElementById('sub').textContent=reais(sub);document.getElementById('desc').textContent='- '+reais(d);document.getElementById('ent').textContent=reais(e);document.getElementById('total').textContent=reais(t);
 document.getElementById('bEntrega').className=tipo==='entrega'?'on':'sec';document.getElementById('bRet').className=tipo==='retirada'?'on':'sec';
 document.getElementById('lEnd').hidden=tipo!=='entrega';document.getElementById('finalizar').disabled=!n;
 try{localStorage.setItem('sa_cart',JSON.stringify(cart))}catch(e){}}
function finalizar(){var nome=document.getElementById('nome').value.trim(),end=document.getElementById('end').value.trim(),av=document.getElementById('aviso');
 if(!nome||(tipo==='entrega'&&!end)){av.textContent='Preencha nome'+(tipo==='entrega'?' e endereço':'')+'.';return}
 var num=Math.floor(1000+Math.random()*9000),tot=document.getElementById('total').textContent;cart={};mostrar();
 av.textContent='Pedido #'+num+' registrado ('+tot+'). Previsão: 30 a 40 min. Demonstração: nada foi cobrado ou enviado.'}
tamanhos();lista();mostrar();
