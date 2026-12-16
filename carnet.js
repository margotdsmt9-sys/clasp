// ===== Page Carnet de vocabulaire =====
(function(){
  const z = document.getElementById('carnet');
  const echap = s => String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  let filtre = '', test = false;
  const surligne = (phrase, mot) => { const i = phrase.toLowerCase().indexOf(mot.toLowerCase()); return i<0 ? echap(phrase) : echap(phrase.slice(0,i))+'<mark>'+echap(phrase.slice(i,i+mot.length))+'</mark>'+echap(phrase.slice(i+mot.length)); };

  function afficher(){
    const tout = CARNET.lire();
    if(!tout.length){
      z.innerHTML = `<div class="regle lecture-carte carnet-vide"><h2>Ton carnet est vide pour l'instant</h2>
        <p>Ouvre un texte de <a href="lecture.html">Lecture VO</a> et clique sur un mot que tu ne comprends pas : sa traduction s'affiche et il arrive ici automatiquement.</p></div>`;
      return;
    }
    const f = filtre.toLowerCase();
    const liste = tout.filter(x => !f || x.mot.toLowerCase().includes(f) || (x.fr||'').toLowerCase().includes(f) || (x.texte||'').toLowerCase().includes(f));
    z.innerHTML = `
      <div class="regle lecture-carte outils-carnet">
        <input type="search" id="cherche-carnet" placeholder="🔎 Chercher un mot…" value="${echap(filtre)}">
        <span class="compte">${tout.length} mot${tout.length>1?'s':''}</span>
        <button class="btn ${test?'actif':''}" id="mode-test">${test?'👀 Tout afficher':'🧠 Me tester'}</button>
        <button class="btn" id="imprimer">🖨️ Imprimer</button>
        <button class="btn btn-discret" id="vider">Tout effacer</button>
      </div>
      ${test?'<p class="astuce">🧠 Mode test : essaie de te souvenir de la traduction, puis clique sur la carte pour vérifier.</p>':''}
      <div class="fiches">${liste.map(x=>`
        <div class="fiche-carnet ${test?'cachee':''}" data-mot="${echap(x.mot)}">
          <div class="fiche-haut"><strong class="fiche-mot">${echap(x.mot)}</strong>
            <button class="pop-ecoute" title="Écouter" data-act="ecoute">🔊</button>
            <button class="fiche-suppr" title="Retirer du carnet" data-act="suppr">✕</button></div>
          ${x.fr?`<div class="fiche-fr" title="Traduction donnée par le site">${echap(x.fr)}</div>`:`<div class="fiche-fr" contenteditable="true" spellcheck="false" title="Aucune traduction trouvée : écris-la" data-placeholder="Écris la traduction…"></div>`}
          ${x.phrase?`<p class="fiche-phrase">« ${surligne(x.phrase, x.mot)} »</p>`:''}
          ${x.texte?`<a class="fiche-source" href="${echap(x.lien||'lecture.html')}">📄 ${echap(x.texte)}</a>`:''}
        </div>`).join('') || '<p>Aucun mot ne correspond à ta recherche.</p>'}</div>`;

    const c = document.getElementById('cherche-carnet');
    c.oninput = () => { filtre = c.value; afficher(); const n=document.getElementById('cherche-carnet'); n.focus(); n.setSelectionRange(n.value.length,n.value.length); };
    document.getElementById('mode-test').onclick = () => { test = !test; afficher(); };
    document.getElementById('imprimer').onclick = () => print();
    document.getElementById('vider').onclick = () => { if(confirm('Effacer tous les mots de ton carnet ?')){ CARNET.ecrire([]); afficher(); } };
    z.querySelectorAll('.fiche-carnet').forEach(fi=>{
      const mot = fi.dataset.mot;
      fi.addEventListener('click', e=>{
        const act = e.target.dataset.act;
        if(act==='ecoute') return parler(mot);
        if(act==='suppr'){ CARNET.retirer(mot); return afficher(); }
        if(fi.classList.contains('cachee')) fi.classList.add('revelee');
      });
      const fr = fi.querySelector('.fiche-fr');
      if(fr.isContentEditable){ // seulement quand le site n'a trouvé aucune traduction
        fr.addEventListener('blur', ()=>CARNET.modifier(mot, {fr: fr.textContent.trim()}));
        fr.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); fr.blur(); } });
      }
    });
  }
  afficher();
})();
