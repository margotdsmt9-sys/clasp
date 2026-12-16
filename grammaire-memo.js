// ===== Fiches mémo de grammaire : version compacte à imprimer / enregistrer en PDF =====
// Boutons en haut de grammaire.html : fiche du chapitre, ou de tout le niveau.
(function(){
  const intro = document.querySelector('main > p'); if(!intro || typeof NIV==='undefined') return;
  const T = COURS[NIV] && COURS[NIV][TH];
  const barre = document.createElement('div'); barre.className = 'memo-barre';
  barre.innerHTML = `<button class="btn" id="memo-th" type="button">📄 Fiche mémo du chapitre</button>
    <button class="btn btn-clair" id="memo-niv" type="button">📚 Fiche mémo de tout le niveau ${NIVEAUX[NIV].nom}</button>
    <small>Pour l'enregistrer en PDF, choisis « Enregistrer au format PDF » dans la fenêtre d'impression.</small>`;
  intro.after(barre);
  const sections = () => [...document.querySelectorAll(`section[data-niveau="${NIV}"]`)];
  function imprimer(tout){
    const titre = document.createElement('div'); titre.className = 'memo-titre';
    const nomsThemes = tout ? themesTries(NIV).map(([t,th])=>th.titre).join(' · ') : (T?T.titre:'');
    titre.innerHTML = `<strong>Clasp · Fiche mémo de grammaire</strong> — ${NIVEAUX[NIV].nom}${tout?' (tout le niveau)':''} · ${nomsThemes}`;
    document.querySelector('main').prepend(titre);
    const avant = sections().map(s=>s.hidden);
    if(tout) sections().forEach(s=>{ if(!s.textContent.includes('arrivent bientôt')) s.hidden=false; });
    // Un titre de chapitre au-dessus de chaque section en mode « tout le niveau »
    const etiquettes = [];
    if(tout) sections().filter(s=>!s.hidden).forEach(s=>{ const th=COURS[NIV][s.dataset.theme]; if(!th) return; const h=document.createElement('p'); h.className='memo-chap'; h.textContent=th.titre; s.prepend(h); etiquettes.push(h); });
    document.body.classList.add('mode-memo');
    const fin = () => { document.body.classList.remove('mode-memo'); titre.remove(); etiquettes.forEach(e=>e.remove()); sections().forEach((s,i)=>s.hidden=avant[i]); removeEventListener('afterprint', fin); };
    addEventListener('afterprint', fin);
    setTimeout(()=>{ print(); setTimeout(()=>{ if(document.body.classList.contains('mode-memo') && !matchMedia('print').matches) fin(); }, 1500); }, 60);
  }
  document.getElementById('memo-th').onclick = () => imprimer(false);
  document.getElementById('memo-niv').onclick = () => imprimer(true);
})();
