// Exercices à trous du niveau choisi : les phrases sont dans data.js
const EX = COURS[NIV][TH].exercices, exo = document.getElementById('exo');
const norm = t => t.toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();
function afficher(){
  exo.innerHTML = EX.map((x,i)=>{
    const [avant,apres] = x.p.split('___');
    return `<div class="trou" data-i="${i}"><span class="num">${i+1}.</span><span>${avant}</span>
      <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse ${i+1}">
      <span>${apres}</span><span class="aide">(${x.a})</span><div class="corr"></div></div>`;
  }).join('') + `<button class="btn" id="corriger">Corriger</button> <button class="btn" id="refaire" style="display:none">Recommencer</button><div class="retour" id="bilan"></div>`;
  exo.querySelectorAll('input').forEach((inp,i,all)=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault(); (all[i+1]||document.getElementById('corriger')).focus();}}));
  document.getElementById('corriger').onclick = corriger;
  document.getElementById('refaire').onclick = afficher;
}
function corriger(){
  let score=0;
  exo.querySelectorAll('.trou').forEach(d=>{
    const x=EX[d.dataset.i], v=norm(d.querySelector('input').value), ok=x.r.some(r=>norm(r)===v);
    d.classList.toggle('ok',ok); d.classList.toggle('ko',!ok);
    d.querySelector('.corr').textContent = ok ? '✅ '+x.e : `❌ Réponse : ${x.r[0]}. ${x.e}`;
    if(ok) score++;
  });
  const b=document.getElementById('bilan');
  b.innerHTML=`<div class="score">${score} / ${EX.length}</div>`;
  document.getElementById('refaire').style.display='inline-block';
  if(score/EX.length>=.6) confettis();
}
afficher();
