// ===== Page d'étude d'un document (etude.html?niveau=b1&theme=2&doc=puritains) =====
// Le contenu de chaque document est dans etudes-data.js (ETUDES["niveau-theme"][doc]).
// Le vocabulaire vient de data.js (groupe de vocabulaire du thème) et la grammaire de grammaire.html (sections par id).
(function(){
  const z = document.getElementById('etude');
  const docId = new URLSearchParams(location.search).get('doc');
  const lot = (typeof ETUDES!=='undefined' && ETUDES[NIV+'-'+TH]) || {};
  const D = lot[docId];
  if(!D){ z.innerHTML = `<p class="astuce">Ce document n'existe pas. <a href="${lien('documents.html')}">Retour au parcours du thème</a></p>`; return; }
  const T = COURS[NIV][TH];
  const echap = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const norm = s => String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[“”"]/g,'').replace(/\s+/g,' ').trim();
  const nmot = s => norm(s).replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,'').replace(/'s$/,'');
  const melanger = a => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
  const fete = () => { if(typeof confettis==='function') confettis(); };
  // Découpe un texte en mots cliquables
  const motsCliquables = t => echap(t).replace(/&[a-z]+;|&#\d+;|[A-Za-z][A-Za-z’'\-]*/g, m=>m[0]==='&'?m:`<span class="et-w" data-w="${nmot(m)}">${m}</span>`);
  // Le document lui-même
  // Images et source ajoutées à n'importe quel document (figures:[{src,alt,legende}], source:{texte,lien})
  function htmlDocument(){
    const d = D.doc;
    const figs = (d.figures||[]).map(f=>`<figure class="et-figure et-fig-plus"><img src="${f.src}" alt="${echap(f.alt||'')}" loading="lazy" class="et-zoomable" title="Clique pour agrandir">${f.legende?`<figcaption>${echap(f.legende)} · 🔍 clique sur l'image pour l'agrandir</figcaption>`:''}</figure>`).join('');
    const src = d.source ? `<p class="et-source">📎 Source : ${echap(d.source.texte)}${d.source.lien?` · <a href="${d.source.lien}" target="_blank" rel="noopener">lire l'article en ligne ↗</a>`:''}</p>` : '';
    return htmlDocBase() + figs + src;
  }
  function htmlDocBase(){
    const d = D.doc;
    const parties = L => L.map(p=>p.h?`<h3>${echap(p.h)}</h3>`:`<p>${motsCliquables(p.p).replace(/\n/g,'<br>')}</p>`).join('');
    if(d.type==='texte') return (d.simple?`<div class="et-bascule"><button class="actif" data-v="orig">📰 Texte original</button><button data-v="simple">🪜 Version simplifiée</button></div>`:'')+
      `<div class="et-texte${d.poeme?' et-poeme':''}" data-v="orig">${parties(d.parties)}</div>`+
      (d.simple?`<div class="et-texte et-simple" data-v="simple" hidden><p class="et-aide">🪜 Même texte, avec des mots plus simples. Quand tu l'as compris, reviens au texte original !</p>${parties(d.simple)}</div>`:'')+
''; 
    if(d.type==='galerie') return `<div class="et-galerie">${d.images.map(f=>`<figure><img src="${f.src}" alt="${echap(f.alt||'')}" loading="lazy" class="et-zoomable" title="Clique pour agrandir">${f.legende?`<figcaption>${echap(f.legende)}</figcaption>`:''}</figure>`).join('')}</div>${d.legende?`<p class="et-aide">${echap(d.legende)}</p>`:''}`;
    if(d.type==='audio') return `<div class="et-audio"><p class="et-audio-titre">🎧 ${echap(d.titre||'Écoute le document')}</p><audio controls preload="metadata" src="${d.src}"></audio>
      <p class="et-aide">${echap(d.legende||'')}</p></div>`+(d.transcription?`<details class="et-original"><summary>📄 Voir le texte (après les activités d'écoute !)</summary><div class="et-texte">${d.transcription.map(p=>`<p>${motsCliquables(p)}</p>`).join('')}</div></details>`:'')+
      (d.images||[]).map(f=>`<figure class="et-figure"><img src="${f.src}" alt="${echap(f.alt||'')}" loading="lazy" class="et-zoomable"><figcaption>${echap(f.legende||'')}</figcaption></figure>`).join('');
    if(d.type==='image') return `<figure class="et-figure"><img src="${d.src}" alt="${echap(d.alt)}" loading="lazy"><figcaption>${echap(d.legende)}</figcaption></figure>`;
    if(d.type==='cartes') return `<p class="et-consigne">${echap(d.consigne||'')}</p><div class="et-cartes">${d.ordreAffiche.map((k,i)=>`<div class="et-carte"><span class="et-lettre">${String.fromCharCode(65+i)}</span><p>${motsCliquables(d.cartes[k])}</p></div>`).join('')}</div>`+
      (d.original?`<details class="et-original"><summary>🖼️ Voir le document original (après l'activité de remise en ordre !)</summary><img src="${d.original}" alt="${echap(d.alt||'')}" loading="lazy"></details>`:'');
    if(d.type==='annonce') return `<div class="et-annonce"><p class="et-annonce-titre">${echap(d.titre)}</p>${d.lignes.map(l=>`<p>${motsCliquables(l)}</p>`).join('')}<p class="et-annonce-sign">${echap(d.signature||'')}</p></div>${d.legende?`<p class="et-aide">${echap(d.legende)}</p>`:''}`;
    if(d.type==='video') return `<div class="et-video"><iframe src="${d.src}" title="${echap(d.alt||'Vidéo')}" loading="lazy" allowfullscreen></iframe></div><p class="et-figure"><a class="btn btn-clair" href="${d.src}" target="_blank" rel="noopener">▶️ Ouvrir la vidéo dans un nouvel onglet</a></p>${d.legende?`<p class="et-aide">${echap(d.legende)}</p>`:''}`;
    return '';
  }
  // Un mot du texte correspond-il à une entrée ? (forme exacte ou forme fléchie régulière : -s, -es, -ed, -ing…)
  const formes = k => { const f=new Set([k,k+'s',k+'es',k+'ed',k+'d',k+'ing',k+"'s"]); if(/e$/.test(k)){ f.add(k.slice(0,-1)+'ing'); } if(/y$/.test(k)){ f.add(k.slice(0,-1)+'ies'); f.add(k.slice(0,-1)+'ied'); f.add(k.slice(0,-1)+'ier'); } if(/[^aeiou][aeiou][bdgmnprt]$/.test(k)){ const c=k.slice(-1); f.add(k+c+'ed'); f.add(k+c+'ing'); f.add(k+c+'er'); } return f; };
  window.CLASP_FORMES = formes;
  // ===== Les activités =====
  const A = {};
  // Relier (mots ↔ définitions, personnages ↔ descriptions…)
  A.relie = (el,a) => {
    const droites = melanger(a.paires.map((p,i)=>[p[1],i]));
    el.innerHTML += `<div class="et-relie">${a.paires.map((p,i)=>`<div class="et-ligne" data-i="${i}"><span class="et-g">${echap(p[0])}</span>
      <select aria-label="${echap(p[0])}"><option value="">— choisis —</option>${droites.map(([t,j])=>`<option value="${j}">${echap(t)}</option>`).join('')}</select><span class="et-res"></span></div>`).join('')}</div>
      <button class="btn" data-act="verifier">Vérifier</button> <span class="et-score"></span>`;
    el.querySelector('[data-act=verifier]').onclick = () => {
      let ok=0; el.querySelectorAll('.et-ligne').forEach(l=>{ const b = l.querySelector('select').value===l.dataset.i; l.classList.toggle('ok',b); l.classList.toggle('ko',!b); l.querySelector('.et-res').textContent=b?'✅':'❌'; if(b) ok++; });
      el.querySelector('.et-score').textContent = `${ok} / ${a.paires.length}`; if(ok===a.paires.length) fete();
    };
  };
  // Questions ouvertes avec proposition de réponse
  A.questions = (el,a) => {
    el.innerHTML += `<ol class="et-questions">${a.items.map((q,i)=>`<li><p class="et-q">${echap(q.q)}</p>
      <textarea rows="2" placeholder="Ta réponse en anglais…" data-k="${docId}-q-${a.id}-${i}"></textarea>
      ${q.r?`<details class="et-prop verrou"><summary>💡 Voir une proposition de réponse</summary><p>${echap(q.r)}</p></details><p class="et-verrou-msg">✍️ Écris d'abord ta réponse (au moins 3 mots) pour débloquer la proposition.</p>`:''}</li>`).join('')}</ol>`;
    memoriser(el);
    el.querySelectorAll('.et-questions li').forEach(li=>{
      const t=li.querySelector('textarea'), d=li.querySelector('details'); if(!d) return;
      const maj=()=>{ const ok=(t.value.match(/[A-Za-z’']+/g)||[]).length>=3; d.classList.toggle('verrou',!ok); if(!ok) d.open=false; li.querySelector('.et-verrou-msg').hidden=ok; };
      d.querySelector('summary').addEventListener('click',e=>{ if(d.classList.contains('verrou')){ e.preventDefault(); const m=li.querySelector('.et-verrou-msg'); m.classList.remove('secoue'); void m.offsetWidth; m.classList.add('secoue'); t.focus(); } });
      t.addEventListener('input',maj); maj();
    });
  };
  // Chercher dans le texte la traduction de mots français
  A.cherche = (el,a) => {
    el.innerHTML += `<ol class="et-cherche">${a.mots.map(([fr],i)=>`<li data-i="${i}"><span class="et-fr">${echap(fr)}</span>
      <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="mot anglais…" aria-label="${echap(fr)}">
      <button class="et-petit" data-act="voir" hidden>👀 Dans le texte</button></li>`).join('')}</ol>
      <button class="btn btn-clair" data-act="solutions">Voir les réponses</button> <span class="et-score"></span>`;
    const lis=[...el.querySelectorAll('li')];
    const maj = () => { const ok=lis.filter(l=>l.classList.contains('ok')).length; el.querySelector('.et-score').textContent = ok?`${ok} / ${lis.length} trouvés`:''; if(ok===lis.length && !el.dataset.fini){el.dataset.fini=1; fete();} };
    lis.forEach(li=>{ const rep=a.mots[li.dataset.i][1], inp=li.querySelector('input');
      inp.addEventListener('input',()=>{ const b=rep.some(r=>norm(r)===norm(inp.value)); li.classList.toggle('ok',b); li.querySelector('[data-act=voir]').hidden=!b; maj(); });
      li.querySelector('[data-act=voir]').onclick=()=>allumer(rep[0]);
    });
    el.querySelector('[data-act=solutions]').onclick=()=>{ lis.forEach(li=>{ const inp=li.querySelector('input'); if(!li.classList.contains('ok')){ inp.value=a.mots[li.dataset.i][1][0]; li.classList.add('montre'); li.querySelector('[data-act=voir]').hidden=false; } }); };
  };
  function allumer(rep){
    const parts=rep.split(/\s+/).map(nmot), w=[...document.querySelectorAll('#et-doc .et-w')], res=[];
    w.forEach((e,i)=>{ if(parts.every((p,k)=>w[i+k] && w[i+k].dataset.w===p)) for(let k=0;k<parts.length;k++) res.push(w[i+k]); });
    document.querySelectorAll('#et-doc .et-allume').forEach(e=>e.classList.remove('et-allume'));
    if(!res.length) return; res.forEach(e=>e.classList.add('et-allume'));
    res[0].scrollIntoView({behavior:'smooth',block:'center'}); setTimeout(()=>res.forEach(e=>e.classList.remove('et-allume')),4000);
  }
  // Une copie du texte où l'on clique / surligne des mots
  const copieTexte = () => `<div class="et-texte et-copie${D.doc.poeme?' et-poeme':''}">${(D.doc.parties||(D.doc.lignes||[]).map(p=>({p}))||[]).concat(D.doc.ordreAffiche?D.doc.ordreAffiche.map(k=>({p:D.doc.cartes[k]})):[]).filter(p=>p.p).map(p=>`<p>${motsCliquables(p.p).replace(/\n/g,'<br>')}</p>`).join('')}</div>`;
  // Cliquer sur les mots qui correspondent à une consigne
  A.clic = (el,a) => {
    el.innerHTML += copieTexte() + `<button class="btn" data-act="verifier">Vérifier</button> <button class="btn btn-clair" data-act="effacer">Effacer</button> <span class="et-score"></span>`;
    const cibles=new Set(a.cibles.map(nmot)), bonus=new Set((a.bonus||[]).map(nmot)), ws=[...el.querySelectorAll('.et-w')];
    ws.forEach(w=>w.onclick=()=>{ w.classList.toggle('et-choisi'); w.classList.remove('et-bon','et-faux'); });
    el.querySelector('[data-act=verifier]').onclick=()=>{
      const trouves=new Set();
      ws.forEach(w=>{ w.classList.remove('et-bon','et-faux','et-manque'); if(w.classList.contains('et-choisi')){ if(cibles.has(w.dataset.w)){w.classList.add('et-bon'); trouves.add(w.dataset.w);} else if(!bonus.has(w.dataset.w)) w.classList.add('et-faux'); } });
      ws.forEach(w=>{ if(cibles.has(w.dataset.w) && !trouves.has(w.dataset.w)) w.classList.add('et-manque'); });
      el.querySelector('.et-score').innerHTML = `${trouves.size} / ${cibles.size} trouvés`+(trouves.size<cibles.size?' · les mots oubliés sont soulignés en pointillés':'')+(a.e?`<br><em>${echap(a.e)}</em>`:'');
      if(trouves.size===cibles.size) fete();
    };
    el.querySelector('[data-act=effacer]').onclick=()=>{ ws.forEach(w=>w.classList.remove('et-choisi','et-bon','et-faux','et-manque')); el.querySelector('.et-score').textContent=''; };
  };
  // Surligner avec plusieurs couleurs
  A.surligne = (el,a) => {
    el.innerHTML += `<div class="et-stylos">${a.categories.map((c,i)=>`<button class="et-stylo${i?'':' actif'}" data-c="${i}" style="--c:${c.couleur}">🖍️ ${echap(c.nom)}</button>`).join('')}<button class="et-stylo" data-c="-1" style="--c:#bbb">🧽 Gomme</button></div>`+
      copieTexte() + `<button class="btn" data-act="verifier">Vérifier</button> <span class="et-score"></span>`;
    let stylo=0; const ws=[...el.querySelectorAll('.et-w')];
    el.querySelectorAll('.et-stylo').forEach(b=>b.onclick=()=>{ stylo=+b.dataset.c; el.querySelectorAll('.et-stylo').forEach(x=>x.classList.toggle('actif',x===b)); });
    ws.forEach(w=>w.onclick=()=>{ w.classList.remove('et-faux'); if(stylo<0||w.dataset.c==String(stylo)){ delete w.dataset.c; w.style.removeProperty('--c'); w.classList.remove('et-surl'); } else { w.dataset.c=stylo; w.style.setProperty('--c',a.categories[stylo].couleur); w.classList.add('et-surl'); } });
    el.querySelector('[data-act=verifier]').onclick=()=>{
      const bilan=a.categories.map((c,i)=>{ const set=new Set(c.mots.map(nmot)), tr=new Set();
        ws.forEach(w=>{ if(w.dataset.c==String(i)){ if(set.has(w.dataset.w)){ tr.add(w.dataset.w); w.classList.remove('et-faux'); } else w.classList.add('et-faux'); } });
        return `<span style="color:${c.couleur}">●</span> ${echap(c.nom)} : ${tr.size} / ${set.size}`; });
      el.querySelector('.et-score').innerHTML = bilan.join(' · ') + `<details><summary>Voir les mots attendus</summary>${a.categories.map(c=>`<p><strong>${echap(c.nom)}</strong> : ${c.mots.map(echap).join(', ')}</p>`).join('')}</details>`;
    };
  };
  // QCM / vrai-faux, corrigés à chaque clic
  A.qcm = (el,a) => {
    el.innerHTML += `<ol class="et-qcm">${a.items.map((q,i)=>`<li data-i="${i}"><p class="et-q">${echap(q.q)}</p><div class="et-choix">${q.c.map((c,k)=>`<button data-k="${k}">${echap(c)}</button>`).join('')}</div><p class="et-expl"></p></li>`).join('')}</ol><span class="et-score"></span>`;
    let ok=0, faits=0;
    el.querySelectorAll('.et-qcm li').forEach(li=>{ const q=a.items[li.dataset.i];
      li.querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(li.dataset.fait) return; li.dataset.fait=1; faits++;
        const k=+b.dataset.k; li.querySelectorAll('button')[q.r].classList.add('bon'); if(k===q.r) ok++; else b.classList.add('faux');
        li.querySelector('.et-expl').innerHTML=(k===q.r?'✅ ':'❌ ')+echap(q.e||'');
        if(faits===a.items.length){ el.querySelector('.et-score').textContent=`Score : ${ok} / ${a.items.length}`; if(ok/a.items.length>=.6) fete(); } });
    });
  };
  // Remettre dans l'ordre
  A.ordre = (el,a) => {
    let ordre=melanger(a.items.map((_,i)=>i)); if(ordre.every((v,i)=>v===i)) ordre.reverse();
    el.innerHTML += `<ol class="et-ordre"></ol><button class="btn" data-act="verifier">Vérifier</button> <button class="btn btn-clair" data-act="solution">Voir la solution</button> <span class="et-score"></span>`;
    const ol=el.querySelector('.et-ordre');
    const dessiner=()=>{ ol.innerHTML=ordre.map((k,p)=>`<li data-k="${k}"><span class="et-txt">${echap(a.items[k])}</span><span class="et-fleches"><button data-m="-1" ${p?'':'disabled'} aria-label="Monter">▲</button><button data-m="1" ${p<ordre.length-1?'':'disabled'} aria-label="Descendre">▼</button></span></li>`).join('');
      ol.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const p=[...ol.children].indexOf(b.closest('li')), q=p+ +b.dataset.m; [ordre[p],ordre[q]]=[ordre[q],ordre[p]]; dessiner(); }); };
    dessiner();
    el.querySelector('[data-act=verifier]').onclick=()=>{ let ok=0; [...ol.children].forEach((li,p)=>{ const b=+li.dataset.k===p; li.classList.toggle('ok',b); li.classList.toggle('ko',!b); if(b) ok++; });
      el.querySelector('.et-score').textContent=`${ok} / ${a.items.length} bien placés`; if(ok===a.items.length) fete(); };
    el.querySelector('[data-act=solution]').onclick=()=>{ ordre=a.items.map((_,i)=>i); dessiner(); [...ol.children].forEach(li=>li.classList.add('ok')); };
  };
  // Retrouver des éléments sur une image
  A.image = (el,a) => {
    el.innerHTML += `<div class="et-etiquettes">${a.cibles.map((c,i)=>`<button data-i="${i}">${echap(c.nom)}</button>`).join('')}</div>
      <div class="et-zone-img"><img src="${a.src}" alt="${echap(a.alt||'')}"></div><p class="et-score">Choisis un mot, puis clique sur l'image à l'endroit qui correspond.</p>`;
    let choix=-1, trouves=0; const zone=el.querySelector('.et-zone-img'), btns=[...el.querySelectorAll('.et-etiquettes button')];
    btns.forEach(b=>b.onclick=()=>{ if(b.classList.contains('ok')) return; choix=+b.dataset.i; btns.forEach(x=>x.classList.toggle('actif',x===b)); });
    zone.onclick=e=>{ if(choix<0) return; const r=zone.getBoundingClientRect(), x=(e.clientX-r.left)/r.width*100, y=(e.clientY-r.top)/r.height*100, c=a.cibles[choix], dans=(c.zones||[c.zone]).some(([x1,y1,x2,y2])=>x>=x1&&x<=x2&&y>=y1&&y<=y2);
      if(dans){ const p=document.createElement('span'); p.className='et-repere'; p.style.left=x+'%'; p.style.top=y+'%'; p.textContent=c.nom; zone.appendChild(p);
        btns[choix].classList.add('ok'); btns[choix].classList.remove('actif'); choix=-1; trouves++;
        el.querySelector('.et-score').textContent = trouves===a.cibles.length ? 'Bravo, tout est trouvé ! 🎉' : `✅ Bien vu ! ${trouves} / ${a.cibles.length}`; if(trouves===a.cibles.length) fete(); }
      else el.querySelector('.et-score').textContent='❌ Pas ici, regarde encore…'; };
  };
  // Classer des expressions dans des catégories
  A.classe = (el,a) => {
    el.innerHTML += `<div class="et-classe">${melanger(a.items.map((it,i)=>[it,i])).map(([it,i])=>`<div class="et-ligne" data-i="${i}"><span class="et-g">${echap(it[0])}</span>${a.categories.length>4?`<select class="et-cats-sel" aria-label="Catégorie"><option value="">— choisis la catégorie —</option>${a.categories.map((c,k)=>`<option value="${k}">${echap(c)}</option>`).join('')}</select>`:`<span class="et-cats">${a.categories.map((c,k)=>`<button data-k="${k}">${echap(c)}</button>`).join('')}</span>`}</div>`).join('')}</div>
      <button class="btn" data-act="verifier">Vérifier</button> <span class="et-score"></span>`;
    el.querySelectorAll('.et-ligne').forEach(l=>l.querySelectorAll('button').forEach(b=>b.onclick=()=>{ l.querySelectorAll('button').forEach(x=>x.classList.toggle('actif',x===b)); l.dataset.choix=b.dataset.k; l.classList.remove('ok','ko'); }));
    el.querySelectorAll('.et-cats-sel').forEach(s=>s.onchange=()=>{ const l=s.closest('.et-ligne'); l.dataset.choix=s.value; l.classList.remove('ok','ko'); });
    el.querySelector('[data-act=verifier]').onclick=()=>{ let ok=0; el.querySelectorAll('.et-ligne').forEach(l=>{ const b=l.dataset.choix==a.items[l.dataset.i][1]; l.classList.toggle('ok',b); l.classList.toggle('ko',!b); if(b) ok++;
        let r=l.querySelector('.et-res'); if(!r){ r=document.createElement('span'); r.className='et-res et-aide'; l.appendChild(r); } r.textContent = b?'':'→ '+a.categories[a.items[l.dataset.i][1]]; });
      el.querySelector('.et-score').textContent=`${ok} / ${a.items.length}`; if(ok===a.items.length) fete(); };
  };
  // Classer dans un tableau : on choisit une étiquette, puis on clique sur la bonne colonne (ou on la fait glisser)
  A.tableau = (el,a) => {
    el.innerHTML += `<div class="et-tab-reserve">${melanger(a.items.map((it,i)=>[it,i])).map(([it,i])=>`<button class="et-tab-mot" draggable="true" data-i="${i}">${echap(it[0])}</button>`).join('')}</div>
      <div class="et-tab" style="--n:${a.categories.length}">${a.categories.map((c,k)=>`<div class="et-tab-col" data-k="${k}"><div class="et-tab-titre">${echap(c)}</div><div class="et-tab-cases"></div></div>`).join('')}</div>
      <button class="btn" data-act="verifier">Vérifier</button> <button class="btn btn-clair" data-act="solution">Voir la solution</button> <span class="et-score"></span>`;
    const reserve=el.querySelector('.et-tab-reserve'); let choisi=null;
    const choisir=b=>{ choisi = choisi===b ? null : b; el.querySelectorAll('.et-tab-mot').forEach(x=>x.classList.toggle('actif',x===choisi)); };
    const poser=(b,col)=>{ (col?col.querySelector('.et-tab-cases'):reserve).appendChild(b); b.classList.remove('ok','ko','actif'); choisi=null; };
    el.querySelectorAll('.et-tab-mot').forEach(b=>{ b.onclick=e=>{ e.stopPropagation(); if(choisi && choisi!==b && b.closest('.et-tab-col')){ poser(choisi,b.closest('.et-tab-col')); return; } if(b.closest('.et-tab-col') && !choisi){ poser(b,null); return; } choisir(b); };
      b.ondragstart=e=>{ e.dataTransfer.setData('text/plain',b.dataset.i); }; });
    el.querySelectorAll('.et-tab-col').forEach(col=>{ col.onclick=()=>{ if(choisi) poser(choisi,col); };
      col.ondragover=e=>{ e.preventDefault(); col.classList.add('survol'); }; col.ondragleave=()=>col.classList.remove('survol');
      col.ondrop=e=>{ e.preventDefault(); col.classList.remove('survol'); const b=el.querySelector(`.et-tab-mot[data-i="${e.dataTransfer.getData('text/plain')}"]`); if(b) poser(b,col); }; });
    reserve.ondragover=e=>e.preventDefault(); reserve.ondrop=e=>{ e.preventDefault(); const b=el.querySelector(`.et-tab-mot[data-i="${e.dataTransfer.getData('text/plain')}"]`); if(b) poser(b,null); };
    el.querySelector('[data-act=verifier]').onclick=()=>{ let ok=0; el.querySelectorAll('.et-tab-col .et-tab-mot').forEach(b=>{ const bon=a.items[b.dataset.i][1]==b.closest('.et-tab-col').dataset.k; b.classList.toggle('ok',bon); b.classList.toggle('ko',!bon); if(bon) ok++; });
      const reste=reserve.children.length; el.querySelector('.et-score').textContent=`${ok} / ${a.items.length} bien rangés`+(reste?` · ${reste} à ranger`:''); if(ok===a.items.length) fete(); };
    el.querySelector('[data-act=solution]').onclick=()=>{ el.querySelectorAll('.et-tab-mot').forEach(b=>{ poser(b,el.querySelector(`.et-tab-col[data-k="${a.items[b.dataset.i][1]}"]`)); b.classList.add('ok'); }); };
  };
  // Choisir toutes les bonnes réponses dans une liste (plusieurs réponses possibles)
  A.choix = (el,a) => {
    el.innerHTML += `<div class="et-multi">${a.items.map(([t],i)=>`<button data-i="${i}">${echap(t)}</button>`).join('')}</div>
      <button class="btn" data-act="verifier">Vérifier</button> <span class="et-score"></span><p class="et-expl"></p>`;
    const bs=[...el.querySelectorAll('.et-multi button')];
    bs.forEach(b=>b.onclick=()=>{ b.classList.toggle('actif'); bs.forEach(x=>x.classList.remove('ok','ko','manque')); });
    el.querySelector('[data-act=verifier]').onclick=()=>{ let ok=0, total=a.items.filter(x=>x[1]).length, faux=0;
      bs.forEach(b=>{ const bon=a.items[b.dataset.i][1], pris=b.classList.contains('actif'); b.classList.toggle('ok',bon&&pris); b.classList.toggle('ko',!bon&&pris); b.classList.toggle('manque',bon&&!pris); if(bon&&pris) ok++; if(!bon&&pris) faux++; });
      el.querySelector('.et-score').textContent=`${ok} / ${total} trouvés`+(faux?` · ${faux} erreur${faux>1?'s':''}`:'');
      if(ok===total && !faux){ fete(); if(a.e) el.querySelector('.et-expl').textContent='✅ '+a.e; } };
  };
  // Phrases à trous
  A.trous = (el,a) => {
    el.innerHTML += `<div class="et-trous">${a.items.map((x,i)=>{ const [av,ap]=x.p.split('___'); return `<div class="et-ligne" data-i="${i}"><span>${i+1}. ${echap(av)}</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse ${i+1}"><span>${echap(ap)}</span> <span class="et-aide">(${echap(x.a)})</span><div class="et-expl"></div></div>`; }).join('')}</div>
      <button class="btn" data-act="verifier">Corriger</button> <span class="et-score"></span>`;
    el.querySelector('[data-act=verifier]').onclick=()=>{ let ok=0; el.querySelectorAll('.et-ligne').forEach(l=>{ const x=a.items[l.dataset.i], b=x.r.some(r=>norm(r)===norm(l.querySelector('input').value));
      l.classList.toggle('ok',b); l.classList.toggle('ko',!b); l.querySelector('.et-expl').textContent=(b?'✅ ':`❌ Réponse : ${x.r[0]}. `)+(x.e||''); if(b) ok++; });
      el.querySelector('.et-score').textContent=`${ok} / ${a.items.length}`; if(ok/a.items.length>=.6) fete(); };
  };
  // Phonologie : écouter un mot et cliquer sur la ou les syllabes prononcées /ə/
  A.phono = (el,a) => {
    el.innerHTML += `<div class="et-phono">${a.mots.map((m,i)=>`<div class="et-ligne" data-i="${i}"><button class="et-petit" data-act="ecouter" aria-label="Écouter ${echap(m.mot)}">🔊</button>
      <span class="et-syll">${m.syll.map((s,k)=>`<button data-k="${k}">${echap(s)}</button>`).join('')}</span><span class="et-res"></span></div>`).join('')}</div>
      <button class="btn" data-act="verifier">Vérifier</button> <span class="et-score"></span>`;
    el.querySelectorAll('.et-ligne').forEach(l=>{ const m=a.mots[l.dataset.i];
      l.querySelector('[data-act=ecouter]').onclick=()=>parler(m.mot);
      l.querySelectorAll('.et-syll button').forEach(b=>b.onclick=()=>{ b.classList.toggle('actif'); l.classList.remove('ok','ko'); }); });
    el.querySelector('[data-act=verifier]').onclick=()=>{ let ok=0; el.querySelectorAll('.et-ligne').forEach(l=>{ const m=a.mots[l.dataset.i], sel=[...l.querySelectorAll('.et-syll button')].map((b,k)=>b.classList.contains('actif')?k:-1).filter(k=>k>=0);
      const b=sel.length===m.schwa.length && m.schwa.every(k=>sel.includes(k)); l.classList.toggle('ok',b); l.classList.toggle('ko',!b);
      l.querySelector('.et-res').textContent = b?'✅':'❌ '+m.syll.map((s,k)=>m.schwa.includes(k)?s.toUpperCase():s).join('·'); if(b) ok++; });
      el.querySelector('.et-score').textContent=`${ok} / ${a.mots.length}`; if(ok===a.mots.length) fete(); };
  };
  // La leçon de grammaire, reprise de l'onglet Grammaire
  A.grammaire = (el,a) => {
    const box=document.createElement('div'); box.className='et-gram'; box.textContent='Chargement de la leçon…'; el.appendChild(box);
    fetch('grammaire.html').then(r=>r.text()).then(h=>{ const g=new DOMParser().parseFromString(h,'text/html');
      box.innerHTML=a.ids.map(id=>{ const s=g.getElementById(id); return s?s.outerHTML:''; }).join('') + `<p><a href="${lien('grammaire.html')}">→ Toute la grammaire du thème</a></p>`; })
      .catch(()=>{ box.innerHTML=`<a href="${lien('grammaire.html')}">Voir la leçon dans l'onglet Grammaire</a>`; });
  };
  // Rédaction guidée
  A.redaction = (el,a) => {
    const cle=`clasp-redac-${NIV}-${TH}-${docId}`;
    el.innerHTML += (a.choix?`<div class="et-sujets">${a.choix.map((c,i)=>`<button data-i="${i}" class="${i?'':'actif'}">${echap(c.titre)}</button>`).join('')}</div>`:'')+
      `<div class="et-amorces"></div><textarea class="et-redac" rows="9" placeholder="Écris ton texte en anglais ici…"></textarea>
      <div class="et-compteur"></div><ul class="et-criteres">${a.criteres.map((c,i)=>`<li data-i="${i}">⬜ ${echap(c.label)}</li>`).join('')}</ul>
      <button class="btn btn-clair" data-act="copier">📋 Copier mon texte</button> <button class="btn btn-clair" data-act="imprimer">🖨️ Imprimer</button>`;
    const ta=el.querySelector('textarea'), amorces=el.querySelector('.et-amorces');
    const montrer=i=>{ const c=a.choix?a.choix[i]:a; amorces.innerHTML = (c.sujet?`<p class="et-q">${echap(c.sujet)}</p>`:'')+(c.amorces?`<p class="et-aide">Pour t'aider : ${c.amorces.map(x=>`<button class="et-amorce">${echap(x)}</button>`).join(' ')}</p>`:'');
      amorces.querySelectorAll('.et-amorce').forEach(b=>b.onclick=()=>{ ta.value+=(ta.value&&!/\s$/.test(ta.value)?' ':'')+b.textContent.replace(/…$/,'')+' '; ta.focus(); maj(); }); };
    el.querySelectorAll('.et-sujets button').forEach(b=>b.onclick=()=>{ el.querySelectorAll('.et-sujets button').forEach(x=>x.classList.toggle('actif',x===b)); montrer(+b.dataset.i); });
    montrer(0);
    const maj=()=>{ localStorage.setItem(cle,ta.value); const t=' '+norm(ta.value).replace(/[^a-z0-9' ]/g,' ')+' ', n=(ta.value.match(/[A-Za-z’']+/g)||[]).length;
      el.querySelector('.et-compteur').textContent=`${n} mots`+(a.mots?` · objectif : ${a.mots}`:'');
      el.querySelectorAll('.et-criteres li').forEach(li=>{ const c=a.criteres[li.dataset.i]; let ok;
        if(c.mots){ const vus=c.mots.filter(m=>t.includes(' '+norm(m)+' ')||t.includes(' '+norm(m)+'s ')||t.includes(' '+norm(m)+'ed ')); ok=vus.length>=(c.min||1); li.textContent=(ok?'✅ ':'⬜ ')+c.label+(vus.length?` (${vus.join(', ')})`:''); }
        else { ok=false; li.textContent='⬜ '+c.label; }
        li.classList.toggle('ok',ok); }); };
    ta.value=localStorage.getItem(cle)||''; ta.oninput=maj; maj();
    el.querySelector('[data-act=copier]').onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText(ta.value); };
    el.querySelector('[data-act=imprimer]').onclick=()=>window.print();
  };
  // S'enregistrer à l'oral : modèle à écouter, enregistrement, réécoute, transcription automatique pour se corriger
  A.oral = (el,a) => {
    const modele = a.modele || '';
    const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
    el.innerHTML += (modele?`<blockquote class="et-modele${a.poeme?' et-poeme':''}">${echap(modele).replace(/\n/g,'<br>')}</blockquote>
      <p><button class="btn btn-clair" data-act="ecoute">🔊 Écouter le modèle</button> <button class="btn btn-clair" data-act="lent">🐢 Plus lentement</button></p>`:'')+
      (a.aide?`<p class="et-aide">Pour t'aider : ${a.aide.map(x=>`<span class="et-amorce">${echap(x)}</span>`).join(' ')}</p>`:'')+
      `<div class="et-oral"><button class="btn et-rec" data-act="rec">🎙️ M'enregistrer</button><span class="et-chrono"></span></div>
      <div class="et-oral-res" hidden><audio controls></audio>
        <p><a class="btn btn-clair" data-act="dl" download>⬇️ Télécharger mon enregistrement</a></p>
        <p class="et-oral-aide">📤 Pour le rendre : dépose ce fichier dans le devoir sur Pronote ou ÉcoleDirecte.</p>
        <div class="et-transcrit"></div></div>
      <p class="et-aide">🔒 Ton enregistrement reste sur ton appareil. Tu peux le télécharger pour le rendre à ton professeur.${Reco?'':' (La transcription automatique marche sur Chrome et Edge.)'}</p>`;
    const vit = (v) => modele && parler(modele.replace(/\n/g,' '), v);
    if(modele){ el.querySelector('[data-act=ecoute]').onclick=()=>vit(0.9); el.querySelector('[data-act=lent]').onclick=()=>vit(0.65); }
    const bt=el.querySelector('[data-act=rec]'), chrono=el.querySelector('.et-chrono'), res=el.querySelector('.et-oral-res'), tr=el.querySelector('.et-transcrit');
    let rec=null, reco=null, morceaux=[], texte='', t0=0, minuteur=null;
    const fin = () => { clearInterval(minuteur); bt.textContent='🎙️ Recommencer'; bt.classList.remove('en-cours'); chrono.textContent=''; };
    function corriger(){
      if(!Reco){ tr.innerHTML=''; return; }
      if(!texte.trim()){ tr.innerHTML='<p class="et-aide">Je n\'ai pas pu reconnaître tes paroles. Parle un peu plus fort, près du micro.</p>'; return; }
      let h=`<p><strong>Ce que la machine a compris :</strong> « ${echap(texte.trim())} »</p>`;
      if(modele){
        const dit=new Set(norm(texte).replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean));
        const mots=modele.split(/(\s+)/); let ok=0,n=0;
        const rendu=mots.map(m=>{ const k=nmot(m); if(!k) return echap(m); n++; const b=dit.has(k)||dit.has(k.replace(/'/g,'')); if(b) ok++; return `<span class="${b?'et-dit':'et-pasdit'}">${echap(m)}</span>`; }).join('');
        const pct=Math.round(ok/Math.max(1,n)*100);
        h+=`<p><strong>${pct} %</strong> des mots du modèle ont été reconnus. Les mots en <span class="et-pasdit">rouge</span> n'ont pas été compris : réécoute le modèle et entraîne-toi sur eux.</p><blockquote class="et-modele">${rendu.replace(/\n/g,'<br>')}</blockquote>`;
        if(pct>=80) fete();
      }
      h+='<p class="et-aide">La machine se trompe parfois : c\'est un outil pour t\'entraîner, ton professeur reste le seul juge 😉</p>';
      tr.innerHTML=h;
    }
    bt.onclick = async () => {
      if(rec && rec.state==='recording'){ rec.stop(); if(reco) try{reco.stop();}catch(e){} return; }
      let flux; try{ flux=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ chrono.textContent='⚠️ Autorise le micro dans ton navigateur pour t\'enregistrer.'; return; }
      morceaux=[]; texte=''; rec=new MediaRecorder(flux);
      rec.ondataavailable=e=>morceaux.push(e.data);
      rec.onstop=()=>{ flux.getTracks().forEach(t=>t.stop()); const blob=new Blob(morceaux,{type:rec.mimeType||'audio/webm'}), url=URL.createObjectURL(blob);
        res.hidden=false; res.querySelector('audio').src=url; const dl=res.querySelector('[data-act=dl]'); dl.href=url; const nomEl=(localStorage.getItem('clasp-eleve-nom')||'').trim().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,''); dl.download=`oral-${nomEl?nomEl+'-':''}${docId}-${a.id}.${(rec.mimeType||'').includes('mp4')?'m4a':'webm'}`;
        fin(); setTimeout(corriger, 600); };
      if(Reco){ reco=new Reco(); reco.lang='en-GB'; reco.continuous=true; reco.interimResults=false;
        reco.onresult=e=>{ texte=''; for(const r of e.results) texte+=r[0].transcript+' '; }; reco.onerror=()=>{}; try{ reco.start(); }catch(e){} }
      rec.start(); t0=Date.now(); bt.textContent='⏹️ Arrêter'; bt.classList.add('en-cours'); tr.innerHTML='';
      minuteur=setInterval(()=>{ const s=Math.round((Date.now()-t0)/1000); chrono.textContent=`🔴 ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; if(s>=180) bt.click(); },500);
    };
  };
  // Les réponses aux questions ouvertes sont gardées dans le navigateur
  function memoriser(el){ el.querySelectorAll('textarea[data-k]').forEach(t=>{ t.value=localStorage.getItem('clasp-'+t.dataset.k)||''; t.oninput=()=>localStorage.setItem('clasp-'+t.dataset.k,t.value); }); }
  // ===== Assemblage de la page =====
  document.title = D.titre+' · Clasp'; document.body.classList.add('page-doc');
  const voc = T.vocab[D.vocab]||[];
  z.innerHTML = `<p class="ariane"><a href="${lien('documents.html')}">← Retour au parcours du thème</a></p>
    <h1>${D.icone||'📄'} ${echap(D.titre)}</h1><p class="et-intro">${echap(D.intro||'')}</p>
    <nav class="et-sommaire">${D.etapes.map((e,i)=>`<a href="#etape-${i}">${e.icone||''} ${echap(e.titre)}</a>`).join('')}</nav><p class="et-legende-couleurs"><span style="--c:#4f7d3e">Vocabulaire</span><span style="--c:#c0652f">Compréhension</span><span style="--c:#3d6a99">Grammaire</span><span style="--c:#7d4f8c">Expression (écrire, parler)</span></p>
    <section class="regle et-doc" id="et-doc"><h2>📄 Le document</h2>${htmlDocument()}
      ${D.pdf?`<p class="et-pdf">${D.pdf.map(p=>`<a class="btn btn-clair" href="${p.lien}" target="_blank" rel="noopener">⬇️ ${echap(p.titre)}</a>`).join(' ')}</p>`:''}</section>
    <section class="regle et-voc"><h2>📚 Vocabulaire du document</h2><p>Ces mots sont aussi dans l'onglet <a href="${lien('vocabulaire.html')}">Vocabulaire</a> du thème. Clique sur 🔊 pour les écouter.</p>
      <table>${voc.map(([en,fr])=>`<tr><td><button class="et-petit" aria-label="Écouter">🔊</button> ${echap(en)}</td><td>${echap(fr)}</td></tr>`).join('')}</table></section>`+
    D.etapes.map((e,i)=>`<section class="et-etape" id="etape-${i}"><h2 class="et-titre-etape">${e.icone||''} ${echap(e.titre)}</h2>${e.activites.map((a,j)=>`<div class="regle et-act t-${a.type}" data-e="${i}" data-a="${j}"><h3>${echap(a.titre)}</h3>${a.consigne?(a.consigneFr?`<p class="et-consigne et-consigne-en" tabindex="0" role="button" title="Cliquer pour traduire en français" data-en="${echap(a.consigne)}" data-fr="${echap(a.consigneFr)}"><span class="et-cons-txt">${echap(a.consigne)}</span> <span class="et-cons-tr">🇫🇷 traduire</span></p>`:`<p class="et-consigne">${echap(a.consigne)}</p>`):''}${a.fiche?`<figure class="et-figure et-fiche"><img src="${a.fiche.src}" alt="${echap(a.fiche.alt||'')}" loading="lazy" class="et-zoomable" title="Clique pour agrandir"><figcaption>${echap(a.fiche.legende||'')} · 🔍 clique pour agrandir</figcaption></figure>`:''}</div>`).join('')}</section>`).join('') +
    (D.traceEcrite ? `<section class="regle et-trace"><h2>📝 Trace écrite : ${echap(D.traceEcrite.titre)}</h2><p>${echap(D.traceEcrite.texte||'')}</p>${D.traceEcrite.apercu?`<img class="et-zoomable" src="${D.traceEcrite.apercu}" alt="${echap(D.traceEcrite.titre)}" loading="lazy" title="Clique pour agrandir">`:''}<p class="et-trace-btn"><a class="btn" href="${D.traceEcrite.pdf}" download target="_blank" rel="noopener">⬇️ Télécharger la frise (PDF)</a></p></section>` : '') + (()=>{
      // Document suivant dans le parcours du thème
      const L=(T.documents||[]).filter(d=>d.etude), k=L.findIndex(d=>d.etude===docId), s=L[k+1];
      return `<div class="et-suivant">${s?`<a class="etape" href="etude.html?niveau=${NIV}&theme=${TH}&doc=${s.etude}"><span class="etape-num">${k+2}</span><span class="etape-txt"><span class="etape-label">Document suivant</span><strong>${echap(s.titre)}</strong></span><span class="etape-go">Continuer →</span></a>`
        :`<a class="etape etape-fin" href="${lien('quiz.html')}"><span class="etape-num">🏁</span><span class="etape-txt"><span class="etape-label">Dernier document terminé</span><strong>Teste-toi avec le quiz du thème</strong></span><span class="etape-go">Faire le quiz →</span></a>
          <p class="apres-quiz">Ensuite : <a href="${lien('interro.html')}">📋 l'interrogation du thème →</a></p>`}
        <p><a href="${lien('documents.html')}">← Retour au parcours du thème</a></p></div>`; })();
  z.querySelectorAll('.et-voc tr').forEach((tr,i)=>tr.querySelector('button').onclick=()=>parler(voc[i][0].replace(/\s*\(.*$/,'').replace(/\s*\/.*$/,'')));
  z.querySelectorAll('.et-act').forEach(el=>{ const a=D.etapes[el.dataset.e].activites[el.dataset.a]; a.id=el.dataset.e+'-'+el.dataset.a; (A[a.type]||(()=>{}))(el,a); });  z.querySelectorAll('.et-bascule button').forEach(b=>b.onclick=()=>{ z.querySelectorAll('.et-bascule button').forEach(x=>x.classList.toggle('actif',x===b)); z.querySelectorAll('.et-doc .et-texte').forEach(t=>t.hidden=t.dataset.v!==b.dataset.v); });
  // Mots difficiles : glossaire du document + mots du vocabulaire du document (une seule forme, un seul mot)
  const G = Object.assign({}, D.doc.glossaire||{});
  (T.vocab[D.vocab]||[]).forEach(([en,fr])=>en.split('/').forEach(x=>{ const k=x.toLowerCase().replace(/\(.*?\)/g,'').replace(/^\s*(to|a|an|the)\s+/,'').trim(); if(k && !/\s/.test(k) && k.length>2 && !G[k]) G[k]=fr; }));
  D.doc.glossaire = G;
  if(Object.keys(G).length){ const cles=Object.keys(G).map(k=>k.toLowerCase());
    let n=0; z.querySelectorAll('.et-doc .et-w').forEach(w=>{ if(w.closest('.et-simple')) return; const m=nmot(w.textContent); const k=Object.keys(G).find(k=>formes(k.toLowerCase()).has(m)); if(k){ w.classList.add('et-gloss'); w.dataset.def = m===k.toLowerCase() ? G[k] : `${k} = ${G[k]}`; n++; } });
    if(n) z.querySelector('#et-doc h2').insertAdjacentHTML('afterend','<p class="et-aide">📘 Passe la souris sur les mots <span class="et-gloss-ex">soulignés en pointillés</span> pour voir leur traduction. Clique sur n\'importe quel mot pour l\'écouter et le traduire.</p>'); }
})();

// ===== Clic sur un mot du document : traduction (si connue), ajout au carnet, fiche de grammaire =====
(function(){
  const zone = document.getElementById('et-doc'); if(!zone) return;
  const T = COURS[NIV][TH];
  const DD = ((typeof ETUDES!=='undefined' && ETUDES[NIV+'-'+TH]) || {})[new URLSearchParams(location.search).get('doc')];
  const DOC_TITRE = (DD && DD.titre) || T.titre;
  try{ localStorage.setItem(`clasp-vu-${NIV}-${TH}-${new URLSearchParams(location.search).get('doc')}`,'1'); }catch(e){}
  zone.insertAdjacentHTML('afterbegin','<p class="et-aide gv-astuce">💡 Clique sur un mot du document pour l\'écouter, l\'ajouter à ton carnet ou ouvrir la fiche de grammaire.</p>');
  const echapG = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const base = s => s.toLowerCase().replace(/[’]/g,"'").replace(/\(.*?\)/g,'').replace(/^(to|a|an|the)\s+/,'').trim();
  // Traduction tirée du vocabulaire du thème, quand le mot y figure
  function traduction(mot){
    const m = base(mot), G = DD && DD.doc && DD.doc.glossaire;
    if(G){ for(const [k,v] of Object.entries(G)){ if(window.CLASP_FORMES(k.toLowerCase()).has(m)) return m===k.toLowerCase() ? v : `${k} = ${v}`; } }
    for(const g of Object.values(T.vocab||{})) for(const [en,fr] of g){ if(en.split('/').map(base).some(x=>x===m || x===m.replace(/s$/,''))) return fr; }
    return '';
  }
  // Sinon : petit dictionnaire du site (dico.js), puis traduction en ligne
  function dico(mot){
    if(typeof DICO==='undefined') return '';
    const m = mot.toLowerCase().replace(/’/g,"'");
    if(DICO[m]) return DICO[m];
    // Formes fléchies : on n'accepte la forme de base que si sa traduction ressemble à la bonne nature de mot
    const verbe = fr => /(^se |^s'|er\b|ir\b|re\b|oir\b|;)/.test(fr);
    const essais = [[m.replace(/'s$/,''),0],[m.replace(/ies$/,'y'),0],[m.replace(/es$/,''),0],[m.replace(/s$/,''),0],
      [m.replace(/d$/,''),1],[m.replace(/ed$/,''),1],[m.replace(/([bdgmnprt])\1ed$/,'$1'),1],[m.replace(/ied$/,'y'),1],
      [m.replace(/ing$/,'e'),1],[m.replace(/ing$/,''),1],[m.replace(/([bdgmnprt])\1ing$/,'$1'),1],[m.replace(/ly$/,''),0]];
    for(const [e,v] of essais) if(e && e!==m && DICO[e] && (!v || verbe(DICO[e]))) return `${e} = ${DICO[e]}`;
    return '';
  }
  const CACHE_TR = {};
  async function enLigne(texte){
    if(CACHE_TR[texte]!==undefined) return CACHE_TR[texte];
    const tr = await enLigne2(texte); if(tr) CACHE_TR[texte]=tr; return tr;
  }
  async function enLigne2(texte){
    const ctrl = new AbortController(); const t = setTimeout(()=>ctrl.abort(), 3500);
    try{ const r = await fetch('https://api.mymemory.translated.net/get?langpair=en|fr&q='+encodeURIComponent(texte), {signal:ctrl.signal});
      const j = await r.json(); const tr = (j && j.responseData && j.responseData.translatedText) || '';
      if(!tr || /MYMEMORY|QUERY LENGTH|INVALID/i.test(tr)) return '';
      return tr; }catch(e){ return ''; } finally{ clearTimeout(t); }
  }
  // Plusieurs sens (« commencer ; le début ») : on met en premier celui qui va avec le mot d'avant
  function selonContexte(fr, span){
    const parts = String(fr).split(/\s*;\s*/).filter(Boolean); if(parts.length<2) return {fr, autres:''};
    let prev = span.previousElementSibling; while(prev && !prev.classList.contains('et-w')) prev = prev.previousElementSibling;
    // le mot d'avant doit être dans la même phrase (pas de point entre les deux)
    const avant = prev ? prev.textContent.toLowerCase() : '';
    const nom = /^(the|a|an|this|that|these|those|my|your|his|her|its|our|their|some|any|no|every|each|of|first|last|new|big|small|whole)$/.test(avant) || /(y|ful|ous|al|ic|ive|able|ible|less|est|er)$/.test(avant) && avant.length>3 && !/^(they|every|never|ever|after|over|under|whether|rather|either)$/.test(avant);
    const verbe = /^(to|can|could|will|would|shall|should|must|may|might|i|you|we|they|he|she|it|did|didn't|don't|doesn't|do|does|let's|not|never|always|often)$/.test(avant);
    const estNom = x => /^(le|la|les|l'|un|une|des|du)\b|^l'/i.test(x);
    const estVerbe = x => /^(se |s')|^[a-zàâéèêîôûç']+(er|ir|re|oir)\b/i.test(x) && !estNom(x);
    let i = -1;
    if(nom) i = parts.findIndex(estNom);
    else if(verbe) i = parts.findIndex(estVerbe);
    if(i<=0) i = 0;
    const choix = parts[i], autres = parts.filter((_,k)=>k!==i).join(' ; ');
    return {fr: choix, autres};
  }
  // Phrase qui contient le mot cliqué
  function phraseDe(span){
    const p = span.closest('p,li,.et-carte') || span.parentElement, t = p.textContent;
    let off = 0; for(const n of p.querySelectorAll('.et-w')){ const k = t.indexOf(n.textContent, off); if(n===span){ off=k; break; } off = k + n.textContent.length; }
    const avant = t.slice(0, off), apres = t.slice(off);
    const d = Math.max(avant.lastIndexOf('.'), avant.lastIndexOf('!'), avant.lastIndexOf('?'));
    const f = apres.search(/[.!?]/);
    return (avant.slice(d+1) + (f<0 ? apres : apres.slice(0, f+1))).trim();
  }
  let bulle = null;
  const fermer = () => { if(bulle){ bulle.remove(); bulle=null; } zone.querySelectorAll('.et-w.gv-choisi').forEach(e=>e.classList.remove('gv-choisi')); };
  zone.addEventListener('click', e=>{
    const s = e.target.closest('.et-w'); if(!s) return;
    e.stopPropagation(); fermer(); s.classList.add('gv-choisi');
    const mot = s.textContent.replace(/^[’']+|[’']+$/g,''), phrase = phraseDe(s); let fr = traduction(mot) || dico(mot); const attendre = !fr;
    const gram = (typeof GRAMMAIRE_VOLANTE!=='undefined') ? GRAMMAIRE_VOLANTE.boutons(mot, phrase, NIV) : '';
    const dansCarnet = typeof CARNET!=='undefined' && CARNET.a(mot);
    bulle = document.createElement('div'); bulle.className = 'gv-bulle';
    bulle.innerHTML = `<span class="gv-mot">${echapG(mot)}</span>${fr?(()=>{ const c=selonContexte(fr,s); return `<span class="gv-fr">${echapG(c.fr)}</span>${c.autres?`<span class="gv-autres">Autre sens : ${echapG(c.autres)}</span>`:''}`; })():'<span class="gv-fr gv-attente">Traduction…</span>'}
      <div class="gv-actions"><button type="button" class="gv-act" data-x="ecoute">🔊</button>${typeof CARNET!=='undefined'?(dansCarnet?'<span class="gv-ok">✓ Déjà dans ton carnet</span>':'<button type="button" class="gv-act" data-x="carnet">＋ Carnet</button>'):''}</div>
      ${gram?`<div>${gram}</div>`:'<span class="gv-sans">Pas de fiche de grammaire pour ce mot.</span>'}`;
    document.body.appendChild(bulle);
    const r = s.getBoundingClientRect(), bw = Math.min(300, innerWidth-16);
    bulle.style.left = Math.max(8, Math.min(r.left + scrollX, scrollX + innerWidth - bw - 8)) + 'px';
    bulle.style.top = (r.bottom + scrollY + 6) + 'px';
    bulle.addEventListener('click', ev=>ev.stopPropagation());
    bulle.querySelector('[data-x=ecoute]').onclick = () => parler(mot);
    if(attendre){ const b=bulle; enLigne(mot).then(tr=>{ if(bulle!==b) return; fr=tr; const z=b.querySelector('.gv-attente');
      if(z) z.outerHTML = tr ? `<span class="gv-fr">${echapG(tr)}</span>` : `<span class="gv-fr"><a href="https://www.wordreference.com/enfr/${encodeURIComponent(mot.toLowerCase())}" target="_blank" rel="noopener">Voir la traduction sur WordReference ↗</a></span>`; }); }
    const bc = bulle.querySelector('[data-x=carnet]');
    if(bc) bc.onclick = () => { CARNET.ajouter({mot, fr, phrase, texte:DOC_TITRE, lien:location.pathname.split('/').pop()+location.search}); bc.outerHTML = `<span class="gv-ok">✓ Ajouté au carnet${fr?'':' : complète la traduction dans ton carnet'}</span>`; };
  });
  document.addEventListener('click', e=>{ if(bulle && !bulle.contains(e.target)) fermer(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') fermer(); });
})();

// ===== Agrandir une image du document (clic → plein écran ; un second clic zoome encore) =====
document.addEventListener('click', e=>{
  const img = e.target.closest('img.et-zoomable'); if(!img) return;
  const fond = document.createElement('div'); fond.className = 'et-loupe';
  fond.innerHTML = `<button type="button" class="et-loupe-fermer" aria-label="Fermer">✕</button><div class="et-loupe-zone"><img src="${img.src}" alt="${img.alt.replace(/"/g,'&quot;')}"></div><p class="et-loupe-aide">Clique sur l'image pour zoomer encore · Échap pour fermer</p>`;
  document.body.appendChild(fond); document.body.style.overflow='hidden';
  const touche = ev => { if(ev.key==='Escape') fermer(); };
  const fermer = () => { fond.remove(); document.body.style.overflow=''; document.removeEventListener('keydown', touche); };
  document.addEventListener('keydown', touche);
  fond.querySelector('.et-loupe-fermer').onclick = fermer;
  fond.addEventListener('click', ev=>{ if(ev.target===fond) fermer(); });
  const grand = fond.querySelector('.et-loupe-zone img');
  grand.onclick = () => grand.classList.toggle('et-loupe-x2');
});

// Consignes en anglais : un clic pour la traduction française, un autre pour revenir à l'anglais
document.addEventListener('click',e=>{ const c=e.target.closest('.et-consigne-en'); if(!c) return;
  const fr=c.classList.toggle('en-fr'); c.querySelector('.et-cons-txt').textContent=fr?c.dataset.fr:c.dataset.en; c.querySelector('.et-cons-tr').textContent=fr?'🇬🇧 English':'🇫🇷 traduire'; });
document.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ') && e.target.classList && e.target.classList.contains('et-consigne-en')){ e.preventDefault(); e.target.click(); } });
