"use strict";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const base = 'M100 16C130 5 151 34 150 61C149 83 163 98 132 112C106 125 95 111 72 117C46 117 39 90 49 68C57 46 68 26 100 16Z';
const founders = {
  brittany: {name:'Brittany',icon:'☁',color:'#dc93bb',theme:'#4b2b44',role:'Arte e imaginación',quote:'Un garabato puede convertirse en un universo.',description:'Expresiva, curiosa y siempre dibujando. Su rincón empieza con una libreta, una nube y un montón de ideas que todavía no tienen nombre.',path:'M100 16C128 -1 164 37 145 62C174 93 124 128 100 114C67 135 29 99 50 71C28 40 71 0 100 16Z',portrait:'27% 83%',size:'330%',work:'Sus creaciones aparecerán aquí conforme estén listas para compartir.'},
  maicol: {name:'Maicol',icon:'✦',color:'#edbd6c',theme:'#503a31',role:'Diseño de juegos',quote:'Las reglas existen. A veces.',description:'Le gusta jugar con las reglas, imaginar situaciones y encontrar diversión en lo inesperado. De su rincón nació Puro Cuento.',path:'M100 16C130 16 154 40 154 70S130 124 100 124S46 100 46 70S62 29 73 23',portrait:'39% 59%',size:'340%',work:'Puro Cuento'},
  dustin: {name:'Dustin',icon:'♪',color:'#9acadd',theme:'#29394d',role:'Música y creación',quote:'La música abre mundos que todavía no conocemos.',description:'Tranquilo, creativo y con ganas de explorar nuevas formas de expresión. En su rincón las melodías pueden convertirse en ideas, ambientes y mundos.',path:'M100 16H126V27H143V44H154V88H143V105H126V124H74V112H57V94H46V46H57V29H74V16Z',portrait:'56% 59%',size:'335%',work:'Su espacio musical seguirá creciendo con los proyectos del estudio.'},
  ramon: {name:'Ramón',icon:'◈',color:'#a9c7a2',theme:'#35493e',role:'Programación y dirección creativa',quote:'Hay mundos que se quedan contigo.',description:'Entre código, paisajes enormes y momentos nostálgicos, le gusta imaginar experiencias que puedan sentirse tan intensas como jugarse.',path:'M100 16C132 12 153 38 151 66C149 101 132 120 100 121C66 121 42 101 47 68C51 36 67 20 100 16Z',portrait:'77% 73%',size:'315%',work:'Aquí irá creciendo su colección de experimentos y juegos.'}
};
const projects = {
  'puro-cuento':{name:'Puro Cuento',by:'by Maicol',icon:'?!',summary:'¿Qué tan buena es tu excusa?',description:'Un juego social de excusas, situaciones inesperadas e interrogatorios. Improvisa, inventa historias y trata de convencer a tus amigos.',state:'En preparación para su lanzamiento',details:[['Género','Juego social de fiesta'],['Enfoque','Creatividad, conversación y humor'],['Plataforma','Android · en desarrollo'],['Universo','Madón, por Maicol']]},
  'paper-runner':{name:'Paper Runner',icon:'◇',summary:'Corre por mundos de papel.',description:'Una aventura de reflejos con un universo inspirado en el origami y la cartulina.',state:'Proyecto en desarrollo'},
  'pliegues':{name:'Pliegues',icon:'⌑',summary:'Pequeños pliegues, grandes historias.',description:'Un proyecto de exploración y puzles con una dirección artística de papercraft.',state:'Proyecto en desarrollo'},
  'planeta-sucio':{name:'Planeta Sucio',icon:'✳',summary:'Pequeños mundos, nuevas oportunidades.',description:'Un robot jardinero y planetas que esperan volver a llenarse de vida.',state:'Proyecto en desarrollo'},
  'change':{name:'Change',icon:'↻',summary:'Un experimento del estudio.',description:'Todavía no hemos presentado los detalles de este proyecto.',state:'Proyecto en desarrollo'}
};
const routes = new Set(['casa','juegos','nosotros','noticias','soporte','politicas','ayuda',...Object.keys(founders),...Object.keys(projects)]);
const panel=$('#panel'), body=$('#panelBody'), portal=$('#portal'), intro=$('#intro'), motionBtn=$('#motion');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduce.matches, modalOpener=null, route='casa', timer, portalTimer, introTimer, catClicks=0;
function symbol(path=base,color='#E88B45',cls='creator-symbol'){
  return '<svg class="'+cls+'" viewBox="25 0 150 140" aria-hidden="true"><circle cx="100" cy="70" r="36" fill="none" stroke="#DDD4C3" stroke-width="9"/><path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function wrap(title,content,eyebrow='Madón / La casa'){
  return '<section class="panel-wrap"><p class="eyebrow">'+eyebrow+'</p><h1 id="panelTitle" tabindex="-1">'+title+'</h1>'+content+'</section>';
}
function card(key,p){
  return '<a class="game-card '+(key==='puro-cuento'?'featured':'')+'" href="#'+key+'"><span class="game-icon" aria-hidden="true">'+p.icon+'</span><strong>'+p.name+'</strong><small>'+p.summary+'</small></a>';
}
function founderCard(key,f){
  return '<a class="founder-card" style="--accent:'+f.color+'" href="#'+key+'"><span class="founder-icon" aria-hidden="true">'+f.icon+'</span><strong>'+f.name+'</strong><small>'+f.role+'</small></a>';
}
function content(key){
  if(founders[key]){
    const f=founders[key];
    return '<section style="--accent:'+f.color+';--theme:'+f.theme+'"><div class="creator-hero"><div class="creator-copy">'+symbol(f.path,f.color)+'<p class="eyebrow">'+f.role+'</p><h1 id="panelTitle" tabindex="-1">'+f.name+'</h1><p>«'+f.quote+'»</p></div><div class="creator-art" style="--portrait-position:'+f.portrait+';--portrait-size:'+f.size+'" aria-hidden="true"></div></div><div class="creator-body"><p>'+f.description+'</p><h2>Su rincón creativo</h2>'+(key==='maicol'?card('puro-cuento',projects['puro-cuento']):'<p>'+f.work+'</p>')+'<a class="link-button secondary" href="#nosotros">← Los cuatro creadores</a></div></section>';
  }
  if(projects[key]){
    const p=projects[key];
    return wrap('<span class="game-title">'+p.name+'</span>','<p>'+p.summary+'</p><p>'+p.description+'</p>'+(p.details?'<div class="game-details">'+p.details.map(([k,v])=>'<div><strong>'+k+'</strong><span>'+v+'</span></div>').join('')+'</div>':'')+'<div class="notice">'+p.state+'. Todavía no hay un enlace de descarga oficial publicado en esta página.</div><a class="link-button secondary" href="#juegos">← Juegos</a>'+(key==='puro-cuento'?'<a class="link-button secondary" href="#maicol">Visitar a Maicol</a><a class="link-button secondary" href="#politicas">Políticas</a>':''),'Madón / '+(p.by||'Videojuegos'));
  }
  switch(key){
    case 'juegos':return wrap('Nuestros juegos','<p>Enciende la tele y elige un mundo.</p><div class="game-grid">'+Object.entries(projects).map(([k,v])=>card(k,v)).join('')+'</div>','Madón / La televisión');
    case 'nosotros':return wrap('Cuatro formas de crear.','<p>Somos Brittany, Maicol, Dustin y Ramón. Cuatro perspectivas, un mismo hogar. Cada quien deja su propia huella en Madón.</p><div class="founder-grid">'+Object.entries(founders).map(([k,v])=>founderCard(k,v)).join('')+'</div>','Madón / Nosotros');
    case 'noticias':return wrap('El tablón','<p>La casa está abierta. Aquí iremos dejando noticias del estudio, novedades de los juegos y pequeños avances de nuestros mundos.</p><div class="notice"><strong>Estamos construyendo Madón.</strong> Puro Cuento se encuentra en preparación para publicación; iremos anunciando las novedades confirmadas aquí.</div>','Madón / Noticias');
    case 'soporte':return wrap('¿Nos escribes?','<p>Si encontraste un error, tienes una pregunta acerca de nuestros juegos o quieres comunicarte con el equipo, escríbenos. Indica el juego, la versión y el problema; evita enviar contraseñas o información sensible.</p><a class="link-button" href="mailto:donmadon.py@gmail.com">Enviar correo ↗</a><p style="margin-top:14px"><a href="mailto:donmadon.py@gmail.com">donmadon.py@gmail.com</a></p>','Madón / Soporte');
    case 'politicas':return wrap('La biblioteca','<p>Este espacio reúne la información de privacidad, condiciones de uso y soporte de los juegos de Madón.</p><div class="notice">Las políticas definitivas de Puro Cuento aún están en preparación. Se publicarán cuando se confirme la información legal y técnica del juego. No presentamos borradores como documentos vigentes.</div><p>Para consultas de privacidad o solicitudes sobre datos, puedes contactar a <a href="mailto:donmadon.py@gmail.com">donmadon.py@gmail.com</a>.</p><a class="link-button secondary" href="#soporte">Soporte</a>','Madón / Políticas');
    case 'ayuda':return wrap('Explora a tu ritmo','<p>Toca a cualquiera de los cuatro creadores para visitar su rincón. La televisión, el tablón y los carteles también son interactivos.</p><ul class="text-list"><li>En un teléfono, desliza horizontalmente la escena.</li><li>Usa Tab y Enter para navegar con el teclado.</li><li>Esc cierra el panel y regresa a casa.</li><li>El botón de pausa detiene las animaciones ambientales.</li></ul><p>También puedes ir directamente a cada sección usando los accesos debajo de la habitación.</p>','Madón / Cómo explorar');
    default:return '';
  }
}
function readRoute(){
  try{const k=decodeURIComponent(location.hash.slice(1)).toLowerCase();return routes.has(k)?k:'casa';}catch{return 'casa';}
}
function openPanel(key){
  body.innerHTML=content(key);
  panel.scrollTop=0;
  if(!panel.open){modalOpener=document.activeElement;panel.showModal();}
  const heading=$('#panelTitle',panel);if(heading)heading.focus({preventScroll:true});
}
function closePanel(){
  if(panel.open)panel.close();
  if(modalOpener instanceof HTMLElement&&document.contains(modalOpener))modalOpener.focus({preventScroll:true});
  modalOpener=null;
}
function transition(key,origin){
  clearTimeout(portalTimer);
  const f=founders[key];portal.style.setProperty('--portal',f.color);
  if(origin){const r=origin.getBoundingClientRect();portal.style.setProperty('--px',((r.x+r.width/2)/innerWidth*100)+'%');portal.style.setProperty('--py',((r.y+r.height/2)/innerHeight*100)+'%');}else{portal.style.setProperty('--px','50%');portal.style.setProperty('--py','50%');}
  portal.hidden=false;portal.classList.remove('out');void portal.offsetWidth;
  portalTimer=setTimeout(()=>{if(route===key)openPanel(key);portal.classList.add('out');portalTimer=setTimeout(()=>{portal.hidden=true;portal.classList.remove('out');},460);},630);
}
function renderRoute(animate=false,origin=null){
  const key=readRoute();route=key;
  $$('.dock a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(key==='casa'){clearTimeout(portalTimer);portal.hidden=true;portal.classList.remove('out');closePanel();return;}
  if(animate&&founders[key]&&!paused&&!reduce.matches&&!panel.open)transition(key,origin);
  else{clearTimeout(portalTimer);portal.hidden=true;portal.classList.remove('out');openPanel(key);}
}
function goHome(){if(readRoute()==='casa')closePanel();else location.hash='casa';}
$('#closePanel').addEventListener('click',goHome);
panel.addEventListener('cancel',e=>{e.preventDefault();goHome();});
panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)goHome();}});
let lastOrigin=null;
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(link&&link.hash!=='#navegacion'){lastOrigin=link;}});
window.addEventListener('hashchange',()=>{const origin=lastOrigin;lastOrigin=null;renderRoute(true,origin);});
$('#help').addEventListener('click',()=>{location.hash='ayuda';});
function setMotion(value){paused=value;document.body.classList.toggle('paused',paused);motionBtn.setAttribute('aria-pressed',String(paused));motionBtn.setAttribute('aria-label',paused?'Reanudar animaciones':'Pausar animaciones');motionBtn.title=paused?'Reanudar animaciones':'Pausar animaciones';motionBtn.firstElementChild.textContent=paused?'▶':'Ⅱ';}
setMotion(paused);motionBtn.addEventListener('click',()=>setMotion(!paused));reduce.addEventListener?.('change',e=>setMotion(e.matches));
const dust=$('#dust');for(let i=0;i<24;i++){const d=document.createElement('i');d.style.cssText='--x:'+((i*13.7)%48+2)+'%;--y:'+((i*17.3)%78+10)+'%;--size:'+(i%3+1)+'px;--dur:'+(5+i%6)+'s;--delay:-'+(i*.57)+'s';dust.append(d);}
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('visible'),2800);}
$('#cat').addEventListener('click',()=>{toast(['Zzz… No lo despiertes.','Mrrr…','El jefe del estudio sigue durmiendo.'][catClicks++%3]);});
function finishIntro(){clearTimeout(introTimer);intro.classList.add('out');intro.inert=true;$$('.topbar,.world,footer,.skip-link').forEach(el=>el.inert=false);setTimeout(()=>{intro.hidden=true;intro.classList.remove('out');if(document.activeElement===document.body)$('.brand').focus({preventScroll:true});},560);try{sessionStorage.setItem('madon-intro','1');}catch{}}
$('#skipIntro').addEventListener('click',finishIntro);
let already=true;try{already=sessionStorage.getItem('madon-intro')==='1';}catch{}
if(!already&&!reduce.matches&&readRoute()==='casa'){intro.hidden=false;$$('.topbar,.world,footer,.skip-link').forEach(el=>el.inert=true);$('#skipIntro').focus({preventScroll:true});introTimer=setTimeout(finishIntro,3450);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!intro.hidden)finishIntro();});}
const scroller=$('#scroller'),sceneHint=$('#sceneHint'),viewToggle=$('#viewToggle');
function updateHint(){sceneHint.textContent=scroller.classList.contains('overview')?'Vista de toda la casa':scroller.scrollWidth>scroller.clientWidth+5?'Desliza ↔ para explorar':'Explora los objetos y a los creadores';}
function centerScene(){if(scroller.scrollWidth>scroller.clientWidth)scroller.scrollLeft=(scroller.scrollWidth-scroller.clientWidth)*.48;}
viewToggle.addEventListener('click',()=>{const overview=scroller.classList.toggle('overview');viewToggle.textContent=overview?'Acercar':'Ver todo';viewToggle.setAttribute('aria-pressed',String(overview));if(!overview)centerScene();updateHint();});
window.addEventListener('resize',updateHint);centerScene();updateHint();
renderRoute(false);
