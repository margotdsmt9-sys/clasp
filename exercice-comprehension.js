// ===== Compréhension interactive : vrai/faux, QCM et remise dans l'ordre, avec correction immédiate =====
// items = [ {type:'vf', q, rep:true|false, why}, {type:'qcm', q, choix:[bonne, autre, …], why}, {type:'ordre', q, etapes:[dans le bon ordre]} ]
// Pour un QCM, la bonne réponse est toujours écrite en premier : le site mélange les choix.
function exerciceComprehension(z, items){
  const echap = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const melange = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  const melangeDifferent = a => { if(a.length<2) return [...a]; let m; do{ m = melange(a); }while(m.every((x,i)=>x===a[i])); return m; };
  let points = {};

  function construire(){
    points = {};
    z.innerHTML = `<h2>🎯 As-tu bien compris ?</h2>
      <p class="consigne-trous">Réponds aux questions : la correction s'affiche tout de suite. Tu peux relire le texte au-dessus à tout moment.</p>
      <ol class="comp-liste">${items.map((it,i)=>`<li class="comp-item" data-i="${i}">${bloc(it,i)}<p class="comp-retour" aria-live="polite"></p></li>`).join('')}</ol>
      <div class="comp-bas"><p class="score-trous"></p><button class="btn btn-clair" data-act="refaire">🔄 Recommencer</button></div>`;
    z.querySelectorAll('.comp-item').forEach(li=>brancher(li, items[+li.dataset.i]));
    majScore();
  }
  function bloc(it){
    if(it.type==='vf') return `<span class="comp-tag">Vrai ou faux ?</span><p class="comp-q">${echap(it.q)}</p>
      <div class="comp-choix"><button data-v="true">✔️ True</button><button data-v="false">✖️ False</button></div>`;
    if(it.type==='qcm') return `<span class="comp-tag">Choisis la bonne réponse</span><p class="comp-q">${echap(it.q)}</p>
      <div class="comp-choix colonne">${melange(it.choix.map((c,k)=>[c,k])).map(([c,k])=>`<button data-k="${k}">${echap(c)}</button>`).join('')}</div>`;
    if(it.type==='ordre') return `<span class="comp-tag">Remets dans l'ordre</span><p class="comp-q">${echap(it.q||"Remets les événements dans l'ordre de l'histoire.")}</p>
      <ul class="comp-ordre">${melangeDifferent(it.etapes.map((e,k)=>[e,k])).map(([e,k])=>`<li data-k="${k}"><span class="ordre-txt">${echap(e)}</span><span class="ordre-fl"><button data-m="-1" aria-label="Monter">▲</button><button data-m="1" aria-label="Descendre">▼</button></span></li>`).join('')}</ul>
      <button class="petit-btn" data-act="verifier-ordre">✅ Vérifier l'ordre</button>`;
    return '';
  }
  function retour(li, juste, why, bonneTexte){
    li.classList.remove('juste','faux'); li.classList.add(juste?'juste':'faux');
    li.querySelector('.comp-retour').innerHTML = (juste?'✅ <strong>Bravo !</strong> ':'❌ <strong>Pas tout à fait.</strong> ') + (!juste && bonneTexte ? 'Réponse : <em>'+echap(bonneTexte)+'</em>. ' : '') + (why?echap(why):'');
  }
  function brancher(li, it){
    const i = li.dataset.i;
    if(it.type==='vf' || it.type==='qcm'){
      li.querySelectorAll('.comp-choix button').forEach(b=>b.addEventListener('click', ()=>{
        if(li.dataset.fait) return; li.dataset.fait = 1;
        const juste = it.type==='vf' ? (b.dataset.v==='true')===it.rep : b.dataset.k==='0';
        li.querySelectorAll('.comp-choix button').forEach(x=>{ x.disabled = true;
          const bonne = it.type==='vf' ? (x.dataset.v==='true')===it.rep : x.dataset.k==='0';
          if(bonne) x.classList.add('bonne'); });
        if(!juste) b.classList.add('mauvaise');
        points[i] = juste ? 1 : 0;
        retour(li, juste, it.why, it.type==='vf' ? (it.rep?'True':'False') : it.choix[0]);
        majScore();
      }));
    }
    if(it.type==='ordre'){
      const ul = li.querySelector('.comp-ordre');
      ul.addEventListener('click', e=>{
        const m = e.target.dataset.m; if(!m || li.dataset.fait) return;
        const ligne = e.target.closest('li');
        if(m==='-1' && ligne.previousElementSibling) ul.insertBefore(ligne, ligne.previousElementSibling);
        if(m==='1' && ligne.nextElementSibling) ul.insertBefore(ligne.nextElementSibling, ligne);
        ligne.classList.remove('bouge'); void ligne.offsetWidth; ligne.classList.add('bouge');
        li.classList.remove('faux'); li.querySelector('.comp-retour').textContent = '';
        ul.querySelectorAll('li').forEach(x=>x.classList.remove('ok','ko'));
      });
      li.querySelector('[data-act=verifier-ordre]').addEventListener('click', ()=>{
        if(li.dataset.fait) return;
        const lignes = [...ul.querySelectorAll('li')];
        let bien = 0; lignes.forEach((x,pos)=>{ const ok = +x.dataset.k===pos; x.classList.toggle('ok',ok); x.classList.toggle('ko',!ok); if(ok) bien++; });
        const juste = bien===lignes.length;
        if(!(i in points)) points[i] = juste ? 1 : 0; // le premier essai compte pour le score
        if(juste){ li.dataset.fait = 1; li.querySelectorAll('button').forEach(b=>b.disabled=true); retour(li, true, it.why || ''); }
        else { li.classList.add('faux'); li.querySelector('.comp-retour').innerHTML = `❌ <strong>${bien}/${lignes.length} bien placés.</strong> Les étapes en rouge ne sont pas à la bonne place : déplace-les et vérifie encore.`; }
        majScore();
      });
    }
  }
  function majScore(){
    const n = Object.keys(points).length, ok = Object.values(points).reduce((a,b)=>a+b,0);
    const sc = z.querySelector('.score-trous');
    sc.textContent = n<items.length ? (n?`Score : ${ok}/${n} (encore ${items.length-n} question${items.length-n>1?'s':''})`:'') :
      `Score final : ${ok}/${items.length}. ` + (ok===items.length?'🎉 Parfait !':ok>=items.length*0.6?'👍 Bien joué !':'💪 Relis le texte et recommence !');
    if(n===items.length && ok===items.length && !z.dataset.fete){ z.dataset.fete = 1; if(typeof confettis==='function') confettis(); }
  }
  z.addEventListener('click', e=>{ if(e.target.dataset.act==='refaire'){ delete z.dataset.fete; construire(); } });
  construire();
}
