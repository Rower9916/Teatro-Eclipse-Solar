/* Eclipse Solar · funciones compartidas por el sitio y la herramienta de administración */
var S=null;
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function dobj(iso){return iso?new Date(iso+'T12:00:00'):null}
function fdate(iso){var d=dobj(iso);return d&&!isNaN(d)?d.toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'}):''}
function todayIso(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function money(n){return Number(n)===0?'Gratis':'$'+Number(n).toFixed(2)}
function uid(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function norm(c){return String(c||'').trim().toUpperCase().replace(/\s+/g,'')}
function waUrl(msg,num){return 'https://wa.me/'+(num===undefined?S.site.whatsapp:num)+(msg?'?text='+encodeURIComponent(msg):'')}
function sold(ev){return S.entradas.filter(function(t){return t.eventoId===ev.id&&!t.anulada}).reduce(function(a,t){return a+(+t.cantidad||0)},0)}
function left(ev){return (ev.cupos===''||ev.cupos==null)?null:Math.max(0,+ev.cupos-sold(ev))}
function evById(id){return S.eventos.find(function(e){return e.id===id})}
function pubEvents(){return S.eventos.filter(function(e){return e.estado!=='borrador'})}
function upcoming(){var t=todayIso();return pubEvents().filter(function(e){return !e.fecha||e.fecha>=t}).sort(function(a,b){return (a.fecha||'9').localeCompare(b.fecha||'9')})}
function past(){var t=todayIso();return pubEvents().filter(function(e){return e.fecha&&e.fecha<t}).sort(function(a,b){return b.fecha.localeCompare(a.fecha)})}
function years(){return new Date().getFullYear()-1983}
function toast(m){var t=$('.toast');if(t)t.remove();t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},4200)}
function copyText(t,okMsg){var done=function(){toast(okMsg||'Copiado')};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){toast('Selecciona y copia: '+t)})}else toast('Selecciona y copia: '+t)}
function baseUrl(){var u=(S.site.urlPublica||location.href.split('#')[0].split('?')[0]).replace(/#.*$/,'');if(!/\/$/.test(u)&&!/\.[a-z]+$/i.test(u.split('/').pop()))u+='/';return u}
function verifyUrl(code){return baseUrl()+'#verificar-'+code}
function abbrev(n){var p=String(n).trim().split(/\s+/);return p[0]+(p.length>1?' '+p[p.length-1].charAt(0).toUpperCase()+'.':'')}
function nextCode(prefix,list,year){var max=0,re=new RegExp('^'+prefix+'-'+year+'-(\\d+)$');list.forEach(function(x){var m=re.exec(x.codigo);if(m)max=Math.max(max,+m[1])});return function(){max++;return prefix+'-'+year+'-'+String(max).padStart(4,'0')}}
function findCode(c){c=norm(c);var ce=S.certificados.find(function(x){return norm(x.codigo)===c});if(ce)return {kind:'cert',item:ce};var t=S.entradas.find(function(x){return norm(x.codigo)===c||(x.ref&&norm(x.ref)===c)});if(t)return {kind:'ticket',item:t};return null}

/* ---------- emblema ---------- */
function emblem(){var r='',i,a,x1,y1,x2,y2,l;for(i=0;i<24;i++){a=i*Math.PI/12;l=i%2?44:52;x1=60+Math.cos(a)*40;y1=60+Math.sin(a)*40;x2=60+Math.cos(a)*l;y2=60+Math.sin(a)*l;r+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'"/>'}
return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g stroke="var(--gold)" stroke-width="3.5" stroke-linecap="round">'+r+'</g><circle cx="60" cy="60" r="34" fill="var(--gold)"/><circle cx="69" cy="54" r="32" fill="var(--emb-bg)"/></svg>'}

/* ---------- QR y lienzos ---------- */
function qrMatrix(text){if(!window.qrcode)return null;try{var q=window.qrcode(0,'M');q.addData(text);q.make();return {n:q.getModuleCount(),dark:function(r,c){return q.isDark(r,c)}}}catch(e){return null}}
function fontsReady(){try{return Promise.all(['400 24px Figtree','700 24px Figtree','400 24px "Alfa Slab One"'].map(function(f){return document.fonts.load(f)})).catch(function(){})}catch(e){return Promise.resolve()}}
function wrapText(ctx,text,maxW){var words=String(text).split(/\s+/),lines=[],line='',i,t;for(i=0;i<words.length;i++){t=line?line+' '+words[i]:words[i];if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=words[i]}else line=t}if(line)lines.push(line);return lines}
function spaced(ctx,px){if('letterSpacing' in ctx)ctx.letterSpacing=px+'px'}
function drawQR(ctx,text,x,y,size){var m=qrMatrix(text),r,c,cs;ctx.fillStyle='#fff';ctx.fillRect(x-14,y-14,size+28,size+28);if(!m)return;cs=size/m.n;ctx.fillStyle='#141414';for(r=0;r<m.n;r++)for(c=0;c<m.n;c++)if(m.dark(r,c))ctx.fillRect(x+c*cs,y+r*cs,Math.ceil(cs),Math.ceil(cs))}
function drawEmblem(ctx,cx,cy,R,bg){var i,a,l,k=R/60;ctx.strokeStyle='#C9A24A';ctx.lineWidth=3.5*k;ctx.lineCap='round';for(i=0;i<24;i++){a=i*Math.PI/12;l=i%2?44:52;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*40*k,cy+Math.sin(a)*40*k);ctx.lineTo(cx+Math.cos(a)*l*k,cy+Math.sin(a)*l*k);ctx.stroke()}ctx.fillStyle='#C9A24A';ctx.beginPath();ctx.arc(cx,cy,34*k,0,7);ctx.fill();ctx.fillStyle=bg;ctx.beginPath();ctx.arc(cx+9*k,cy-6*k,32*k,0,7);ctx.fill()}
var VERBOS={'Participación':'por su participación en','Aprobación':'por haber aprobado','Asistencia':'por su asistencia a','Reconocimiento':'en reconocimiento a su valioso aporte a'};
function certImage(c){return fontsReady().then(function(){
var W=1754,H=1240,cv=document.createElement('canvas'),x,sz,lines,y,i;cv.width=W;cv.height=H;x=cv.getContext('2d');
x.fillStyle='#FBFAF7';x.fillRect(0,0,W,H);
x.strokeStyle='#121212';x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.strokeStyle='#C9A24A';x.lineWidth=4;x.strokeRect(68,68,W-136,H-136);
drawEmblem(x,W/2,190,64,'#FBFAF7');
x.textAlign='center';x.fillStyle='#141414';x.font='58px "Alfa Slab One",Georgia,serif';x.fillText('ECLIPSE SOLAR',W/2,326);
x.font='600 22px Figtree,Arial,sans-serif';spaced(x,5);x.fillText('TALLER DE ARTES ESCÉNICAS · QUITO, ECUADOR · DESDE 1983',W/2,366);spaced(x,0);
x.fillStyle='#7A1F33';x.font='700 34px Figtree,Arial,sans-serif';spaced(x,6);x.fillText('CERTIFICADO DE '+String(c.tipo).toUpperCase(),W/2,466);spaced(x,0);
x.fillStyle='#5E5B58';x.font='italic 400 30px Figtree,Arial,sans-serif';x.fillText('Se otorga a',W/2,534);
x.fillStyle='#141414';sz=96;do{x.font=sz+'px "Alfa Slab One",Georgia,serif';sz-=4}while(x.measureText(c.nombre).width>W-380&&sz>36);x.fillText(c.nombre,W/2,646);
x.strokeStyle='#C9A24A';x.lineWidth=3;x.beginPath();x.moveTo(W/2-420,676);x.lineTo(W/2+420,676);x.stroke();
x.fillStyle='#141414';x.font='400 32px Figtree,Arial,sans-serif';
var txt=(VERBOS[c.tipo]||'por su participación en')+' «'+c.actividad+'»'+(c.horas?', con una duración de '+c.horas+' horas':'')+', organizado por el Taller de Artes Escénicas Eclipse Solar.';
lines=wrapText(x,txt,W-420);y=752;for(i=0;i<lines.length;i++){x.fillText(lines[i],W/2,y);y+=48}
x.fillStyle='#5E5B58';x.font='400 28px Figtree,Arial,sans-serif';x.fillText('Quito, '+fdate(c.fecha),W/2,y+30);
x.strokeStyle='#141414';x.lineWidth=2;x.beginPath();x.moveTo(260,1030);x.lineTo(660,1030);x.stroke();
x.fillStyle='#141414';x.font='700 28px Figtree,Arial,sans-serif';x.fillText(S.site.director,460,1068);
x.fillStyle='#5E5B58';x.font='400 21px Figtree,Arial,sans-serif';lines=wrapText(x,S.site.firmanteCargo,420);for(i=0;i<lines.length;i++)x.fillText(lines[i],460,1098+i*26);
x.fillStyle='#5E5B58';x.font='600 20px Figtree,Arial,sans-serif';spaced(x,3);x.fillText('CÓDIGO DE VERIFICACIÓN',1000,1000);spaced(x,0);
x.fillStyle='#141414';x.font='700 38px Figtree,Arial,sans-serif';x.fillText(c.codigo,1000,1048);
x.fillStyle='#5E5B58';x.font='400 20px Figtree,Arial,sans-serif';lines=wrapText(x,'Escanea el QR o ingresa el código en el sitio de Eclipse Solar para comprobar que este certificado es auténtico.',460);for(i=0;i<lines.length;i++)x.fillText(lines[i],1000,1086+i*26);
drawQR(x,verifyUrl(c.codigo),1446,926,180);
return cv})}
function ticketImage(t){return fontsReady().then(function(){
var W=1200,H=500,cv=document.createElement('canvas'),x,lines,i,y,ev=t.evento||{};cv.width=W;cv.height=H;x=cv.getContext('2d');
x.fillStyle='#FBFAF7';x.fillRect(0,0,W,H);x.fillStyle='#121212';x.fillRect(0,0,780,H);
drawEmblem(x,100,96,44,'#121212');x.textAlign='left';x.fillStyle='#F6F4F0';x.font='34px "Alfa Slab One",Georgia,serif';x.fillText('ECLIPSE SOLAR',166,108);
x.fillStyle='#C9A24A';x.font='600 18px Figtree,Arial,sans-serif';spaced(x,4);x.fillText('ENTRADA',60,176);spaced(x,0);
x.fillStyle='#F6F4F0';x.font='46px "Alfa Slab One",Georgia,serif';lines=wrapText(x,ev.titulo||'Función',660).slice(0,3);y=236;for(i=0;i<lines.length;i++){x.fillText(lines[i],60,y);y+=54}
x.fillStyle='#C9A24A';x.font='600 26px Figtree,Arial,sans-serif';y=Math.max(y+14,372);
var l1=[ev.fecha?fdate(ev.fecha):'',ev.hora||''].filter(Boolean).join(' · ');if(l1){x.fillText(l1,60,y);y+=36}if(ev.lugar){x.fillStyle='#B5B1AA';x.font='400 24px Figtree,Arial,sans-serif';x.fillText(ev.lugar,60,y)}
x.strokeStyle='#B5B1AA';x.setLineDash([10,10]);x.lineWidth=3;x.beginPath();x.moveTo(780,20);x.lineTo(780,H-20);x.stroke();x.setLineDash([]);
drawQR(x,verifyUrl(t.codigo),900,70,200);
x.textAlign='center';x.fillStyle='#141414';x.font='700 26px Figtree,Arial,sans-serif';x.fillText(t.codigo,1000,348);
x.fillStyle='#5E5B58';x.font='400 22px Figtree,Arial,sans-serif';x.fillText('Admite '+t.cantidad+(+t.cantidad===1?' persona':' personas'),1000,386);x.fillText(t.titular,1000,418);
return cv})}
function canvasBlob(cv){return new Promise(function(r){cv.toBlob(r,'image/png')})}
function saveCanvas(cv,name){canvasBlob(cv).then(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000)})}

/* ---------- modal ---------- */
function openModal(html,wide){var m=$('#modal');if(!m)return null;m.innerHTML='<div class="ov" data-act="ovclose"><div class="mod'+(wide?' wide':'')+'" role="dialog" aria-modal="true"><button class="x" data-act="close" aria-label="Cerrar">✕</button>'+html+'</div></div>';return m.firstChild}
function closeModal(){var m=$('#modal');if(m)m.innerHTML=''}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
