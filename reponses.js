// ===== Mes réponses : garder les réponses de l'élève, les imprimer ou les télécharger =====
// Par document (etude.html) et pour tout le chapitre (documents.html, quand tous les documents sont étudiés).
// Stockage : clasp-rep-NIV-TH-doc = { "étape-activité": { lignes:[{k, q, r, s}] } }  (s = statut : ok / ko / '')
(function(){
  const P = new URLSearchParams(location.search), NV = P.get('niveau')||'a1', TM = P.get('theme')||'1', DOC = P.get('doc');
  const E = (typeof ETUDES!=='undefined' && ETUDES[NV+'-'+TM]) || {};
  const cle = d => `clasp-rep-${NV}-${TM}-${d}`;
  const lire = d => { try{ return JSON.parse(localStorage.getItem(cle(d))||'{}'); }catch(e){ return {}; } };
  const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const net = s => String(s||'').replace(/\s+/g,' ').trim();

  // Texte d'une ligne (question, phrase à trous…) sans les champs, boutons et corrections
  function libelle(ligne){
    if(!ligne) return '';
    const c = ligne.cloneNode(true);
    c.querySelectorAll('input').forEach(i=>i.replaceWith(' ___ '));
    c.querySelectorAll('select,textarea,details,button,.et-res,.et-expl,.et-aide,.et-verrou-msg,.et-fleches').forEach(x=>x.remove());
    return net(c.textContent);
  }
  function statut(l){ return l && l.classList.contains('ok') ? 'ok' : (l && l.classList.contains('ko') ? 'ko' : ''); }

  // Photo des réponses d'une activité
  function photo(act){
    const L = [];
    act.querySelectorAll('input[type=text], select, textarea').forEach((f,n)=>{
      const l = f.closest('li, .et-ligne'); const k = (l && l.dataset.i!=null ? 'i'+l.dataset.i : 'n') + '-' + n;
      let r = f.tagName==='SELECT' ? (f.value!=='' ? net(f.options[f.selectedIndex].text) : '') : f.value.trim();
      if(f.tagName==='SELECT' && f.value==='') r='';
      L.push({k, q: l ? libelle(l) : '', r, s: statut(l), champ: 1});
    });
    // QCM : réponse cliquée
    act.querySelectorAll('.et-qcm li[data-fait]').forEach(li=>{ const faux=li.querySelector('button.faux'), bon=li.querySelector('button.bon');
      L.push({k:'q'+li.dataset.i, q: net(li.querySelector('.et-q').textContent), r: net((faux||bon).textContent), s: faux?'ko':'ok'}); });
    // Classement avec boutons
    act.querySelectorAll('.et-classe .et-ligne').forEach(l=>{ const b=l.querySelector('.et-cats button.actif'); if(b) L.push({k:'c'+l.dataset.i, q: net(l.querySelector('.et-g').textContent), r: net(b.textContent), s: statut(l)}); });
    // Tableau à compléter : contenu de chaque colonne
    act.querySelectorAll('.et-tab-col').forEach(col=>{ const m=[...col.querySelectorAll('.et-tab-mot')].map(b=>net(b.textContent)+(b.classList.contains('ko')?' ✘':'')); if(m.length) L.push({k:'col'+col.dataset.k, q: net(col.querySelector('.et-tab-titre').textContent), r: m.join(', ')}); });
    // Choix multiple : réponses cliquées
    const ch=[...act.querySelectorAll('.et-multi button.actif')].map(b=>net(b.textContent)); if(ch.length) L.push({k:'multi', q:'Mes choix', r: ch.join(', ')});
    // Remettre dans l'ordre (une fois vérifié)
    const ol = act.querySelector('.et-ordre'); if(ol && ol.querySelector('.ok, .ko')) L.push({k:'ordre', q:'Mon ordre', r:[...ol.children].map((li,i)=>`${i+1}. ${net(li.querySelector('.et-txt').textContent)}`).join('\n'), s: ol.querySelector('.ko')?'ko':'ok'});
    // Image : éléments trouvés
    const tr=[...act.querySelectorAll('.et-etiquettes button.ok')].map(b=>net(b.textContent)); if(tr.length) L.push({k:'img', q:'Éléments trouvés sur l\'image', r: tr.join(', '), s:'ok'});
    // Mots cliqués / surlignés dans le texte
    const cl=[...act.querySelectorAll('.et-choisi')].map(x=>net(x.textContent)).filter(Boolean); if(cl.length) L.push({k:'clic', q:'Mots repérés', r:[...new Set(cl)].join(', ')});
    return L;
  }

  // ===== Page d'étude d'un document =====
  if(DOC && document.querySelector('.et-act')){
    const acts = [...document.querySelectorAll('.et-act')];
    const id = a => a.dataset.e+'-'+a.dataset.a;
    // Remettre les réponses déjà écrites
    const S = lire(DOC);
    acts.forEach(a=>{ const s=S[id(a)]; if(!s) return; const par={}; s.lignes.forEach(x=>{ if(x.champ) par[x.k]=x.r; });
      a.querySelectorAll('input[type=text], select, textarea').forEach((f,n)=>{ if(f.matches('textarea[data-k], textarea.et-redac')) return;
        const l=f.closest('li, .et-ligne'), k=(l && l.dataset.i!=null ? 'i'+l.dataset.i : 'n')+'-'+n, v=par[k]; if(!v || f.value) return;
        if(f.tagName==='SELECT'){ const o=[...f.options].find(o=>net(o.text)===v); if(o){ f.value=o.value; f.dispatchEvent(new Event('change',{bubbles:true})); } }
        else { f.value=v; f.dispatchEvent(new Event('input',{bubbles:true})); } }); });
    // Enregistrer à chaque changement (on ne remplace jamais par du vide)
    let t; const sauver=()=>{ clearTimeout(t); t=setTimeout(()=>{ const S=lire(DOC);
      acts.forEach(a=>{ const L=photo(a); if(L.some(x=>x.r)) S[id(a)]={lignes:L}; });
      try{ localStorage.setItem(cle(DOC), JSON.stringify(S)); }catch(e){} }, 250); };
    ['input','change','click'].forEach(ev=>document.addEventListener(ev, e=>{ if(e.target.closest && e.target.closest('.et-act')) sauver(); }, true));
    window.addEventListener('pagehide', ()=>{ clearTimeout(t); const S=lire(DOC); acts.forEach(a=>{ const L=photo(a); if(L.some(x=>x.r)) S[id(a)]={lignes:L}; }); try{ localStorage.setItem(cle(DOC), JSON.stringify(S)); }catch(e){} });

    const bloc = document.createElement('section');
    bloc.className = 'regle mr-bloc';
    bloc.innerHTML = `<h2>📄 Mes réponses</h2><p>Tes réponses sont gardées sur cet appareil. Tu peux les imprimer ou les télécharger pour les garder ou les rendre.</p>
      <p class="mr-btns"><button class="btn" data-mr="imprimer">🖨️ Imprimer mes réponses</button> <button class="btn btn-clair" data-mr="telecharger">⬇️ Télécharger mes réponses</button></p>`;
    const suiv = document.querySelector('.et-suivant'); suiv ? suiv.before(bloc) : acts[acts.length-1].closest('.et-etape').after(bloc);
    bloc.querySelector('[data-mr=imprimer]').onclick=()=>{ sauverTout(); imprimer([DOC]); };
    bloc.querySelector('[data-mr=telecharger]').onclick=()=>{ sauverTout(); telecharger([DOC], `reponses-${DOC}`); };
    function sauverTout(){ clearTimeout(t); const S=lire(DOC); acts.forEach(a=>{ const L=photo(a); if(L.some(x=>x.r)) S[id(a)]={lignes:L}; }); try{ localStorage.setItem(cle(DOC), JSON.stringify(S)); }catch(e){} }
  }

  // ===== Feuille de réponses (un ou plusieurs documents) =====
  function feuille(docs){
    const T = COURS[NV][TM], nom = localStorage.getItem('clasp-eleve-nom')||'', classe = localStorage.getItem('clasp-eleve-classe')||'';
    const ico = s => s==='ok'?' <span class="ok">✔</span>':(s==='ko'?' <span class="ko">✘</span>':'');
    const corps = docs.map(d=>{ const D=E[d]; if(!D) return ''; const S=lire(d), redac=localStorage.getItem(`clasp-redac-${NV}-${TM}-${d}`)||'';
      const parts = D.etapes.map((et,i)=>{ const acts = et.activites.map((a,j)=>{ const s=S[i+'-'+j]; if(!s) return '';
          const lig = s.lignes.filter(x=>x.r);
          if(!lig.length) return '';
          return `<h4>${esc(a.titre)}</h4><ul>${lig.map(x=>`<li>${x.q?`<span class="q">${esc(x.q)}</span> `:''}<span class="r">${esc(x.r).replace(/\n/g,'<br>')}</span>${ico(x.s)}</li>`).join('')}</ul>`; }).join('');
        return acts ? `<h3>${esc(et.titre)}</h3>${acts}` : ''; }).join('');
      const aRedac = redac && !parts.includes(esc(redac.trim()).slice(0,40));
      return `<section><h2>${esc(D.titre)}</h2>${parts || (aRedac?'':'<p class="vide">Pas encore de réponses pour ce document.</p>')}${aRedac?`<h3>Ma rédaction</h3><p class="r">${esc(redac).replace(/\n/g,'<br>')}</p>`:''}</section>`; }).join('');
    const date = new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
    return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Mes réponses · ${esc(T.titre)}</title>
<style>body{font-family:Georgia,'Times New Roman',serif;color:#3b2a1e;max-width:780px;margin:24px auto;padding:0 18px;line-height:1.5}
header{border-bottom:2px solid #8a5f45;margin-bottom:14px}header h1{margin:0;font-size:1.6rem}header p{margin:.2rem 0;color:#6b5444}
h2{color:#8a5f45;border-bottom:1px solid #d8c3a5;padding-bottom:3px;margin-top:26px;page-break-after:avoid}h3{margin:16px 0 4px;font-size:1.05rem}h4{margin:10px 0 2px;font-size:.95rem;color:#6b5444}
ul{margin:0 0 6px;padding-left:20px}li{margin:2px 0}.q{color:#6b5444}.r{font-weight:bold;font-family:Arial,sans-serif}.ok{color:#2e7d32}.ko{color:#c62828}.vide{color:#999;font-style:italic}
.nom{display:flex;gap:30px}.btn{font:inherit;padding:6px 14px;border-radius:8px;border:1px solid #8a5f45;background:#f6efe6;cursor:pointer;margin:10px 6px 0 0}
section{page-break-inside:auto}@media print{.btn{display:none}body{margin:0}}</style></head><body>
<header><h1>Clasp · Mes réponses</h1><p>${esc(NIVEAUX[NV]?NIVEAUX[NV].nom:'')} · ${esc(T.titre)}</p>
<p class="nom"><span>Nom : <strong>${esc(nom)||'……………………'}</strong></span><span>Classe : <strong>${esc(classe)||'………'}</strong></span><span>${date}</span></p>
<button class="btn" onclick="window.print()">🖨️ Imprimer / Enregistrer en PDF</button></header>${corps}</body></html>`;
  }
  function imprimer(docs){
    const w = window.open('', '_blank');
    if(!w){ telecharger(docs, 'reponses'); return; }
    w.document.open(); w.document.write(feuille(docs)); w.document.close();
    setTimeout(()=>{ try{ w.focus(); w.print(); }catch(e){} }, 400);
  }
  function telecharger(docs, nomFichier){
    const b = new Blob([feuille(docs)], {type:'text/html'}), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = `clasp-${nomFichier}.html`; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  window.CLASP_REPONSES = { feuille, imprimer, telecharger };

  // ===== Page du thème : réponses de tout le chapitre =====
  if(!DOC && document.querySelector('.theme-page')){
    const T = COURS[NV][TM], docs = (T.documents||[]).filter(d=>d.etude && E[d.etude]).map(d=>d.etude);
    if(!docs.length) return;
    const vus = docs.filter(d=>{ try{ return localStorage.getItem(`clasp-vu-${NV}-${TM}-${d}`)==='1'; }catch(e){ return false; } }).length;
    const fini = vus===docs.length;
    const bloc = document.createElement('div'); bloc.className = 'mr-chapitre' + (fini?' fini':'');
    bloc.innerHTML = fini
      ? `<div><strong>🏁 Chapitre terminé !</strong> Récupère toutes tes réponses du chapitre.</div><div class="mr-btns"><button class="btn" data-mr="imprimer">🖨️ Imprimer</button> <button class="btn btn-clair" data-mr="telecharger">⬇️ Télécharger</button></div>`
      : `<div><strong>📄 Mes réponses du chapitre</strong> · disponible quand tu auras étudié tous les documents (${vus} / ${docs.length}).</div>`;
    document.querySelector('.theme-page').before(bloc);
    if(fini){ bloc.querySelector('[data-mr=imprimer]').onclick=()=>imprimer(docs); bloc.querySelector('[data-mr=telecharger]').onclick=()=>telecharger(docs, `chapitre-${NV}-${TM}`); }
  }
})();
