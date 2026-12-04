// ===== Page d'accueil : diaporama des activités + mot du jour =====

// --- Diaporama : une diapo par thème de cours (data.js) + les activités de lecture ---
(function(){
  const z=document.getElementById('diapo'); if(!z) return;
  const emojiDe = t => (t.match(/^\p{Extended_Pictographic}️?/u)||['📘'])[0];
  const sansEmoji = t => t.replace(/^\p{Extended_Pictographic}️?\s*/u,'');
  const diapos=[];
  for(const [k,n] of Object.entries(NIVEAUX)) for(const [t,th] of themesTries(k)){
    if(/^Thème \d/.test(th.titre)) continue; // thèmes pas encore rédigés
    diapos.push({type:'Cours', niv:n.nom, emoji:emojiDe(th.titre), titre:sansEmoji(th.titre),
      texte: th.resume ? th.resume.voc : n.desc, lien: lien('documents.html',k,t), bouton:'Commencer le thème'});
  }
  diapos.push(
    {type:'Lecture VO', niv:'A1-A2', emoji:'📖', titre:'Lire en anglais, pas à pas', texte:'Des histoires courtes avec la traduction des mots au survol, la lecture à voix haute et un quiz de compréhension.', lien:'lecture.html?niveau=a1', bouton:'Lire un texte'},
    {type:'Lecture VO', niv:'B1-B2', emoji:'🏚️', titre:'Contes et récits en VO', texte:'Sleepy Hollow, The Three Bears, un an à l\'étranger… des textes plus longs pour progresser en lecture.', lien:'lecture.html?niveau=b1', bouton:'Découvrir les lectures'},
    {type:'Lecture VO', niv:'Tous niveaux', emoji:'📒', titre:'Mon carnet de vocabulaire', texte:'Garde les mots rencontrés pendant tes lectures et révise-les quand tu veux.', lien:'carnet.html', bouton:'Ouvrir mon carnet'}
  );
  // Mélange cours et lectures pour varier
  const cours=diapos.filter(d=>d.type==='Cours'), lect=diapos.filter(d=>d.type!=='Cours'), liste=[];
  while(cours.length||lect.length){ if(cours.length) liste.push(cours.shift()); if(cours.length) liste.push(cours.shift()); if(lect.length) liste.push(lect.shift()); }
  z.innerHTML=`<div class="diapo-piste">${liste.map((d,i)=>`
    <article class="diapo-slide ${d.type==='Cours'?'s-cours':'s-lecture'}" aria-roledescription="diapositive" aria-label="${i+1} sur ${liste.length}">
      <div class="diapo-emoji" aria-hidden="true">${d.emoji}</div>
      <div class="diapo-contenu">
        <div class="diapo-tags"><span class="diapo-type">${d.type==='Cours'?'✏️ Cours':'📖 Lecture VO'}</span><span class="diapo-niv">${d.niv}</span></div>
        <h2>${d.titre}</h2><p>${d.texte}</p>
        <a class="btn" href="${d.lien}">${d.bouton} →</a>
      </div></article>`).join('')}</div>
    <button class="diapo-fl diapo-prec" aria-label="Diapositive précédente">‹</button>
    <button class="diapo-fl diapo-suiv" aria-label="Diapositive suivante">›</button>
    <div class="diapo-points">${liste.map((_,i)=>`<button aria-label="Aller à la diapositive ${i+1}"></button>`).join('')}</div>
    <div class="diapo-barre"><div></div></div>`;
  const piste=z.querySelector('.diapo-piste'), pts=[...z.querySelectorAll('.diapo-points button')], barre=z.querySelector('.diapo-barre div');
  const DUREE=6000; let i=0, minuteur=null, pause=false;
  function aller(n){
    i=(n+liste.length)%liste.length;
    piste.style.transform=`translateX(-${i*100}%)`;
    pts.forEach((p,j)=>p.classList.toggle('actif',j===i));
    z.querySelectorAll('.diapo-slide').forEach((s,j)=>s.classList.toggle('active',j===i));
    relancer();
  }
  function relancer(){
    clearTimeout(minuteur); barre.style.transition='none'; barre.style.width='0';
    if(pause) return;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{barre.style.transition=`width ${DUREE}ms linear`; barre.style.width='100%';}));
    minuteur=setTimeout(()=>aller(i+1),DUREE);
  }
  z.querySelector('.diapo-prec').onclick=()=>aller(i-1);
  z.querySelector('.diapo-suiv').onclick=()=>aller(i+1);
  pts.forEach((p,j)=>p.onclick=()=>aller(j));
  z.addEventListener('mouseenter',()=>{pause=true;relancer();});
  z.addEventListener('mouseleave',()=>{pause=false;relancer();});
  z.addEventListener('focusin',()=>{pause=true;relancer();});
  z.addEventListener('focusout',()=>{pause=false;relancer();});
  let x0=null; z.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
  z.addEventListener('touchend',e=>{if(x0===null)return; const dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>40) aller(i+(dx<0?1:-1)); x0=null;});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) pause=true;
  aller(0);
})();

// --- Word of the day : un mot différent chaque jour (le même pour tout le monde ce jour-là) ---
const MOTS_DU_JOUR = [
  ["serendipity","noun","un heureux hasard","Finding that old photo was pure serendipity."],
  ["cosy","adjective","douillet, confortable","We spent a cosy evening by the fire."],
  ["brave","adjective","courageux","The brave explorer crossed the ice alone."],
  ["whisper","verb","chuchoter","She whispered the answer to her friend."],
  ["journey","noun","un voyage, un trajet","The journey to Australia took 24 hours."],
  ["haunted","adjective","hanté","Nobody lives in the haunted house on the hill."],
  ["wander","verb","se promener, errer","We wandered through the old streets of Dublin."],
  ["breathtaking","adjective","à couper le souffle","The view from the mountain was breathtaking."],
  ["thrilled","adjective","ravi, enthousiasmé","I was thrilled to get the letter."],
  ["puzzled","adjective","perplexe","He looked puzzled by the question."],
  ["frightening","adjective","effrayant","The storm was really frightening."],
  ["clumsy","adjective","maladroit","I'm so clumsy, I dropped my phone again!"],
  ["eager","adjective","impatient, désireux","The students were eager to start the trip."],
  ["outback","noun","l'arrière-pays australien","Kangaroos live in the Australian outback."],
  ["shelter","noun","un abri","They built a shelter to survive the cold night."],
  ["endurance","noun","l'endurance, la résistance","Shackleton's crew showed incredible endurance."],
  ["accuse","verb","accuser","In 1692, many women were accused of witchcraft."],
  ["trial","noun","un procès","The trial lasted several days."],
  ["guilty","adjective","coupable","The jury found him guilty."],
  ["innocent","adjective","innocent","She was innocent, but nobody believed her."],
  ["ancestor","noun","un ancêtre","My ancestors came from Ireland."],
  ["landscape","noun","un paysage","Canada has amazing landscapes."],
  ["wildlife","noun","la faune, les animaux sauvages","Australia is famous for its wildlife."],
  ["pumpkin","noun","une citrouille","We carved a pumpkin for Halloween."],
  ["spooky","adjective","qui fait peur, sinistre","The forest looks spooky at night."],
  ["cheerful","adjective","joyeux, gai","She's always cheerful in the morning."],
  ["homesick","adjective","qui a le mal du pays","He felt homesick during his first week abroad."],
  ["bundle up","phrasal verb","se couvrir chaudement","Bundle up, it's freezing outside!"],
  ["look forward to","phrasal verb","avoir hâte de","I'm looking forward to the holidays."],
  ["give up","phrasal verb","abandonner","Never give up on your dreams."],
  ["figure out","phrasal verb","comprendre, trouver","I can't figure out this exercise."],
  ["actually","adverb","en fait (faux ami !)","Actually, I prefer tea to coffee."],
  ["eventually","adverb","finalement (faux ami !)","Eventually, they reached the island."],
  ["borrow","verb","emprunter","Can I borrow your pen, please?"],
  ["lend","verb","prêter","Could you lend me your book?"],
  ["weird","adjective","bizarre","That's a weird noise. What is it?"],
  ["awesome","adjective","génial, impressionnant","The concert was awesome!"],
  ["mate","noun","un pote (anglais britannique et australien)","G'day, mate! How are you?"],
  ["chilly","adjective","frais, frisquet","It's a bit chilly this morning."],
  ["stunning","adjective","magnifique","The sunset was stunning."],
  ["courage","noun","le courage","It takes courage to speak in front of the class."],
  ["fear","noun","la peur","She has a fear of spiders."],
  ["hope","noun","l'espoir","The crew never lost hope."],
  ["iceberg","noun","un iceberg","The ship was trapped between icebergs."],
  ["crew","noun","l'équipage","The whole crew survived the expedition."],
  ["witch","noun","une sorcière","The witch flew away on her broomstick."],
  ["broomstick","noun","un balai de sorcière","She keeps her broomstick behind the door."],
  ["storytelling","noun","l'art de raconter des histoires","Storytelling is very important in Indigenous cultures."],
  ["heritage","noun","le patrimoine, l'héritage","We must protect our cultural heritage."],
  ["proud","adjective","fier","I'm proud of my progress in English."],
  ["improve","verb","s'améliorer, améliorer","Reading every day will improve your English."],
  ["mistake","noun","une erreur","Don't worry, everybody makes mistakes."],
  ["practise","verb","s'entraîner","Practise a little every day."],
  ["challenge","noun","un défi","Learning a language is a fun challenge."],
  ["curious","adjective","curieux","Stay curious and ask questions!"],
  ["delighted","adjective","enchanté, ravi","I'm delighted to meet you."],
  ["gloomy","adjective","sombre, morose","It was a grey and gloomy afternoon."],
  ["cuddly","adjective","câlin, tout doux","Koalas look so cuddly!"],
  ["bright","adjective","brillant, lumineux, intelligent","She's a bright student."],
  ["dream","noun / verb","un rêve / rêver","I dream of visiting Canada one day."]
];
(function(){
  const z=document.getElementById('wotd'); if(!z) return;
  const d=new Date(), jour=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
  const [mot,nature,fr,ex]=MOTS_DU_JOUR[jour%MOTS_DU_JOUR.length];
  const date=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  z.innerHTML=`<div class="wotd-tete"><h2>🌟 Word of the day</h2><span class="wotd-date">${date}</span></div>
    <div class="wotd-mot"><span class="wotd-en">${mot}</span><button class="ecouter wotd-ecouter" title="Écouter" aria-label="Écouter le mot">🔊</button><span class="wotd-nature">${nature}</span></div>
    <p class="wotd-fr">🇫🇷 ${fr}</p>
    <p class="wotd-ex">“${ex}”<button class="ecouter" title="Écouter la phrase" aria-label="Écouter la phrase">🔊</button></p>`;
  const b=z.querySelectorAll('.ecouter'); b[0].onclick=()=>parler(mot); b[1].onclick=()=>parler(ex);
})();
