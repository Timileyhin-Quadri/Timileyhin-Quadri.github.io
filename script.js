// Staff file demo. The rules mirror the HCMatrix assistant:
// names and departments are public inside the company, leave follows the
// asker's reach, and only an admin sees salaries other than their own.
{
  const everyone = ['ngozi', 'tunde', 'amara', 'kelechi', 'femi', 'ibrahim', 'zainab'];
  const roles = {
    employee: {
      you: 'amara',
      reach: ['amara'],
      text: 'Amara Obi can look up any colleague’s department, but only their own leave and salary.',
    },
    manager: {
      you: 'tunde',
      reach: ['tunde', 'amara', 'kelechi'],
      text: 'Tunde Bello manages Amara and Kelechi, so their leave is visible. Their salaries are not.',
    },
    head: {
      you: 'ngozi',
      reach: ['ngozi', 'tunde', 'amara', 'kelechi', 'femi'],
      text: 'Ngozi Eze runs Finance and sees leave across the department. Salaries stay hidden, even from a department head.',
    },
    admin: {
      you: 'zainab',
      reach: everyone,
      allPay: true,
      text: 'Zainab Musa is an admin and sees the whole company, though never another company’s records.',
    },
  };

  const rows = [...document.querySelectorAll('#staff tr')];
  const verdict = document.getElementById('verdict');

  rows.forEach((row, i) => {
    row.style.setProperty('--i', i);
    for (const td of row.querySelectorAll('[data-f]')) {
      const value = document.createElement('span');
      value.className = 'cell';
      value.textContent = td.textContent;
      const hiddenNote = document.createElement('span');
      hiddenNote.className = 'sr';
      hiddenNote.textContent = 'Hidden';
      td.replaceChildren(value, hiddenNote);
    }
  });

  const show = (name) => {
    const role = roles[name];
    for (const row of rows) {
      const id = row.dataset.id;
      row.classList.toggle('you', id === role.you);
      for (const td of row.querySelectorAll('[data-f]')) {
        const visible = td.dataset.f === 'pay'
          ? id === role.you || Boolean(role.allPay)
          : role.reach.includes(id);
        td.classList.toggle('hidden', !visible);
        td.firstChild.setAttribute('aria-hidden', String(!visible));
        td.lastChild.hidden = visible;
      }
    }
    verdict.textContent = role.text;
  };

  const radios = document.querySelectorAll('input[name=role]');
  for (const radio of radios) radio.addEventListener('change', () => show(radio.value));
  show(document.querySelector('input[name=role]:checked').value);
}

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
