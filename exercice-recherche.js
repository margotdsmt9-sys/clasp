// ===== Exercice « Chasse aux mots » : retrouver dans le texte le mot qui correspond à un indice =====
// rc = { titre, consigne, mots: [ [indice en français, [réponses acceptées]] , … ] }
function exerciceRecherche(z, rc, zoneTexte){
  const echap = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const norm = s => s.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z'\- ]/g,'').trim();
  const motsTexte = () => [...zoneTexte.querySelectorAll('.w,.mot-vo')];
  const texteMot = el => (el.classList.contains('mot-vo') ? el.firstChild.textContent : el.textContent).toLowerCase();
  // Retrouve les endroits du texte où apparaît une réponse (y compris les mots composés avec trait d'union)
  function reperer(rep){
    const parts = rep.toLowerCase().split('-'), els = motsTexte(), res = [];
    els.forEach((el,i)=>{ if(parts.every((p,k)=>els[i+k] && texteMot(els[i+k])===p)) for(let k=0;k<parts.length;k++) res.push(els[i+k]); });
    return res;
  }
  function allumer(els, cls){
    zoneTexte.querySelectorAll('.'+cls).forEach(e=>e.classList.remove(cls));
    if(!els.length) return;
    els.forEach(e=>e.classList.add(cls));
    els[0].scrollIntoView({behavior:'smooth', block:'center'});
    setTimeout(()=>els.forEach(e=>e.classList.remove(cls)), 4000);
  }
  z.innerHTML = `<h2>🔍 ${rc.titre||'Chasse aux mots'}</h2>
    <p class="consigne-trous">${rc.consigne||''}</p>
    <ol class="liste-recherche">${rc.mots.map(([ind],i)=>`<li data-i="${i}">
      <span class="indice-rech">${echap(ind)}</span>
      <span class="saisie-rech"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="mot anglais…" aria-label="Réponse ${i+1}">
      <button class="petit-btn" data-act="indice" title="Montrer le paragraphe">💡 Indice</button>
      <button class="petit-btn voir" data-act="voir" title="Voir le mot dans le texte" hidden>👀 Dans le texte</button></span></li>`).join('')}</ol>
    <div class="boutons-trous"><button class="btn btn-clair" data-act="solution">👀 Voir les réponses</button> <button class="btn btn-clair" data-act="recommencer">🔄 Recommencer</button></div>
    <p class="score-trous" aria-live="polite"></p>`;
  const lis = [...z.querySelectorAll('.liste-recherche li')];
  function score(){
    const ok = lis.filter(li=>li.classList.contains('juste')).length, sc = z.querySelector('.score-trous');
    sc.textContent = ok ? `${ok}/${lis.length} mots trouvés` + (ok===lis.length?' : bravo, tu as tout trouvé ! 🎉':'') : '';
    if(ok===lis.length && !z.dataset.fini){ z.dataset.fini = 1; if(typeof confettis==='function') confettis(); }
  }
  lis.forEach(li=>{
    const i = +li.dataset.i, bonnes = rc.mots[i][1], inp = li.querySelector('input');
    inp.addEventListener('input', ()=>{
      const v = norm(inp.value), juste = bonnes.some(b=>norm(b)===v);
      li.classList.toggle('juste', juste);
      li.classList.toggle('faux', !juste && v.length >= Math.min(...bonnes.map(b=>b.length)) && !bonnes.some(b=>norm(b).startsWith(v)));
      li.querySelector('.voir').hidden = !juste;
      if(juste) inp.blur();
      score();
    });
    inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ const s = lis[i+1]?.querySelector('input'); if(s) s.focus(); } });
  });
  z.addEventListener('click', e=>{
    const act = e.target.dataset.act; if(!act) return;
    const li = e.target.closest('li');
    if(act==='indice'){
      const bonnes = rc.mots[+li.dataset.i][1];
      const el = bonnes.map(reperer).find(x=>x.length)?.[0];
      const p = el?.closest('p');
      if(p) allumer([p], 'para-indice');
    }
    if(act==='voir'){ const v = norm(li.querySelector('input').value); allumer(reperer(v), 'mot-trouve'); }
    if(act==='solution'){ lis.forEach(l=>{ const inp = l.querySelector('input'); inp.value = rc.mots[+l.dataset.i][1][0]; inp.dispatchEvent(new Event('input')); }); z.dataset.fini = 1; }
    if(act==='recommencer'){ delete z.dataset.fini; lis.forEach(l=>{ l.querySelector('input').value=''; l.classList.remove('juste','faux'); l.querySelector('.voir').hidden = true; }); score(); }
  });
}
