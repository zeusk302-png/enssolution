(()=>{
 const d=document,nav=d.querySelector('#contents'),toggle=d.querySelector('.menu-toggle'),veil=d.querySelector('.shade'),content=d.querySelector('main');
 const links=[...nav.querySelectorAll('[href^="#"]')],dest=links.map(l=>d.querySelector(l.hash));
 const narrow=matchMedia('(max-width:960px)');
 const open=()=>toggle.getAttribute('aria-expanded')==='true';
 function drawer(show,restore=false){
  d.body.classList.toggle('nav-open',show);
  toggle.setAttribute('aria-expanded',String(show));
  toggle.setAttribute('aria-label',show?'강의 메뉴 닫기':'강의 메뉴 열기');
  content.inert=show;
  veil.hidden=!show;
  if(show)(nav.querySelector('[aria-current]')||links[0]).focus({preventScroll:true});
  else if(restore)toggle.focus({preventScroll:true});
 }
 toggle.addEventListener('click',()=>drawer(!open()));
 veil.addEventListener('click',()=>drawer(false,true));
 narrow.addEventListener('change',()=>drawer(false));
 d.addEventListener('keydown',e=>{
  if(!open())return;
  if(e.key==='Escape')drawer(false,true);
  if(e.key==='Tab'){
   const last=nav.querySelector('a:last-of-type[download]');
   if(e.shiftKey&&d.activeElement===toggle){e.preventDefault();last.focus()}
   if(!e.shiftKey&&d.activeElement===last){e.preventDefault();toggle.focus()}
  }
 });
 d.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(!link)return;
  if(open())drawer(false);
  if(!link.getAttribute('href')?.startsWith('#'))return;
  const target=d.getElementById(link.hash.slice(1));
  if(target){target.tabIndex=-1;target.focus({preventScroll:true})}
 });
 let pending=false,now=null;
 function update(){
  pending=false;
  const y=d.querySelector('.masthead').offsetHeight+Math.min(innerHeight*.18,112);
  let index=0;
  for(let i=1;i<dest.length;i++)if(dest[i].getBoundingClientRect().top<=y)index=i;
  if(index===now)return;
  now=index;
  links.forEach((l,i)=>i===index?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
 ['scroll','resize','hashchange','load','pageshow'].forEach(n=>addEventListener(n,queue,{passive:true}));
 d.documentElement.classList.remove('no-js');
 update();
})();
