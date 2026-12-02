(function(){
  var tl=document.querySelector('.tl');if(!tl)return;
  var st=[].slice.call(tl.querySelectorAll('.st'));if(!st.length)return;
  // find where each numbered section starts
  var nums={};
  [].slice.call(document.querySelectorAll('.no2')).forEach(function(n){
    var k=parseInt((n.textContent||'').trim(),10);
    var s=n.closest('section');if(k&&s&&!nums[k])nums[k]=s;
  });
  var starts=[];
  for(var i=0;i<st.length;i++){if(!nums[i+1])return;starts.push(nums[i+1]);}
  var endEl=document.querySelector('a.big[href="work.html"]');endEl=endEl?endEl.parentNode:document.getElementById('contact');
  var nav=document.createElement('nav');nav.className='vrail';nav.setAttribute('aria-label','Case study stages');
  var h='<div class="ln"></div><div class="fl"></div>';
  st.forEach(function(s,i){
    var t=(s.querySelector('.t')||{}).textContent||'';
    var pct=st.length>1?i/(st.length-1)*100:0;
    t=t.split(' · ')[0];
    h+='<a href="#" data-i="'+i+'" style="top:'+pct+'%" aria-label="'+t+'"><i></i><span>'+t+'</span></a>';
  });
  nav.innerHTML=h;document.body.appendChild(nav);
  var dots=[].slice.call(nav.querySelectorAll('a')),fl=nav.querySelector('.fl');
  function top(el){return el.getBoundingClientRect().top+window.scrollY}
  function update(){
    var vh=window.innerHeight,y=window.scrollY+vh*.45;
    var tlB=tl.getBoundingClientRect().bottom;
    var s0=top(starts[0]),e=endEl?top(endEl):document.body.scrollHeight;
    var show=tlB<vh*.3&&y<e;
    nav.classList.toggle('on',show);
    var tops=starts.map(top);tops.push(e);
    var idx=0;for(var i=0;i<starts.length;i++){if(y>=tops[i])idx=i;}
    var f=y<tops[0]?0:(idx+Math.min(1,(y-tops[idx])/Math.max(1,tops[idx+1]-tops[idx])))/starts.length;
    // the fill runs dot to dot: stage i starts at dot i
    var p=y<tops[0]?0:(idx+Math.min(1,(y-tops[idx])/Math.max(1,tops[idx+1]-tops[idx])))/(starts.length-1);
    fl.style.height=Math.min(100,Math.max(0,p*100))+'%';
    dots.forEach(function(d,i){d.classList.toggle('act',i===idx&&y>=tops[0]);d.classList.toggle('done',i<idx&&y>=tops[0])});
  }
  nav.addEventListener('click',function(ev){
    var a=ev.target.closest('a');if(!a)return;ev.preventDefault();
    var el=starts[+a.getAttribute('data-i')];window.scrollTo({top:top(el)-40,behavior:'smooth'});
  });
  var tick=false;
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;update()})}},{passive:true});
  window.addEventListener('resize',update);update();
})();
