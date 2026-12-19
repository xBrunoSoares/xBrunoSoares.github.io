const menu = document.querySelector('.bar button');
const nav = document.querySelector('nav');
const links = [...document.querySelectorAll('.bar a[href^="#"]:not(.brand)')];
const closeMenu = () => menu.setAttribute('aria-expanded', 'false');

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) closeMenu();
});

const sections = [...document.querySelectorAll('main section')];
function updateNavigation() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd
    ? sections.find(section => '#' + section.id === location.hash && section.getBoundingClientRect().top >= 0)
      || sections.at(-1)
    : sections.filter(section => section.getBoundingClientRect().top <= 110).pop();
  for (const link of links) {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
document.querySelectorAll('details').forEach(course => course.addEventListener('toggle', updateNavigation));
updateNavigation();

// Animate each section once, leaving content visible without JavaScript.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      entrance.unobserve(entry.target);
    }
  });
  document.querySelectorAll('main section > .wrap').forEach(content => entrance.observe(content));
}

const viewer = document.querySelector('#art-viewer');
const caption = viewer.querySelector('figcaption');
const artwork = new Image();
viewer.querySelector('figure').prepend(artwork);

document.querySelectorAll('.gallery').forEach(gallery => {
  const preview = gallery.querySelector('.project-art');
  const choices = [...gallery.querySelectorAll('.thumbnails a')];
  choices.forEach((choice, index) => {
    choice.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      choices.forEach(item => item.removeAttribute('aria-current'));
      choice.setAttribute('aria-current', 'true');
      preview.href = choice.href;
      preview.querySelector('img').alt = choice.querySelector('img').alt;
      preview.querySelector('img').src = choice.href;
      preview.querySelector('span').textContent =
        `${index + 1} / ${choices.length} · ${choice.getAttribute('aria-label')}`;
    });
  });
});

document.querySelectorAll('.project-art').forEach(link => {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const name = link.closest('article').querySelector('h3').textContent;
    caption.textContent = name + ' · ' + link.querySelector('span').textContent;
    artwork.alt = link.querySelector('img').alt;
    artwork.src = link.href;
    viewer.showModal();
  });
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

if (navigator.clipboard?.writeText) {
  const copyButton = document.querySelector('.email-row button');
  const feedback = document.querySelector('.channels [role="status"]');
  let resetFeedback;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(resetFeedback);
    try {
      await navigator.clipboard.writeText(document.querySelector('.email-row a').textContent);
      feedback.textContent = 'E-mail copiado!';
    } catch {
      feedback.textContent = 'Selecione o endereço para copiar manualmente.';
    }
    resetFeedback = setTimeout(() => { feedback.textContent = ''; }, 3500);
  });
}
