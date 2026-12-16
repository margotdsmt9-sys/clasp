// ===== Page Lecture VO : choix du texte, lecture en ligne, traducteur de mots, lecture à voix haute =====
(function(){
  if(typeof COMPREHENSION==='undefined') window.COMPREHENSION = {};
  const P = new URLSearchParams(location.search);
  // Un texte déplacé d'un niveau à l'autre reste trouvable (anciens liens, carnet)
  const nivTexte = Object.keys(LECTURES).find(k=>LECTURES[k].some(x=>x.id===P.get('texte')));
  const niv = nivTexte || (LECTURES[P.get('niveau')] ? P.get('niveau') : 'a1');
  const liste = [...LECTURES[niv]].sort((a,b)=>(a.difficulte||99)-(b.difficulte||99));
  const L = liste.find(x=>x.id===P.get('texte'));
  const echap = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const attr = s => echap(s).replace(/"/g,'&quot;');
  // Temps de lecture estimé : champ duree s'il existe, sinon environ 120 mots par minute
  const duree = x => x.duree || Math.max(1, Math.round(x.texte.replace(/\[([^|\]]+)\|[^\]]+\]/g,'$1').split(/\s+/).length / 120)) + ' min';
  const maxDiff = Math.max(...liste.map(x=>x.difficulte||1));
  const points = x => { const d = x.difficulte||1; return `<span class="diff" title="Difficulté ${d} sur ${maxDiff}">${'●'.repeat(d)}${'○'.repeat(Math.max(0,maxDiff-d))}</span>`; };

  // Choix du niveau
  document.getElementById('niv-lecture').innerHTML = Object.entries(NIVEAUX).map(([k,n])=>`<a href="lecture.html?niveau=${k}" class="${k===niv?'actif':''}">${n.nom} · ${n.titre}</a>`).join('');
  const docs = document.getElementById('docs-lecture');

  // Sans texte choisi : la liste des lectures du niveau, de la plus facile à la plus difficile
  if(!L){
    docs.remove();
    document.title = 'Lecture VO ' + NIVEAUX[niv].nom + ' · Clasp';
    const activites = x => [COMPREHENSION && COMPREHENSION[x.id] ? '🎯 Quiz' : '', x.recherche ? '🔍 Chasse aux mots' : '', x.exercice ? '🧩 Texte à trous' : ''].filter(Boolean).join(' · ');
    const minutes = x => x.duree ? parseFloat(x.duree) : x.texte.replace(/\[([^|\]]+)\|[^\]]+\]/g,'$1').split(/\s+/).length / 120;
    const tranche = x => { const m = minutes(x); return m < 5 ? 0 : m <= 10 ? 1 : 2; };
    const NOMS_DIFF = ['Facile','Moyen','Plus difficile','Difficile','Très difficile'];
    const NOMS_DUREE = ['⏱️ Moins de 5 min','⏱️ Entre 5 et 10 min','⏱️ Plus de 10 min'];
    const tries = liste.slice().sort((a,b)=>(a.difficulte||1)-(b.difficulte||1) || minutes(a)-minutes(b));
    let num = 0;
    const carte = x => `<a class="carte theme-carte lecture-choix" href="lecture.html?niveau=${niv}&texte=${x.id}">
        <div class="theme-num">Lecture ${++num} ${points(x)}</div>
        <h2>${x.titre}</h2>
        ${x.resume?`<p>${x.resume}</p>`:''}
        <p class="meta-vo">⏱️ ${duree(x)} de lecture${x.type==='dialogue'?' · 💬 Dialogue':''}</p>
        ${activites(x)?`<p class="meta-vo">${activites(x)}</p>`:''}
        <span class="theme-go">Lire le texte →</span></a>`;
    const diffs = [...new Set(tries.map(x=>x.difficulte||1))];
    document.getElementById('lecture').innerHTML = `
      <p class="intro-liste-vo">Les lectures ${NIVEAUX[niv].nom} sont rangées par difficulté, puis par durée. Choisis-en une pour la lire en ligne.</p>
      ${diffs.map(d=>{ const groupe = tries.filter(x=>(x.difficulte||1)===d);
        return `<section class="vo-groupe"><h2 class="vo-diff"><span class="diff">${'●'.repeat(d)}${'○'.repeat(Math.max(0,maxDiff-d))}</span> ${NOMS_DIFF[d-1]||'Niveau '+d}</h2>
        ${[0,1,2].filter(t=>groupe.some(x=>tranche(x)===t)).map(t=>`<h3 class="vo-duree">${NOMS_DUREE[t]}</h3>
        <div class="themes-grille">${groupe.filter(x=>tranche(x)===t).map(carte).join('')}</div>`).join('')}</section>`; }).join('')}`;
    return;
  }
  docs.innerHTML = `<a class="retour-liste" href="lecture.html?niveau=${niv}">← Toutes les lectures ${NIVEAUX[niv].nom}</a>` +
    liste.map(x=>`<a href="lecture.html?niveau=${niv}&texte=${x.id}" class="${x===L?'actif':''}">📄 ${x.titre}</a>`).join('');
  document.title = L.titre + ' · Lecture VO · Clasp';

  // Mise en forme du texte : chaque phrase et chaque mot deviennent cliquables
  const motsHTML = seg => echap(seg).replace(/[A-Za-zÀ-ÿ]+(?:['’][A-Za-z]+)*/g, '<span class="w">$&</span>');
  const phraseHTML = ph => ph.split(/(\[[^\]]+\])/).map(seg=>{
    const m = seg.match(/^\[([^|\]]+)\|([^\]]+)\]$/);
    return m ? `<span class="mot-vo" data-fr="${attr(m[2])}" tabindex="0">${echap(m[1])}</span>` : motsHTML(seg);
  }).join('');
  const dialogue = L.type==='dialogue', persos = L.personnages||[];
  const ouvreP = i => dialogue ? `<p class="replique ${i%2?'droite':'gauche'}" data-perso="${attr(persos[i%persos.length]||'')}">` : '<p>';
  const html = L.texte.split('\n').map((par,i)=>ouvreP(i)+par.split(/(?<=[.!?…]["”]?)\s+/).map(ph=>`<span class="phrase">${phraseHTML(ph)}</span>`).join(' ')+'</p>').join('');
  const nbCarnet = () => CARNET.lire().length;
  const texteSans = el => { if(!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('.bulle-vo').forEach(b=>b.remove()); return c.textContent.replace(/\s+/g,' ').trim(); };

  document.getElementById('lecture').innerHTML = `
    <div class="regle lecture-carte">
      ${L.image?`<img class="illus-vo" src="${L.image}" alt="">`:''}
      <h2>${L.titre} <span class="badge">${L.niveau||NIVEAUX[niv].nom}</span></h2>
      <p class="auteur-vo">${L.auteur?L.auteur+' · ':''}⏱️ ${duree(L)} de lecture</p>
      <div class="outils-vo">
        <button class="btn" id="ecouter-vo">🔊 Écouter le texte</button>
        <label class="vitesse-vo">Vitesse <select id="vitesse-vo"><option value="0.7">🐢 Lente</option><option value="0.9" selected>Normale</option><option value="1.05">Rapide</option></select></label>
        <a class="lien-carnet" href="carnet.html">📒 Mon carnet (<span id="nb-carnet">${nbCarnet()}</span>)</a>
      </div>
      <p class="astuce">💡 <strong>Clique sur un mot</strong> pour le traduire : il s'ajoute automatiquement à ton Carnet de vocabulaire. Tu peux aussi sélectionner plusieurs mots. Les mots soulignés en pointillés montrent leur traduction au survol.</p>
      <div class="texte-vo">${html}</div>
      ${L.source?`<p class="source-vo">${L.source}</p>`:''}
    </div>
    ${COMPREHENSION[L.id]?'<div class="regle lecture-carte" id="comprehension-vo"></div>':''}
    <div class="regle lecture-carte"><h2>${COMPREHENSION[L.id]?'✍️ Pour aller plus loin : réponds avec tes mots':'Questions de compréhension'}</h2>
      <ol class="questions-vo">${L.questions.map(([q,r])=>`<li>${q} <details><summary>Voir la réponse</summary> ${r}</details></li>`).join('')}</ol></div>
    ${L.recherche?'<div class="regle lecture-carte" id="recherche-vo"></div>':''}
    ${L.exercice?'<div class="regle lecture-carte" id="exercice-vo"></div>':''}
    <div class="regle lecture-carte" id="taches-vo"></div>`;
  if(typeof tachesLecture==='function') tachesLecture(document.getElementById('taches-vo'), L, niv, liste.indexOf(L)); else document.getElementById('taches-vo').remove();
  if(COMPREHENSION[L.id] && typeof exerciceComprehension==='function') exerciceComprehension(document.getElementById('comprehension-vo'), COMPREHENSION[L.id]);
  if(L.recherche && typeof exerciceRecherche==='function') exerciceRecherche(document.getElementById('recherche-vo'), L.recherche, document.querySelector('.texte-vo'));
  if(L.exercice && typeof exerciceTrous==='function') exerciceTrous(document.getElementById('exercice-vo'), L.exercice);

  // Traduction au survol des mots soulignés (comme avant)
  document.querySelectorAll('.mot-vo').forEach(m=>{
    const montrer=()=>{if(m.querySelector('.bulle-vo'))return;const b=document.createElement('span');b.className='bulle-vo';b.textContent=m.dataset.fr;m.appendChild(b);m.classList.add('vu');};
    const cacher=()=>{m.querySelector('.bulle-vo')?.remove();};
    m.addEventListener('mouseenter',montrer);m.addEventListener('mouseleave',cacher);
    m.addEventListener('focus',montrer);m.addEventListener('blur',cacher);
  });

  // ----- Traducteur -----
  function dico(mot){
    const m = mot.toLowerCase().replace(/’/g,"'");
    const essais = [m, m.replace(/'s$/,''), m.replace(/s$/,''), m.replace(/es$/,''), m.replace(/ies$/,'y'), m.replace(/ed$/,''), m.replace(/d$/,''), m.replace(/ing$/,''), m.replace(/ing$/,'e'), m.replace(/ly$/,'')];
    for(const e of essais) if(e && DICO[e]) return DICO[e];
    return null;
  }
  async function enLigne(texte){
    const ctrl = new AbortController(); const t = setTimeout(()=>ctrl.abort(), 6000);
    try{
      const r = await fetch('https://api.mymemory.translated.net/get?langpair=en|fr&q='+encodeURIComponent(texte), {signal:ctrl.signal});
      const j = await r.json(); const tr = j?.responseData?.translatedText || '';
      if(!tr || /MYMEMORY|QUERY LENGTH|INVALID/i.test(tr) || tr.toLowerCase()===texte.toLowerCase()) return null;
      return tr;
    }catch(e){ return null; } finally{ clearTimeout(t); }
  }

  const pop = document.createElement('div'); pop.className = 'pop-trad'; pop.hidden = true; document.body.appendChild(pop);
  let cible = null;
  function placer(el){
    const r = el.getBoundingClientRect ? el.getBoundingClientRect() : el;
    pop.hidden = false;
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let x = r.left + r.width/2 - w/2; x = Math.max(10, Math.min(x, innerWidth - w - 10));
    let y = r.top - h - 10; if(y < 10) y = r.bottom + 10;
    pop.style.left = (x + scrollX) + 'px'; pop.style.top = (y + scrollY) + 'px';
  }
  function fermer(){ pop.hidden = true; document.querySelectorAll('.w.choisi,.mot-vo.choisi').forEach(e=>e.classList.remove('choisi')); cible=null; }
  function majCompteur(){ const n=document.getElementById('nb-carnet'); if(n){ n.textContent = nbCarnet(); n.parentElement.classList.remove('pulse'); void n.offsetWidth; n.parentElement.classList.add('pulse'); } }

  // Fiches de grammaire volantes (module grammaire-volante.js) : 0 à 2 boutons « 📘 … » selon la forme cliquée
  const gram = (mot, phrase) => { try{ const h = typeof GRAMMAIRE_VOLANTE!=='undefined' ? GRAMMAIRE_VOLANTE.boutons(mot, phrase, niv) : ''; return h ? `<div class="pop-gram">${h}</div>` : ''; }catch(e){ return ''; } };
  async function traduire(mot, phrase, ancre, traductionDonnee){
    cible = mot;
    pop.innerHTML = `<div class="pop-mot">${echap(mot)} <button class="pop-ecoute" title="Écouter">🔊</button></div><div class="pop-fr">Traduction…</div>`;
    placer(ancre);
    pop.querySelector('.pop-ecoute').onclick = () => parler(mot);
    let fr = traductionDonnee || (mot.includes(' ') ? null : dico(mot));
    if(!fr) fr = await enLigne(mot);
    if(cible !== mot) return; // l'élève a cliqué ailleurs entre-temps
    const wr = `<a class="pop-wr" href="https://www.wordreference.com/enfr/${encodeURIComponent(mot.toLowerCase())}" target="_blank" rel="noopener">Plus de sens ↗</a>`;
    if(fr){
      CARNET.ajouter({mot, fr, phrase, texte:L.titre, lien:`lecture.html?niveau=${niv}&texte=${L.id}`});
      majCompteur();
      pop.innerHTML = `<div class="pop-mot">${echap(mot)} <button class="pop-ecoute" title="Écouter">🔊</button></div>
        <div class="pop-fr">${echap(fr)}</div>
        ${gram(mot, phrase)}
        <div class="pop-bas"><span class="pop-ok">✓ Ajouté au carnet</span> <button class="pop-annuler">Retirer</button> ${wr}</div>`;
      pop.querySelector('.pop-annuler').onclick = () => { CARNET.retirer(mot); majCompteur(); pop.querySelector('.pop-bas').innerHTML = `<span>Retiré du carnet.</span> ${wr}`; };
    } else {
      pop.innerHTML = `<div class="pop-mot">${echap(mot)} <button class="pop-ecoute" title="Écouter">🔊</button></div>
        <div class="pop-fr pop-rien">Traduction introuvable pour l'instant.</div>
        ${gram(mot, phrase)}
        <div class="pop-bas"><button class="pop-ajout">Ajouter quand même</button> ${wr}</div>`;
      pop.querySelector('.pop-ajout').onclick = () => { CARNET.ajouter({mot, fr:'', phrase, texte:L.titre, lien:`lecture.html?niveau=${niv}&texte=${L.id}`}); majCompteur(); pop.querySelector('.pop-bas').innerHTML = `<span class="pop-ok">✓ Ajouté : complète la traduction dans ton carnet</span>`; };
    }
    pop.querySelector('.pop-ecoute').onclick = () => parler(mot);
    placer(ancre);
  }

  const zone = document.querySelector('.texte-vo');
  zone.addEventListener('click', e=>{
    if(String(getSelection()).trim().includes(' ')) return; // sélection de plusieurs mots : gérée plus bas
    const el = e.target.closest('.w,.mot-vo'); if(!el) return;
    fermer(); el.classList.add('choisi');
    const mot = el.classList.contains('mot-vo') ? el.firstChild.textContent.trim() : el.textContent;
    traduire(mot, texteSans(el.closest('.phrase')), el, el.dataset.fr);
  });
  zone.addEventListener('mouseup', ()=>{
    const s = getSelection(), t = String(s).replace(/\s+/g,' ').trim().replace(/^[^\wÀ-ÿ]+|[^\wÀ-ÿ]+$/g,'');
    if(!t.includes(' ') || t.length > 150) return;
    const r = s.getRangeAt(0); const ph = r.startContainer.parentElement?.closest('.phrase');
    fermer(); traduire(t, texteSans(ph), r.getBoundingClientRect());
  });
  document.addEventListener('mousedown', e=>{ if(!pop.hidden && !pop.contains(e.target) && !e.target.closest('.w,.mot-vo')) fermer(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') fermer(); });
  addEventListener('scroll', ()=>{ if(!pop.hidden) fermer(); }, {passive:true});

  // ----- Lecture à voix haute, paragraphe par paragraphe, avec surlignage -----
  const btn = document.getElementById('ecouter-vo'), vit = document.getElementById('vitesse-vo');
  const paras = [...zone.querySelectorAll('p')];
  let lit = false;
  function arreter(){ lit=false; speechSynthesis.cancel(); paras.forEach(p=>p.classList.remove('en-cours')); btn.textContent='🔊 Écouter le texte'; }
  function lire(i){
    if(!lit) return; paras.forEach(p=>p.classList.remove('en-cours'));
    if(i >= paras.length) return arreter();
    const p = paras[i]; p.classList.add('en-cours'); p.scrollIntoView({behavior:'smooth', block:'center'});
    const u = new SpeechSynthesisUtterance(texteSans(p));
    const v = voixAnglaise(dialogue ? i%2 : 0), v0 = voixAnglaise(0); u.lang = v ? v.lang : 'en-GB'; if(v) u.voice = v; u.rate = parseFloat(vit.value);
    if(dialogue && (!v || v===v0)) u.pitch = i%2 ? 0.8 : 1.25;   // une seule voix disponible : on change la hauteur pour distinguer les personnages
    u.onend = () => lire(i+1); u.onerror = () => arreter();
    speechSynthesis.speak(u);
  }
  btn.onclick = () => {
    if(!('speechSynthesis' in window)) { btn.textContent = 'Lecture à voix haute indisponible sur ce navigateur'; return; }
    if(lit) return arreter();
    speechSynthesis.cancel(); lit = true; btn.textContent = '⏹ Arrêter la lecture'; lire(0);
  };
  addEventListener('beforeunload', ()=>speechSynthesis.cancel());
})();
