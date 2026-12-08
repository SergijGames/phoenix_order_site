const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    }
  });
}, {rootMargin: '-35% 0px -55% 0px'});
sections.forEach(section => observer.observe(section));

const contactForm = document.querySelector('.contact-form');
if (contactForm && window.location.protocol === 'file:') {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const subject = String(formData.get('subject') || 'Повідомлення з сайту');
    const message = String(formData.get('message') || '').trim();
    const mailto = `mailto:phoenix.order59@gmail.com?subject=${encodeURIComponent(`Phoenix Order: ${subject}`)}&body=${encodeURIComponent(`Нікнейм: ${name}\nТема: ${subject}\n\n${message}`)}`;
    const status = contactForm.querySelector('.form-status');
    status.textContent = 'Лист підготовлено. Підтвердіть відправлення у поштовій програмі.';

    const fallbackLink = document.createElement('a');
    fallbackLink.href = mailto;
    fallbackLink.textContent = ' Відкрити лист повторно.';
    status.append(fallbackLink);

    window.location.href = mailto;
  });
}
