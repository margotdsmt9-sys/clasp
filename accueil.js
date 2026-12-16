// ===== Page d'accueil : mot du jour =====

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
    <button class="wotd-devine" type="button">💡 Devine le sens, puis clique pour vérifier</button>
    <p class="wotd-fr" hidden>🇫🇷 ${fr}</p>
    <p class="wotd-ex">“${ex}”<button class="ecouter" title="Écouter la phrase" aria-label="Écouter la phrase">🔊</button></p>
    <div class="wotd-defi"><label for="wotd-phrase">✍️ <strong>Mini-défi :</strong> écris ta propre phrase avec « ${mot} »</label>
      <div class="wotd-ligne"><input id="wotd-phrase" type="text" autocomplete="off" placeholder="My sentence..."><button class="btn" type="button">Valider</button></div><p class="wotd-retour" aria-live="polite"></p>
      <div class="wotd-ecoute" hidden><span>Écoute ta phrase, puis répète-la à voix haute :</span><button class="btn btn-clair" type="button" data-v="0.9">🔊 Écouter</button><button class="btn btn-clair" type="button" data-v="0.6">🐢 Plus lentement</button></div></div>`;
  const b=z.querySelectorAll('.ecouter'); b[0].onclick=()=>parler(mot); b[1].onclick=()=>parler(ex);
  const dv=z.querySelector('.wotd-devine'), frp=z.querySelector('.wotd-fr'); dv.onclick=()=>{frp.hidden=false; dv.remove();};
  const inp=z.querySelector('#wotd-phrase'), ret=z.querySelector('.wotd-retour'), cle='clasp-defi-'+jour;
  const verif=()=>{ const t=inp.value.trim(), racine=mot.split(' ')[0].toLowerCase().slice(0,Math.max(4,mot.length-2));
    if(t.split(/\s+/).length<4){ ret.textContent='Écris une phrase d\'au moins 4 mots.'; ret.className='wotd-retour ko'; return; }
    if(!t.toLowerCase().includes(racine)){ ret.textContent=`N'oublie pas d'utiliser « ${mot} » dans ta phrase !`; ret.className='wotd-retour ko'; return; }
    ret.textContent='✅ Bravo, défi du jour réussi !'; ret.className='wotd-retour ok'; ecrireLS(cle,t); ec.hidden=false; confettis(); };
  const ec=z.querySelector('.wotd-ecoute'); ec.querySelectorAll('button').forEach(b=>b.onclick=()=>parler(inp.value.trim(),+b.dataset.v));
  inp.addEventListener('input',()=>{ ec.hidden=true; });
  z.querySelector('.wotd-defi .btn').onclick=verif; inp.onkeydown=e=>{ if(e.key==='Enter') verif(); };
  if(lireLS(cle)){ inp.value=lireLS(cle); ret.textContent='✅ Défi du jour déjà réussi.'; ret.className='wotd-retour ok'; ec.hidden=false; }
})();

// --- Bandeau d'accueil + bouton « Reprendre où j'en étais » ---
(function(){
  const z=document.getElementById('accueil-hero'); if(!z) return;
  let d=null; try{ d=JSON.parse(lireLS('clasp-dernier')); }catch(e){}
  const ok = d && COURS[d.niv] && COURS[d.niv][d.th];
  const nomTh = ok ? COURS[d.niv][d.th].titre.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'') : '';
  z.innerHTML=`<div class="hero-txt"><span class="hero-sur">Miss D's online classroom</span>
    <h1>Welcome to class!</h1>
    <p>Des cours, des documents à étudier et des lectures en anglais, à ton rythme.</p>
    <div class="hero-btns">${ok?`<a class="btn hero-btn" href="${d.page}">Reprendre où j'en étais →<small>${NIVEAUX[d.niv].nom} · ${nomTh}</small></a>`:`<a class="btn hero-btn" href="niveau.html?niveau=a1">Commencer avec A1-A2 →</a>`}
    <a class="btn btn-clair" href="lecture.html?niveau=a1">📖 Lecture VO</a></div></div>`;
})();

// --- Ta semaine : documents étudiés, quiz réussis, jours d'affilée ---
(function(){
  const z=document.getElementById('semaine'); if(!z) return;
  let docs=0, quiz=0, jours=[];
  try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i);
    if(/^clasp-vu-[a-z0-9]+-[0-9]+-(?!r-)/.test(k) && localStorage.getItem(k)==='1') docs++;
    if(/^clasp-quiz-/.test(k) && +localStorage.getItem(k)>=60) quiz++; }
    jours=JSON.parse(localStorage.getItem('clasp-jours'))||[]; }catch(e){}
  const iso=x=>x.toISOString().slice(0,10), auj=new Date();
  let serie=0; for(let d=new Date(auj); jours.includes(iso(d)); d.setDate(d.getDate()-1)) serie++;
  const lundi=new Date(auj); lundi.setDate(auj.getDate()-((auj.getDay()+6)%7));
  const semaine=['L','M','M','J','V','S','D'].map((l,i)=>{ const d=new Date(lundi); d.setDate(lundi.getDate()+i);
    const f=iso(d), c = jours.includes(f)?'fait':(f===iso(auj)?'auj':(d>auj?'futur':'')); return `<span class="jour ${c}" title="${d.toLocaleDateString('fr-FR',{weekday:'long'})}">${l}</span>`; }).join('');
  z.innerHTML=`<h2>📋 Ta semaine</h2>
    <div class="jours">${semaine}</div>
    <p class="serie">🔥 <strong>${serie}</strong> jour${serie>1?'s':''} d'affilée${serie>=3?' · continue comme ça !':''}</p>
    <div class="stats"><div><strong>${docs}</strong><span>document${docs>1?'s':''} étudié${docs>1?'s':''}</span></div><div><strong>${quiz}</strong><span>quiz réussi${quiz>1?'s':''}</span></div></div>
    <p class="semaine-note">Ta progression reste sur cet appareil.</p>
    <p class="semaine-btns"><a class="btn btn-clair" href="bilan.html">📋 Mon bilan pour le prof</a></p>`;
})();

// --- À découvrir : le thème à la une et la dernière lecture ajoutée ---
// Thème à la une : il change tout seul selon la saison et les fêtes (dates au format mois-jour, du / au inclus).
// Pour forcer un thème, écrire par exemple : const A_LA_UNE_FORCE = { niveau:'b1', theme:'2', pourquoi:'…' };
const A_LA_UNE_FORCE = null;
const CALENDRIER_UNE = [
  { du:'10-01', au:'11-07', niveau:'a1', theme:'1', pourquoi:"🎃 Halloween approche : trick or treat ?" },
  { du:'11-08', au:'11-24', niveau:'b1', theme:'2', pourquoi:"🍂 Novembre, la saison des mystères : plonge dans l'histoire des sorcières de Salem." },
  { du:'11-25', au:'12-31', niveau:'b1', theme:'3', pourquoi:"🎄 Noël approche : et si Noël, c'était plus que des cadeaux ?" },
  { du:'01-01', au:'02-05', niveau:'a1', theme:'2', pourquoi:"🇦🇺 Le 26 janvier, c'est Australia Day, la fête nationale australienne." },
  { du:'02-06', au:'04-15', niveau:'b1', theme:'1', pourquoi:"🧭 En mars 2022, on a retrouvé l'épave de l'Endurance au fond de la mer de Weddell." },
  { du:'04-16', au:'05-31', niveau:'b1', theme:'2', pourquoi:"⚖️ Au printemps 1692, les procès de Salem battaient leur plein." },
  { du:'06-01', au:'07-10', niveau:'a1', theme:'3', pourquoi:"🪶 Le 21 juin, le Canada célèbre la Journée nationale des peuples autochtones." },
  { du:'07-11', au:'08-31', niveau:'b1', theme:'1', pourquoi:"🧭 C'est l'été, la saison des voyages et des grandes expéditions." },
  { du:'09-01', au:'09-14', niveau:'a1', theme:'1', pourquoi:"✏️ C'est la rentrée : on commence en douceur avec le premier thème." },
  { du:'09-15', au:'09-30', niveau:'a1', theme:'3', pourquoi:"🪶 Le 30 septembre, le Canada observe la Journée de la vérité et de la réconciliation." }
];
function themeALaUne(d=new Date()){
  if(A_LA_UNE_FORCE) return A_LA_UNE_FORCE;
  const md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const dans=e=> e.du<=e.au ? (md>=e.du && md<=e.au) : (md>=e.du || md<=e.au);   // une période peut passer le 1er janvier
  const e=CALENDRIER_UNE.find(x=>dans(x) && COURS[x.niveau] && COURS[x.niveau][x.theme] && !themeVide(COURS[x.niveau][x.theme]));
  if(e) return e;
  // Sinon : un thème différent chaque semaine
  const tous=Object.keys(NIVEAUX).flatMap(k=>themesTries(k).map(([t])=>({niveau:k,theme:t,pourquoi:''})));
  return tous[Math.floor(d.getTime()/6048e5)%tous.length];
}
const A_LA_UNE = themeALaUne();
(function(){
  const z=document.getElementById('decouvrir'); if(!z) return;
  const cartes=[];
  const T=COURS[A_LA_UNE.niveau]&&COURS[A_LA_UNE.niveau][A_LA_UNE.theme], st=STYLES_THEMES[A_LA_UNE.niveau+'-'+A_LA_UNE.theme]||{};
  if(T) cartes.push(`<a class="carte decouvre" href="${lien('documents.html',A_LA_UNE.niveau,A_LA_UNE.theme)}" style="--theme:${st.couleur||'var(--brun)'}">
    <span class="decouvre-img" style="background-image:url('${st.banniere||''}')"></span>
    <span class="decouvre-txt"><span class="decouvre-tag">🎯 Thème à la une · ${NIVEAUX[A_LA_UNE.niveau].nom}</span><strong>${T.titre.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'')}</strong><span>${A_LA_UNE.pourquoi?`<em class="decouvre-pourquoi">${A_LA_UNE.pourquoi}</em><br>`:''}${(T.documents||[]).length?`${(T.documents||[]).length} documents à étudier, du vocabulaire, de la grammaire et des quiz.`:'Du vocabulaire, de la grammaire, des exercices et des quiz.'}</span></span></a>`);
  if(typeof LECTURES!=='undefined'){ const niv=Object.keys(LECTURES).filter(k=>LECTURES[k].length && themesTries(k).length).pop(), L=LECTURES[niv][LECTURES[niv].length-1];
    if(L) cartes.push(`<a class="carte decouvre decouvre-lecture" href="lecture.html?niveau=${niv}&texte=${L.id}">
      <span class="decouvre-ico">📖</span>
      <span class="decouvre-txt"><span class="decouvre-tag">✨ Nouvelle lecture VO · ${NIVEAUX[niv].nom}</span><strong>${L.titre}</strong><span>${L.resume||''}</span></span></a>`); }
  z.innerHTML=cartes.join('');
})();

// ===== Did you know? Une anecdote par jour, liée aux thèmes des cours =====
const FUN_FACTS = [
  ["🎃","Halloween","The first jack-o'-lanterns were made with turnips, not pumpkins, in Ireland and Scotland."],
  ["🎃","Halloween","The word Halloween comes from « All Hallows' Eve », the evening before All Saints' Day."],
  ["🦘","Australia","A group of kangaroos is called a « mob »."],
  ["🦘","Australia","Australia is wider than the Moon: about 4,000 km from east to west!"],
  ["🦘","Australia","There are more than 10,000 beaches in Australia."],
  ["🪶","Indigenous Canada","The word « Canada » comes from « kanata », which means « village » in the Iroquoian language."],
  ["🪶","Indigenous Canada","There are more than 70 Indigenous languages in Canada."],
  ["🪶","Indigenous Canada","An « inukshuk » is a stone landmark built by the Inuit to show the way."],
  ["🧭","Expeditions","Shackleton's ship, the Endurance, was found in 2022, 3,000 metres under the Antarctic sea."],
  ["🧭","Expeditions","All 28 men of the Endurance expedition survived after almost two years on the ice."],
  ["🧹","Salem","In 1692, more than 200 people were accused of witchcraft in Salem."],
  ["🧹","Salem","In 1711, the colony officially said the Salem trials were wrong and paid the families."],
  ["🎄","Christmas","Boxing Day comes from the « Christmas boxes » that people gave to their servants on December 26."],
  ["🎄","Christmas","In Australia, Christmas is in summer: many families eat on the beach!"],
  ["🎄","Christmas","The Grinch was created by Dr. Seuss in 1957."],
  ["🇬🇧","English","« Set » is the English word with the most meanings: more than 400!"],
  ["🇬🇧","English","The most common letter in English is E, and the least common is Q."],
  ["🇬🇧","English","« Goodbye » comes from « God be with ye »."]
];
(function(){
  const z=document.getElementById('funfact'); if(!z) return;
  const d=new Date(), n=Math.floor((d - new Date(d.getFullYear(),0,0))/864e5), f=FUN_FACTS[n%FUN_FACTS.length];
  z.innerHTML=`<h2>💡 Did you know?</h2><p class="funfact-tag">${f[0]} ${f[1]}</p><p class="funfact-txt">${f[2]}</p>
    <button class="ecouter funfact-ecoute" aria-label="Écouter">🔊 Listen</button>`;
  z.querySelector('.funfact-ecoute').onclick=()=>{ if(typeof parler==='function') parler(f[2]); };
})();
