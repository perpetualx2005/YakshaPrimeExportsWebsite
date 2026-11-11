(() => {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const video=document.getElementById('hero-video');
  const toggle=document.getElementById('motion-toggle');
  const hero=document.getElementById('home');
  let manuallyPaused=reduced.matches;
  let heroVisible=false;
  let autoplayReady=false;
  setTimeout(()=>{autoplayReady=true;play()},3900);
  function updateVideoControl(){hero.classList.toggle('video-playing',!video.paused)}
  function play(){if(autoplayReady&&!document.hidden&&heroVisible&&!manuallyPaused)video.play().catch(()=>updateVideoControl())}
  function syncMotion(){
    document.documentElement.dataset.motionPaused=String(manuallyPaused);
    toggle.setAttribute('aria-pressed',String(manuallyPaused));
    toggle.textContent=manuallyPaused?'Resume motion':'Pause motion';
    document.dispatchEvent(new Event('site-motion-change'));
    if(manuallyPaused)video.pause();else play();
  }
  toggle.addEventListener('click',()=>{manuallyPaused=!manuallyPaused;syncMotion()});
  video.addEventListener('play',updateVideoControl);video.addEventListener('pause',updateVideoControl);
  video.addEventListener('error',()=>hero.classList.add('video-unavailable'));
  new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;if(heroVisible)play();else video.pause()},{threshold:.05}).observe(hero);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else play()});
  reduced.addEventListener('change',()=>{manuallyPaused=reduced.matches;syncMotion()});
  syncMotion();
  const progress=document.querySelector('.reading-progress');
  let pending=false;
  function onScroll(){if(pending)return;pending=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;document.querySelector('.header').classList.toggle('scrolled',scrollY>25);if(!reduced.matches){const amount=Math.min(scrollY,hero.offsetHeight);hero.style.setProperty('--hero-drift',`${amount*.14}px`)}pending=false})}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)');
  document.addEventListener('pointermove',event=>{if(reduced.matches||!finePointer.matches)return;const card=event.target.closest('.product-card,.cert-card');if(!card||!card.classList.contains('visible'))return;const box=card.getBoundingClientRect();const x=(event.clientX-box.left)/box.width;const y=(event.clientY-box.top)/box.height;card.style.setProperty('--tilt-x',`${(y-.5)*-5}deg`);card.style.setProperty('--tilt-y',`${(x-.5)*5}deg`);card.style.setProperty('--spot-x',`${x*100}%`);card.style.setProperty('--spot-y',`${y*100}%`);card.classList.add('pointer-active')});
  document.addEventListener('pointerout',event=>{const card=event.target.closest('.pointer-active');if(card&&!card.contains(event.relatedTarget)){card.classList.remove('pointer-active');card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y')}});
  document.querySelectorAll('.faq-list details').forEach(details=>details.addEventListener('toggle',()=>{if(details.open&&!reduced.matches){details.querySelector('p').animate([{opacity:0,transform:'translateY(-7px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'})}}));
})();
