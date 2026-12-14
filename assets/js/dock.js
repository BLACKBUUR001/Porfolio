/* Barre de navigation mobile : 5 cercles, commune à toutes les pages */
(() => {
  const ITEMS = [['index.html', 'Accueil', 'house'], ['projets.html', 'Projets', 'squares-four'], ['process.html', 'Process', 'path'], ['apropos.html', 'Profil', 'user'], ['contact.html', 'Contact', 'chat-circle-dots']];
  const file = location.pathname.split('/').pop() || 'index.html';
  const here = file === 'projet.html' ? 'projets.html' : file;
  document.body.insertAdjacentHTML('beforeend', `<nav class="dock" aria-label="Navigation principale">${ITEMS.map(([h, t, ic]) => {
    const on = h === here;
    return `<a href="${h}"${on ? ` class="on" aria-current="${file === h ? 'page' : 'true'}"` : ''}><span class="c"><iconify-icon icon="ph:${ic}${on ? '-fill' : ''}" aria-hidden="true"></iconify-icon></span><span class="t">${t}</span></a>`;
  }).join('')}</nav>`);
  const dock = document.querySelector('.dock');

  // toucher l'onglet de la page en cours ramène en haut
  dock.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.getAttribute('href') === file) { e.preventDefault(); scrollTo({ top: 0 }); }
  });

  // libellés masqués en descendant, de retour en remontant
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < 40) dock.classList.remove('mini');
    else if (Math.abs(y - last) < 8) return;
    else dock.classList.toggle('mini', y > last);
    last = y;
  }, { passive: true });

  // clavier ouvert : on s'efface
  const typing = el => el && el.matches('textarea,input:not([type=radio]):not([type=checkbox])');
  addEventListener('focusin', e => dock.classList.toggle('off', !!typing(e.target)));
  addEventListener('focusout', () => dock.classList.remove('off'));

  for (const [id, label] of [['openMenu', 'Ouvrir le menu'], ['closeMenu', 'Fermer le menu']]) document.getElementById(id)?.setAttribute('aria-label', label);
})();
