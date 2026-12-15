// ===== Révisions espacées du vocabulaire (boîtes de Leitner, gardées sur l'appareil) =====
// Un mot bien su passe dans la boîte suivante et revient plus tard : 1, 2, 4, 8 puis 16 jours.
// Un mot raté revient en boîte 1 (le lendemain). Nouveaux mots : 10 par jour au maximum.
(function(){
  const entree=document.getElementById('rev-entree'), z=document.getElementById('rev'); if(!entree||!z) return;
  const CLE=`clasp-leitner-${NIV}-${TH}`, DELAIS=[0,1,2,4,8,16], NOUVEAUX=10;
  const echap = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const iso = d => d.toISOString().slice(0,10), auj = iso(new Date());
  const plus = n => { const d=new Date(); d.setDate(d.getDate()+n); return iso(d); };
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’]/g,"'").replace(/\(.*?\)/g,'').replace(/[^a-z' -]/g,' ').replace(/^\s*(to|a|an|the)\s+/,'').replace(/\s+/g,' ').trim();
  let L={}; try{ L=JSON.parse(lireLS(CLE))||{}; }catch(e){}
  const sauver=()=>ecrireLS(CLE,JSON.stringify(L));
  // Tous les mots du thème (sans doublons)
  const vus=new Set(), mots=[];
  Object.values(COURS[NIV][TH].vocab||{}).forEach(g=>g.forEach(([en,fr])=>{ if(!vus.has(en)){ vus.add(en); mots.push([en,fr]); } }));
  function aReviser(){
    const dus=mots.filter(([en])=>L[en] && L[en].d<=auj);
    const neufs=mots.filter(([en])=>!L[en]).slice(0, Math.max(0, NOUVEAUX-mots.filter(([en])=>L[en] && L[en].n===auj).length));
    return [...dus, ...neufs];
  }
  function bouton(){
    const n=aReviser().length, maitrises=mots.filter(([en])=>L[en]&&L[en].b>=4).length;
    entree.innerHTML=`<div class="rev-carte"><div><strong>🔁 Révisions du jour</strong><span>${n?`${n} mot${n>1?'s':''} à réviser aujourd'hui`:'Tout est révisé pour aujourd\'hui, bravo ! Reviens demain.'} · ${maitrises}/${mots.length} mots maîtrisés</span></div>
      ${n?'<button class="btn" id="rev-go">Commencer</button>':''}</div>`;
    const b=document.getElementById('rev-go'); if(b) b.onclick=lancer;
  }
  function lancer(){
    const liste=aReviser().sort(()=>Math.random()-.5); let i=0, bons=0;
    z.hidden=false; z.scrollIntoView({behavior:'smooth',block:'start'});
    const suivant=()=>{
      if(i>=liste.length){ z.innerHTML=`<h2>🎉 Révisions terminées !</h2><p>${bons} / ${liste.length} bonnes réponses du premier coup. Les mots ratés reviendront demain.</p><button class="btn btn-clair" id="rev-fin">Fermer</button>`;
        if(bons===liste.length && typeof confettis==='function') confettis();
        document.getElementById('rev-fin').onclick=()=>{ z.hidden=true; bouton(); }; bouton(); return; }
      const [en,fr]=liste[i], bonnes=en.split('/').map(norm).filter(Boolean);
      z.innerHTML=`<p class="rev-compte">Mot ${i+1} / ${liste.length}${L[en]?` · boîte ${L[en].b}`:' · nouveau mot'}</p>
        <p class="rev-fr">${echap(fr)}</p><p class="et-aide">Écris le mot en anglais :</p>
        <form id="rev-f"><input id="rev-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="en anglais…"> <button class="btn">Valider</button> <button type="button" class="btn btn-clair" id="rev-sais">Je ne sais pas</button></form>
        <div id="rev-res"></div>`;
      const inp=document.getElementById('rev-in'); inp.focus();
      const repondre=(ok)=>{
        const e=L[en]||{b:0,n:auj};
        e.b = ok ? Math.min(5,e.b+1) : 1; e.d = plus(DELAIS[e.b]); L[en]=e; sauver(); if(ok) bons++;
        document.getElementById('rev-res').innerHTML=`<p class="${ok?'rev-ok':'rev-ko'}">${ok?'✅ Bravo !':'❌ La réponse était :'} <strong>${echap(en)}</strong> <button type="button" class="et-petit" id="rev-son">🔊</button></p>
          <p class="et-aide">${ok?`Ce mot reviendra dans ${DELAIS[e.b]} jour${DELAIS[e.b]>1?'s':''}.`:'Il reviendra demain.'}</p><button class="btn" id="rev-next">Suivant →</button>`;
        parler(en.replace(/\s*\/.*$/,'').replace(/\(.*?\)/g,''));
        document.getElementById('rev-son').onclick=()=>parler(en.replace(/\s*\/.*$/,'').replace(/\(.*?\)/g,''));
        document.getElementById('rev-f').querySelectorAll('input,button').forEach(x=>x.disabled=true);
        const nx=document.getElementById('rev-next'); nx.focus(); nx.onclick=()=>{ i++; suivant(); };
      };
      document.getElementById('rev-f').onsubmit=ev=>{ ev.preventDefault(); const r=norm(inp.value); if(!r) return; repondre(bonnes.includes(r) || bonnes.some(b=>b.replace(/^(to|a|an|the) /,'')===r)); };
      document.getElementById('rev-sais').onclick=()=>repondre(false);
    };
    suivant();
  }
  bouton();
})();
