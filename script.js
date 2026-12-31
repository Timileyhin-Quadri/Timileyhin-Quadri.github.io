// Header menu, section highlighting and the copy button.
{
  const nav = document.getElementById('nav');
  const menu = document.querySelector('.menu');
  const toggle = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
  });

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const mark = () => {
    const line = innerHeight * 0.35;
    const i = sections.findLastIndex((s) => s.getBoundingClientRect().top < line);
    links.forEach((a, n) => {
      a.classList.toggle('on', n === i);
      if (n === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', mark, { passive: true });
  mark();

  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('akanbiquadritimi@gmail.com');
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Couldn’t copy';
    }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2000);
  });
}
