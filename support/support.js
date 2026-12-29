/* Le confort de lecture : menu, thème, recherche, reprise de lecture, copie, couleurs du code.
   Sans ce fichier, tout le contenu reste lisible. */
(() => {
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (nom, props = {}, ...enfants) => {
    const e = Object.assign(document.createElement(nom), props);
    e.append(...enfants);
    return e;
  };
  doc.classList.add('js');
  const outils = $('#outils'), nav = $('#sommaire'), main = $('#contenu');

  /* Sommaire : panneau sur mobile, repère du chapitre lu */
  const menu = el('button', { type: 'button', className: 'bouton bouton--menu', textContent: 'Sommaire' });
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-controls', 'sommaire');
  const basculer = ouvert => {
    nav.classList.toggle('est-ouvert', ouvert);
    menu.setAttribute('aria-expanded', ouvert);
    document.body.style.overflow = ouvert ? 'hidden' : '';
    /* La page cachée derrière le panneau ne reçoit plus le focus */
    main.inert = $('.pied').inert = ouvert;
  };
  menu.addEventListener('click', () => basculer(!nav.classList.contains('est-ouvert')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) basculer(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('est-ouvert')) { basculer(false); menu.focus(); }
  });

  const liens = new Map($$('a[href^="#"]', nav).map(a => [decodeURIComponent(a.hash.slice(1)), a]));
  const titres = $$('main > h2, main > h3').filter(t => liens.has(t.id));
  const memoire = { lire(c) { try { return localStorage.getItem(c); } catch { return null; } },
                    ecrire(c, v) { try { localStorage.setItem(c, v); } catch { /* navigation privée */ } } };

  /* Reprendre là où on s'était arrêté : l'endroit reste dans ce navigateur, rien n'est envoyé */
  const repris = titres.find(t => t.id === memoire.lire('lecture'));
  if (repris && !location.hash && titres.indexOf(repris) > 1) {
    $('.ouverture').after(el('p', { className: 'reprendre' }, el('a', { href: '#' + repris.id, textContent: 'Reprendre à "' + repris.textContent.trim() + '"' })));
  }

  let actif;
  const situer = () => {
    let t = titres[0];
    for (const x of titres) { if (x.getBoundingClientRect().top > 140) break; t = x; }
    if (t === actif) return;
    actif = t;
    if (scrollY > 400) memoire.ecrire('lecture', t.id);
    $$('[aria-current]', nav).forEach(a => a.removeAttribute('aria-current'));
    $$('.est-actif', nav).forEach(l => l.classList.remove('est-actif'));
    const a = liens.get(t.id);
    a.setAttribute('aria-current', 'location');
    a.closest('#sommaire > ul > li').classList.add('est-actif');
    if (matchMedia('(min-width: 1000px)').matches) {
      const r = a.getBoundingClientRect(), n = nav.getBoundingClientRect();
      if (r.top < n.top || r.bottom > n.bottom) nav.scrollTop += r.top - n.top - n.height / 3;
    }
  };
  let prevu = false;
  addEventListener('scroll', () => {
    if (prevu) return;
    prevu = true;
    requestAnimationFrame(() => { prevu = false; situer(); });
  }, { passive: true });
  situer();

  /* Thème : suit le système, sauf choix explicite */
  const sombre = () => doc.dataset.theme ? doc.dataset.theme === 'sombre' : matchMedia('(prefers-color-scheme: dark)').matches;
  if (memoire.lire('theme')) doc.dataset.theme = memoire.lire('theme');
  const theme = el('button', { type: 'button', className: 'bouton' });
  const nommer = () => { theme.textContent = sombre() ? 'Thème clair' : 'Thème sombre'; };
  theme.addEventListener('click', () => { doc.dataset.theme = sombre() ? 'clair' : 'sombre'; memoire.ecrire('theme', doc.dataset.theme); nommer(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', nommer);
  nommer();

  /* Recherche mot par mot : d'abord dans les titres, sous-titres compris, puis dans le texte */
  const plat = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const reperes = $$('main > h2[id], main > h3[id], main h4[id]');
  const sections = () => reperes.map(t => {
    let texte = '';
    for (let n = t.nextElementSibling; n && !reperes.includes(n); n = n.nextElementSibling) if (!n.matches('.dessin, .capture')) texte += ' ' + n.textContent;
    texte = texte.replace(/\s+/g, ' ');
    return { id: t.id, titre: t.textContent, texte, cle: plat(texte), cleTitre: plat(t.textContent) };
  });
  let index;
  const champ = el('input', { type: 'search', id: 'q', autocomplete: 'off' });
  const etat = el('p', { textContent: 'Tapez au moins deux lettres.' });
  etat.setAttribute('role', 'status');
  const liste = el('ul');
  const fermer = el('button', { type: 'button', className: 'bouton', textContent: 'Fermer' });
  const boite = el('dialog', { className: 'recherche' }, el('label', { htmlFor: 'q', textContent: 'Chercher dans le support' }), champ, etat, liste, fermer);
  boite.setAttribute('aria-label', 'Recherche');
  document.body.append(boite);
  const chercher = el('button', { type: 'button', className: 'bouton', textContent: 'Chercher' });
  chercher.addEventListener('click', () => { index ??= sections(); boite.showModal(); champ.select(); });
  fermer.addEventListener('click', () => boite.close());
  liste.addEventListener('click', e => { if (e.target.closest('a')) boite.close(); });
  /* Safari garde Échap pour vider le champ : ici, un seul appui ferme la recherche partout */
  champ.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); boite.close(); } });
  champ.addEventListener('input', () => {
    const q = plat(champ.value.trim());
    liste.replaceChildren();
    if (q.length < 2) { etat.textContent = 'Tapez au moins deux lettres.'; return; }
    if (q.startsWith('serrure')) {
      if (q.replace(/\D/g, '') !== getComputedStyle(doc).getPropertyValue('--serrure').trim()) { etat.textContent = 'Fermé. Il manque le bon numéro.'; return; }
      const [nom, href] = atob('TGEgUnZmbGV1emV8aHR0cHM6Ly9vcGVuLnNwb3RpZnkuY29tL2FydGlzdC82azlGMG9heENYeGJkVEZEVGRaaWhO').split('|');
      etat.textContent = 'Ouvert. Vous savez lire une feuille de style.';
      liste.append(el('li', {}, el('a', { href, target: '_blank', rel: 'noreferrer', textContent: nom + ' (nouvel onglet)' })));
      return;
    }
    let mots = q.split(' ').filter(m => m.length > 1 && !['de', 'du', 'des', 'le', 'la', 'les', 'un', 'une', 'en', 'et'].includes(m));
    if (!mots.length) mots = [q];
    const dansLeTitre = s => mots.filter(m => s.cleTitre.includes(m)).length;
    const r = index.filter(s => mots.every(m => s.cleTitre.includes(m) || s.cle.includes(m)))
      .sort((a, b) => dansLeTitre(b) - dansLeTitre(a));
    etat.textContent = r.length ? `${r.length} section${r.length > 1 ? 's' : ''} trouvée${r.length > 1 ? 's' : ''}` : 'Aucune section trouvée. Essayez un mot plus court.';
    for (const s of r.slice(0, 15)) {
      const p = Math.max(0, s.cle.indexOf(s.cle.includes(q) ? q : mots.find(m => s.cle.includes(m)) || q));
      liste.append(el('li', {}, el('a', { href: '#' + s.id }, s.titre + ' : ', el('span', { textContent: '...' + s.texte.slice(Math.max(0, p - 40), p + 80) + '...' }))));
    }
  });
  outils.prepend(menu, chercher);
  outils.append(theme);

  /* Couleurs du code */
  const ech = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const sp = (c, t) => `<span class="c-${c}">${ech(t)}</span>`;
  const jetons = (t, re, f) => { let s = '', p = 0; for (const m of t.matchAll(re)) { s += ech(t.slice(p, m.index)) + f(m); p = m.index + m[0].length; } return s + ech(t.slice(p)); };
  const colorer = {
    html: t => jetons(t, /<!--[\s\S]*?-->|<\/?[a-z!][^>]*>/gi, m => m[0].startsWith('<!--') ? sp('commentaire', m[0])
      : jetons(m[0], /^<\/?[\w!-]+|\/?>$|[\w-]+(?==)|"[^"]*"/g, k => sp(/^[<>/]/.test(k[0]) ? 'balise' : k[0][0] === '"' ? 'valeur' : 'attribut', k[0]))),
    css: t => jetons(t, /\/\*[\s\S]*?\*\/|[^{};/]+(?=\{)|[\w-]+(?=\s*:)|:[^;{}/]+(?=[;}])/g, m => m[0].startsWith('/*') ? sp('commentaire', m[0])
      : m[0][0] === ':' ? ':' + sp('valeur', m[0].slice(1)) : sp(t[m.index + m[0].length] === '{' ? 'balise' : 'attribut', m[0])),
  };
  $$('pre code[class^="language-"]').forEach(c => {
    const f = colorer[c.className.slice(9)];
    if (f) c.innerHTML = f(c.textContent);
  });

  /* Copier un extrait ou une demande à l'IA */
  if (navigator.clipboard) {
    const annonce = el('p', { className: 'invisible' });
    annonce.setAttribute('role', 'status');
    document.body.append(annonce);
    $$('pre:has(code[class]), .ia .prompt').forEach(p => {
      const ia = p.matches('.prompt');
      const b = el('button', { type: 'button', className: 'bouton', textContent: ia ? 'Copier la demande' : 'Copier le code' });
      const nom = b.textContent;
      b.addEventListener('click', async () => {
        await navigator.clipboard.writeText(p.innerText.trim());
        b.textContent = 'Copié';
        annonce.textContent = 'Copié dans le presse-papiers';
        setTimeout(() => { b.textContent = nom; annonce.textContent = ''; }, 2000);
      });
      p.after(el('div', { className: 'copier' }, b));
    });
  }

  /* Les captures animées : rien n'est téléchargé avant qu'on ouvre le bloc */
  $$('.capture').forEach(d => d.addEventListener('toggle', () => {
    const film = $('video', d);
    if (!d.open) film.pause();
    else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) film.play().catch(() => { /* le bouton lecture reste là */ });
  }));

  /* À l'impression, toutes les réponses s'ouvrent */
  let fermes = [];
  addEventListener('beforeprint', () => { fermes = $$('main details:not([open], .capture)'); fermes.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => fermes.forEach(d => { d.open = false; }));
})();
