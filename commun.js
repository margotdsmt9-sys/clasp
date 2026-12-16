// Prononciation avec la synthèse vocale du navigateur
// Choisit la voix anglaise la plus naturelle disponible sur l'appareil (voix « neurales » d'Edge, voix Google, voix Apple améliorées…)
let _voix=[];
function _chargerVoix(){ if(!('speechSynthesis' in window)) return;
  const note=v=>{ const n=v.name.toLowerCase(), l=(v.lang||'').toLowerCase().replace('_','-'); let s=0;
    if(!l.startsWith('en')) return -1;
    if(/natural|neural|online/.test(n)) s+=60;          // voix neurales Microsoft Edge (Sonia, Ryan, Libby…)
    if(/premium|enhanced|siri/.test(n)) s+=50;          // voix Apple téléchargées en qualité supérieure
    if(/^google/.test(n)) s+=40;                        // voix Google de Chrome
    if(/serena|daniel|kate|martha|arthur|stephanie|oliver|sonia|ryan|libby|maisie|thomas/.test(n)) s+=15;
    if(/compact|espeak|novelty|albert|bad news|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|wobble|superstar|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/.test(n)) s-=80;
    if(l==='en-gb') s+=20; else if(l==='en-us') s+=10; else if(/en-(ie|au|ca|nz)/.test(l)) s+=6;
    if(v.localService===false) s+=5;
    return s; };
  _voix=speechSynthesis.getVoices().map(v=>[note(v),v]).filter(x=>x[0]>=0).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
if('speechSynthesis' in window){ _chargerVoix(); speechSynthesis.addEventListener?.('voiceschanged',_chargerVoix); }
// rang 0 = la meilleure voix ; rang 1 = une autre voix (pour les dialogues à deux personnages)
function voixAnglaise(rang=0){ if(!_voix.length) _chargerVoix(); return _voix[Math.min(rang,_voix.length-1)]||null; }
function parler(texte,vitesse=0.9){
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(texte), v=voixAnglaise();
  u.lang=v?v.lang:'en-GB'; if(v) u.voice=v; u.rate=vitesse;
  speechSynthesis.speak(u);
}
// Niveau et thème choisis (dans l'adresse : ?niveau=a1&theme=1)
const _p = new URLSearchParams(location.search);
const NIV = (typeof NIVEAUX!=='undefined' && NIVEAUX[_p.get('niveau')]) ? _p.get('niveau') : 'a1';
const TH = (typeof COURS!=='undefined' && COURS[NIV] && COURS[NIV][_p.get('theme')]) ? _p.get('theme') : '1';
const PAGE = location.pathname.split('/').pop() || 'index.html';
const RUBRIQUES = [["documents.html","🧭 Parcours","doc"],["vocabulaire.html","📚 Vocabulaire","voc"],["grammaire.html","✏️ Grammaire","gram"],["exercices.html","📝 Exercices","ex"],["quiz.html","🎯 Quiz","quiz"],["interro.html","📋 Interro","interro"]];
// Couleur de la rubrique de la page (vocabulaire vert, grammaire bleu, exercices orange, quiz violet, parcours doré)
try{ const rp=(RUBRIQUES.find(r=>r[0]===PAGE)||[])[2]; if(rp && document.body) document.body.classList.add('p-rub','r-'+rp); }catch(e){}
const STYLES_THEMES = {
  'a1-1': { couleur:'#c0601f', clair:'#fbe8d6', fonce:'#6e3410', banniere:'themes/halloween.svg', accroche:'Trick or treat? · 31 October' },
  'a1-2': { couleur:'#a63a2c', clair:'#f6e1dd', fonce:'#5e1c14', banniere:'themes/australia.svg', accroche:"G'day, mate! · Down Under" },
  'a1-3': { couleur:'#3f6b4f', clair:'#e2ede4', fonce:'#21402e', banniere:'themes/canada.svg', accroche:'First Nations, Métis & Inuit' },
  'b1-1': { couleur:'#3f6f8c', clair:'#e1edf3', fonce:'#1f3c4f', banniere:'themes/expeditions.svg', accroche:'Shackleton & the Endurance · 1914' },
  'b1-3': { couleur:'#9e2a4f', clair:'#f6e0e7', fonce:'#5a1129', banniere:'themes/christmas.svg', accroche:'Merry Christmas… and happy shopping?' },
  'b1-2': { couleur:'#6b3f6e', clair:'#efe3ef', fonce:'#3e2442', banniere:'themes/salem.svg', accroche:'Salem, Massachusetts · 1692' }
};
const lien = (page,n=NIV,t=TH) => `${page}?niveau=${n}&theme=${t}`;
// Thèmes d'un niveau, du plus facile au plus difficile (champ difficulte de data.js)
const themeVide = th => /^Thème \d+$/.test(th.titre); // contenu provisoire, pas encore écrit
const themesTries = k => Object.entries(COURS[k]).filter(([t,th])=>!themeVide(th)).sort((a,b)=>(a[1].difficulte||99)-(b[1].difficulte||99));
const pointsDiff = (k,t) => { const n=Object.keys(COURS[k]).length, d=COURS[k][t].difficulte||1; return `<span class="diff" title="Difficulté ${d} sur ${n}">${'●'.repeat(d)}${'○'.repeat(Math.max(0,n-d))}</span>`; };
// ===== Progression de l'élève (enregistrée dans son navigateur, rien n'est envoyé) =====
const lireLS = c => { try{ return localStorage.getItem(c); }catch(e){ return null; } };
const ecrireLS = (c,v) => { try{ localStorage.setItem(c,v); }catch(e){} };
// Étapes d'un thème : chaque document d'étude (ou, sans documents, vocabulaire + grammaire + exercices), puis un quiz réussi (60 % ou plus)
function progression(k,t){
  const T=COURS[k][t], docs=(T.documents||[]).filter(d=>d.etude);
  const etapes = docs.length ? docs.map(d=>lireLS(`clasp-vu-${k}-${t}-${d.etude}`)==='1') : ['voc','gram','ex'].map(r=>lireLS(`clasp-vu-${k}-${t}-r-${r}`)==='1');
  const quiz = Object.keys(T.quiz||{}).some(n=>(+lireLS(`clasp-quiz-${k}-${t}-${n}`)||0)>=60);
  etapes.push(quiz);
  const fait=etapes.filter(Boolean).length, total=etapes.length;
  return {fait,total,pct:Math.round(fait/total*100),quiz};
}
const barreProgres = (k,t,txt=true) => { const p=progression(k,t);
  return `<span class="prog${p.fait===p.total?' prog-fini':''}" title="${p.fait} étape${p.fait>1?'s':''} sur ${p.total}"><span class="prog-barre"><span style="width:${p.pct}%"></span></span>${txt?`<span class="prog-txt">${p.fait===p.total?'Terminé ✓':p.pct+' %'}</span>`:''}</span>`; };
// Visite d'une rubrique = étape faite (utile pour les thèmes sans documents d'étude)
{ const r={'vocabulaire.html':'voc','grammaire.html':'gram','exercices.html':'ex'}[PAGE]; if(r && typeof NIV!=='undefined') ecrireLS(`clasp-vu-${NIV}-${TH}-r-${r}`,'1'); }
// Dernier thème ouvert (bouton « Reprendre » de l'accueil) et jours de visite (série de l'accueil)
if(RUBRIQUES.some(r=>r[0]===PAGE) || PAGE==='etude.html') ecrireLS('clasp-dernier', JSON.stringify({page:location.pathname.split('/').pop()+location.search, niv:NIV, th:TH}));
{ const auj=new Date().toISOString().slice(0,10); let j=[]; try{ j=JSON.parse(lireLS('clasp-jours'))||[]; }catch(e){}
  if(!j.includes(auj)){ j.push(auj); ecrireLS('clasp-jours', JSON.stringify(j.slice(-60))); } }
// Couleur de chaque niveau (cartes de l'accueil)
const COULEURS_NIVEAUX = { a1:'#b8892f', b1:'#b25a3a', c1:'#6f7f45' };
// Nombre de choses à revoir : erreurs du carnet + mots du vocabulaire arrivés à échéance
function aRevoir(){
  let n=0; try{ n=(JSON.parse(lireLS('clasp-erreurs'))||[]).length; }catch(e){}
  const auj=new Date().toISOString().slice(0,10);
  try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('clasp-leitner-')){ const L=JSON.parse(localStorage.getItem(k))||{}; n+=Object.values(L).filter(x=>x&&x.d&&x.d<=auj).length; } } }catch(e){}
  return n;
}
// Menu principal : Accueil, Cours (déroulant compact : niveau → noms des thèmes), Lecture VO
(function(){
  const nav=document.getElementById('menu'); if(!nav) return;
  const enCours = RUBRIQUES.some(r=>r[0]===PAGE);
  let cols='';
  for(const [k,n] of Object.entries(NIVEAUX)){
    cols+=`<div class="col"><a class="col-titre" href="niveau.html?niveau=${k}">${n.nom}<span>${n.titre}</span></a>`;
    for(const [t,th] of themesTries(k)){
      const ici = enCours && NIV===k && TH===t;
      cols+=`<a href="${lien(ici?PAGE:'documents.html',k,t)}" class="theme-lien${ici?' actif':''}">${th.titre}</a>`;
    }
    if(!themesTries(k).length) cols+='<span class="theme-bientot">Bientôt disponible</span>';
    cols+='</div>';
  }
  nav.innerHTML=`<a href="index.html" class="${PAGE==='index.html'?'actif':''}">Accueil</a>
    <div class="deroulant"><button class="${enCours?'actif':''}" aria-expanded="false" aria-haspopup="true">Cours <span class="fleche">▾</span></button>
    <div class="panneau">${cols}</div></div>
    <a href="reviser.html" class="lien-reviser ${PAGE==='reviser.html'?'actif':''}">🔁 Réviser${(()=>{ const n=aRevoir(); return n?`<span class="pastille-rev">${n>99?'99+':n}</span>`:''; })()}</a>
    <div class="deroulant deroulant-lecture"><button class="${['lecture.html','carnet.html'].includes(PAGE)?'actif':''}" aria-expanded="false" aria-haspopup="true">Lecture VO <span class="fleche">▾</span></button>
    <div class="panneau panneau-liste">${Object.entries(NIVEAUX).map(([k,n])=>`<a href="lecture.html?niveau=${k}" class="${PAGE==='lecture.html'&&NIV===k?'actif':''}">📖 ${n.nom} <span>${n.titre}</span></a>`).join('')}
    <a href="carnet.html" class="lien-carnet-menu ${PAGE==='carnet.html'?'actif':''}">📒 Carnet de vocabulaire</a></div></div>`;
  nav.querySelectorAll('.deroulant').forEach(d=>{ const b=d.querySelector('button');
    const fermer=()=>{d.classList.remove('ouvert');b.setAttribute('aria-expanded',false);};
    b.addEventListener('click',e=>{e.stopPropagation(); nav.querySelectorAll('.deroulant.ouvert').forEach(x=>{if(x!==d)x.classList.remove('ouvert');}); const o=d.classList.toggle('ouvert'); b.setAttribute('aria-expanded',o);});
    document.addEventListener('click',e=>{if(!d.contains(e.target))fermer();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')fermer();});
  });
})();
// En haut des pages de cours : fil d'Ariane + choix du niveau, du thème et de la rubrique
(function(){
  const z=document.getElementById('niveaux'); if(!z) return;
  const th=COURS[NIV][TH];
  z.outerHTML=`<div class="ariane">Cours › <a href="niveau.html?niveau=${NIV}">${NIVEAUX[NIV].nom}</a> › ${th.titre}</div>
   <div class="niveaux themes">${themesTries(NIV).map(([t,x])=>`<a href="${lien(PAGE,NIV,t)}" class="${t===TH?'actif':''}">${x.titre}</a>`).join('')}</div>
   <div class="rubriques">${RUBRIQUES.map(([h,x,c])=>`<a href="${lien(h)}" class="r-${c}${h===PAGE?' actif':''}">${x}</a>`).join('')}</div>`;
  const rc=RUBRIQUES.find(r=>r[0]===PAGE); if(rc) document.body.classList.add('page-'+rc[2]);
  document.querySelectorAll('.niv-nom').forEach(el=>el.textContent=NIVEAUX[NIV].nom+' · '+th.titre);
  document.title=document.title.replace(' ·',' '+NIVEAUX[NIV].nom+' '+th.titre+' ·');
})();
// Cartes des niveaux sur la page d'accueil
(function(){
  const z=document.getElementById('niv-cartes'); if(!z) return;
  const mini=(k,t,th)=>{const st=STYLES_THEMES[k+'-'+t]||{};
    return `<a class="theme-mini" href="${lien('documents.html',k,t)}" style="--theme:${st.couleur||'var(--brun)'}"><span class="mini-img"${st.banniere?` style="background-image:url('${st.banniere}')"`:''}></span><span class="mini-txt"><strong>${th.titre.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'')}</strong>${pointsDiff(k,t)}${barreProgres(k,t)}</span></a>`;};
  z.innerHTML=Object.entries(NIVEAUX).map(([k,n])=>{const ths=themesTries(k);
    return `<div class="carte niv-carte${ths.length?'':' niv-vide'}" style="--niv:${COULEURS_NIVEAUX[k]||'var(--brun)'}"><a class="niv-tete" href="niveau.html?niveau=${k}"><div class="niv-code">${n.nom}</div><h2>${n.titre}</h2></a>`+
    (ths.length?`<div class="niv-themes">${ths.map(([t,th])=>mini(k,t,th)).join('')}</div><a class="niv-voir" href="niveau.html?niveau=${k}">Tous les thèmes ${n.nom} →</a>`
      :`<p class="niv-bientot">Les thèmes de ce niveau arrivent bientôt.</p>`)+`</div>`;}).join('');
})();
// Page d'un niveau (niveau.html) : les thèmes, du plus facile au plus difficile
(function(){
  const z=document.getElementById('niv-themes'); if(!z) return;
  const n=NIVEAUX[NIV];
  document.querySelectorAll('.niv-nom').forEach(el=>el.textContent=n.nom+' · '+n.titre);
  document.title=`${n.nom} · Clasp`;
  if(!themesTries(NIV).length){z.innerHTML='<p class="niv-bientot">Les thèmes de ce niveau arrivent bientôt.</p>';return;}
  z.innerHTML=themesTries(NIV).map(([t,th],i)=>{ const st=STYLES_THEMES[NIV+'-'+t]||{}; return `<a class="carte theme-carte${st.couleur?' theme-colore':''}" style="${st.couleur?`--tc:${st.couleur};--tf:${st.fonce||st.couleur}`:''}" href="${lien('documents.html',NIV,t)}">
    ${st.banniere?`<div class="theme-bandeau" style="background-image:url('${st.banniere}')"></div>`:''}
    <div class="theme-num">Thème ${i+1} ${pointsDiff(NIV,t)}</div><h2>${th.titre}</h2>
    ${th.resume?`<p><strong>📚 Vocabulaire :</strong> ${th.resume.voc}</p><p><strong>✏️ Grammaire :</strong> ${th.resume.gram}</p>`:''}
    ${barreProgres(NIV,t)}<span class="theme-go">${progression(NIV,t).fait?'Continuer le thème →':'Commencer le thème →'}</span></a>`; }).join('');
})();
// Fond animé (bulles floues) + halo qui suit la souris
const fond=document.createElement('div'); fond.className='fond';
fond.innerHTML='<div class="bulle"></div><div class="bulle"></div><div class="bulle"></div>';
document.body.prepend(fond);
if(matchMedia('(pointer:fine)').matches){
  const halo=document.createElement('div'); halo.className='halo'; document.body.appendChild(halo);
  addEventListener('mousemove',e=>{halo.style.left=e.clientX+'px'; halo.style.top=e.clientY+'px'; halo.classList.add('actif');});
  document.addEventListener('mouseleave',()=>halo.classList.remove('actif'));
}
// Cartes qui s'inclinent en 3D sous la souris
document.querySelectorAll('.carte').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-4px)`;
  });
  c.addEventListener('mouseleave',()=>c.style.transform='');
});
// Apparition des blocs au défilement
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');obs.unobserve(e.target);setTimeout(()=>e.target.style.transitionDelay='',800);}}),{threshold:.12});
document.querySelectorAll('.regle,.carte,.hero').forEach((el,i)=>{el.classList.add('revele');el.style.transitionDelay=(i%3*.08)+'s';obs.observe(el);});
// Confettis (utilisés à la fin d'un quiz réussi)
function confettis(){
  const cols=['#c49a78','#e8c4a8','#8a5f45','#d8c3a5','#a0b98c'];
  for(let k=0;k<70;k++){
    const d=document.createElement('div'); d.className='confetti';
    d.style.left=Math.random()*100+'vw'; d.style.background=cols[k%cols.length];
    d.style.animationDuration=(1.8+Math.random()*1.8)+'s'; d.style.animationDelay=Math.random()*.4+'s';
    document.body.appendChild(d); setTimeout(()=>d.remove(),4500);
  }
}
// ===== Logo Clasp (provisoire) : ajouté devant le titre et utilisé comme icône d'onglet =====
(function(){
  const logo=document.querySelector('.logo');
  if(logo && !logo.querySelector('.logo-img')){
    const nom=logo.querySelector('.logo-nom'), sous=logo.querySelector('.logo-sous');
    const txt=document.createElement('span'); txt.className='logo-texte';
    if(nom) txt.appendChild(nom); if(sous) txt.appendChild(sous);
    const img=document.createElement('img'); img.src='logo.svg'; img.alt=''; img.className='logo-img';
    logo.prepend(img); logo.appendChild(txt);
  }
  document.querySelectorAll('link[rel="icon"]').forEach(l=>l.href='logo.svg');
})();
// ===== Identité visuelle des thèmes : couleur + bandeau illustré =====
(function(){
  if(!RUBRIQUES.some(r=>r[0]===PAGE) && PAGE!=='etude.html') return;
  const st = STYLES_THEMES[NIV+'-'+TH]; if(!st) return;
  const r=document.documentElement.style;
  r.setProperty('--theme',st.couleur); r.setProperty('--theme-clair',st.clair); r.setProperty('--theme-fonce',st.fonce);
  document.body.classList.add('a-theme');
  const h1=document.querySelector('.titre-theme');
  if(h1 && st.banniere){
    const b=document.createElement('section'); b.className='banniere-theme';
    b.style.backgroundImage=`url("${st.banniere}")`;
    b.innerHTML=`<div class="banniere-txt"><span class="banniere-niv">${NIVEAUX[NIV].nom} · ${NIVEAUX[NIV].titre}</span><h1>${COURS[NIV][TH].titre.replace(/^\p{Extended_Pictographic}️?\s*/u,'')}</h1><p>${st.accroche||''}</p></div>`;
    h1.replaceWith(b);
  }
})();

// ===== Compteurs de la semaine (défi de la semaine, badges) =====
function semaineISO(d=new Date()){ const x=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())); const j=x.getUTCDay()||7; x.setUTCDate(x.getUTCDate()+4-j); const a=new Date(Date.UTC(x.getUTCFullYear(),0,1)); return x.getUTCFullYear()+'-'+Math.ceil(((x-a)/864e5+1)/7); }
function compterSemaine(cle){ let s={}; try{ s=JSON.parse(lireLS('clasp-semaine'))||{}; }catch(e){} const w=semaineISO(); if(s.w!==w) s={w}; s[cle]=(s[cle]||0)+1; ecrireLS('clasp-semaine',JSON.stringify(s));
  let t={}; try{ t=JSON.parse(lireLS('clasp-totaux'))||{}; }catch(e){} t[cle]=(t[cle]||0)+1; ecrireLS('clasp-totaux',JSON.stringify(t)); }

// ===== Confort de lecture (police adaptée aux élèves DYS, taille, espacement) =====
(function(){
  const OPTS=[['police','Police adaptée (OpenDyslexic)'],['grand','Texte plus grand'],['espace','Plus d\'espace entre les lignes et les lettres'],['calme','Couleurs plus douces, sans animations']];
  let r={}; try{ r=JSON.parse(lireLS('clasp-dys'))||{}; }catch(e){}
  const appliquer=()=>OPTS.forEach(([k])=>document.documentElement.classList.toggle('dys-'+k,!!r[k]));
  appliquer();
  const b=document.createElement('button'); b.className='dys-btn'; b.type='button'; b.title='Confort de lecture'; b.setAttribute('aria-label','Confort de lecture'); b.textContent='Aa';
  const p=document.createElement('div'); p.className='dys-panneau'; p.hidden=true;
  p.innerHTML='<strong>Confort de lecture</strong>'+OPTS.map(([k,t])=>`<label><input type="checkbox" data-k="${k}" ${r[k]?'checked':''}> ${t}</label>`).join('')+'<small>Ton choix est gardé sur cet appareil.</small>';
  p.querySelectorAll('input').forEach(i=>i.onchange=()=>{ r[i.dataset.k]=i.checked; ecrireLS('clasp-dys',JSON.stringify(r)); appliquer(); b.classList.toggle('actif',Object.values(r).some(Boolean)); });
  b.classList.toggle('actif',Object.values(r).some(Boolean));
  b.onclick=e=>{ e.stopPropagation(); p.hidden=!p.hidden; };
  document.addEventListener('click',e=>{ if(!p.contains(e.target)&&e.target!==b) p.hidden=true; });
  document.body.append(b,p);
})();
