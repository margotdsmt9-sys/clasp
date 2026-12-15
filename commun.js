// Prononciation avec la synthèse vocale du navigateur
function parler(texte){
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(texte);
  u.lang='en-GB'; u.rate=0.9;
  speechSynthesis.speak(u);
}
// Niveau et thème choisis (dans l'adresse : ?niveau=a1&theme=1)
const _p = new URLSearchParams(location.search);
const NIV = (typeof NIVEAUX!=='undefined' && NIVEAUX[_p.get('niveau')]) ? _p.get('niveau') : 'a1';
const TH = (typeof COURS!=='undefined' && COURS[NIV] && COURS[NIV][_p.get('theme')]) ? _p.get('theme') : '1';
const PAGE = location.pathname.split('/').pop() || 'index.html';
const RUBRIQUES = [["documents.html","🧭 Parcours","doc"],["vocabulaire.html","📚 Vocabulaire","voc"],["grammaire.html","✏️ Grammaire","gram"],["exercices.html","📝 Exercices","ex"],["quiz.html","🎯 Quiz","quiz"]];
const lien = (page,n=NIV,t=TH) => `${page}?niveau=${n}&theme=${t}`;
// Thèmes d'un niveau, du plus facile au plus difficile (champ difficulte de data.js)
const themesTries = k => Object.entries(COURS[k]).sort((a,b)=>(a[1].difficulte||99)-(b[1].difficulte||99));
const pointsDiff = (k,t) => { const n=Object.keys(COURS[k]).length, d=COURS[k][t].difficulte||1; return `<span class="diff" title="Difficulté ${d} sur ${n}">${'●'.repeat(d)}${'○'.repeat(Math.max(0,n-d))}</span>`; };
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
    cols+='</div>';
  }
  nav.innerHTML=`<a href="index.html" class="${PAGE==='index.html'?'actif':''}">Accueil</a>
    <div class="deroulant"><button class="${enCours?'actif':''}" aria-expanded="false" aria-haspopup="true">Cours <span class="fleche">▾</span></button>
    <div class="panneau">${cols}</div></div>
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
  z.innerHTML=Object.entries(NIVEAUX).map(([k,n])=>`<div class="carte niv-carte"><a class="niv-tete" href="niveau.html?niveau=${k}"><div class="niv-code">${n.nom}</div><h2>${n.titre}</h2></a>`+
    `<div class="niv-themes">${themesTries(k).map(([t,th])=>`<a class="theme-mini" href="${lien('documents.html',k,t)}"><strong>${th.titre}</strong>${pointsDiff(k,t)}${th.resume?`<span>${th.resume.gram}</span>`:''}</a>`).join('')}</div>`+
    `<a class="btn btn-clair niv-voir" href="niveau.html?niveau=${k}">Voir les thèmes ${n.nom} →</a></div>`).join('');
})();
// Page d'un niveau (niveau.html) : les thèmes, du plus facile au plus difficile
(function(){
  const z=document.getElementById('niv-themes'); if(!z) return;
  const n=NIVEAUX[NIV];
  document.querySelectorAll('.niv-nom').forEach(el=>el.textContent=n.nom+' · '+n.titre);
  document.title=`${n.nom} · Clasp`;
  z.innerHTML=themesTries(NIV).map(([t,th],i)=>`<a class="carte theme-carte" href="${lien('documents.html',NIV,t)}">
    <div class="theme-num">Thème ${i+1} ${pointsDiff(NIV,t)}</div><h2>${th.titre}</h2>
    ${th.resume?`<p><strong>📚 Vocabulaire :</strong> ${th.resume.voc}</p><p><strong>✏️ Grammaire :</strong> ${th.resume.gram}</p>`:''}
    <span class="theme-go">Commencer le thème →</span></a>`).join('');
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
const STYLES_THEMES = {
  'a1-1': { couleur:'#c0601f', clair:'#fbe8d6', fonce:'#6e3410', banniere:'themes/halloween.svg', accroche:'Trick or treat? · 31 October' },
  'a1-2': { couleur:'#a63a2c', clair:'#f6e1dd', fonce:'#5e1c14', banniere:'themes/australia.svg', accroche:"G'day, mate! · Down Under" },
  'a1-3': { couleur:'#3f6b4f', clair:'#e2ede4', fonce:'#21402e', banniere:'themes/canada.svg', accroche:'First Nations, Métis & Inuit' },
  'b1-1': { couleur:'#3f6f8c', clair:'#e1edf3', fonce:'#1f3c4f', banniere:'themes/expeditions.svg', accroche:'Shackleton & the Endurance · 1914' },
  'b1-2': { couleur:'#6b3f6e', clair:'#efe3ef', fonce:'#3e2442', banniere:'themes/salem.svg', accroche:'Salem, Massachusetts · 1692' }
};
(function(){
  if(!RUBRIQUES.some(r=>r[0]===PAGE)) return;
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
