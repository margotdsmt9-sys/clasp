// ===== Interrogation de fin de chapitre =====
// interro.html?niveau=…&theme=… : un seul essai, corrigée à la fin, note sur 20.
// Tirage fixe par thème (même interro pour toute la classe), construit depuis data.js :
//   A. 8 mots de vocabulaire (FR → EN, à écrire)          8 pts
//   B. 6 phrases à compléter (exercices du thème)          6 pts
//   C. 6 questions à choix (quiz du thème)                 6 pts
//   D. Une courte question d'expression écrite (non notée, gardée pour le prof)
// Résultat gardé dans clasp-interro-NIV-TH : {s, d, rep}
(function(){
  const z = document.getElementById('interro'); if(!z) return;
  const T = COURS[NIV][TH], CLE = `clasp-interro-${NIV}-${TH}`;
  const echap = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const norm = t => String(t||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[’`]/g,"'").replace(/[.!?,;:]/g,'').replace(/\s+/g,' ').trim();
  const sansArticle = t => norm(t).replace(/^(a|an|the|to) /,'');

  // Tirage pseudo-aléatoire fixe pour un thème
  let graine = [...(NIV+'-'+TH+'-clasp')].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0, 7);
  const alea = () => (graine = (graine*1103515245+12345)>>>0) / 4294967296;
  const tirer = (liste,n) => { const l=liste.slice(); for(let i=l.length-1;i>0;i--){ const j=Math.floor(alea()*(i+1)); [l[i],l[j]]=[l[j],l[i]]; } return l.slice(0,n); };

  const mots = Object.values(T.vocab||{}).flat().filter(m=>Array.isArray(m)&&m[0]&&m[1]&&m[0].split(' ').length<=4 && !/[.!?]/.test(m[0]));
  const A = tirer(mots,8);
  const B = tirer((T.exercices||[]).filter(e=>e.p&&e.r), 6);
  const C = tirer(Object.values(T.quiz||{}).flat().filter(q=>q.c&&q.r!==undefined), 6);
  const D = {
    a1: "In 3 or 4 sentences, say what you learnt in this chapter and what you liked.",
    b1: "In about 60 words, explain what this chapter taught you and give your opinion.",
    c1: "In about 100 words, sum up the key ideas of this chapter and discuss one of them."
  }[NIV] || "Write a few sentences about this chapter.";
  const total = A.length + B.length + C.length;
  const sur20 = n => Math.round(n/total*20*2)/2;

  let fait = null; try{ fait = JSON.parse(lireLS(CLE)); }catch(e){}
  if(!A.length && !B.length && !C.length){ z.innerHTML = `<p>Pas encore d'interrogation pour ce thème.</p>`; return; }

  const titreTh = `<p class="it-intro">Interrogation sur <strong>${echap(T.titre)}</strong> · ${total} questions notées sur 20${D?' + une question d\'expression écrite':''}.</p>`;

  function formulaire(){
    z.innerHTML = `${titreTh}
    <div class="regle it-regles"><p>⚠️ <strong>Un seul essai.</strong> Tu n'as pas de correction avant la fin. Prends ton temps, relis-toi, puis clique sur « Rendre ma copie ».</p>
      <p><label>Prénom : <input id="it-nom" value="${echap(lireLS('clasp-eleve-nom')||'')}"></label> <label>Classe : <input id="it-classe" value="${echap(lireLS('clasp-eleve-classe')||'')}" size="6"></label></p></div>
    ${A.length?`<section class="regle r-voc it-partie"><h2>A. Vocabulary <small>(${A.length} pts)</small></h2><p class="et-consigne">Write the English word.</p>
      ${A.map((m,i)=>`<p class="it-q"><span>${i+1}. ${echap(m[1])}</span> <input data-a="${i}" autocomplete="off" spellcheck="false"></p>`).join('')}</section>`:''}
    ${B.length?`<section class="regle r-gram it-partie"><h2>B. Grammar <small>(${B.length} pts)</small></h2><p class="et-consigne">Complete the sentences.</p>
      ${B.map((e,i)=>`<p class="it-q">${i+1}. ${echap(e.p).replace('___',`<input data-b="${i}" autocomplete="off" spellcheck="false" size="12">`)} ${e.a?`<small class="it-aide">(${echap(e.a)})</small>`:''}</p>`).join('')}</section>`:''}
    ${C.length?`<section class="regle r-quiz it-partie"><h2>C. Choose the right answer <small>(${C.length} pts)</small></h2>
      ${C.map((q,i)=>`<div class="it-q"><p>${i+1}. ${echap(q.q)}</p><div class="it-choix">${q.c.map((c,j)=>`<label><input type="radio" name="c${i}" value="${j}"> ${echap(c)}</label>`).join('')}</div></div>`).join('')}</section>`:''}
    <section class="regle r-ex it-partie"><h2>D. Writing <small>(non noté)</small></h2><p class="et-consigne">${echap(D)}</p><textarea id="it-ecrit" rows="5"></textarea></section>
    <p class="it-rendre"><button class="btn" id="it-go">📤 Rendre ma copie</button></p>`;
    document.getElementById('it-go').onclick = rendre;
  }

  function rendre(){
    const vides = [...z.querySelectorAll('input[data-a],input[data-b]')].filter(x=>!x.value.trim()).length
      + C.filter((q,i)=>!z.querySelector(`input[name=c${i}]:checked`)).length;
    if(vides && !z.querySelector('.it-confirme')){
      const p=document.createElement('p'); p.className='it-confirme';
      p.textContent=`Il te reste ${vides} réponse${vides>1?'s':''} vide${vides>1?'s':''}. Clique encore sur « Rendre ma copie » pour confirmer.`;
      document.getElementById('it-go').before(p); return;
    }
    const rep = {
      a: A.map((m,i)=>z.querySelector(`[data-a="${i}"]`).value),
      b: B.map((e,i)=>z.querySelector(`[data-b="${i}"]`).value),
      c: C.map((q,i)=>{ const x=z.querySelector(`input[name=c${i}]:checked`); return x?+x.value:-1; }),
      d: document.getElementById('it-ecrit').value
    };
    const nom=document.getElementById('it-nom').value.trim(), cl=document.getElementById('it-classe').value.trim();
    if(nom) ecrireLS('clasp-eleve-nom',nom); if(cl) ecrireLS('clasp-eleve-classe',cl);
    fait = { s: sur20(points(rep).n), d: new Date().toISOString().slice(0,10), rep };
    ecrireLS(CLE, JSON.stringify(fait));
    if(typeof ERREURS!=='undefined'){ const p=points(rep);
      A.forEach((m,i)=>{ if(!p.okA[i]) ERREURS.noter({type:'mot',niv:NIV,th:TH,q:m[1],r:[m[0]]}); });
      B.forEach((e,i)=>{ if(!p.okB[i]) ERREURS.noter({type:'trou',niv:NIV,th:TH,q:e.p,a:e.a,r:e.r,e:e.e}); });
      C.forEach((q,i)=>{ if(!p.okC[i]) ERREURS.noter({type:'qcm',niv:NIV,th:TH,q:q.q,c:q.c,r:q.r,e:q.e}); }); }
    resultat(); scrollTo({top:0,behavior:'smooth'});
  }

  function points(rep){
    const okA = A.map((m,i)=>{ const r=sansArticle(rep.a[i]); return !!r && m[0].split(/\s*[\/;]\s*/).some(x=>sansArticle(x)===r); });
    const okB = B.map((e,i)=>e.r.some(x=>norm(x)===norm(rep.b[i])));
    const okC = C.map((q,i)=>rep.c[i]===q.r);
    return { okA, okB, okC, n: [...okA,...okB,...okC].filter(Boolean).length };
  }

  function resultat(){
    const rep = fait.rep||{a:[],b:[],c:[],d:''}, p = points(rep);
    const ligne = (ok,txt,corr) => `<p class="it-q ${ok?'it-ok':'it-ko'}">${ok?'✅':'❌'} ${txt}${ok?'':` <span class="it-corr">→ ${corr}</span>`}</p>`;
    z.innerHTML = `${titreTh}
    <div class="regle it-note"><p class="it-score">${fait.s} <small>/ 20</small></p>
      <p>${fait.s>=16?'Excellent travail ! 🌟':fait.s>=12?'Bon travail ! 👍':fait.s>=10?'C\'est la moyenne, revois les erreurs ci-dessous.':'Revois le vocabulaire et la grammaire du chapitre, puis demande de l\'aide si besoin.'}</p>
      <p class="it-meta">${echap(lireLS('clasp-eleve-nom')||'')} ${lireLS('clasp-eleve-classe')?'· '+echap(lireLS('clasp-eleve-classe')):''} · rendue le ${new Date(fait.d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</p>
      <p class="it-boutons"><button class="btn" onclick="print()">🖨️ Imprimer</button> <a class="btn" href="bilan.html">📋 Mon bilan pour le prof</a></p></div>
    ${A.length?`<section class="regle r-voc it-partie"><h2>A. Vocabulary · ${p.okA.filter(Boolean).length}/${A.length}</h2>
      ${A.map((m,i)=>ligne(p.okA[i], `${echap(m[1])} : <em>${echap(rep.a[i]||'—')}</em>`, `<strong>${echap(m[0])}</strong>`)).join('')}</section>`:''}
    ${B.length?`<section class="regle r-gram it-partie"><h2>B. Grammar · ${p.okB.filter(Boolean).length}/${B.length}</h2>
      ${B.map((e,i)=>ligne(p.okB[i], echap(e.p).replace('___',`<em>${echap(rep.b[i]||'—')}</em>`), `<strong>${echap(e.r[0])}</strong>${e.e?` <small>${echap(e.e)}</small>`:''}`)).join('')}</section>`:''}
    ${C.length?`<section class="regle r-quiz it-partie"><h2>C. Choose the right answer · ${p.okC.filter(Boolean).length}/${C.length}</h2>
      ${C.map((q,i)=>ligne(p.okC[i], `${echap(q.q)} <em>${rep.c[i]>=0?echap(q.c[rep.c[i]]):'—'}</em>`, `<strong>${echap(q.c[q.r])}</strong>${q.e?` <small>${echap(q.e)}</small>`:''}`)).join('')}</section>`:''}
    ${(rep.d||'').trim()?`<section class="regle r-ex it-partie"><h2>D. Writing</h2><p class="et-consigne">${echap(D)}</p><p class="it-ecrit">${echap(rep.d).replace(/\n/g,'<br>')}</p><p class="it-meta">Ta professeure corrigera cette partie.</p></section>`:''}`;
  }

  fait ? resultat() : formulaire();
})();
