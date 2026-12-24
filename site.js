// Plays each prototype clip while it is on screen. Clicking a clip pauses or resumes it.
// People who ask their device for less motion get a still image until they click.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const video of document.querySelectorAll('.clip video, video.loop')) {
    let stopped = calm;
    const play = () => video.play().catch(() => {});
    if (!video.closest('a')) video.addEventListener('click', () => { stopped = !video.paused; stopped ? video.pause() : play(); });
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
