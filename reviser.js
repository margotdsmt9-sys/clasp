// ===== Page « Réviser » : séance du jour + carnet d'erreurs =====
// Séance de 10 questions : environ 70 % tirées du carnet d'erreurs, le reste en mots à revoir
// (boîtes de Leitner), dictées et exercices pris au hasard dans les thèmes commencés.
(function(){
  const z = document.getElementById('reviser'); if(!z) return;
  const echap = s => String(s??'').replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’`]/g,"'").replace(/\(.*?\)/g,'').replace(/[.!?,;:"«»]/g,'').replace(/\s+/g,' ').trim();
  const sansArt = s => norm(s).replace(/^(to|a|an|the) /,'');
  const melange = l => l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const iso = d => d.toISOString().slice(0,10), auj = iso(new Date());
  const plus = n => { const d=new Date(); d.setDate(d.getDate()+n); return iso(d); };
  const DELAIS=[0,1,2,4,8,16], TAILLE=10;
  const nomTh = (k,t) => COURS[k]&&COURS[k][t] ? COURS[k][t].titre : '';

  // Thèmes commencés (sinon : tous les thèmes)
  const tous = []; Object.keys(COURS).forEach(k=>themesTries(k).forEach(([t])=>tous.push([k,t])));
  const commences = tous.filter(([k,t])=>{ try{ return progression(k,t).fait || lireLS(`clasp-leitner-${k}-${t}`); }catch(e){ return false; } });
  const themes = commences.length ? commences : tous;

  // Mots arrivés à échéance
  function motsDus(){ const out=[];
    tous.forEach(([k,t])=>{ let L={}; try{ L=JSON.parse(lireLS(`clasp-leitner-${k}-${t}`))||{}; }catch(e){}
      const fr={}; Object.values(COURS[k][t].vocab||{}).forEach(g=>g.forEach(([en,f])=>fr[en]=f));
      Object.entries(L).forEach(([en,x])=>{ if(x&&x.d&&x.d<=auj&&fr[en]) out.push({type:'mot',niv:k,th:t,q:fr[en],r:[en],leitner:true}); }); });
    return out; }
  // Exercices et dictées pris au hasard
  function auHasard(n){ const out=[];
    for(let essai=0; out.length<n && essai<n*6; essai++){
      const [k,t]=themes[Math.floor(Math.random()*themes.length)], T=COURS[k][t], r=Math.random();
      if(r<0.35 && (T.exercices||[]).length){ const x=T.exercices[Math.floor(Math.random()*T.exercices.length)]; out.push({type:'dictee',niv:k,th:t,q:x.p.replace('___',x.r[0])}); }
      else if(r<0.7 && (T.exercices||[]).length){ const x=T.exercices[Math.floor(Math.random()*T.exercices.length)]; out.push({type:'trou',niv:k,th:t,q:x.p,a:x.a,r:x.r,e:x.e}); }
      else { const q=Object.values(T.quiz||{}).flat(); if(q.length){ const x=q[Math.floor(Math.random()*q.length)]; out.push({type:'qcm',niv:k,th:t,q:x.q,c:x.c,r:x.r,e:x.e}); } }
    }
    return out; }

  function seance(){
    const err = melange(ERREURS.lire()).sort((a,b)=>(b.n||1)-(a.n||1));
    const nbErr = Math.min(err.length, Math.round(TAILLE*0.7));
    const mots = melange(motsDus());
    let liste = err.slice(0,nbErr).map(e=>Object.assign({},e,{deErreur:true}));
    liste = liste.concat(mots.slice(0, Math.max(0, Math.min(3, TAILLE-liste.length-1))));
    liste = liste.concat(auHasard(TAILLE-liste.length));
    return melange(liste);
  }

  // ----- Accueil de la page -----
  function accueil(onglet= location.hash==='#jeux' ? 'jeux' : 'seance'){
    const err=ERREURS.lire(), dus=motsDus();
    z.innerHTML = `<div class="rv-onglets"><button class="${onglet==='seance'?'actif':''}" data-o="seance">🎯 Séance du jour</button><button class="${onglet==='erreurs'?'actif':''}" data-o="erreurs">📕 Mes erreurs <span class="pastille-rev">${err.length}</span></button><button class="${onglet==='jeux'?'actif':''}" data-o="jeux">🎮 Jeux</button></div>
      <div id="rv-corps"></div>`;
    z.querySelectorAll('.rv-onglets button').forEach(b=>b.onclick=()=>accueil(b.dataset.o));
    const c=z.querySelector('#rv-corps');
    if(onglet==='jeux'){ JEUX.ouvrir(c); return; }
    if(onglet==='seance'){
      c.innerHTML = `<div class="regle rv-carte">
        <h2>🎯 Séance du jour</h2>
        <p>10 questions, environ 5 minutes. On commence par <strong>tes erreurs</strong>, puis des mots à revoir, une dictée et quelques exercices de tes chapitres.</p>
        <div class="rv-stats"><div><strong>${err.length}</strong><span>erreur${err.length>1?'s':''} à retravailler</span></div><div><strong>${dus.length}</strong><span>mot${dus.length>1?'s':''} à revoir</span></div><div><strong>${themes.length}</strong><span>chapitre${themes.length>1?'s':''} au programme</span></div></div>
        <button class="btn" id="rv-go">C'est parti →</button>
        ${!err.length&&!commences.length?'<p class="rv-aide">💡 Tu n\'as encore rien commencé : la séance pioche dans tous les chapitres. Fais des quiz et des exercices, et tes erreurs viendront ici.</p>':''}</div>`;
      c.querySelector('#rv-go').onclick=()=>lancer(seance());
    } else {
      const parTh={}; err.forEach(e=>{ const k=e.niv+'-'+e.th; (parTh[k]=parTh[k]||[]).push(e); });
      c.innerHTML = err.length ? `<div class="regle rv-carte"><h2>📕 Mon carnet d'erreurs</h2>
        <p>Chaque erreur faite dans un quiz, un exercice ou une interro est notée ici. Elle disparaît quand tu la réussis <strong>2 fois de suite</strong> en révision.</p>
        <button class="btn" id="rv-err">Retravailler mes erreurs →</button>
        ${Object.entries(parTh).map(([k,l])=>{ const [n,t]=k.split('-'); return `<h3>${echap(nomTh(n,t)||k)} <small>${NIVEAUX[n]?NIVEAUX[n].nom:''}</small></h3><ul class="rv-liste">${l.map(e=>`<li><span class="rv-type">${{qcm:'Quiz',trou:'Exercice',mot:'Vocabulaire'}[e.type]||''}</span> ${echap(e.type==='mot'?e.q+' → ?':e.q)} ${e.n>1?`<span class="rv-n">×${e.n}</span>`:''} ${e.s?'<span class="rv-s">✓ 1 fois</span>':''}</li>`).join('')}</ul>`; }).join('')}</div>`
        : `<div class="regle rv-carte"><h2>📕 Mon carnet d'erreurs</h2><p>Aucune erreur pour l'instant 🎉 Les erreurs que tu feras aux quiz, aux exercices et aux interros apparaîtront ici.</p></div>`;
      const b=c.querySelector('#rv-err'); if(b) b.onclick=()=>lancer(melange(err).slice(0,TAILLE).map(e=>Object.assign({},e,{deErreur:true})));
    }
  }

  // ----- Déroulé d'une séance -----
  function lancer(liste){
    let i=0, bons=0;
    const suivant=()=>{
      if(i>=liste.length) return fin();
      const x=liste[i];
      const ent=`<p class="rv-compte">Question ${i+1} / ${liste.length} · ${echap(nomTh(x.niv,x.th))}${x.deErreur?' · <span class="rv-tag">📕 erreur à retravailler</span>':''}</p>`;
      let corps='';
      if(x.type==='qcm') corps=`<p class="rv-q">${echap(x.q)}</p><div class="choix rv-choix">${x.c.map((c,k)=>`<button data-k="${k}">${echap(c)}</button>`).join('')}</div>`;
      if(x.type==='trou') corps=`<p class="rv-q">${echap(x.q).replace('___','<input id="rv-in" autocomplete="off" autocapitalize="off" spellcheck="false" size="12">')} ${x.a?`<small class="rv-aide">(${echap(x.a)})</small>`:''}</p><button class="btn" id="rv-ok">Valider</button>`;
      if(x.type==='mot') corps=`<p class="rv-q">Comment dit-on <strong>« ${echap(x.q)} »</strong> en anglais ?</p><p><input id="rv-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="en anglais…"> <button class="btn" id="rv-ok">Valider</button></p>`;
      if(x.type==='dictee') corps=`<p class="rv-q">🎧 <strong>Dictée :</strong> écoute la phrase et écris-la.</p><p><button class="btn btn-clair" id="rv-son">🔊 Écouter</button> <button class="btn btn-clair" id="rv-lent">🐢 Plus lentement</button></p><p><input id="rv-in" class="rv-long" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris ce que tu entends…"></p><button class="btn" id="rv-ok">Valider</button>`;
      z.innerHTML=`<div class="regle rv-carte rv-question">${ent}${corps}<div id="rv-res"></div></div>`;
      const res=z.querySelector('#rv-res'), inp=z.querySelector('#rv-in');
      if(x.type==='dictee'){ z.querySelector('#rv-son').onclick=()=>parler(x.q); z.querySelector('#rv-lent').onclick=()=>parler(x.q,0.65); setTimeout(()=>parler(x.q),300); }
      if(inp){ inp.focus(); inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); z.querySelector('#rv-ok').click(); } }); }
      const conclure=(ok, html)=>{
        if(ok) bons++;
        if(x.type!=='dictee'){ if(ok) ERREURS.reussir(x); else ERREURS.noter(Object.assign({},x,{deErreur:undefined,leitner:undefined,id:undefined,n:undefined,s:undefined,d:undefined})); }
        if(x.leitner){ const cle=`clasp-leitner-${x.niv}-${x.th}`; let L={}; try{ L=JSON.parse(lireLS(cle))||{}; }catch(e){} const en=x.r[0], e=L[en]||{b:0,n:auj}; e.b=ok?Math.min(5,e.b+1):1; e.d=plus(DELAIS[e.b]); L[en]=e; ecrireLS(cle,JSON.stringify(L)); }
        z.querySelectorAll('.rv-question input, .rv-question .choix button, #rv-ok').forEach(b=>b.disabled=true);
        res.innerHTML=`<p class="${ok?'rv-bien':'rv-mal'}">${ok?'✅ Bravo !':'❌ Pas encore.'} ${html||''}</p>${x.deErreur&&ok?`<p class="rv-aide">${(x.s||0)+1>=2?'🎉 Cette erreur sort de ton carnet !':'Encore une réussite et elle sort de ton carnet.'}</p>`:''}<button class="btn" id="rv-next">${i<liste.length-1?'Suivant →':'Voir mon bilan'}</button>`;
        const nx=z.querySelector('#rv-next'); nx.focus(); nx.onclick=()=>{ i++; suivant(); };
      };
      if(x.type==='qcm') z.querySelectorAll('.rv-choix button').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k; z.querySelectorAll('.rv-choix button')[x.r].classList.add('bon'); if(k!==x.r) b.classList.add('faux'); conclure(k===x.r, echap(x.e||'')); });
      if(x.type==='trou') z.querySelector('#rv-ok').onclick=()=>{ if(!inp.value.trim()) return; const ok=x.r.some(r=>norm(r)===norm(inp.value)); conclure(ok, `${ok?'':`Réponse : <strong>${echap(x.r[0])}</strong>. `}${echap(x.e||'')}`); };
      if(x.type==='mot') z.querySelector('#rv-ok').onclick=()=>{ if(!inp.value.trim()) return; const ok=x.r[0].split(/\s*[\/;]\s*/).some(r=>sansArt(r)===sansArt(inp.value)); conclure(ok, `${ok?'':'Réponse : '}<strong>${echap(x.r[0])}</strong>`); parler(x.r[0].replace(/\s*\/.*$/,'').replace(/\(.*?\)/g,'')); };
      if(x.type==='dictee') z.querySelector('#rv-ok').onclick=()=>{ if(!inp.value.trim()) return;
        const att=norm(x.q).split(' '), dit=new Set(norm(inp.value).split(' ')); const manques=att.filter(m=>!dit.has(m));
        const ok=manques.length<=Math.floor(att.length*0.1);
        conclure(ok, `<br>Phrase : ${x.q.split(/\s+/).map(m=>dit.has(norm(m))?echap(m):`<mark>${echap(m)}</mark>`).join(' ')}${manques.length?` <small>(${manques.length} mot${manques.length>1?'s':''} à revoir en jaune)</small>`:''}`); };
    };
    const fin=()=>{
      if(typeof compterSemaine==='function') compterSemaine('seances');
      z.innerHTML=`<div class="regle rv-carte"><h2>🎉 Séance terminée !</h2><p class="rv-score">${bons} / ${liste.length}</p>
        <p>Il te reste <strong>${ERREURS.nombre()}</strong> erreur${ERREURS.nombre()>1?'s':''} dans ton carnet. ${bons===liste.length?'Parfait, bravo !':'Les questions ratées reviendront dans tes prochaines séances.'}</p>
        <p><button class="btn" id="rv-encore">Une autre séance</button> <button class="btn btn-clair" id="rv-retour">Retour</button></p></div>`;
      if(bons===liste.length && typeof confettis==='function') confettis();
      z.querySelector('#rv-encore').onclick=()=>lancer(seance()); z.querySelector('#rv-retour').onclick=()=>accueil();
    };
    suivant();
  }
  accueil();
})();
