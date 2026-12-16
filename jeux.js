// ===== Jeux de vocabulaire (onglet « 🎮 Jeux » de la page Réviser) =====
// Memory, pendu, mots mêlés, contre la montre — à partir du vocabulaire d'un thème (data.js).
// Statistiques dans clasp-jeux {parties, gagnes, records:{"niv-th":score}} (utilisées par les badges).
window.JEUX = (function(){
  const echap = s => String(s??'').replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const melange = l => l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’`]/g,"'").replace(/\(.*?\)/g,'').replace(/[.!?,;:"«»]/g,'').replace(/\s+/g,' ').trim();
  const sansArt = s => norm(s).replace(/^(to|a|an|the) /,'');
  const stats = () => { try{ return JSON.parse(lireLS('clasp-jeux'))||{}; }catch(e){ return {}; } };
  function noter(gagne, cle, score){
    const s=stats(); s.parties=(s.parties||0)+1; if(gagne) s.gagnes=(s.gagnes||0)+1;
    if(cle!=null){ s.records=s.records||{}; if(!(s.records[cle]>=score)) s.records[cle]=score; }
    ecrireLS('clasp-jeux', JSON.stringify(s));
    if(typeof compterSemaine==='function') compterSemaine('jeux');
  }
  const tous = []; Object.keys(COURS).forEach(k=>themesTries(k).forEach(([t])=>{ if(COURS[k][t].vocab) tous.push([k,t]); }));
  function mots(k,t){ const out=[], vu=new Set();
    Object.values(COURS[k][t].vocab||{}).forEach(g=>g.forEach(([en,fr])=>{ if(!en||!fr||en.length>28||vu.has(en)) return; vu.add(en); out.push({en,fr:String(fr).split(';')[0].trim()}); }));
    return out; }
  const simples = l => l.filter(m=>{ const w=sansArt(m.en).toUpperCase(); return /^[A-Z]{3,10}$/.test(w); }).map(m=>Object.assign({},m,{w:sansArt(m.en).toUpperCase()}));

  let zone, choix;   // choix = [niv, th]
  function ouvrir(z){ zone=z;
    if(!choix){ const der=(lireLS('clasp-dernier')||'').match(/niveau=(\w+)&theme=(\w+)/); choix = der&&COURS[der[1]]&&COURS[der[1]][der[2]] ? [der[1],der[2]] : tous[0]; }
    const opt = tous.map(([k,t])=>`<option value="${k}|${t}" ${k===choix[0]&&t===choix[1]?'selected':''}>${echap(NIVEAUX[k]?NIVEAUX[k].nom:k)} · ${echap(COURS[k][t].titre)}</option>`).join('');
    const rec = (stats().records||{})[choix.join('-')];
    zone.innerHTML = `<div class="regle rv-carte jx">
      <h2>🎮 Jeux de vocabulaire</h2>
      <p>Choisis un chapitre, puis un jeu. Tous les mots viennent du vocabulaire du chapitre.</p>
      <label class="jx-theme">Chapitre : <select id="jx-th">${opt}</select></label>
      <div class="jx-grille">
        <button class="jx-carte" data-j="memory"><span>🃏</span><strong>Memory</strong><small>Retrouve les paires anglais / français</small></button>
        <button class="jx-carte" data-j="pendu"><span>🪢</span><strong>Le pendu</strong><small>Devine le mot anglais lettre par lettre</small></button>
        <button class="jx-carte" data-j="meles"><span>🔎</span><strong>Mots mêlés</strong><small>Trouve les mots cachés dans la grille</small></button>
        <button class="jx-carte" data-j="chrono"><span>⏱️</span><strong>Contre la montre</strong><small>Un maximum de bonnes réponses en 60 s${rec!=null?` · record : ${rec}`:''}</small></button>
      </div></div>`;
    zone.querySelector('#jx-th').onchange=e=>{ choix=e.target.value.split('|'); ouvrir(zone); };
    zone.querySelectorAll('.jx-carte').forEach(b=>b.onclick=()=>({memory,pendu,meles,chrono})[b.dataset.j]());
  }
  const cadre = (titre, html) => { zone.innerHTML = `<div class="regle rv-carte jx"><p class="jx-retour"><button class="btn btn-clair" id="jx-ret">← Tous les jeux</button> <span>${echap(COURS[choix[0]][choix[1]].titre)}</span></p><h2>${titre}</h2>${html}</div>`; zone.querySelector('#jx-ret').onclick=()=>ouvrir(zone); return zone.querySelector('.jx'); };
  const fin = (c, msg, rejouer) => { const p=document.createElement('div'); p.className='jx-fin'; p.innerHTML=`<p>${msg}</p><button class="btn">🔁 Rejouer</button>`; p.querySelector('button').onclick=rejouer; c.appendChild(p); };
  const trop = c => { c.insertAdjacentHTML('beforeend','<p>Ce chapitre n\'a pas assez de mots pour ce jeu. Choisis-en un autre.</p>'); };

  // ---- Memory ----
  function memory(){
    const l=melange(mots(...choix)).filter(m=>m.en.length<=22&&m.fr.length<=24).slice(0,6);
    const c=cadre('🃏 Memory', '<p>Retourne deux cartes : un mot anglais et sa traduction. Trouve les 6 paires avec le moins d\'essais possible.</p><p class="jx-info">Essais : <strong id="jx-n">0</strong></p><div class="jx-memory"></div>');
    if(l.length<4) return trop(c);
    const cartes=melange(l.flatMap((m,i)=>[{i,t:m.en,l:'en'},{i,t:m.fr,l:'fr'}]));
    const g=c.querySelector('.jx-memory'); let ouv=[], essais=0, trouves=0, bloc=false;
    cartes.forEach(x=>{ const b=document.createElement('button'); b.className='jx-mcarte'; b.innerHTML=`<span>${echap(x.t)}</span>`; b.dataset.l=x.l;
      b.onclick=()=>{ if(bloc||b.classList.contains('vue')||b.classList.contains('ok')) return; b.classList.add('vue'); ouv.push([b,x]);
        if(x.l==='en') parler(x.t);
        if(ouv.length===2){ essais++; c.querySelector('#jx-n').textContent=essais; const [[b1,x1],[b2,x2]]=ouv; ouv=[];
          if(x1.i===x2.i&&x1.l!==x2.l){ b1.classList.add('ok'); b2.classList.add('ok'); trouves++;
            if(trouves===l.length){ const gagne=essais<=l.length*2; noter(true); fin(c, `🎉 Bravo ! Toutes les paires en <strong>${essais}</strong> essais${gagne?' — excellente mémoire !':'.'}`, memory); } }
          else { bloc=true; setTimeout(()=>{ b1.classList.remove('vue'); b2.classList.remove('vue'); bloc=false; }, 900); } } };
      g.appendChild(b); });
  }

  // ---- Pendu ----
  function pendu(){
    const l=melange(simples(mots(...choix)));
    const c=cadre('🪢 Le pendu', '<p>Devine le mot anglais. Indice en français : <strong class="jx-indice"></strong></p><p class="jx-vies"></p><p class="jx-mot"></p><div class="jx-clavier"></div>');
    if(!l.length) return trop(c);
    const m=l[0]; let vies=7; const trouvees=new Set();
    c.querySelector('.jx-indice').textContent=m.fr;
    const maj=()=>{ c.querySelector('.jx-mot').textContent=[...m.w].map(x=>trouvees.has(x)?x:'_').join(' ');
      c.querySelector('.jx-vies').innerHTML='Vies : '+'❤️'.repeat(vies)+'🤍'.repeat(7-vies); };
    const k=c.querySelector('.jx-clavier');
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(x=>{ const b=document.createElement('button'); b.textContent=x;
      b.onclick=()=>{ if(b.disabled) return; b.disabled=true;
        if(m.w.includes(x)){ trouvees.add(x); b.classList.add('ok'); } else { vies--; b.classList.add('ko'); }
        maj();
        if([...m.w].every(y=>trouvees.has(y))){ k.querySelectorAll('button').forEach(z=>z.disabled=true); parler(m.en); noter(true); fin(c, `🎉 Bravo ! C'était bien <strong>${echap(m.en)}</strong>.`, pendu); }
        else if(vies<=0){ k.querySelectorAll('button').forEach(z=>z.disabled=true); c.querySelector('.jx-mot').textContent=[...m.w].join(' '); parler(m.en); noter(false); fin(c, `Perdu… Le mot était <strong>${echap(m.en)}</strong>.`, pendu); } };
      k.appendChild(b); });
    document.onkeydown=e=>{ if(!document.body.contains(k)){ document.onkeydown=null; return; } const x=e.key.toUpperCase(); if(/^[A-Z]$/.test(x)){ const b=[...k.children].find(y=>y.textContent===x); if(b) b.click(); } };
    maj();
  }

  // ---- Mots mêlés ----
  function meles(){
    const N=10, l=melange(simples(mots(...choix))).filter(m=>m.w.length<=N).slice(0,8);
    const c=cadre('🔎 Mots mêlés', '<p>Trouve les mots anglais cachés (horizontaux ou verticaux, à l\'endroit). Clique sur la <strong>première</strong> puis sur la <strong>dernière</strong> lettre du mot.</p><div class="jx-meles"><div class="jx-gr"></div><ul class="jx-liste"></ul></div>');
    if(l.length<3) return trop(c);
    const g=Array.from({length:N},()=>Array(N).fill('')), places=[];
    l.forEach(m=>{ for(let e=0;e<200;e++){ const h=Math.random()<.5, r=Math.floor(Math.random()*(h?N:N-m.w.length+1)), q=Math.floor(Math.random()*(h?N-m.w.length+1:N));
        const cases=[...m.w].map((x,i)=>h?[r,q+i]:[r+i,q]);
        if(cases.every(([a,b],i)=>!g[a][b]||g[a][b]===m.w[i])){ cases.forEach(([a,b],i)=>g[a][b]=m.w[i]); places.push(Object.assign({cases},m)); break; } } });
    const A='ABCDEFGHIJKLMNOPRSTUVWY'; g.forEach(r=>r.forEach((x,j)=>{ if(!x) r[j]=A[Math.floor(Math.random()*A.length)]; }));
    const gr=c.querySelector('.jx-gr'); gr.style.gridTemplateColumns=`repeat(${N},1fr)`;
    const el={}; g.forEach((r,a)=>r.forEach((x,b)=>{ const s=document.createElement('button'); s.textContent=x; el[a+','+b]=s; gr.appendChild(s); s.onclick=()=>clic(a,b); }));
    const ul=c.querySelector('.jx-liste'); places.forEach((m,i)=>{ const li=document.createElement('li'); li.id='jx-m'+i; li.innerHTML=`${echap(m.fr)} <span>(${m.w.length} lettres)</span>`; ul.appendChild(li); });
    let dep=null, trouves=0;
    function clic(a,b){ const s=el[a+','+b];
      if(!dep){ dep=[a,b]; s.classList.add('sel'); return; }
      el[dep.join(',')].classList.remove('sel');
      const i=places.findIndex(m=>!m.ok&&((m.cases[0]+''===dep+''&&m.cases[m.cases.length-1]+''===[a,b]+'')||(m.cases[0]+''===[a,b]+''&&m.cases[m.cases.length-1]+''===dep+'')));
      dep=null;
      if(i>=0){ const m=places[i]; m.ok=true; trouves++; m.cases.forEach(([x,y])=>el[x+','+y].classList.add('ok')); const li=c.querySelector('#jx-m'+i); li.classList.add('ok'); li.innerHTML=`<strong>${echap(m.en)}</strong> = ${echap(m.fr)}`; parler(m.en);
        if(trouves===places.length){ noter(true); fin(c,'🎉 Bravo, tu as trouvé tous les mots !', meles); } }
      else { s.classList.add('ko'); setTimeout(()=>s.classList.remove('ko'),500); } }
  }

  // ---- Contre la montre ----
  function chrono(){
    const l=mots(...choix).filter(m=>m.en.length<=26);
    const cle=choix.join('-'), rec=(stats().records||{})[cle];
    const c=cadre('⏱️ Contre la montre', `<p>60 secondes pour trouver la bonne traduction anglaise du plus grand nombre de mots. ${rec!=null?`Ton record : <strong>${rec}</strong>.`:''}</p><div class="jx-chrono"><div class="jx-barre"><span></span></div><p class="jx-info">Score : <strong id="jx-s">0</strong></p><p class="jx-q"></p><div class="jx-rep"></div></div><button class="btn" id="jx-go">Démarrer ⏱️</button>`);
    if(l.length<4) return trop(c);
    let score=0, fini=false, t0;
    const barre=c.querySelector('.jx-barre span');
    const question=()=>{ const m=l[Math.floor(Math.random()*l.length)]; const autres=melange(l.filter(x=>x.en!==m.en)).slice(0,3);
      c.querySelector('.jx-q').textContent=m.fr;
      const r=c.querySelector('.jx-rep'); r.innerHTML='';
      melange([m,...autres]).forEach(x=>{ const b=document.createElement('button'); b.className='btn btn-clair'; b.textContent=x.en;
        b.onclick=()=>{ if(fini) return; if(x.en===m.en){ score++; c.querySelector('#jx-s').textContent=score; b.classList.add('ok'); setTimeout(question,250); } else { b.classList.add('ko'); b.disabled=true; ERREURS&&ERREURS.noter&&ERREURS.noter({type:'mot',niv:choix[0],th:choix[1],q:m.fr,r:[m.en]}); } };
        r.appendChild(b); }); };
    c.querySelector('#jx-go').onclick=e=>{ e.target.remove(); t0=Date.now(); question();
      const tic=setInterval(()=>{ const p=Math.max(0,1-(Date.now()-t0)/60000); barre.style.width=(p*100)+'%';
        if(!document.body.contains(barre)){ clearInterval(tic); return; }
        if(p<=0){ clearInterval(tic); fini=true; c.querySelector('.jx-rep').innerHTML=''; c.querySelector('.jx-q').textContent='Temps écoulé !';
          const record=rec==null||score>rec; noter(score>=10, cle, score);
          fin(c, `Score : <strong>${score}</strong> bonne${score>1?'s':''} réponse${score>1?'s':''}.${record&&score>0?' 🏆 Nouveau record !':''}`, chrono); } }, 200); };
  }
  return { ouvrir, stats };
})();
