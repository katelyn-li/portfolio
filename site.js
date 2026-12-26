// On phones the links fold into a Menu button. Without this script they stay in a row.
{
  const nav = document.querySelector('.nav'), list = nav.querySelector('ul'), button = document.createElement('button');
  list.id = 'menu';
  button.type = 'button';
  button.className = 'menu-button';
  button.setAttribute('aria-controls', 'menu');
  button.setAttribute('aria-label', 'Menu');
  button.innerHTML = '<i></i>';
  const set = open => { nav.classList.toggle('open', open); button.setAttribute('aria-expanded', open); };
  const isOpen = () => nav.classList.contains('open');
  set(false);
  list.before(button);
  nav.classList.add('folds');
  button.addEventListener('click', () => { nav.classList.add('moves'); set(!isOpen()); });
  list.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); button.focus(); } });
  document.addEventListener('pointerdown', e => { if (!nav.contains(e.target)) set(false); });
  nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) set(false); });
  matchMedia('(max-width:600px)').addEventListener('change', () => set(false));
}

// Plays each prototype clip while it is on screen. Clicking a clip pauses or resumes it.
// People who ask their device for less motion get a still image until they click.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const video of document.querySelectorAll('.clip video, video.loop')) {
    let stopped = calm;
    const play = () => video.play().catch(() => {});
    if (!video.closest('a, button')) video.addEventListener('click', () => { stopped = !video.paused; stopped ? video.pause() : play(); });
    new IntersectionObserver(all => { const e = all.at(-1); if (e.isIntersecting && !stopped) play(); else if (!e.isIntersecting) video.pause(); }, { threshold: .4 }).observe(video);
  }
}

// Highlights the current section in the side menu.
{
  const links = [...document.querySelectorAll('.toc a')];
  const spy = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting)
      links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }, { rootMargin: '-25% 0px -70% 0px' });
  links.forEach(a => spy.observe(document.querySelector(a.hash)));
}

// The live prototype. It is laid out at laptop or phone size, then scaled to fit the mockup.
// The frame is a little wider than the screen so its scroll bar stays out of sight.
// Scrolling down the page passes over it. It takes the wheel once the mouse moves on top of it.
for (const screen of document.querySelectorAll('.screen')) {
  const frame = screen.querySelector('iframe');
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;width:100px;overflow:scroll';
  document.body.append(probe);
  const size = +screen.dataset.width;  // set when the page inside has one fixed width
  const bar = size ? 0 : probe.offsetWidth - probe.clientWidth;
  probe.remove();
  const fit = () => {
    const w = screen.clientWidth, h = screen.clientHeight, W = size || (w > 500 ? 1280 : 430);
    frame.style.width = W + bar + 'px';
    frame.style.height = h * W / w + 'px';
    frame.style.transform = `scale(${w / W})`;
  };
  fit();
  new ResizeObserver(fit).observe(screen);
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('scroll', () => screen.classList.add('passing'), { passive: true });
    screen.addEventListener('pointermove', e => { if (e.movementX || e.movementY) screen.classList.remove('passing'); });
  }
}

// The picture slider on the omo page. It can be swiped, or moved with its arrows.
for (const box of document.querySelectorAll('.slides')) {
  const track = box.querySelector('.track'), prev = box.querySelector('.prev'), next = box.querySelector('.next');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = way => track.scrollBy({ left: way * (track.clientWidth + 10), behavior: calm ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', () => {
    prev.hidden = track.scrollLeft < 20;
    next.hidden = track.scrollLeft > track.scrollWidth - track.clientWidth - 20;
  }, { passive: true });
}

// The omo phone waits under a button, so people can see that it works. Pressing the button hands it over.
for (const screen of document.querySelectorAll('.stand .screen')) {
  const frame = screen.querySelector('iframe');
  const cover = document.createElement('button');
  cover.className = 'try';
  cover.innerHTML = '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.5V5a1.5 1.5 0 0 1 3 0v5.500l5.200 1a2.200 2.200 0 0 1 1.800 2.500l-.6 4A3 3 0 0 1 15.400 20.500H12a3 3 0 0 1-2.400-1.200L6 14.500a1.500 1.500 0 0 1 2.300-1.900z"/></svg>Try the prototype</span>';
  frame.inert = true;
  cover.addEventListener('click', () => { cover.remove(); frame.inert = false; frame.focus(); });
  screen.append(cover);
}

// The omo logo moves while it is on screen, unless the device asks for less motion.
for (const mark of document.querySelectorAll('.omo-mark'))
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    new IntersectionObserver(all => mark.classList.toggle('on', all.at(-1).isIntersecting), { threshold: .4 }).observe(mark);

// The header is see-through at the top of the page and gets its panel once you scroll.
{
  const nav = document.querySelector('.nav');
  const update = () => nav.classList.toggle('top', scrollY < 4);
  addEventListener('scroll', update, { passive: true });
  update();
}

// The case studies on the home page rise into place as you reach them.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
  for (const project of document.querySelectorAll('.project')) {
    project.classList.add('wait');
    const seen = new IntersectionObserver(all => { const e = all.at(-1);
      if (e.isIntersecting) { project.classList.remove('wait'); seen.disconnect(); }
    }, { threshold: .1 });
    seen.observe(project);
  }

// Playground: click a picture to see all of it, larger. Arrow keys and swipes move between them,
// except while someone has pinched to zoom, when a swipe moves around the picture instead
{const viewer=document.querySelector('.viewer');
if(viewer){
  const pieces=[...document.querySelectorAll('.zoom')],holder=viewer.querySelector('.big-picture'),caption=viewer.querySelector('figcaption');
  let now=0,startX=null;
  const show=i=>{
    now=(i+pieces.length)%pieces.length;
    const thumb=pieces[now].firstElementChild,big=thumb.cloneNode(true),item=pieces[now].parentElement;
    // some pieces have a fuller picture to open than the one in the grid
    const {full,size}=pieces[now].dataset;
    if(full){big.src=full;[big.width,big.height]=size.split(' ')}
    big.removeAttribute('loading');big.removeAttribute('style');big.removeAttribute('class');
    const w=big.getAttribute('width'),h=big.getAttribute('height');
    viewer.style.setProperty('--w',w);viewer.style.setProperty('--h',h);
    holder.replaceChildren(big);
    viewer.classList.toggle('tall',h/w>1.5);viewer.scrollTop=0;
    if(big.play){big.muted=true;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)big.play().catch(()=>{})}
    const name=document.createElement('b');name.textContent=item.querySelector('h2').textContent;
    caption.replaceChildren(name,item.querySelector('p').textContent);
  };
  pieces.forEach((b,i)=>b.addEventListener('click',()=>{show(i);viewer.showModal()}));
  viewer.querySelector('.prev').addEventListener('click',()=>show(now-1));
  viewer.querySelector('.next').addEventListener('click',()=>show(now+1));
  viewer.addEventListener('click',e=>{if(e.target===viewer||e.target.closest('.shut'))viewer.close()});
  viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(now-1);if(e.key==='ArrowRight')show(now+1)});
  viewer.addEventListener('touchstart',e=>{startX=e.touches.length===1&&!(window.visualViewport?.scale>1.05)?e.touches[0].clientX:null},{passive:true});
  viewer.addEventListener('touchend',e=>{if(startX===null)return;const d=e.changedTouches[0].clientX-startX;startX=null;if(Math.abs(d)>50)show(now+(d<0?1:-1))});
  viewer.addEventListener('close',()=>{holder.replaceChildren();pieces[now].focus()});
}}

// A button in the corner scrolls back up. It shows after a screen of scrolling, or at the end of a short page.
{
  const up = document.createElement('button');
  up.type = 'button';
  up.className = 'up';
  up.setAttribute('aria-label', 'Back to top');
  up.innerHTML = '<svg viewBox="0 0 18 24" aria-hidden="true"><path d="M9.3 22.5C8.6 16.5 9.7 9.5 9 2M2.2 9.3C4.9 7.2 7.3 4.9 9 1.8 10.7 4.7 13 6.9 16 8.7"/></svg>';
  document.body.append(up);
  up.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.querySelector('.logo').focus({ preventScroll: true });
  });
  const check = () => {
    const end = document.documentElement.scrollHeight - innerHeight;
    up.classList.toggle('on', scrollY > innerHeight || (scrollY > 200 && scrollY > end - 40));
  };
  addEventListener('scroll', check, { passive: true });
  check();
}

// Petting the dog on the home page: a click, a tap, Enter, or stroking it with
// the mouse. It wags its tail, sends up a heart and says something new.
{
  const dog = document.querySelector('.dog');
  if (dog) {
    // It only walks in once per visit (or on a refresh). After that it is already
    // waiting, and tells people to scroll down straight away.
    const welcome = () => {
      dog.classList.remove('met', 'petted', 'home');
      dog.offsetWidth;
      dog.classList.add('home');
    };
    try {
      if (sessionStorage.dogWalked && performance.getEntriesByType('navigation')[0]?.type !== 'reload') welcome();
      sessionStorage.dogWalked = 'yes';
    } catch {}
    addEventListener('pageshow', e => { if (e.persisted) { words.textContent = hello; welcome(); } });

    const button = dog.querySelector('button'), words = dog.querySelector('b'), status = dog.querySelector('i');
    const hello = words.textContent, thanks = ['Aww, thanks, woof!', 'More pets, woof!', 'Best day ever, woof!'];
    let pets = 0, last = 0, calm;
    const pet = () => {
      last = Date.now();
      words.textContent = status.textContent = thanks[pets++ % thanks.length];
      dog.classList.add('met', 'petted');
      button.querySelector('.love')?.remove();
      button.insertAdjacentHTML('beforeend', '<img class="love" src="img/heart.svg" alt="" width="36" height="34">');
      clearTimeout(calm);
      calm = setTimeout(() => {
        dog.classList.remove('petted');
        button.querySelector('.love')?.remove();
        status.textContent = '';
        calm = setTimeout(() => words.textContent = hello, 250);
      }, 2200);
    };
    button.addEventListener('click', pet);
    // stroking: the mouse goes back and forth over the dog
    let x = 0, way = 0, turns = 0;
    button.addEventListener('pointerenter', e => { x = e.clientX; way = turns = 0; });
    button.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || Math.abs(e.clientX - x) < 8) return;
      const now = Math.sign(e.clientX - x);
      x = e.clientX;
      if (way && now !== way) turns++;
      way = now;
      if (turns > 2 && Date.now() - last > 1500) { turns = 0; pet(); }
    });
  }
}
