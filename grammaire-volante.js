// ===== Fiches de grammaire volantes =====
// Quand un élève clique sur un mot d'un texte, on repère la forme grammaticale (prétérit, passif, can, comparatif…)
// et on propose d'ouvrir la leçon correspondante de grammaire.html dans un panneau volant.
// Utilisation (pages de lecture, pages d'étude) :
//   GRAMMAIRE_VOLANTE.detecter(mot, phrase, niveau)  → [{concept, id, titre}]
//   GRAMMAIRE_VOLANTE.boutons(mot, phrase, niveau)   → HTML de boutons « 📘 … » (un clic ouvre la fiche, rien d'autre à brancher)
//   GRAMMAIRE_VOLANTE.ouvrir(id)                      → ouvre la fiche d'une leçon (id d'un bloc .regle de grammaire.html)
// Classes CSS préfixées gv-.
const GRAMMAIRE_VOLANTE = (() => {
  // Concept → leçon disponible par niveau (ids des blocs .regle de grammaire.html)
  const LECONS = {
    can:{a1:'g-can'}, thereis:{a1:'g-thereis'}, prep:{a1:'g-thereis'}, comparatif:{a1:'g-comparatif'}, superlatif:{a1:'g-superlatif'},
    preterit:{a1:'g-preterit', b1:'g-preterit-b1'}, being:{a1:'g-being'}, imperatif:{a1:'g-imperatif'}, quantif:{a1:'g-quantif'},
    obligation:{a1:'g-obligation', b1:'g-pression'}, avis:{a1:'g-avis', b1:'g-opinion'},
    edin:{b1:'g-edin'}, passif:{b1:'g-passif'}, relatifs:{b1:'g-relatifs'}, ing:{b1:'g-ing'}, indirect:{b1:'g-indirect'}, cause:{b1:'g-cause'}, debat:{b1:'g-debat'},
    cond:{c1:'g-cond'}, regret:{c1:'g-regret'}, subj:{c1:'g-subj'}, inversion:{c1:'g-inversion'}
  };
  const TITRES = { can:"Can / can't", thereis:"There is / there are", prep:"Les prépositions de lieu", comparatif:"Le comparatif", superlatif:"Le superlatif",
    preterit:"Le prétérit", being:"Be + V-ing (présent en cours)", imperatif:"L'impératif", quantif:"Les quantifieurs", obligation:"L'obligation", avis:"Donner son avis",
    edin:"Adjectifs en -ed / -ing", passif:"La voix passive", relatifs:"Les pronoms relatifs", ing:"Le participe présent (V-ing)", indirect:"Le discours indirect",
    cause:"Cause et conséquence", debat:"Débattre", cond:"Les conditionnels", regret:"Regret et souhait", subj:"Le subjonctif", inversion:"L'inversion" };
  const ORDRE = ['a1','b1','c1'];
  // Leçon du niveau de l'élève ; sinon celle d'un niveau inférieur ; sinon celle du niveau juste au-dessus.
  function idPour(concept, niv){
    const m = LECONS[concept]; if(!m) return null;
    if(m[niv]) return m[niv];
    const i = Math.max(0, ORDRE.indexOf(niv));
    for(let j=i-1;j>=0;j--) if(m[ORDRE[j]]) return m[ORDRE[j]];
    if(ORDRE[i+1] && m[ORDRE[i+1]]) return m[ORDRE[i+1]];
    return null;
  }
  const L = a => new Set(a.split(' '));
  const BE = L("am is are was were be been being isn't aren't wasn't weren't 's 're 'm");
  const AUX_INV = L("have has had do does did is are was were can could will would should shall must");
  const IRREG = L("went came saw said told took found got made had ate sat broke ran slept woke knew thought gave began left felt heard kept lost met put sold sent stood spoke wrote became brought bought caught fell flew forgot grew hid held understood won drank drove chose swam sang rang shook lit wore built taught tore threw led fought paid meant stuck sank struck froze rode rose drew dug fed hung bit blew");
  const PARTICIPES = L("found taken seen held caught built made told sunk broken given known sold sent written done eaten frozen driven hidden stolen beaten bitten chosen forgotten shown thrown worn torn lost left kept brought bought paid led hit put cut hurt set shut spent fed hung");
  const ED_ADJ = L("bored tired frightened scared excited interested surprised worried amazed terrified exhausted disappointed determined relieved confused shocked annoyed embarrassed depressed fascinated satisfied pleased puzzled delighted horrified");
  const ING_ADJ = L("boring exciting interesting frightening amazing terrifying exhausting surprising tiring disappointing worrying inspiring shocking confusing relaxing annoying fascinating embarrassing depressing thrilling astonishing satisfying horrifying");
  const PREP = L("under behind between opposite above below beside next front");
  const OBLIG = L("must mustn't should shouldn't ought allowed forbidden supposed expected required forced obliged permitted");
  const QUANT = L("some any much many few little lot lots plenty none several");
  const CAUSE = L("because therefore consequently result due since thus hence");
  const AVIS = L("think believe opinion suppose view convinced doubt seems reckon");
  const DEBAT = L("agree disagree however moreover firstly secondly finally furthermore although whereas");
  const REPORT = L("said told asked explained claimed admitted denied replied answered declared confessed swore");
  const IMPER = L("look listen come go take visit wear stay keep try let's don't never be watch put open close stop run wait remember enjoy discover explore follow read write give help");
  const nettoie = m => (m||'').toLowerCase().replace(/[’]/g,"'").replace(/^[^a-z']+|[^a-z']+$/g,'');

  function detecter(mot, phrase, niv){
    niv = niv || (typeof NIV!=='undefined' ? NIV : 'a1');
    const w = nettoie(mot); if(!w) return [];
    const mots = (phrase||mot).replace(/[’]/g,"'").split(/[^A-Za-z']+/).map(nettoie).filter(Boolean);
    let i = mots.indexOf(w); if(i<0){ mots.splice(0,0,w); i=0; }
    const prev = mots[i-1]||'', prev2 = mots[i-2]||'', next = mots[i+1]||'';
    const debut = i===0, question = /\?\s*$/.test(phrase||'');
    const prevBe = BE.has(prev) || /'(s|re|m)$/.test(prev) || ((prev==='not'||prev==='been'||prev==='being') && (BE.has(prev2)||/'(s|re|m)$/.test(prev2)||prev==='been'||prev==='being'));
    const c = [];
    const ajoute = x => { if(!c.includes(x)) c.push(x); };
    // Modaux et obligation
    if(['can',"can't",'cannot','could',"couldn't"].includes(w)) ajoute('can');
    if(OBLIG.has(w) || (['have','has','had','need','needs','needed'].includes(w) && next==='to') || (w==='to' && ['have','has','had','need','needs'].includes(prev))) ajoute('obligation');
    // There is / there are, prépositions
    if((w==='there' && BE.has(next)) || (BE.has(w) && prev==='there')) ajoute('thereis');
    if(PREP.has(w) || (w==='front' && prev==='in')) ajoute('prep');
    // Comparatif / superlatif
    if(w==='than' || (/er$/.test(w) && next==='than') || ((w==='more'||w==='less') && mots.slice(i+1,i+4).includes('than')) || (w==='as' && mots.slice(i+2,i+4).includes('as'))) ajoute('comparatif');
    if(['most','least','best','worst'].includes(w) || (/est$/.test(w) && w.length>4 && prev==='the')) ajoute('superlatif');
    // Inversion (Never have I…)
    if(debut && ['never','rarely','seldom','hardly','little','nowhere','only'].includes(w) && AUX_INV.has(next) && !question) ajoute('inversion');
    // Formes en -ing
    if(/ing$/.test(w) && w.length>4 && !['thing','nothing','something','anything','everything','king','ring','spring','morning','evening','during','sing','bring','sting','wing','swing','string','ceiling','building'].includes(w)){
      if(prevBe && !ING_ADJ.has(w)) ajoute('being');
      else if(ING_ADJ.has(w)) ajoute('edin');
      else ajoute('ing');
    }
    // Formes en -ed et participes passés
    const estEd = /ed$/.test(w) && w.length>3 && !['need','seed','feed','bed','red','shed','speed','bleed','breed','indeed','hundred','sacred','naked','wicked'].includes(w);
    if(ED_ADJ.has(w)) ajoute('edin');
    else if((estEd || PARTICIPES.has(w)) && (prevBe || ['get','got','gets','been'].includes(prev))) ajoute('passif');
    else if(estEd || IRREG.has(w)) ajoute('preterit');
    if(['was','were','did',"didn't","wasn't","weren't"].includes(w) && !c.includes('thereis')) ajoute('preterit');
    if(REPORT.has(w) || ((w==='that'||w==='if') && REPORT.has(prev))) { c.unshift('indirect'); }
    // Relatifs (pas en début de question)
    if(['who','which','whose','whom'].includes(w) && !(debut && question)) ajoute('relatifs');
    if(w==='where' && !debut && !question) ajoute('relatifs');
    if(QUANT.has(w)) ajoute('quantif');
    if(CAUSE.has(w) || (w==='so' && i>0) || (w==='why' && prev==="that's")) ajoute('cause');
    if(AVIS.has(w)) ajoute('avis');
    if(DEBAT.has(w)) ajoute('debat');
    if(['if','unless','would',"wouldn't","i'd"].includes(w) || (w==='had' && debut && !question)) ajoute('cond');
    if(['wish','regret'].includes(w) || (w==='only' && prev==='if')) ajoute('regret');
    if(['suggest','suggested','recommend','recommended','insist','insisted','demand','demanded'].includes(w)) ajoute('subj');
    if(debut && !question && !c.includes('inversion') && (IMPER.has(w) || w==="let's") && !BE.has(next)) ajoute('imperatif');
    // Concept → leçon disponible (2 fiches au plus)
    const vus = new Set(), res = [];
    for(const k of c){ const id = idPour(k, niv); if(id && !vus.has(id)){ vus.add(id); res.push({concept:k, id, titre:TITRES[k]}); } if(res.length>=2) break; }
    return res;
  }

  // Boutons à insérer dans une bulle de mot : un clic ouvre la fiche (délégation globale ci-dessous)
  function boutons(mot, phrase, niv){
    return detecter(mot, phrase, niv).map(r=>`<button type="button" class="gv-btn" data-gv-id="${r.id}">📘 ${r.titre}</button>`).join('');
  }

  // ===== Le panneau volant =====
  let doc = null, panneau = null;
  const charger = () => doc ? Promise.resolve(doc) : fetch('grammaire.html').then(r=>r.text()).then(h=>(doc=new DOMParser().parseFromString(h,'text/html')));
  function creerPanneau(){
    if(panneau) return panneau;
    panneau = document.createElement('aside');
    panneau.className = 'gv-panneau'; panneau.hidden = true;
    panneau.setAttribute('role','dialog'); panneau.setAttribute('aria-label','Fiche de grammaire');
    panneau.innerHTML = `<div class="gv-tete"><span>📘 Fiche de grammaire</span><button type="button" class="gv-fermer" aria-label="Fermer">✕</button></div><div class="gv-corps"></div>`;
    document.body.appendChild(panneau);
    panneau.querySelector('.gv-fermer').onclick = fermer;
    document.addEventListener('keydown', e=>{ if(e.key==='Escape') fermer(); });
    return panneau;
  }
  function fermer(){ if(panneau){ panneau.hidden = true; panneau.classList.remove('gv-ouvert'); } }
  function ouvrir(id){
    const p = creerPanneau(), corps = p.querySelector('.gv-corps');
    corps.innerHTML = '<p>Chargement…</p>'; p.hidden = false; requestAnimationFrame(()=>p.classList.add('gv-ouvert'));
    charger().then(d=>{
      const bloc = d.getElementById(id);
      if(!bloc){ corps.innerHTML = '<p>Cette leçon n\'est pas encore disponible.</p>'; return; }
      const sec = bloc.closest('section');
      const n = sec ? sec.dataset.niveau : '', t = sec ? sec.dataset.theme : '';
      const nomNiv = (typeof NIVEAUX!=='undefined' && NIVEAUX[n]) ? NIVEAUX[n].nom : '';
      const nomTh = (typeof COURS!=='undefined' && COURS[n] && COURS[n][t]) ? COURS[n][t].titre : '';
      corps.innerHTML = `<p class="gv-origine">${nomNiv}${nomTh?' · '+nomTh:''}</p>` + bloc.outerHTML.replace(/\sid="g-[^"]*"/,'') +
        `<p class="gv-lien"><a class="btn btn-clair" href="grammaire.html?niveau=${n}&theme=${t}#${id}">Voir la leçon dans l'onglet Grammaire →</a></p>`;
      corps.scrollTop = 0;
    }).catch(()=>{ corps.innerHTML = `<p><a href="grammaire.html">Ouvrir l'onglet Grammaire</a></p>`; });
  }
  document.addEventListener('click', e=>{
    const b = e.target.closest('[data-gv-id]');
    if(b){ e.preventDefault(); e.stopPropagation(); ouvrir(b.dataset.gvId); }
  }, true);

  return { detecter, boutons, ouvrir, fermer, LECONS, TITRES };
})();
