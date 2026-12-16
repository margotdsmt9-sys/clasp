// ===== Lecture VO : activités après la lecture, différentes selon le niveau (2026-12-16) =====
// Types : voix (lire à voix haute), oral (compte rendu oral), ecrit (compte rendu écrit),
//         avis (donner son avis par écrit), essai (réponse argumentée), debat (questions de discussion).
// Par défaut, chaque texte reçoit 2 activités (3 en C1-C2) tirées du réservoir de son niveau,
// en tournant d'un texte à l'autre pour varier. Un texte peut imposer les siennes : taches:["oral","ecrit"].
const TACHES_NIVEAUX = {
  a1: ['voix','oral','ecrit'],
  b1: ['ecrit','oral','avis','voix'],
  c1: ['ecrit','oral','essai']
};
const TACHES = {
  voix:  { ico:'🗣️', titre:'Lis à voix haute', oral:true,
    consigne:{ a1:"Choose your favourite paragraph. Listen to it (🔊 Écouter le texte), then read it aloud and record yourself.", b1:"Choose a paragraph you like. Read it aloud with expression, record yourself and compare with the audio.", c1:"Read the most striking passage aloud, paying attention to rhythm and intonation." },
    fr:"Choisis ton paragraphe préféré. Écoute-le, puis lis-le à voix haute et enregistre-toi.", duree:{a1:30,b1:45,c1:60} },
  oral:  { ico:'🎙️', titre:'Compte rendu oral', oral:true,
    consigne:{ a1:"Tell the story in 3 or 4 sentences. Record yourself.", b1:"Summarise the text in about one minute: who, where, what happens, and how it ends.", c1:"Give a two-minute oral commentary: sum up the text, then explain what makes it powerful." },
    fr:{ a1:"Raconte l'histoire en 3 ou 4 phrases et enregistre-toi.", b1:"Résume le texte en une minute environ : qui, où, ce qui se passe et comment ça finit.", c1:"Fais un commentaire oral de deux minutes : résume le texte, puis explique ce qui le rend fort." },
    amorces:{ a1:["This text is about…","At the beginning,…","Then,…","At the end,…","I like it because…"], b1:["The text is about…","The main character…","What strikes me is…","In the end,…","In my opinion,…"], c1:["This extract deals with…","The author's aim is to…","What makes this text powerful is…","This echoes…","To conclude,…"] },
    duree:{a1:30,b1:60,c1:120} },
  ecrit: { ico:'✍️', titre:'Compte rendu écrit',
    consigne:{ a1:"Write 3 sentences about the text: who? where? what happens?", b1:"Write a summary of the text (about 80 words), in the present tense.", c1:"Write a summary of the text (about 150 words), then add one sentence on its message." },
    fr:{ a1:"Écris 3 phrases sur le texte : qui ? où ? que se passe-t-il ?", b1:"Écris un résumé du texte (environ 80 mots), au présent.", c1:"Écris un résumé du texte (environ 150 mots), puis une phrase sur son message." },
    amorces:{ a1:["This text is about…","It takes place in…","At the end,…"], b1:["The text tells the story of…","First,…","Then,…","Finally,…"], c1:["In this extract,…","The narrator/author…","Ultimately,…"] },
    mots:{a1:25,b1:80,c1:150} },
  avis:  { ico:'💬', titre:'Donne ton avis',
    consigne:{ b1:"Did you like this text? Explain why or why not, with two arguments and an example from the text (about 60 words).", a1:"Did you like the text? Write 2 sentences.", c1:"Give your opinion on the text in about 100 words." },
    fr:"As-tu aimé ce texte ? Explique pourquoi, avec deux arguments et un exemple tiré du texte.",
    amorces:{ b1:["I (didn't) enjoy this text because…","Moreover,…","For example, in the text,…","That's why…"], a1:["I like / I don't like…","because…"], c1:["What I find compelling is…","However,…"] },
    mots:{a1:15,b1:60,c1:100} },
  essai: { ico:'🖋️', titre:'Réponse argumentée',
    consigne:{ c1:"Answer one of the discussion questions in a structured essay (about 200 words): introduction, two arguments with examples, conclusion.", b1:"Answer one of the questions in about 100 words.", a1:"Answer one question in 3 sentences." },
    fr:"Réponds à une des questions de discussion dans un texte structuré (environ 200 mots) : introduction, deux arguments avec exemples, conclusion.",
    amorces:{ c1:["It could be argued that…","On the one hand,… On the other hand,…","A case in point is…","All things considered,…"] },
    mots:{a1:20,b1:100,c1:200} }
};

function tachesLecture(z, L, niv, index){
  if(!z) return;
  const reserve = TACHES_NIVEAUX[niv] || TACHES_NIVEAUX.a1;
  const nb = niv==='c1' ? 3 : 2;
  const liste = L.taches || Array.from({length:Math.min(nb,reserve.length)},(_,k)=>reserve[(index+k)%reserve.length]);
  const pick = (v) => (v && typeof v==='object') ? (v[niv]||v.b1||v.a1) : v;
  const echap = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const cle = t => `clasp-vo-${L.id}-${t}`;

  let html = `<h2>🎯 Après la lecture</h2><p class="taches-intro">Choisis une ou plusieurs activités. ${niv==='c1'?'Elles prennent appui sur les questions de discussion ci-dessous.':''}</p>`;
  if(L.discussion && L.discussion.length) html += `<div class="tache-debat"><h3>💭 Questions de discussion</h3><ul>${L.discussion.map(q=>`<li>${echap(q)}</li>`).join('')}</ul></div>`;
  html += liste.map(t=>{ const T=TACHES[t]; if(!T) return '';
    const am = pick(T.amorces)||[];
    return `<div class="tache tache-${t}" data-t="${t}">
      <h3>${T.ico} ${T.titre}</h3>
      <p class="et-consigne et-consigne-en" tabindex="0" role="button" title="Cliquer pour traduire en français" data-en="${echap(pick(T.consigne))}" data-fr="${echap(pick(T.fr))}"><span class="et-cons-txt">${echap(pick(T.consigne))}</span> <span class="et-cons-tr">🇫🇷 traduire</span></p>
      ${am.length?`<p class="tache-amorces">${am.map(a=>`<span>${echap(a)}</span>`).join('')}</p>`:''}
      ${T.oral?`<div class="t-oral-ctrl"><button class="btn t-rec">⏺️ M'enregistrer</button> <span class="t-chrono">0:00 / ${Math.floor(pick(T.duree)/60)}:${String(pick(T.duree)%60).padStart(2,'0')}</span> <span class="t-audio"></span></div>
        <p class="et-oral-aide">📤 Pour le rendre : télécharge ton enregistrement et dépose-le dans le devoir sur Pronote ou ÉcoleDirecte.</p>`
      :`<textarea class="t-texte" rows="${niv==='a1'?4:7}" placeholder="Write here…">${echap(lireLS(cle(t))||'')}</textarea>
        <p class="t-bas"><span class="t-compte">0 mot</span> · objectif : environ ${pick(T.mots)} mots <button class="btn t-dl" type="button">⬇️ Télécharger</button></p>`}
    </div>`; }).join('');
  z.innerHTML = html;

  // Écrits : sauvegarde, compteur de mots, téléchargement
  z.querySelectorAll('.tache').forEach(b=>{
    const t=b.dataset.t, ta=b.querySelector('.t-texte');
    if(ta){
      const cpt=b.querySelector('.t-compte'), obj=pick(TACHES[t].mots);
      const maj=()=>{ const n=(ta.value.trim().match(/\S+/g)||[]).length; cpt.textContent=n+' mot'+(n>1?'s':''); cpt.classList.toggle('ok', n>=obj*0.8); };
      ta.addEventListener('input',()=>{ ecrireLS(cle(t),ta.value); maj(); }); maj();
      b.querySelector('.t-dl').onclick=()=>{
        const nom=(lireLS('clasp-eleve-nom')||'eleve').replace(/\s+/g,'-');
        const blob=new Blob([`${L.titre} — ${TACHES[t].titre}\n${lireLS('clasp-eleve-nom')||''} ${lireLS('clasp-eleve-classe')||''}\n\n${ta.value}\n`],{type:'text/plain'});
        const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`clasp-${nom}-${L.id}-${t}.txt`; a.click();
      };
    }
    const rec=b.querySelector('.t-rec');
    if(rec){
      let mr=null, morceaux=[], top=0, minuteur=null; const chrono=b.querySelector('.t-chrono'), zone=b.querySelector('.t-audio'), max=pick(TACHES[t].duree);
      const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
      rec.onclick=async()=>{
        if(mr && mr.state==='recording'){ mr.stop(); return; }
        if(!navigator.mediaDevices || !window.MediaRecorder){ zone.textContent='⚠️ Ton navigateur ne permet pas l\'enregistrement.'; return; }
        try{
          const flux=await navigator.mediaDevices.getUserMedia({audio:true});
          mr=new MediaRecorder(flux); morceaux=[];
          mr.ondataavailable=e=>morceaux.push(e.data);
          mr.onstop=()=>{ clearInterval(minuteur); flux.getTracks().forEach(x=>x.stop()); rec.textContent='⏺️ Recommencer';
            const blob=new Blob(morceaux,{type:mr.mimeType||'audio/webm'}), url=URL.createObjectURL(blob);
            const ext=(mr.mimeType||'').includes('mp4')?'m4a':(mr.mimeType||'').includes('ogg')?'ogg':'webm';
            const nom=(lireLS('clasp-eleve-nom')||'eleve').replace(/\s+/g,'-');
            zone.innerHTML=`<audio controls src="${url}"></audio> <a class="btn" href="${url}" download="clasp-${nom}-${L.id}-${t}.${ext}">⬇️ Télécharger</a>`; };
          mr.start(); top=Date.now(); rec.textContent='⏹️ Arrêter'; zone.textContent='';
          minuteur=setInterval(()=>{ const s=Math.round((Date.now()-top)/1000); chrono.textContent=`${fmt(s)} / ${fmt(max)}`; chrono.classList.toggle('ok',s>=max*0.8); if(s>=max*2) mr.stop(); },500);
        }catch(e){ zone.textContent='⚠️ Autorise le micro pour t\'enregistrer.'; }
      };
    }
  });
  // Consignes : clic = traduction
  z.addEventListener('click',e=>{ const c=e.target.closest('.et-consigne-en'); if(!c) return;
    const fr=c.classList.toggle('en-fr'); c.querySelector('.et-cons-txt').textContent=fr?c.dataset.fr:c.dataset.en; c.querySelector('.et-cons-tr').textContent=fr?'🇬🇧 English':'🇫🇷 traduire'; });
}
