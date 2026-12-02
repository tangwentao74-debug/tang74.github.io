(function(){
  var tl=document.querySelector('.tl');if(!tl)return;
  var st=[].slice.call(tl.querySelectorAll('.st'));if(!st.length)return;
  var nums={};
  [].slice.call(document.querySelectorAll('.no2')).forEach(function(n){
    var k=parseInt((n.textContent||'').trim(),10);
    var s=n.closest('section');if(k&&s&&!nums[k])nums[k]=s;
  });
  var starts=[];
  for(var i=0;i<st.length;i++){if(!nums[i+1])return;starts.push(nums[i+1]);}
  var endEl=document.querySelector('a.big[href="work.html"]');endEl=endEl?endEl.parentNode:document.getElementById('contact');
  var names=st.map(function(s){return ((s.querySelector('.t')||{}).textContent||'').split(' · ')[0]});
  var nav=document.createElement('nav');nav.className='vrail';nav.setAttribute('aria-label','Case study stages');
  document.body.appendChild(nav);
  var X=10,n=st.length,fil,dotsG=[],links=[];
  function wob(i){return Math.sin(i*1.7)*.9+Math.sin(i*.63+1.2)*.8+Math.sin(i*3.1)*.25}
  function circ(cx,cy,r,seed){
    var N=40,d='';
    for(var k=0;k<=N;k++){
      var a=-1.75+k*(Math.PI*2*1.045/N),rr=r*(1+.07*Math.sin(k*1.9+seed)+.03*Math.sin(k*4.3+seed*2));
      d+=(k?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)*(1+.04*Math.sin(seed))).toFixed(1);
    }
    return d;
  }
  function build(){
    var H=nav.clientHeight||500,d='M'+X+' 0V'+H;
    var padY=16,g='',a='';
    for(var i=0;i<n;i++){
      var y=padY+(n>1?i/(n-1):0)*(H-padY*2);
      g+='<g data-i="'+i+'"><circle class="vr-ring" cx="'+X+'" cy="'+y+'" r="12"/><circle class="vr-dot" cx="'+X+'" cy="'+y+'" r="6"/></g>';
      a+='<a href="#" data-i="'+i+'" style="top:'+y+'px" aria-label="'+names[i]+'"><span>'+names[i].replace(' ','<br>')+'</span></a>';
    }
    nav.innerHTML='<svg aria-hidden="true"><path class="vr-trk" pathLength="1" d="'+d+'"/><path class="vr-fil" pathLength="1" d="'+d+'"/>'+g+'</svg>'+a;
    fil=nav.querySelector('.vr-fil');dotsG=[].slice.call(nav.querySelectorAll('svg g'));links=[].slice.call(nav.querySelectorAll('a'));
    nav.__y=null;update();
  }
  function top(el){return el.getBoundingClientRect().top+window.scrollY}
  function update(){
    if(!fil)return;
    var vh=window.innerHeight,y=window.scrollY+vh*.45;
    var show=tl.getBoundingClientRect().bottom<vh*.3&&y<(endEl?top(endEl):1e9);
    nav.classList.toggle('on',show);
    var tops=starts.map(top);tops.push(endEl?top(endEl):document.body.scrollHeight);
    var idx=0;for(var i=0;i<starts.length;i++){if(y>=tops[i])idx=i;}
    var p=y<tops[0]?0:(idx+Math.min(1,(y-tops[idx])/Math.max(1,tops[idx+1]-tops[idx])))/(starts.length-1);
    p=Math.min(1,Math.max(0,p));
    fil.style.strokeDashoffset=1-p;
    dotsG.forEach(function(g,i){var on=y>=tops[0];g.classList.toggle('act',on&&i===idx);g.classList.toggle('done',on&&i<idx)});
    links.forEach(function(a,i){var on=y>=tops[0];a.classList.toggle('act',on&&i===idx);a.classList.toggle('done',on&&i<idx)});
  }
  nav.addEventListener('click',function(ev){
    var a=ev.target.closest('a');if(!a)return;ev.preventDefault();
    window.scrollTo({top:top(starts[+a.getAttribute('data-i')])-40,behavior:'smooth'});
  });
  var tick=false;
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;update()})}},{passive:true});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,120)});
  build();
})();
