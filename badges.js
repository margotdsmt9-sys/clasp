// ===== Badges et défi de la semaine (page Mon bilan, côté élève) =====
// Tout est calculé à partir de ce qui est déjà enregistré sur l'appareil (localStorage).
(function(){
  if(/code=/.test(location.hash)) return;
  const ancre = document.querySelector('.bl-envoi'); if(!ancre) return;
  const lj = k => { try{ return JSON.parse(lireLS(k)); }catch(e){ return null; } };
  const jours = (lj('clasp-jours')||[]).slice().sort();
  const iso = d => d.toISOString().slice(0,10);
  // série de jours consécutifs (jusqu'à aujourd'hui ou hier)
  let serie=0, meilleure=0, prec=null;
  jours.forEach(j=>{ const d=new Date(j+'T12:00:00'); if(prec && (d-prec)/864e5<1.5) serie++; else serie=1; meilleure=Math.max(meilleure,serie); prec=d; });
  const hier=new Date(); hier.setDate(hier.getDate()-1);
  const serieActuelle = jours.length && (jours[jours.length-1]===iso(new Date())||jours[jours.length-1]===iso(hier)) ? serie : 0;
  // données des thèmes
  let chap=0, interro=[], quizParfait=false, mots=0;
  Object.keys(COURS).forEach(k=>Object.keys(COURS[k]).forEach(t=>{
    try{ if(progression(k,t).pct>=100) chap++; }catch(e){}
    const it=lj(`clasp-interro-${k}-${t}`); if(it&&it.s!=null) interro.push(+it.s);
    Object.keys(COURS[k][t].quiz||{}).forEach(n=>{ if(+lireLS(`clasp-quiz-${k}-${t}-${n}`)>=100) quizParfait=true; });
    const L=lj(`clasp-leitner-${k}-${t}`)||{}; mots+=Object.values(L).filter(x=>x&&x.b>=4).length;
  }));
  const jeux=lj('clasp-jeux')||{}, tot=lj('clasp-totaux')||{};
  const recordMax=Math.max(0,...Object.values(jeux.records||{}));
  const B = [
    ['👣','Premier pas','Venir une première fois sur Clasp', jours.length>=1],
    ['🔥','Sur ta lancée','3 jours de suite', meilleure>=3],
    ['🗓️','Assidu(e)','7 jours de suite', meilleure>=7],
    ['🌳','Fidèle','20 jours de travail en tout', jours.length>=20],
    ['📗','Chapitre bouclé','Terminer tout un chapitre', chap>=1],
    ['📚','Grand lecteur','Terminer 3 chapitres', chap>=3],
    ['💯','Sans faute','100 % à un quiz', quizParfait],
    ['📋','Interro réussie','15/20 ou plus à une interro', interro.some(n=>n>=15)],
    ['🏆','20 sur 20','La note parfaite à une interro', interro.some(n=>n>=20)],
    ['🔤','Collectionneur','25 mots maîtrisés', mots>=25],
    ['🧠','Dictionnaire vivant','100 mots maîtrisés', mots>=100],
    ['🔁','Réviseur','5 séances de révision', (tot.seances||0)>=5],
    ['🎮','Joueur','10 parties de jeux', (jeux.parties||0)>=10],
    ['⏱️','Rapide comme l\'éclair','15 points au contre la montre', recordMax>=15],
  ];
  // Défi de la semaine : change chaque lundi
  const sem=lj('clasp-semaine')||{}, w=semaineISO(), cette = sem.w===w ? sem : {};
  const lundi=new Date(); lundi.setDate(lundi.getDate()-((lundi.getDay()+6)%7));
  const joursSem=jours.filter(j=>j>=iso(lundi)).length;
  const DEFIS=[
    ['Viens travailler sur Clasp 3 jours cette semaine', joursSem, 3],
    ['Fais 2 séances dans « Réviser » cette semaine', cette.seances||0, 2],
    ['Joue 5 parties dans l\'onglet Jeux cette semaine', cette.jeux||0, 5],
    ['Viens 4 jours et fais 1 séance de révision', Math.min(joursSem,4)+Math.min(cette.seances||0,1), 5],
  ];
  const n=+w.split('-')[1], [txt,val,but]=DEFIS[n%DEFIS.length], pct=Math.min(100,Math.round(val/but*100));
  const ok=B.filter(b=>b[3]).length;
  const div=document.createElement('div'); div.className='regle bg-bloc';
  div.innerHTML=`<h2>🏅 Mes badges <small>${ok} / ${B.length}</small></h2>
    <div class="bg-defi ${pct>=100?'reussi':''}"><strong>🎯 Défi de la semaine :</strong> ${txt}
      <div class="bg-barre"><span style="width:${pct}%"></span></div><small>${pct>=100?'✅ Défi réussi, bravo !':`${Math.min(val,but)} / ${but}`}</small></div>
    ${serieActuelle>1?`<p class="bg-serie">🔥 Tu es venu(e) <strong>${serieActuelle} jours de suite</strong>, continue !</p>`:''}
    <div class="bg-grille">${B.map(([e,t,d,g])=>`<div class="bg-badge ${g?'gagne':''}" title="${d}"><span>${g?e:'🔒'}</span><strong>${t}</strong><small>${d}</small></div>`).join('')}</div>`;
  ancre.parentNode.insertBefore(div, ancre);
})();
