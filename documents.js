// Page d'accueil d'un thème : le parcours des documents d'étude (chronologie fléchée, dans l'ordre),
// et sur le côté droit les autres rubriques (vocabulaire, grammaire, exercices, quiz, fiche à imprimer).
// La liste des documents est dans data.js (champ documents de chaque thème), les icônes dans etudes-data.js.
(function(){
  const T = COURS[NIV][TH], docs = T.documents || [], z = document.getElementById('docs');
  const lot = (typeof ETUDES!=='undefined' && ETUDES[NIV+'-'+TH]) || {};
  const vu = id => { try{ return localStorage.getItem(`clasp-vu-${NIV}-${TH}-${id}`)==='1'; }catch(e){ return false; } };
  const icoLien = l => /youtu|vimeo|video/i.test(l) ? '🎬' : /\.(png|jpe?g|webp)$/i.test(l) ? '🖼️' : '🔗';
  document.querySelectorAll('.titre-theme').forEach(e=>e.textContent = T.titre);

  // ===== Le parcours (colonne de gauche) =====
  let etapes = docs.map((d,i)=>{
    const E = d.etude ? lot[d.etude] : null, fait = d.etude && vu(d.etude);
    const icone = (E && E.icone) || (d.etude ? '📖' : icoLien(d.lien||''));
    const href = d.etude ? `etude.html?niveau=${NIV}&theme=${TH}&doc=${d.etude}` : d.lien;
    const cible = d.etude ? '' : ' target="_blank" rel="noopener"';
    return `<a class="etape${fait?' etape-faite':''}" href="${href}"${cible}>
      <span class="etape-num">${fait?'✓':i+1}</span>
      <span class="etape-ico">${icone}</span>
      <span class="etape-txt"><span class="etape-label">Document ${i+1}${fait?' · étudié':''}</span><strong>${d.titre}</strong>${d.desc?`<span class="etape-desc">${d.desc}</span>`:''}</span>
      <span class="etape-go">${d.etude?(fait?'Revoir':'Commencer'):'Ouvrir'} →</span></a>`;
  });
  // Sans documents d'étude : le parcours passe par les rubriques du thème
  if(!docs.length) etapes = [['vocabulaire.html','📚','Apprendre le vocabulaire','Les mots du thème, à écouter et à mémoriser.'],
    ['grammaire.html','✏️','Comprendre la grammaire','Les règles du thème expliquées pas à pas.'],
    ['exercices.html','📝','S\'entraîner','Des exercices corrigés, rangés par catégorie.']]
    .map(([h,ic,t,ds],i)=>`<a class="etape" href="${lien(h)}"><span class="etape-num">${i+1}</span><span class="etape-ico">${ic}</span><span class="etape-txt"><span class="etape-label">Étape ${i+1}</span><strong>${t}</strong><span class="etape-desc">${ds}</span></span><span class="etape-go">Commencer →</span></a>`);
  const fleche = '<div class="etape-fleche" aria-hidden="true"><span></span>▼</div>';
  const parcours = `<div class="parcours">${etapes.join(fleche)}${fleche}
    <a class="etape etape-fin" href="${lien('quiz.html')}"><span class="etape-num">🏁</span><span class="etape-txt"><strong>${docs.length?'Bravo, tu as fini le parcours !':'Dernière étape : se tester'}</strong><span class="etape-desc">Vérifie tes connaissances avec le quiz du thème.</span></span><span class="etape-go">Faire le quiz →</span></a>${fleche}
    <a class="etape etape-fin etape-interro" href="${lien('interro.html')}"><span class="etape-num">📋</span><span class="etape-txt"><strong>${lireLS(`clasp-interro-${NIV}-${TH}`)?'Interro rendue : voir ma note':'Pour finir : l\'interrogation'}</strong><span class="etape-desc">Un seul essai, notée sur 20. À faire quand tu te sens prêt(e) !</span></span><span class="etape-go">Passer l'interro →</span></a>
    ${docs.length?'':'<p class="astuce">💡 Les documents d\'étude de ce thème arrivent bientôt.</p>'}</div>`;

  // ===== Les rubriques (colonne de droite) =====
  const nbMots = Object.values(T.vocab||{}).reduce((n,g)=>n+g.length,0);
  const nbQuiz = Object.values(T.quiz||{}).reduce((n,g)=>n+g.length,0);
  const nbEx = (T.exercices||[]).length;
  const cote = `<aside class="cote" aria-label="Rubriques du thème">
    <p class="cote-titre">Les rubriques du thème</p>
    <a class="cote-lien r-voc" href="${lien('vocabulaire.html')}"><span class="cote-ico">📚</span><span><strong>Vocabulaire</strong><small>${nbMots} mots à écouter et retenir</small></span></a>
    <a class="cote-lien r-gram" href="${lien('grammaire.html')}"><span class="cote-ico">✏️</span><span><strong>Grammaire</strong><small>${T.resume?T.resume.gram:'Les règles du thème'}</small></span></a>
    <a class="cote-lien r-ex" href="${lien('exercices.html')}"><span class="cote-ico">📝</span><span><strong>Exercices</strong><small>${nbEx} exercices corrigés</small></span></a>
    <a class="cote-lien r-quiz" href="${lien('quiz.html')}"><span class="cote-ico">🎯</span><span><strong>Quiz</strong><small>${nbQuiz} questions</small></span></a>
    <a class="cote-lien r-interro" href="${lien('interro.html')}"><span class="cote-ico">📋</span><span><strong>Interro</strong><small>${lireLS(`clasp-interro-${NIV}-${TH}`)?'Déjà rendue : voir ma note':'Un seul essai, notée sur 20'}</small></span></a>
    <button class="cote-lien cote-imprimer" id="imprimer" type="button"><span class="cote-ico">🖨️</span><span><strong>Fiche de vocabulaire</strong><small>Tous les mots, à imprimer</small></span></button>
  </aside>`;

  const P = progression(NIV,TH);
  const bilan = `<div class="prog-theme"><div><strong>Ta progression</strong> · ${P.fait} étape${P.fait>1?'s':''} sur ${P.total}${P.quiz?' · quiz réussi ✅':''}</div>${barreProgres(NIV,TH,false)}</div>`;
  z.innerHTML = `${bilan}<div class="theme-page">${parcours}${cote}</div>
    <div id="fiche" class="fiche"><h2>Clasp · ${NIVEAUX[NIV].nom} · ${T.titre} — Vocabulaire</h2>${Object.entries(T.vocab).map(([g,m])=>`<h3>${g}</h3><table>${m.map(([en,fr])=>`<tr><td>${en}</td><td>${fr}</td></tr>`).join('')}</table>`).join('')}</div>`;
  document.getElementById('imprimer').onclick = () => window.print();
})();
