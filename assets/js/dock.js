/* Barre de navigation mobile : 5 cercles, commune à toutes les pages */
(() => {
  const ITEMS = [['/accueil', 'Accueil', 'house'], ['/projets', 'Projets', 'squares-four'], ['/process', 'Process', 'path'], ['/apropos', 'Profil', 'user'], ['/contact', 'Contact', 'chat-circle-dots']];
  const path = location.pathname.replace(/\/+$/, ""), file = path || "/accueil";
  const here = file.startsWith("/projets/") ? "/projets" : file;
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

  // en descendant, on laisse la place au contenu : libellés et cercles du haut s'effacent ; ils reviennent en remontant
  const top = document.querySelector('.top');
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < 40) { dock.classList.remove('mini'); top?.classList.remove('away'); }
    else if (Math.abs(y - last) < 8) return;
    else { dock.classList.toggle('mini', y > last); top?.classList.toggle('away', y > last && y > 120); }
    last = y;
  }, { passive: true });

  // clavier ouvert : on s'efface
  const typing = el => el && el.matches('textarea,input:not([type=radio]):not([type=checkbox])');
  addEventListener('focusin', e => dock.classList.toggle('off', !!typing(e.target)));
  addEventListener('focusout', () => dock.classList.remove('off'));

  for (const [id, label] of [['openMenu', 'Ouvrir le menu'], ['closeMenu', 'Fermer le menu']]) document.getElementById(id)?.setAttribute('aria-label', label);
})();
