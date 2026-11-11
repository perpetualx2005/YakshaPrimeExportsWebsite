(() => {
 const markets=window.EXPORT_MARKETS||[];
 const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const grid=document.querySelector('#market-grid');
 grid.innerHTML=markets.map(market=>`<li class="market-card" aria-label="${escape(market.name)}"><div class="market-flag"><img src="assets/flags/${market.code}.svg" alt="" aria-hidden="true" width="640" height="480"></div><div class="market-label"><span class="market-country-code">${escape(market.code.toUpperCase())}</span><h3>${escape(market.shortName||market.name)}</h3></div></li>`).join('');
 // One closed circuit: seven cards per lane, changing lanes outside the viewport.
 const motionPreference=matchMedia('(prefers-reduced-motion:reduce)');
 const marketCards=[...grid.children];
 let distance=0,lastTime=0,animationFrame=0,visible=false;
 const gap=18;
 let height=136,stride=298;
 function drawCountries(){
  const laneLength=7*stride,circuit=laneLength*2;
  marketCards.forEach((card,i)=>{
   const point=(i*stride+distance)%circuit,top=point<laneLength;
   const x=top?laneLength-point-stride:point-laneLength-stride;
   card.style.transform=`translate3d(${x}px,${top?0:height+gap}px,0)`;
   const lane=top?'top':'bottom';
   if(card.dataset.lane!==lane)card.dataset.lane=lane;
  });
 }
 function layoutCountries(){
  if(motionPreference.matches)return;
  const mobile=grid.clientWidth<600,width=mobile?262:280,nextStride=width+gap;
  distance=distance*nextStride/stride;stride=nextStride;height=mobile?128:136;
  grid.style.setProperty('--market-height',height+'px');
  marketCards.forEach(card=>{card.style.width=width+'px';card.style.height=height+'px'});
  drawCountries();
 }
 function animateCountries(time){
  if(lastTime)distance=(distance+Math.min(time-lastTime,50)*.032)%(14*stride);
  lastTime=time;drawCountries();animationFrame=requestAnimationFrame(animateCountries);
 }
 function syncAnimation(){
  const shouldRun=visible&&document.documentElement.dataset.motionPaused!=='true'&&!document.hidden&&!motionPreference.matches;
  if(shouldRun&&!animationFrame)animationFrame=requestAnimationFrame(animateCountries);
  if(!shouldRun&&animationFrame){cancelAnimationFrame(animationFrame);animationFrame=0;lastTime=0;}
 }
 function configureMotion(){
  grid.classList.toggle('market-circuit',!motionPreference.matches);
  if(motionPreference.matches)marketCards.forEach(card=>{card.style.width='';card.style.height='';card.style.transform=''});
  else layoutCountries();
  syncAnimation();
 }
 document.addEventListener('site-motion-change',syncAnimation);
 document.addEventListener('visibilitychange',syncAnimation);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncAnimation()},{rootMargin:'100px'}).observe(grid);
 new ResizeObserver(layoutCountries).observe(grid);
 motionPreference.addEventListener('change',configureMotion);configureMotion();
})();
