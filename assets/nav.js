/* Touch / mobile menu: tap the pill to open, tap ✕, backdrop, a link or Esc to close.
   On hover-capable desktops (>=768px) the original hover behaviour is untouched. */
(function(){
  var mn=document.querySelector('.mn'); if(!mn) return;
  var mq=window.matchMedia('(hover:hover) and (min-width:768px)');
  var mb=mn.querySelector('.mb'), in2=mn.querySelector('.in2');
  var bd=document.createElement('div'); bd.className='mnbd'; document.body.appendChild(bd);
  var x=document.createElement('button'); x.type='button'; x.className='mnx'; x.setAttribute('aria-label','Close menu'); x.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="#14233A" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  if(in2) in2.appendChild(x);
  mn.setAttribute('role','navigation'); mn.setAttribute('aria-label','Main menu');
  if(mb){mb.setAttribute('role','button'); mb.setAttribute('aria-haspopup','true'); mb.setAttribute('aria-expanded','false'); mb.setAttribute('aria-label','Open menu');}
  function set(o){
    if(o&&mq.matches) return;
    mn.classList.toggle('open',o); document.documentElement.classList.toggle('mn-lock',o);
    if(mb) mb.setAttribute('aria-expanded',o?'true':'false');
  }
  mn.addEventListener('click',function(e){
    if(mq.matches) return;
    if(e.target.closest('.mnx')){set(false);return}
    if(e.target.closest('a')){set(false);return}
    if(!mn.classList.contains('open')) set(true);
  });
  bd.addEventListener('click',function(){set(false)});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape') set(false);
    if((e.key==='Enter'||e.key===' ')&&document.activeElement===mn&&!mq.matches){e.preventDefault();set(true)}
  });
  var fn=function(){ if(mq.matches) set(false) };
  (mq.addEventListener?mq.addEventListener('change',fn):mq.addListener(fn));
  window.addEventListener('pageshow',function(){set(false)});
})();

/* Vercel Web Analytics: page views for every page. Skipped on the GitHub Pages copy and locally. */
(function(){
  if(!/(^|\.)twentao\.com$|\.vercel\.app$/.test(location.hostname)) return;
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
  var s=document.createElement('script'); s.defer=true; s.src='/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
