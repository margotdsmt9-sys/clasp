// Quiz (QCM) du niveau choisi : les questions sont dans data.js
const QZ = COURS[NIV][TH].quiz;
const choixEl=document.getElementById('quiz-choix'), quizEl=document.getElementById('quiz');
let questions=[], i=0, score=0, nom='';
function melanger(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);}
function lancer(n){
  nom=n; questions=melanger(QZ[n]); i=0; score=0;
  choixEl.querySelectorAll('button').forEach(b=>b.classList.toggle('actif',b.textContent===n));
  question();
}
function question(){
  const Q=questions[i];
  quizEl.innerHTML=`<div class="progres"><div style="width:${i/questions.length*100}%"></div></div>
  <p>Question ${i+1} / ${questions.length}</p><div class="question">${Q.q}</div><div class="choix"></div><div class="retour"></div>`;
  const ch=quizEl.querySelector('.choix');
  Q.c.forEach((txt,k)=>{
    const b=document.createElement('button'); b.textContent=txt;
    b.onclick=()=>repondre(k); ch.appendChild(b);
  });
}
function repondre(k){
  const Q=questions[i], btns=quizEl.querySelectorAll('.choix button'), ret=quizEl.querySelector('.retour');
  btns.forEach(b=>b.disabled=true);
  btns[Q.r].classList.add('bon');
  const E={type:'qcm',niv:NIV,th:TH,q:Q.q,c:Q.c,r:Q.r,e:Q.e}; if(typeof ERREURS!=='undefined'){ k===Q.r ? ERREURS.reussir(E) : ERREURS.noter(E); }
  if(k===Q.r){score++; ret.innerHTML='✅ Bravo ! '+Q.e; ret.style.color='var(--vert)';}
  else{btns[k].classList.add('faux'); ret.innerHTML='❌ Pas tout à fait. '+Q.e; ret.style.color='var(--rouge)';}
  const s=document.createElement('button'); s.className='btn';
  s.textContent= i<questions.length-1 ? 'Question suivante →' : 'Voir mon score';
  s.onclick=()=>{i++; i<questions.length?question():fin();};
  quizEl.appendChild(s);
}
function fin(){
  const pct=Math.round(score/questions.length*100);
  const msg= pct===100?'Parfait ! 🏆': pct>=60?'Bien joué ! 👍':'Continue à t\'entraîner, tu vas y arriver ! 💪';
  quizEl.innerHTML=`<div class="progres"><div style="width:100%"></div></div><h2>Ton score</h2><div class="score">${score} / ${questions.length}</div><p>${msg}</p><a class="btn vers-interro" href="${lien('interro.html')}">📋 Prêt(e) ? Passe l'interro du thème →</a>`;
  if(pct>=60) confettis();
  const cle=`clasp-quiz-${NIV}-${TH}-${nom}`; if(pct>(+lireLS(cle)||0)) ecrireLS(cle,pct); // meilleur score, pour la progression
  const r=document.createElement('button'); r.className='btn'; r.textContent='Recommencer'; r.onclick=()=>lancer(nom); quizEl.appendChild(r);
}
Object.keys(QZ).forEach(n=>{const b=document.createElement('button'); b.textContent=n; b.onclick=()=>lancer(n); choixEl.appendChild(b);});
lancer(Object.keys(QZ)[0]);
