// Documents d'étude du thème : la liste est dans data.js (champ documents de chaque thème)
(function(){
  const T = COURS[NIV][TH], docs = T.documents || [], z = document.getElementById('docs');
  const ico = l => /\.pdf$/i.test(l) ? '📕' : /\.(docx?|odt)$/i.test(l) ? '📘' : /\.(pptx?|odp)$/i.test(l) ? '📙' : /\.(png|jpe?g|webp)$/i.test(l) ? '🖼️' : '🔗';
  let html = T.introDocs ? `<p class="astuce">🧭 ${T.introDocs}</p>` : '';
  html += '<div class="cartes docs">';
  // Un document avec une page d'étude (champ etude) s'ouvre dans le site ; les autres ouvrent le fichier ou le lien
  html += docs.map(d=>d.etude
    ? `<div class="carte doc doc-etude"><div class="emoji">📖</div><h2>${d.titre}</h2>${d.desc?`<p>${d.desc}</p>`:''}<a class="btn" href="etude.html?niveau=${NIV}&theme=${TH}&doc=${d.etude}">Étudier le document →</a>${d.pdf?`<a class="doc-ouvrir" href="${d.pdf}" target="_blank" rel="noopener">⬇️ Télécharger le PDF</a>`:''}</div>`
    : `<a class="carte doc" href="${d.lien}" target="_blank" rel="noopener"><div class="emoji">${ico(d.lien)}</div><h2>${d.titre}</h2>${d.desc?`<p>${d.desc}</p>`:''}<span class="doc-ouvrir">Ouvrir →</span></a>`).join('');
  // Fiche générée automatiquement à partir du vocabulaire du thème
  html += `<div class="carte doc"><div class="emoji">🖨️</div><h2>Fiche de vocabulaire</h2><p>Tous les mots du thème, prêts à imprimer.</p><button class="btn" id="imprimer">Imprimer la fiche</button></div>`;
  html += '</div>';
  if(!docs.length) html += `<p class="astuce">💡 D'autres documents d'étude seront bientôt ajoutés pour ce thème.</p>`;
  html += `<div id="fiche" class="fiche"><h2>Clasp · ${NIVEAUX[NIV].nom} · ${T.titre} — Vocabulaire</h2>${Object.entries(T.vocab).map(([g,m])=>`<h3>${g}</h3><table>${m.map(([en,fr])=>`<tr><td>${en}</td><td>${fr}</td></tr>`).join('')}</table>`).join('')}</div>`;
  z.innerHTML = html;
  document.getElementById('imprimer').onclick = () => window.print();
})();
