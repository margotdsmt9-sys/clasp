// ===== Exercice « résumé à trous » en glisser-déposer (souris, doigt ou clavier) =====
// ex = { titre, consigne, texte: "… [[mot]] …", intrus: ["mot", …] }
function exerciceTrous(z, ex){
  const echap = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const bons = [...ex.texte.matchAll(/\[\[([^\]]+)\]\]/g)].map(m=>m[1]);
  const melange = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  let choisi = null, place = null;

  function construire(){
    let k = 0;
    const texte = echap(ex.texte).replace(/\[\[([^\]]+)\]\]/g, () => `<span class="case-vide" data-i="${k++}" tabindex="0" role="button" aria-label="Trou ${k}"></span>`);
    z.innerHTML = `<h2>🧩 ${ex.titre||'Texte à trous'}</h2>
      <p class="consigne-trous">${ex.consigne||''}</p>
      <div class="banque">${melange([...bons, ...(ex.intrus||[])]).map(m=>`<span class="etiquette" tabindex="0" role="button">${echap(m)}</span>`).join('')}</div>
      <p class="texte-trous">${texte}</p>
      <div class="boutons-trous"><button class="btn" data-act="verifier">✅ Vérifier</button> <button class="btn btn-clair" data-act="solution">👀 Voir la correction</button> <button class="btn btn-clair" data-act="recommencer">🔄 Recommencer</button></div>
      <p class="score-trous" aria-live="polite"></p>`;
    choisi = null;
    z.querySelectorAll('.etiquette').forEach(brancherEtiquette);
    z.querySelectorAll('.case-vide').forEach(t=>{
      t.addEventListener('click', ()=>clicTrou(t));
      t.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); clicTrou(t); } });
    });
  }
  const banque = () => z.querySelector('.banque');
  function nettoyer(){ z.querySelectorAll('.case-vide').forEach(t=>t.classList.remove('juste','faux')); z.querySelector('.score-trous').textContent=''; }
  function selectionner(e){ z.querySelectorAll('.etiquette.choisie').forEach(x=>x.classList.remove('choisie')); choisi = e; if(e) e.classList.add('choisie'); z.classList.toggle('en-choix', !!e); }
  function poser(et, trou){
    nettoyer();
    const ancien = trou.querySelector('.etiquette');
    if(ancien && ancien!==et){ banque().appendChild(ancien); }
    trou.appendChild(et); trou.classList.add('rempli');
    z.querySelectorAll('.case-vide').forEach(t=>{ if(!t.querySelector('.etiquette')) t.classList.remove('rempli'); });
    selectionner(null);
  }
  function rendre(et){ nettoyer(); banque().appendChild(et); z.querySelectorAll('.case-vide').forEach(t=>{ if(!t.querySelector('.etiquette')) t.classList.remove('rempli'); }); selectionner(null); }
  function clicTrou(t){
    if(choisi) return poser(choisi, t);
    const et = t.querySelector('.etiquette'); if(et) rendre(et);
  }
  function brancherEtiquette(et){
    et.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); e.stopPropagation(); if(et.closest('.case-vide')) rendre(et); else selectionner(choisi===et?null:et); } });
    et.addEventListener('pointerdown', e=>{
      if(e.button!==0) return;
      e.preventDefault(); e.stopPropagation();
      const r = et.getBoundingClientRect(), dx = e.clientX-r.left, dy = e.clientY-r.top;
      const x0 = e.clientX, y0 = e.clientY; let fantome = null;
      const bouge = ev => {
        if(!fantome && Math.hypot(ev.clientX-x0, ev.clientY-y0) < 6) return;
        if(!fantome){ fantome = et.cloneNode(true); fantome.classList.add('fantome'); fantome.style.width = r.width+'px'; document.body.appendChild(fantome); et.classList.add('en-vol'); }
        fantome.style.left = (ev.clientX-dx)+'px'; fantome.style.top = (ev.clientY-dy)+'px';
        z.querySelectorAll('.case-vide.survol').forEach(t=>t.classList.remove('survol'));
        fantome.hidden = true; const sous = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.case-vide'); fantome.hidden = false;
        if(sous && z.contains(sous)) sous.classList.add('survol');
      };
      const lache = ev => {
        removeEventListener('pointermove', bouge); removeEventListener('pointerup', lache); removeEventListener('pointercancel', lache);
        if(!fantome){ // simple clic / toucher : sélectionner, ou renvoyer dans la banque
          if(et.closest('.case-vide')) rendre(et); else selectionner(choisi===et?null:et);
          return;
        }
        fantome.hidden = true; const cible = document.elementFromPoint(ev.clientX, ev.clientY); fantome.remove(); et.classList.remove('en-vol');
        z.querySelectorAll('.case-vide.survol').forEach(t=>t.classList.remove('survol'));
        const trou = cible?.closest('.case-vide'), versBanque = cible?.closest('.banque');
        if(trou && z.contains(trou)) poser(et, trou); else if(versBanque && et.closest('.case-vide')) rendre(et);
      };
      addEventListener('pointermove', bouge); addEventListener('pointerup', lache); addEventListener('pointercancel', lache);
    });
  }
  z.addEventListener('click', e=>{
    const act = e.target.dataset.act; if(!act) return;
    const trous = [...z.querySelectorAll('.case-vide')];
    if(act==='recommencer') return construire();
    if(act==='solution'){
      z.querySelectorAll('.case-vide .etiquette').forEach(et=>banque().appendChild(et));
      trous.forEach((t,i)=>{ const et = [...banque().querySelectorAll('.etiquette')].find(x=>x.textContent===bons[i]); if(et) poser(et, t); });
    }
    let ok = 0;
    trous.forEach((t,i)=>{ const et = t.querySelector('.etiquette'); const juste = et && et.textContent===bons[i]; if(juste) ok++; t.classList.toggle('juste', !!juste); t.classList.toggle('faux', !!et && !juste); if(act==='solution') t.classList.add('juste'); });
    const sc = z.querySelector('.score-trous');
    if(act==='solution'){ sc.textContent = '📘 Voici la correction. Clique sur « Recommencer » pour réessayer.'; return; }
    const vides = trous.filter(t=>!t.querySelector('.etiquette')).length;
    sc.textContent = ok===bons.length ? `🎉 Bravo ! ${ok}/${bons.length} : tout est juste !` : `${ok}/${bons.length} bonnes réponses.` + (vides?` Il reste ${vides} trou${vides>1?'s':''} à remplir.`:'') + (trous.some(t=>t.classList.contains('faux'))?' Les mots en rouge sont mal placés : touche-les pour les renvoyer dans la liste.':'');
    if(ok===bons.length && typeof confettis==='function') confettis();
  });
  construire();
}
