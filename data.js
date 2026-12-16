// ===== Contenus du site, rangés par NIVEAU puis par THÈME =====
// Chaque niveau (a1, b1, c1) contient deux thèmes (1 et 2). Chaque thème a :
//   titre : le nom affiché dans le menu et sur les pages
//   vocab : des groupes de mots  →  "Nom du groupe": [["mot anglais","traduction"], ...]
//   exercices (texte à trous) :  {p:"phrase avec ___", a:"aide", r:["réponse acceptée", ...], e:"explication"}
//   documents (documents d'étude) :  {titre:"Nom", desc:"description courte", lien:"documents/fichier.pdf" ou "https://..."}
//     ou, pour un document avec sa propre page d'étude : {titre, desc, etude:"identifiant dans etudes-data.js", pdf:"documents/…pdf"}
//   quiz (QCM) :  "Nom du quiz": [{q:"énoncé", c:[choix], r:index de la bonne réponse (0 = premier), e:"explication"}]
// La grammaire de chaque thème se trouve dans grammaire.html (sections data-niveau / data-theme).
const NIVEAUX = {
  "a1": {
    "nom": "A1-A2",
    "titre": "Débutant",
    "desc": "Halloween, l'Australie et les cultures autochtones du Canada : can, be + V-ing, prétérit, comparatif, superlatif et impératif."
  },
  "b1": {
    "nom": "B1-B2",
    "titre": "Intermédiaire",
    "desc": "Les grandes expéditions et les procès de Salem : voix passive, adjectifs en -ed / -ing, obligation, discours indirect."
  },
  "c1": {
    "nom": "C1-C2",
    "titre": "Avancé",
    "desc": "Maîtriser les nuances : inversions, conditionnels mixtes, expressions idiomatiques."
  }
};

const COURS = {
  a1: {
    1: {
      titre: "🎃 This is Halloween",
      difficulte: 1,
      resume: { voc: "Les créatures, le corps et la météo pour décrire un monstre et une maison hantée.", gram: "can / be able to, there is / there are, les prépositions de lieu, le prétérit, le comparatif, his / her / its et le H soufflé." },
      introDocs: "Suis les documents dans l'ordre : chaque séance prépare la tâche finale, le concours de monstres de ton collège !",
      documents: [
        {titre:"Halloween creatures", desc:"Six images pour découvrir les créatures d'Halloween et dire ce qu'elles savent faire (can / be able to).", etude:"creatures"},
        {titre:"A world of fear", desc:"Un dialogue à écouter : la météo, les prépositions de lieu, et ta petite histoire qui fait peur.", etude:"fear"},
        {titre:"The Origins and Symbols of Halloween", desc:"Un texte sur Samhain, les navets et le « souling » : le prétérit.", etude:"origins"},
        {titre:"Halloween costumes: then and now", desc:"Deux photos (1905 et aujourd'hui) pour apprendre à comparer, et le H soufflé.", etude:"today"},
        {titre:"Pop-culture monsters", desc:"Les monstres de la pop culture, les parties du corps, his / her / its… et la tâche finale : crée ton monstre !", etude:"monsters"}
      ],
      vocab: {
        "👻 Créatures": [["a witch","une sorcière"],["a ghost","un fantôme"],["a vampire","un vampire"],["a zombie","un zombie"],["a werewolf","un loup-garou"],["a mummy","une momie"],["a skeleton","un squelette"],["a monster","un monstre"],["a bat","une chauve-souris"],["a spider","une araignée"],["a black cat","un chat noir"],["a pumpkin","une citrouille"]],
        "🧟 Le corps": [["the head","la tête"],["the eyes","les yeux"],["the nose","le nez"],["the mouth","la bouche"],["the teeth (a tooth)","les dents (une dent)"],["the ears","les oreilles"],["the hair","les cheveux"],["an arm","un bras"],["a hand","une main"],["a leg","une jambe"],["the feet (a foot)","les pieds (un pied)"],["claws","des griffes"],["a tail","une queue"],["wings","des ailes"]],
        "📏 Décrire un monstre": [["tall","grand"],["short","petit"],["fat","gros"],["thin","mince"],["huge","énorme"],["tiny","minuscule"],["ugly","laid"],["hairy","poilu"],["pointy","pointu"],["sharp","tranchant, acéré"],["slimy","visqueux, gluant"],["scary","qui fait peur"],["funny","drôle"]],
        "🏚️ Lieux & peur": [["a haunted house","une maison hantée"],["a graveyard","un cimetière"],["a castle","un château"],["a dark forest","une forêt sombre"],["spooky","qui donne la chair de poule"],["frightening","effrayant"],["to be scared","avoir peur"],["to scream","crier, hurler"],["a costume","un déguisement"],["sweets / candy","des bonbons"],["Trick or treat!","Des bonbons ou un sort !"],["a jack-o'-lantern","une citrouille-lanterne"]],
        "🌧️ La météo": [["What's the weather like?","Quel temps fait-il ?"],["It's raining.","Il pleut."],["It's windy.","Il y a du vent."],["It's foggy.","Il y a du brouillard."],["It's stormy.","Il y a de l'orage."],["thunder","le tonnerre"],["lightning","les éclairs"],["It's cold.","Il fait froid."],["It's dark.","Il fait nuit, il fait sombre."],["a full moon","une pleine lune"]],
        "🔥 Les origines": [["the Celts","les Celtes"],["Samhain","Samhain, la fête celte de fin d'été"],["the harvest","la récolte"],["a bonfire","un feu de joie"],["the spirits","les esprits"],["the dead","les morts"],["a mask","un masque"],["to celebrate","fêter, célébrer"],["to carve a pumpkin","creuser une citrouille"]],
        "📐 Taille & force": [["tiny","minuscule"],["small","petit"],["average","moyen"],["large / big","gros, grand"],["tall","grand"],["long","long"],["wide","large"],["narrow","étroit"],["strong","fort"],["weak","faible"],["fat","gros"],["thin / skinny","mince, maigre"],["bony","squelettique, maigre"],["muscular","musclé"],["fast","rapide"],["slow","lent"]],
        "✋ Texture & aspect": [["furry","couvert de fourrure"],["hairy","poilu"],["smooth","lisse"],["rough","rugueux"],["spiky","épineux, hérissé"],["slimy","gluant"],["soft","doux"],["pointy","pointu"],["curly","bouclé"],["scary","effrayant"],["mad / crazy","fou"],["evil","maléfique"],["old","vieux"],["young","jeune"],["dark","sombre"],["bright","lumineux, clair"],["pale","pâle"],["sharp","aiguisé, pointu"]],
        "👔 Métiers & vêtements": [["a mayor","un maire"],["a politician","un politicien"],["a scientist","un scientifique"],["a singer","un chanteur"],["a king / a queen","un roi / une reine"],["a cleaner","un agent d'entretien"],["a doctor","un médecin"],["a writer","un écrivain"],["a businessman","un homme d'affaires"],["a hat","un chapeau"],["a dress","une robe"],["a bow","un nœud"],["a ribbon","un ruban"],["a tie","une cravate"],["a shirt","une chemise, un t-shirt"],["pants / trousers","un pantalon"],["a skirt","une jupe"],["a costume","un costume, un déguisement"]],
        "👻 Doc 1 · Creatures": [["a witch","une sorcière"],["a broom","un balai"],["a ghost","un fantôme"],["a pumpkin","une citrouille"],["a haunted house","une maison hantée"],["a vampire","un vampire"],["a cape","une cape"],["fangs","des crocs"],["a zombie","un zombie"],["brains","des cerveaux"],["to fly","voler"],["to cast a spell","jeter un sort"],["can / can't","pouvoir / ne pas pouvoir"],["to be able to","être capable de"]],
        "🌧️ Doc 2 · A world of fear": [["stormy","orageux"],["rainy","pluvieux"],["cloudy","nuageux"],["windy","venteux"],["foggy","brumeux (brouillard)"],["eerie","inquiétant, sinistre"],["cold","froid"],["damp","humide"],["dark","sombre"],["misty","brumeux (légère brume)"],["behind","derrière"],["above","au-dessus de"],["in front of","devant"],["next to","à côté de"],["under","sous"],["on","sur"],["a haunted manor","un manoir hanté"],["a mummy","une momie"],["a crow","un corbeau"],["an owl","une chouette"],["a wolf","un loup"],["to howl","hurler"],["to bark","aboyer"],["to growl","grogner"],["to hoot","hululer"],["to meow","miauler"],["to caw","croasser"],["to screech","pousser un cri aigu"],["wild","sauvage"],["stray","errant"],["menacing","menaçant"],["ferocious","féroce"],["noisy","bruyant"],["weird","bizarre"],["curious","curieux"]],
        "🔥 Doc 3 · The origins": [["to originate from","venir de"],["ancient","très ancien"],["the Celts","les Celtes"],["Samhain","Samhain (fête celte)"],["the living","les vivants"],["the dead","les morts"],["a bonfire","un feu de joie"],["a spirit","un esprit"],["to carve","sculpter, creuser"],["a turnip","un navet"],["to scare away","faire fuir"],["instead","à la place"],["the harvest","la récolte"],["a custom","une coutume"],["to pray","prier"],["door to door","de porte en porte"]],
        "🎭 Doc 4 · Then and now": [["then","autrefois, à l'époque"],["now / today","maintenant, aujourd'hui"],["the 20th century","le XXe siècle"],["terrifying","terrifiant"],["morbid","morbide"],["serious","sérieux"],["colourful","coloré"],["pop culture","la culture populaire"],["black and white","en noir et blanc"],["an astronaut","un astronaute"],["more… than","plus… que"],["less… than","moins… que"]],
        "🦴 Doc 5 · Pop-culture monsters": [["the skull","le crâne"],["the elbow","le coude"],["the fingers","les doigts"],["the knee","le genou"],["the shoulder","l'épaule"],["the muzzle","le museau"],["the eyebrows","les sourcils"],["the fur","la fourrure"],["the chest / the torso","la poitrine, le torse"],["the stomach / the belly","le ventre"],["the nails","les ongles"],["the claws","les griffes"],["a paw","une patte"],["a tail","une queue"],["a goblin","un gobelin"],["a knife","un couteau"],["bandages","des bandages"],["friendly","amical"],["amusing","amusant"],["family-oriented","pour toute la famille"]]
      },
      exercices: [
        {c:"Can / can't", p:"A vampire ___ fly.", a:"pouvoir", r:["can"], e:"Capacité → can + base verbale, à toutes les personnes."},
        {c:"Can / can't", p:"A zombie ___ run fast.", a:"ne pas pouvoir", r:["can't","cannot"], e:"Négation de can → can't (ou cannot, en un seul mot)."},
        {c:"There is / prépositions", p:"There ___ three ghosts in the haunted house.", a:"there is / there are", r:["are"], e:"Pluriel (three ghosts) → there are."},
        {c:"There is / prépositions", p:"There ___ a black cat on the wall.", a:"there is / there are", r:["is","'s"], e:"Singulier (a black cat) → there is."},
        {c:"There is / prépositions", p:"The spider is ___ the bed.", a:"sous", r:["under"], e:"sous = under, sur = on, dans = in."},
        {c:"Comparatif & adjectifs", p:"The witch's nose is ___ than the vampire's nose.", a:"long", r:["longer"], e:"Adjectif court → adjectif + -er + than."},
        {c:"Comparatif & adjectifs", p:"It's a ___ monster.", a:"big / green (dans le bon ordre)", r:["big green"], e:"La taille se place avant la couleur : a big green monster."},
        {c:"Prétérit", p:"A long time ago, the Celts ___ Samhain.", a:"celebrate", r:["celebrated"], e:"Verbe régulier au prétérit → -ed (celebrate → celebrated)."},
        {c:"Prétérit", p:"Last Halloween, we ___ pumpkins.", a:"carve", r:["carved"], e:"Prétérit régulier : carve → carved."},
        {c:"Prétérit", p:"The Celts ___ more than 2,000 years ago.", a:"live", r:["lived"], e:"live → lived (on ajoute seulement -d)."},
        {c:"Prétérit", p:"Last year, I ___ to a Halloween party.", a:"go", r:["went"], e:"go est irrégulier : went."},
        {c:"Prétérit", p:"We ___ a lot of candy.", a:"eat", r:["ate"], e:"eat est irrégulier : ate."},
        {c:"Prétérit", p:"My mum ___ a witch costume for me.", a:"make", r:["made"], e:"make est irrégulier : made."},
        {c:"Prétérit", p:"I ___ go trick-or-treating last year.", a:"ne pas (négation)", r:["didn't","did not"], e:"Négation au prétérit : didn't + base verbale."},
        {c:"Comparatif & adjectifs", p:"A ghost is ___ than a black cat.", a:"pale", r:["paler"], e:"Adjectif en -e → + r : paler."},
        {c:"Comparatif & adjectifs", p:"A zombie is ___ than a vampire.", a:"slow", r:["slower"], e:"Adjectif court → -er."},
        {c:"Comparatif & adjectifs", p:"A werewolf is ___ than a mummy.", a:"hairy", r:["hairier"], e:"-y → -ier."},
        {c:"Comparatif & adjectifs", p:"A witch is ___ than a skeleton.", a:"famous", r:["more famous"], e:"Adjectif long → more + adjectif."},
        {c:"There is / prépositions", p:"What's the weather ___ today?", a:"question sur la météo", r:["like"], e:"What's the weather like? = Quel temps fait-il ?"},
        {c:"There is / prépositions", p:"The bat is ___ the castle. (au-dessus)", a:"au-dessus de", r:["above"], e:"au-dessus de = above."},
        {c:"There is / prépositions", p:"The black cat is ___ the door. (devant)", a:"devant", r:["in front of"], e:"devant = in front of."},
        {c:"His, her, its…", p:"The witch has got a broom. ___ broom can fly.", a:"son (à elle)", r:["Her"], e:"Possesseur féminin → her."},
        {c:"His, her, its…", p:"The werewolf is angry. ___ eyes are red.", a:"ses (à lui)", r:["His"], e:"Possesseur masculin → his."},
        {c:"His, her, its…", p:"The spider is big. ___ legs are hairy.", a:"ses (à l'animal)", r:["Its"], e:"Animal → its (sans apostrophe)."}
      ],
      quiz: {
        "Can / can't": [
          {q:"A ghost ___ walk through walls.", c:["can","cans","can to"], r:0, e:"can ne prend jamais de -s et n'est jamais suivi de to."},
          {q:"A mummy ___ run fast: it's too slow!", c:["can","can't","doesn't can"], r:1, e:"Incapacité → can't."},
          {q:"___ a werewolf climb trees?", c:["Does","Can","Is"], r:1, e:"Question : Can + sujet + base verbale ?"},
          {q:"A bat can ___ in the dark.", c:["flies","flying","fly"], r:2, e:"Après can → base verbale, sans -s ni -ing."},
          {q:"« Je ne suis pas capable de voler » se dit…", c:["I am not able to fly.","I am not able fly.","I don't able to fly."], r:0, e:"be able to = être capable de : I am not able to fly."}
        ],
        "There is / prépositions": [
          {q:"___ a pumpkin next to the door.", c:["There is","There are","It is"], r:0, e:"Singulier → there is."},
          {q:"___ two bats in the castle.", c:["There is","There are","They are"], r:1, e:"Pluriel → there are."},
          {q:"The cat is ___ the table. (sur)", c:["under","on","behind"], r:1, e:"sur = on."},
          {q:"The ghost is ___ the door. (derrière)", c:["in front of","next to","behind"], r:2, e:"derrière = behind, devant = in front of, à côté de = next to."}
        ],
        "Comparatif & prétérit": [
          {q:"A vampire is ___ than a zombie.", c:["scarier","more scary","scaryer"], r:0, e:"scary → scarier (le y devient i)."},
          {q:"This costume is ___ than that one.", c:["more frightening","frighteninger","most frightening"], r:0, e:"Adjectif long → more + adjectif + than."},
          {q:"Her hat is ___ than his nose.", c:["pointyer","pointier","more pointy"], r:1, e:"pointy → pointier."},
          {q:"Last year, I ___ to a Halloween party.", c:["go","goed","went"], r:2, e:"go est irrégulier : went."},
          {q:"The Celts ___ bonfires.", c:["lit","light","lighted on"], r:0, e:"light est irrégulier : lit."}
        ],
        "Vocabulaire d'Halloween": [
          {q:"Comment dit-on « loup-garou » ?", c:["werewolf","wolfman","wild wolf"], r:0, e:"loup-garou = werewolf."},
          {q:"« A graveyard », c'est…", c:["un château","un cimetière","une grotte"], r:1, e:"graveyard = cimetière."},
          {q:"« It's foggy » veut dire…", c:["Il pleut.","Il y a du brouillard.","Il fait chaud."], r:1, e:"fog = le brouillard."},
          {q:"Comment dit-on « une chauve-souris » ?", c:["a bird","a bat","a rat"], r:1, e:"chauve-souris = bat."},
          {q:"« Trick or treat! » veut dire…", c:["Joyeux Halloween !","Des bonbons ou un sort !","Attention, un monstre !"], r:1, e:"Ce que disent les enfants en sonnant aux portes."}
        ],
        "Doc 3 · The origins": [
          {q:"Where does Halloween come from?", c:["the USA","a Celtic festival, Samhain","Spain"], r:1, e:"Halloween originated from Samhain."},
          {q:"What did the Irish carve first?", c:["pumpkins","turnips","apples"], r:1, e:"Turnips! Pumpkins came later, in America."},
          {q:"What does orange represent?", c:["the harvest","fire","the end of summer"], r:0, e:"Orange = the harvest ; black = the end of summer."},
          {q:"“Souling” is the ancestor of…", c:["trick-or-treating","the jack-o'-lantern","costumes"], r:0, e:"Children went from door to door for small cakes."}
        ],
        "His, her, its… & le H": [
          {q:"The witch and ___ cat.", c:["his","her","its"], r:1, e:"La sorcière (elle) → her."},
          {q:"The bat and ___ wings.", c:["it's","its","his"], r:1, e:"Animal → its, sans apostrophe."},
          {q:"The zombies and ___ clothes.", c:["their","there","they"], r:0, e:"they → their."},
          {q:"Dans quel mot le H ne se prononce PAS ?", c:["Halloween","haunted","hour"], r:2, e:"hour, honest : H muet. Halloween, haunted : H soufflé !"}
        ]
      }
    },
    2: {
      titre: "🦘 Welcome to Australia",
      difficulte: 2,
      resume: { voc: "Les paysages, les animaux, les dangers et les villes d'Australie.", gram: "be + V-ing pour décrire ce qui se passe, le superlatif, l'impératif et can." },
      introDocs: "Problématique : <strong>Australia, between dangers and amazement</strong>. Suis les documents dans l'ordre : 1. <strong>la carte</strong> → 2. <strong>How is your trip going?</strong> → 3. <strong>les animaux dangereux</strong> (tâche intermédiaire) → 4. <strong>Come and Say G'day</strong> → 5. <strong>une journée à Perth</strong>. Tâche finale : organiser un séjour de 3 jours en Australie, comme un agent de voyages.",
      documents: [
        {titre:"Australia in a nutshell", desc:"Une carte illustrée : paysages, animaux, villes et nourriture d'Australie.", etude:"carte"},
        {titre:"How is your trip going?", desc:"Un dialogue entre Tom et Emma : le présent en be + V-ing.", etude:"trip"},
        {titre:"72 Dangerous Animals: Australia", desc:"Vidéo : ce que peuvent faire les animaux dangereux d'Australie, et le superlatif.", etude:"animals"},
        {titre:"Come and Say G'day", desc:"Vidéo : la publicité de l'office du tourisme australien, et can.", etude:"gday"},
        {titre:"Best in Travel: a day in Perth", desc:"Une page du Lonely Planet : l'impératif et le modèle de ta tâche finale.", etude:"perth"}
      ],
      vocab: {
        "🗺️ Doc 1 · Australia in a nutshell": [["a map","une carte"],["a landscape","un paysage"],["a desert","un désert"],["an ocean","un océan"],["a black swan","un cygne noir"],["an echidna","un échidné"],["a cockatoo","un cacatoès"],["a crab","un crabe"],["an orchid","une orchidée"],["a railway","un chemin de fer"],["food","la nourriture"],["a biscuit","un biscuit"]],
        "✈️ Doc 2 · How is your trip going?": [["siblings","les frères et sœurs"],["snorkeling","la plongée avec masque et tuba"],["corals","les coraux"],["to hike","faire de la randonnée"],["a trail","un sentier"],["a view","une vue"],["nearby","tout près"],["awesome","génial"],["incredible","incroyable"],["local food","la nourriture locale"],["right now","en ce moment"],["next week","la semaine prochaine"]],
        "🐊 Doc 3 · Dangerous animals": [["the largest","le plus grand"],["unique","unique"],["a species","une espèce"],["the deadliest","le plus mortel"],["cautious","prudent"],["reckless","imprudent"],["anxious","anxieux"],["fearful","craintif"],["wary","méfiant"],["confident","sûr de soi"],["a toad","un crapaud"],["a fox","un renard"]],
        "🦄 Doc 4 · Come and Say G'day": [["an advert","une publicité"],["a unicorn","une licorne"],["G'day, mate!","Bonjour, mon pote ! (australien)"],["to say hello","dire bonjour"],["a holiday","des vacances"],["a wave","une vague"]],
        "🌏 Doc 5 · A day in Perth": [["to wander","flâner"],["to admire","admirer"],["the flora","la flore"],["native wildlife","la faune locale"],["to head to","se diriger vers"],["the lore","les récits et savoirs traditionnels"],["a fan","un supporter"],["the roar","le rugissement, la clameur"],["grilled","grillé"],["memorable","mémorable"],["dining","le repas, le dîner"],["a day tour","une excursion d'une journée"]],
        "🏞️ Paysages": [["an island","une île"],["a continent","un continent"],["a mountain","une montagne"],["the seaside","le bord de mer"],["a beach","une plage"],["a desert","un désert"],["the Outback","l'Outback, l'intérieur désertique"],["a rainforest","une forêt tropicale"],["a reef","un récif"],["the coast","la côte"],["a rock","un rocher"]],
        "🐨 Animaux": [["a kangaroo","un kangourou"],["a koala","un koala"],["a crocodile","un crocodile"],["a shark","un requin"],["a jellyfish","une méduse"],["a snake","un serpent"],["a spider","une araignée"],["a platypus","un ornithorynque"],["a wombat","un wombat"],["a quokka","un quokka"],["a whale","une baleine"],["an emu","un émeu"],["a stonefish","un poisson-pierre"]],
        "⚠️ Le danger": [["to bite","mordre"],["to sting","piquer"],["to kill","tuer"],["to drown","noyer"],["to poison","empoisonner"],["to attack","attaquer"],["to crush","écraser"],["to knock out","assommer"],["to hit","frapper"],["to leave scars","laisser des séquelles"],["deadly","mortel"],["venomous","venimeux"],["dangerous","dangereux"]],
        "👥 Les habitants": [["a local","un habitant du coin"],["an inhabitant","un habitant"],["Australian","australien"],["an Aussie","un Australien (familier)"],["Indigenous Australians","les Aborigènes d'Australie"],["a settler","un colon"],["a colonizer","un colonisateur"],["G'day!","Bonjour ! (argot australien)"],["a mate","un copain"]],
        "🏙️ Villes & tourisme": [["a trip","un voyage"],["a tour","une visite guidée"],["a tourist","un touriste"],["a travel agent","un agent de voyages"],["to visit","visiter"],["to wander","flâner"],["wildlife","la faune sauvage"],["to surf","surfer"],["to go snorkelling","faire de la plongée avec masque et tuba"],["a barbecue / a barbie","un barbecue"],["the Sydney Opera House","l'opéra de Sydney"],["sun cream","la crème solaire"]]
      },
      exercices: [
        {c:"Be + V-ing", p:"Emma ___ on the beach right now.", a:"surf", r:["is surfing","'s surfing"], e:"« right now » → be + V-ing : is surfing."},
        {c:"Be + V-ing", p:"Look! The kangaroos ___!", a:"jump", r:["are jumping","'re jumping"], e:"« Look! » → action en cours : are jumping."},
        {c:"Be + V-ing", p:"Ben ___ a koala at the moment.", a:"not / watch", r:["isn't watching","is not watching"], e:"Négation : be + not + V-ing."},
        {c:"Superlatif", p:"The box jellyfish is the ___ animal in Australia.", a:"dangerous", r:["most dangerous"], e:"Adjectif long → the most + adjectif."},
        {c:"Superlatif", p:"The quokka is the ___ animal in the world.", a:"cute", r:["cutest"], e:"Adjectif court → the + adjectif + -est (cute → cutest)."},
        {c:"Superlatif", p:"Uluru is one of the ___ rocks in the world.", a:"big", r:["biggest"], e:"big → biggest : on double la consonne finale."},
        {c:"Impératif", p:"___ in the sea when there are jellyfish!", a:"ne pas nager (impératif)", r:["Don't swim","Do not swim"], e:"Impératif négatif → Don't + base verbale."},
        {c:"Impératif", p:"___ sun cream every day!", a:"wear (impératif)", r:["Wear"], e:"Impératif affirmatif → base verbale, sans sujet."},
        {c:"Can", p:"A crocodile ___ kill you.", a:"pouvoir", r:["can"], e:"Capacité → can + base verbale."}
      ],
      quiz: {
        "Be + V-ing": [
          {q:"How ___ your trip going?", c:["is","does","are"], r:0, e:"your trip = singulier → is + going."},
          {q:"They ___ in the Outback now.", c:["walks","are walking","is walking"], r:1, e:"They → are + V-ing."},
          {q:"I ___ a photo of the Opera House.", c:["am taking","am takeing","taking"], r:0, e:"take → taking (le e disparaît)."},
          {q:"___ you swimming with the dolphins?", c:["Do","Is","Are"], r:2, e:"Question : Are you + V-ing ?"}
        ],
        "Superlatif": [
          {q:"The saltwater crocodile is the ___ reptile in the world.", c:["biggest","bigest","most big"], r:0, e:"big → the biggest."},
          {q:"The box jellyfish is the ___ animal in Australia.", c:["dangerousest","most dangerous","more dangerous"], r:1, e:"Adjectif long → the most + adjectif."},
          {q:"Sydney is the ___ city in Australia.", c:["larger","largest","most large"], r:1, e:"large → the largest."},
          {q:"The quokka is the ___ animal of the island.", c:["happiest","happyest","most happy"], r:0, e:"happy → the happiest (le y devient i)."},
          {q:"Le superlatif de « good » est…", c:["the goodest","the most good","the best"], r:2, e:"Irrégulier : good → better → the best."}
        ],
        "Impératif": [
          {q:"___ the koalas, please!", c:["Don't touch","Not touch","You don't touch"], r:0, e:"Défense → Don't + base verbale."},
          {q:"___ to the Great Barrier Reef!", c:["Going","Go","You go"], r:1, e:"Impératif → base verbale, sans sujet."},
          {q:"___ go surfing together!", c:["Let's","Lets","Let us to"], r:0, e:"Let's + base verbale = proposition (allons…)."},
          {q:"Dans « Wander through the rainforest », le verbe sert à…", c:["raconter un souvenir","donner un conseil ou une suggestion","poser une question"], r:1, e:"L'impératif sert à donner un ordre, un conseil ou une suggestion."}
        ],
        "Vocabulaire": [
          {q:"« To sting », c'est…", c:["mordre","piquer","noyer"], r:1, e:"sting = piquer (une méduse, une abeille)."},
          {q:"Comment dit-on « un ornithorynque » ?", c:["a platypus","a wombat","an emu"], r:0, e:"ornithorynque = platypus."},
          {q:"« The Outback », c'est…", c:["la côte","l'intérieur désertique","la forêt tropicale"], r:1, e:"L'Outback désigne l'intérieur sec et peu peuplé de l'Australie."},
          {q:"« G'day, mate! » veut dire…", c:["Bonjour, l'ami !","Bonne journée !","Au revoir !"], r:0, e:"G'day = good day = bonjour ; mate = copain."},
          {q:"Comment dit-on « venimeux » ?", c:["venimous","venomous","poisoned"], r:1, e:"venimeux = venomous."}
        ]
      }
    },
    3: {
      titre: "🪶 Indigenous Canada",
      difficulte: 3,
      resume: { voc: "La nature, la culture autochtone, l'art et un pays multiculturel ; savoir donner son avis.", gram: "les quantifieurs (some, any, much, many), l'obligation (must, have to) et le prétérit." },
      introDocs: "Problématique : <strong>Why is Canada defined as multicultural?</strong> Suis les documents dans l'ordre : 1. <strong>la carte en perles</strong> → 2. <strong>National Indigenous Peoples Day</strong> → 3. <strong>la vidéo Indigenous History Month</strong> → 4. <strong>Canada Explore</strong> (l'art) → 5. <strong>les crosses de hockey</strong> → 6. <strong>la fresque Untethered</strong>. Tâche intermédiaire : présenter un aspect de la culture autochtone dans un camp d'été. Tâche finale : écrire trois calligrammes sur une communauté autochtone.",
      documents: [
        {titre:"A beaded map of Canada", desc:"Une carte du Canada brodée de perles par des artistes autochtones.", etude:"carte"},
        {titre:"National Indigenous Peoples Day", desc:"Le 21 juin, le Canada célèbre les Premières Nations, les Inuits et les Métis.", etude:"peoplesday"},
        {titre:"Spotlight on Indigenous culture", desc:"Vidéo : Indigenous History Month.", etude:"history"},
        {titre:"Canada Explore: Indigenous tourism", desc:"Vidéo : « We have a story to tell », l'art autochtone.", etude:"explore"},
        {titre:"First Nations hockey sticks", desc:"Article : des artistes autochtones peignent des crosses de hockey.", etude:"hockey"},
        {titre:"Untethered: a mural", desc:"Une fresque qui mêle peinture et poésie, vers les calligrammes.", etude:"mural"}
      ],
      vocab: {
        "🗺️ Doc 1 · A beaded map of Canada": [["a bead","une perle"],["beadwork","la broderie de perles"],["a map","une carte"],["a province","une province"],["a pattern","un motif"],["a symbol","un symbole"],["touristic","touristique"],["artistic","artistique"],["informative","informatif"],["to promote","promouvoir"],["a purpose","un but"]],
        "🪶 Doc 2 · National Indigenous Peoples Day": [["heritage","l'héritage, le patrimoine"],["to celebrate","célébrer"],["outstanding","remarquable"],["a belief","une croyance"],["to share","partager"],["own","propre (à soi)"],["the summer solstice","le solstice d'été"],["the longest day","le jour le plus long"],["a generation","une génération"],["descent","l'origine, l'ascendance"]],
        "🎬 Doc 3 · Indigenous History Month": [["a month","un mois"],["history","l'histoire"],["offensive","insultant"],["a tradition","une tradition"],["a language","une langue"],["a village","un village"],["to live","vivre"]],
        "🥁 Doc 4 · Canada Explore": [["a story","une histoire"],["to tell","raconter"],["a drum","un tambour"],["jewellery","les bijoux"],["weaving","le tissage"],["an elder","un ancien, un aîné"],["a need","un besoin"],["to need to","avoir besoin de"],["to have to","devoir"],["must","devoir (obligation forte)"]],
        "🏒 Doc 5 · First Nations hockey sticks": [["a hockey stick","une crosse de hockey"],["a tournament","un tournoi"],["an artist","un(e) artiste"],["to design","concevoir, dessiner"],["an eagle","un aigle"],["protection","la protection"],["a heart","un cœur"],["customarily","habituellement"],["to wrap up","se terminer"],["former","ancien"],["a residential school","un pensionnat autochtone"]],
        "🎨 Doc 6 · Untethered": [["a mural","une fresque murale"],["street art","l'art urbain"],["blood","le sang"],["a bone","un os"],["an ancestor","un ancêtre"],["to wander","errer, vagabonder"],["untethered","détaché, libre"],["a direction","une direction"],["a calligram","un calligramme"]],
        "🌲 La nature": [["a river","une rivière"],["a lake","un lac"],["a tree","un arbre"],["a forest","une forêt"],["snow","la neige"],["the land","la terre, le territoire"],["a bear","un ours"],["a wolf (wolves)","un loup (des loups)"],["an eagle","un aigle"],["a moose","un élan, un orignal"],["a beaver","un castor"],["a salmon","un saumon"],["a buffalo","un bison"]],
        "🪶 La culture autochtone": [["Indigenous","autochtone"],["First Nations","les Premières Nations"],["the Inuit","les Inuits"],["the Métis","les Métis"],["a community","une communauté"],["a tradition","une tradition"],["beliefs","les croyances"],["knowledge","les savoirs"],["an elder","un aîné, un ancien"],["to hunt","chasser"],["to fish","pêcher"],["to gather","cueillir"],["to share","partager"],["a ceremony","une cérémonie"],["residential schools","les pensionnats autochtones"]],
        "🌍 Un pays multiculturel": [["multicultural","multiculturel"],["a language","une langue"],["a nationality","une nationalité"],["an ethnic group","un groupe ethnique"],["a province","une province"],["heritage","l'héritage, le patrimoine"],["to celebrate","célébrer"],["National Indigenous Peoples Day","la Journée nationale des peuples autochtones (21 juin)"],["reconciliation","la réconciliation"],["outstanding","remarquable"],["own","propre (à soi)"]],
        "🎨 L'art": [["a mural","une peinture murale"],["a painting","un tableau, une peinture"],["a poem","un poème"],["a calligram","un calligramme"],["a song","un chant"],["a dance","une danse"],["a drum","un tambour"],["jewelry","les bijoux"],["beadwork","le travail de perles"],["weaving","le tissage"],["a totem pole","un mât totémique"],["a dreamcatcher","un attrape-rêves"],["to tell a story","raconter une histoire"]],
        "💬 Donner son avis": [["I think that…","Je pense que…"],["I believe that…","Je crois que…"],["I suppose that…","Je suppose que…"],["In my opinion,…","À mon avis,…"],["There is… / There are…","Il y a…"]]
      },
      exercices: [
        {c:"Quantifieurs", p:"There are ___ Indigenous communities in Canada.", a:"beaucoup (dénombrable)", r:["many","a lot of","lots of","plenty of"], e:"communities est dénombrable → many (ou a lot of)."},
        {c:"Quantifieurs", p:"They don't have ___ time.", a:"beaucoup (indénombrable)", r:["much","a lot of","lots of"], e:"time est indénombrable → much (surtout à la forme négative)."},
        {c:"Quantifieurs", p:"There are ___ wolves in the forest.", a:"quelques", r:["a few","some"], e:"Dénombrable → a few (quelques-uns)."},
        {c:"Obligation", p:"You ___ respect the elders.", a:"obligation", r:["must","have to","need to"], e:"Obligation → must, have to ou need to + base verbale."},
        {c:"Obligation", p:"She ___ to learn her language.", a:"have, 3e personne", r:["has","needs"], e:"have to se conjugue : she has to."},
        {c:"Obligation", p:"You ___ touch the totem pole! It's forbidden.", a:"interdiction", r:["mustn't","must not"], e:"Interdiction → mustn't (et non don't have to, qui veut dire « pas besoin »)."},
        {c:"Prétérit & avis", p:"In 2020, the artist ___ a huge mural.", a:"paint", r:["painted"], e:"Verbe régulier au prétérit → -ed."},
        {c:"Prétérit & avis", p:"They ___ a story with their dance.", a:"tell, au prétérit", r:["told"], e:"tell est irrégulier : told."},
        {c:"Prétérit & avis", p:"___ my opinion, art is very important.", a:"à mon avis", r:["In"], e:"In my opinion = à mon avis."}
      ],
      quiz: {
        "Quantifieurs": [
          {q:"There are ___ lakes in Canada.", c:["much","many","a little"], r:1, e:"lakes est dénombrable → many."},
          {q:"How ___ snow is there?", c:["many","much","few"], r:1, e:"snow est indénombrable → much."},
          {q:"Is there ___ salmon in the river?", c:["any","many","a few"], r:0, e:"Question → any."},
          {q:"There are ___ of festivals in summer.", c:["plenty","much","many"], r:0, e:"plenty of = beaucoup de (dénombrable ou non)."}
        ],
        "L'obligation": [
          {q:"Children ___ go to school.", c:["have to","has to","haves to"], r:0, e:"Children (pluriel) → have to."},
          {q:"You ___ throw rubbish in the lake! It's forbidden.", c:["don't have to","mustn't","needn't"], r:1, e:"Interdiction → mustn't."},
          {q:"You ___ bring food: there is plenty.", c:["mustn't","don't have to","must"], r:1, e:"Absence d'obligation → don't have to (pas besoin)."},
          {q:"He ___ to speak his language more.", c:["need","needs","must"], r:1, e:"need to à la 3e personne → he needs to."}
        ],
        "Prétérit": [
          {q:"In 1990, they ___ a big ceremony.", c:["organise","organised","organising"], r:1, e:"Verbe régulier → -ed."},
          {q:"Yesterday, we ___ a totem pole.", c:["saw","seed","seen"], r:0, e:"see → saw."},
          {q:"My grandmother ___ me a story.", c:["telled","told","tells"], r:1, e:"tell → told."},
          {q:"___ you go to the festival last year?", c:["Do","Did","Were"], r:1, e:"Question au prétérit : Did + base verbale."}
        ],
        "Culture & vocabulaire": [
          {q:"Les trois groupes autochtones reconnus au Canada sont…", c:["First Nations, Inuit, Métis","Celts, Inuit, Aztecs","Aborigines, Maori, Inuit"], r:0, e:"Le Canada reconnaît les Premières Nations, les Inuits et les Métis."},
          {q:"La Journée nationale des peuples autochtones a lieu le…", c:["1er juillet","21 juin","31 octobre"], r:1, e:"Le 21 juin, jour du solstice d'été."},
          {q:"« An elder », c'est…", c:["un aîné","un élan","un enfant"], r:0, e:"Les elders transmettent les savoirs et les traditions."},
          {q:"Comment dit-on « une peinture murale » ?", c:["a wall","a mural","a painting wall"], r:1, e:"peinture murale = mural."},
          {q:"Comment dit-on « castor » ?", c:["beaver","bear","badger"], r:0, e:"Le castor (beaver) est un symbole du Canada."}
        ]
      }
    }
  },
  b1: {
    1: {
      titre: "🧭 Voyages & expeditions",
      difficulte: 1,
      resume: { voc: "L'exploration, l'Antarctique et l'expédition de Shackleton, à travers une annonce, un journal de bord et un article de presse.", gram: "les adjectifs en -ed / -ing, la voix passive, les relatifs who / which et le participe présent." },
      documents: [
        {titre:"Men wanted: the Endurance ad", desc:"Annonce · la petite annonce attribuée à Shackleton.", etude:"annonce"},
        {titre:"Excerpt from Lee's journal", desc:"Journal de bord + carte du voyage, puis activité « mix & match » sur les risques.", etude:"journal"},
        {titre:"The Orde-Lees diary: hopes and advantages", desc:"Citations · ce qui donne de l'espoir à l'équipage.", etude:"espoirs"},
        {titre:"Shackleton's ship in 3D & exploring with technology", desc:"Article du Guardian (2024) + la technologie au service de l'exploration.", etude:"technologie"}
      ],
      introDocs: "Pour bien comprendre le sujet, étudie les documents dans cet ordre : 1. <strong>l'annonce</strong> (le départ) → 2. <strong>le journal de Lee et la carte</strong> (les risques) → 3. <strong>les espoirs de l'équipage</strong> (ce qui les fait tenir) → 4. <strong>l'article du Guardian et la technologie</strong> (l'exploration aujourd'hui).",
      vocab: {
        "🧭 Voyage & découverte": [["a journey","un voyage, un trajet"],["a voyage","une traversée (en mer)"],["an expedition","une expédition"],["an explorer","un explorateur"],["the crew","l'équipage"],["a ship","un navire"],["to set sail","prendre la mer"],["to discover","découvrir"],["a discovery","une découverte"],["the unknown","l'inconnu"],["to volunteer","se porter volontaire"],["hazardous / perilous","périlleux"],["a hardship","une épreuve"],["to survive","survivre"],["glory","la gloire"],["endurance","l'endurance"]],
        "❄️ L'Antarctique": [["Antarctica","l'Antarctique"],["the South Pole","le pôle Sud"],["ice","la glace"],["pack ice","la banquise"],["an iceberg","un iceberg"],["frozen","gelé"],["freezing","glacial"],["a blizzard","un blizzard"],["an emperor penguin","un manchot empereur"],["a seal","un phoque"],["to be stuck","être coincé"],["to sink (sank, sunk)","couler"],["to crush","écraser, broyer"],["a lifeboat","un canot de sauvetage"],["a wreck","une épave"],["frostbite","les engelures"]],
        "📰 Doc 1 · The Endurance ad": [["Men wanted","On recherche des hommes"],["a hazardous journey","un voyage périlleux"],["low wages","un faible salaire"],["bitter cold","un froid mordant"],["long hours of complete darkness","de longues heures d'obscurité totale"],["safe return doubtful","retour sain et sauf incertain"],["honour","l'honneur"],["recognition","la reconnaissance"],["in event of success","en cas de succès"],["an advert / an ad","une annonce, une publicité"],["to recruit","recruter"],["pros and cons","les avantages et les inconvénients"],["By endurance we conquer","C'est par l'endurance que nous vainquons (devise de Shackleton)"]],
        "🔬 Explorer aujourd'hui": [["a 3D scan","un scan en 3D"],["an underwater drone","un drone sous-marin"],["to locate","localiser"],["to reveal","révéler"],["remarkably preserved","remarquablement conservé"],["a legacy","un héritage"],["space exploration","l'exploration spatiale"],["a spacecraft","un vaisseau spatial"],["to recruit","recruter"],["a team member","un membre de l'équipe"]],
        "📔 Doc 2 · Lee's journal": [["a journal / a diary","un journal intime, de bord"],["seasick","qui a le mal de mer"],["homesick","qui a le mal du pays"],["misery","la souffrance"],["a battleship","un cuirassé"],["to rescue","secourir, sauver"],["a jaunt","une excursion"],["all hands","tout l'équipage"],["the wheel","la barre (du navire)"],["a pick axe","une pioche"],["an ice saw","une scie à glace"],["confined on board","enfermé à bord"],["a floe","une plaque de banquise"],["to secure","capturer, attraper"],["inquisitiveness","la curiosité"],["to abandon the ship","abandonner le navire"],["to lower","descendre, mettre à l'eau"],["a sledge","un traîneau"],["stores","les provisions"],["a blizzard","une tempête de neige"],["blubber","la graisse de phoque, de baleine"],["rationing","le rationnement"],["a shortage","une pénurie"]],
        "🌅 Doc 3 · Hopes and advantages": [["hope / hopeful","l'espoir / plein d'espoir"],["confident","confiant"],["confidence","la confiance"],["privileged","privilégié"],["natural wonders","les merveilles de la nature"],["to split up","se fendre, se séparer"],["a lead","un chenal (dans la glace)"],["buoyant spirits","un moral à toute épreuve"],["anxiety","l'anxiété"],["advantageous","avantageux"],["skill","le talent, la compétence"],["cheery optimism","un optimisme joyeux"],["despondent","découragé"],["irritable","irritable"],["to boast","se vanter"],["to keep hope","garder espoir"]],
        "🛰️ Doc 4 · Exploring with technology": [["a state of preservation","un état de conservation"],["a digital scan","une numérisation"],["an underwater robot","un robot sous-marin"],["to map","cartographier"],["to sink (sank, sunk)","couler"],["icy","glacé"],["to embark on","se lancer dans"],["a survival quest","une quête de survie"],["celebrated","célèbre"],["satellite navigation (GPS)","la navigation par satellite"],["an emergency beacon","une balise de détresse"],["a weather satellite","un satellite météo"],["ice-penetrating radar","un radar qui voit sous la glace"],["a drone","un drone"],["a space telescope","un télescope spatial"],["DNA sequencing","le séquençage de l'ADN"],["stranded","bloqué, échoué"],["a crevasse","une crevasse"]]
      },
      exercices: [
        {c:"Adjectifs -ed / -ing", p:"The crew was ___ after months on the ice.", a:"exhaust", r:["exhausted"], e:"-ed décrit ce que l'on ressent : they were exhausted."},
        {c:"Adjectifs -ed / -ing", p:"The journey across the ice was ___.", a:"terrify", r:["terrifying"], e:"-ing décrit ce qui provoque l'émotion."},
        {c:"Adjectifs -ed / -ing", p:"Lee was ___ of the cold and the darkness.", a:"tire", r:["tired"], e:"be tired of = en avoir assez de."},
        {c:"Adjectifs -ed / -ing", p:"Seeing natural wonders is ___.", a:"amaze", r:["amazing"], e:"Ce qui provoque l'émerveillement → -ing."},
        {c:"Adjectifs -ed / -ing", p:"The men were ___ when the ship was crushed.", a:"frighten", r:["frightened","terrified"], e:"Ce qu'ils ressentent → -ed."},
        {c:"Adjectifs -ed / -ing", p:"Months confined on board were ___.", a:"bore", r:["boring"], e:"Ce qui provoque l'ennui → -ing."},
        {c:"Voix passive", p:"The Endurance ___ by the ice in 1915.", a:"crush, passif prétérit", r:["was crushed"], e:"Passif au prétérit : was / were + participe passé."},
        {c:"Voix passive", p:"A penguin ___ for dinner yesterday.", a:"catch, passif prétérit", r:["was caught"], e:"catch → caught (irrégulier)."},
        {c:"Voix passive", p:"The wreck of the ship ___ in 2022.", a:"find, passif prétérit", r:["was found","was discovered"], e:"find → found."},
        {c:"Voix passive", p:"Today, expeditions ___ by satellites.", a:"follow, passif présent", r:["are followed"], e:"Passif au présent : am / is / are + participe passé."},
        {c:"Voix passive", p:"Three boats ___ onto the floe.", a:"lower, passif prétérit", r:["were lowered"], e:"Sujet pluriel → were + participe passé."},
        {c:"Voix passive", p:"The men ___ by the Yelcho in August 1916.", a:"rescue, passif prétérit", r:["were rescued"], e:"were + participe passé."},
        {c:"Voix passive", p:"The ocean floor ___ by underwater robots today.", a:"map, passif présent", r:["is mapped"], e:"is + participe passé."},
        {c:"Who / which", p:"Shackleton is the explorer ___ led the expedition.", a:"pronom relatif", r:["who","that"], e:"Pour une personne → who (ou that)."},
        {c:"Who / which", p:"Endurance was the ship ___ sank in the Weddell Sea.", a:"pronom relatif", r:["which","that"], e:"Pour une chose → which (ou that)."},
        {c:"Who / which", p:"Orde-Lees was the man ___ wrote a diary.", a:"pronom relatif", r:["who","that"], e:"Une personne → who."},
        {c:"Who / which", p:"The dogs ___ pulled the sledges were very strong.", a:"pronom relatif", r:["which","that"], e:"Des animaux → which."},
        {c:"Who / which", p:"A drone is a machine ___ can fly without a pilot.", a:"pronom relatif", r:["which","that"], e:"Une chose → which."},
        {c:"Participe présent", p:"___ the ship, the men camped on the ice.", a:"leave", r:["Leaving"], e:"Leaving the ship, … (« En quittant le navire »)."},
        {c:"Participe présent", p:"___ to be rescued, they waited for months.", a:"hope", r:["Hoping"], e:"hope → hoping."},
        {c:"Participe présent", p:"___ five men, Shackleton sailed to South Georgia.", a:"choose", r:["Choosing"], e:"choose → choosing."},
        {c:"Participe présent", p:"___ the penguins, Lee wrote in his diary.", a:"watch", r:["Watching"], e:"watch → watching."}
      ],
      quiz: {
        "Adjectifs en -ed / -ing": [
          {q:"The film about Antarctica was really ___.", c:["bored","boring","bore"], r:1, e:"Le film provoque l'ennui → boring."},
          {q:"The sailors were ___ by the storm.", c:["frightened","frightening","fright"], r:0, e:"Ce que les marins ressentent → frightened."},
          {q:"Discovering a new land must be ___.", c:["excited","exciting","excite"], r:1, e:"La découverte provoque l'excitation → exciting."},
          {q:"I'm ___ in polar expeditions.", c:["interesting","interested","interest"], r:1, e:"Je ressens de l'intérêt → interested."}
        ],
        "Voix passive": [
          {q:"The ship ___ by the ice.", c:["was trapped","trapped","was trap"], r:0, e:"Passif prétérit : was + participe passé."},
          {q:"Every year, the South Pole ___ by scientists.", c:["is visited","visits","is visit"], r:0, e:"Passif présent : is + participe passé."},
          {q:"The men ___ in August 1916.", c:["were rescued","was rescued","rescued"], r:0, e:"The men (pluriel) → were rescued."},
          {q:"Mise au passif : « Explorers discovered the island. »", c:["The island discovered explorers.","The island was discovered by explorers.","The island is discovered by explorers."], r:1, e:"Le complément devient sujet ; prétérit → was + participe passé + by."}
        ],
        "Who / which, participe présent": [
          {q:"The dogs ___ pulled the sledges were very strong.", c:["who","which","what"], r:1, e:"Pour des animaux ou des choses → which (ou that)."},
          {q:"Frank Worsley was the captain ___ navigated to South Georgia.", c:["which","who","whose"], r:1, e:"Pour une personne → who."},
          {q:"___ the lifeboat, they sailed for 16 days.", c:["Using","Used","Use"], r:0, e:"Participe présent : Using the lifeboat, … (« En utilisant le canot »)."},
          {q:"« By endurance we conquer » est…", c:["une annonce de recrutement","la devise de Shackleton","le nom d'un navire"], r:1, e:"C'est la devise de la famille Shackleton, qui a donné son nom au navire Endurance."}
        ],
        "L'expédition de Shackleton": [
          {q:"Quel était le nom du navire de Shackleton ?", c:["Titanic","Endurance","Discovery"], r:1, e:"L'Endurance, parti d'Angleterre en 1914."},
          {q:"Que s'est-il passé en 1915 ?", c:["Le navire a atteint le pôle Sud.","Le navire a été pris dans la glace puis broyé.","L'équipage s'est révolté."], r:1, e:"Bloqué dans la banquise de la mer de Weddell, l'Endurance a été broyé et a coulé en novembre 1915."},
          {q:"Combien d'hommes de l'équipage sont morts ?", c:["Aucun","La moitié","Tous sauf Shackleton"], r:0, e:"Les 28 hommes ont tous survécu : c'est ce qui rend cette histoire célèbre."},
          {q:"Quand l'épave a-t-elle été retrouvée ?", c:["En 1916","En 1998","En 2022"], r:2, e:"En 2022, à plus de 3 000 m de profondeur, remarquablement conservée."}
        ],
        "Doc 1 · The ad": [
          {q:"« Low wages » veut dire…", c:["un faible salaire","de longues vagues","un travail facile"], r:0, e:"wages = le salaire ; low = faible."},
          {q:"« Safe return doubtful » signifie…", c:["Retour garanti","Retour sain et sauf incertain","Retour rapide"], r:1, e:"doubtful = douteux, incertain."},
          {q:"Que promet l'annonce en cas de succès ?", c:["De l'argent","L'honneur et la reconnaissance","Des vacances"], r:1, e:"« Honour and recognition in event of success »."},
          {q:"Pourquoi dit-on « said to have been placed » ?", c:["Car on n'est pas sûr qu'elle ait été publiée","Car elle a été publiée deux fois","Car c'est un poème"], r:0, e:"On n'a jamais retrouvé cette annonce dans un journal : c'est peut-être une légende."}
        ],
        "Doc 2 · Lee's journal": [
          {q:"« Seasick » veut dire…", c:["avoir le mal de mer","aimer la mer","être malade de froid"], r:0, e:"seasick = qui a le mal de mer ; homesick = qui a le mal du pays."},
          {q:"« A floe », c'est…", c:["un drapeau","une plaque de banquise","un phoque"], r:1, e:"floe = une plaque de glace flottante."},
          {q:"« Another emperor penguin was secured today » est…", c:["à la voix active","à la voix passive","au futur"], r:1, e:"was + participe passé = passif au prétérit."},
          {q:"Quand l'Endurance a-t-il été pris dans la glace ?", c:["Janvier 1915","Août 1914","Août 1916"], r:0, e:"Le 18 janvier 1915, dans la mer de Weddell."},
          {q:"Qui a secouru les hommes restés sur Elephant Island ?", c:["Le navire Yelcho","Un avion","Les Norvégiens d'Amundsen"], r:0, e:"Le Yelcho les a secourus le 30 août 1916."}
        ],
        "Doc 3 · Hopes": [
          {q:"Comment est Shackleton selon Orde-Lees ?", c:["Toujours optimiste","Souvent en colère","Découragé"], r:0, e:"« He is so wonderfully hopeful all the time »."},
          {q:"Le contraire de « hopeful » est…", c:["helpful","desperate","happy"], r:1, e:"hopeful ≠ desperate (désespéré)."},
          {q:"« Buoyant spirits » veut dire…", c:["un moral à toute épreuve","des esprits flottants","une boisson forte"], r:0, e:"buoyant = qui flotte, qui ne coule pas → un moral qui ne flanche pas."},
          {q:"« Hoping to be rescued, they waited. » : « Hoping » est…", c:["un participe présent","un prétérit","un passif"], r:0, e:"V-ing en début de phrase = participe présent (« En espérant… »)."}
        ],
        "Doc 4 · Technology": [
          {q:"Combien de scans ont servi à reconstituer l'épave ?", c:["25","25 000","2 500 000"], r:1, e:"« 25,000 digital scans mapped by underwater robots »."},
          {q:"Quelle technologie permet d'appeler à l'aide depuis n'importe où ?", c:["Un drone","Un téléphone satellite ou une balise de détresse","Un télescope spatial"], r:1, e:"Satellite phones / emergency beacons."},
          {q:"Quelle technologie voit sous la glace ?", c:["Le GPS","Le radar à pénétration de glace","Le séquençage ADN"], r:1, e:"Ice-penetrating radar."},
          {q:"« The wreck was mapped by robots » : le sujet de l'action est…", c:["the wreck","robots","mapped"], r:1, e:"Au passif, celui qui fait l'action est introduit par by : les robots."}
        ]
      }
    },
    2: {
      titre: "🧹 The Salem Witch Trials",
      difficulte: 2,
      resume: { voc: "Le puritanisme, la justice et la sorcellerie à Salem en 1692, puis Salem aujourd'hui.", gram: "l'obligation et la pression sociale, le prétérit et le passif, le discours indirect, argumenter (cause, conséquence, avis) et le son schwa." },
      documents: [
        {titre:"Exploring the History of the Puritans in Salem", desc:"Texte · qui étaient les puritains, la fondation de Salem, la place des femmes.", etude:"puritains"},
        {titre:"Justice in Salem", desc:"Image · une lithographie de Joseph E. Baker (vers 1892) représentant un procès de sorcière.", etude:"justice"},
        {titre:"A chronology of events", desc:"Frise chronologique · de janvier 1692 à 1711.", etude:"chronologie"},
        {titre:"History and Haunting Walking Tour of Salem", desc:"Vidéo · Salem aujourd'hui, entre histoire et divertissement.", etude:"video"}
      ],
      introDocs: "Pour bien comprendre le sujet, étudie les documents dans cet ordre : 1. <strong>Puritanism in Salem</strong> (qui étaient les puritains) → 2. <strong>Justice in Salem</strong> (un procès de sorcière) → 3. <strong>la chronologie</strong> (comment tout s'est passé) → 4. <strong>la vidéo</strong> (Salem aujourd'hui).",
      vocab: {
        "⚖️ La justice": [["a trial","un procès"],["a court","un tribunal"],["a judge","un juge"],["the jury","le jury"],["a lawyer","un avocat"],["the defence","la défense"],["the prosecution","l'accusation"],["a witness","un témoin"],["evidence","des preuves"],["to accuse somebody of","accuser quelqu'un de"],["the accused","l'accusé(e)"],["guilty / innocent","coupable / innocent"],["to confess","avouer"],["to testify","témoigner"],["a sentence","une peine"],["to sentence to death","condamner à mort"],["to hang (hanged)","pendre"],["a court clerk","un greffier"],["Your Honour","Votre Honneur"]],
        "🧙 La sorcellerie": [["a witch","une sorcière"],["witchcraft","la sorcellerie"],["a witch hunt","une chasse aux sorcières"],["the Devil","le Diable"],["to cast a spell","jeter un sort"],["a curse","une malédiction"],["possessed","possédé(e)"],["a fit","une crise"],["spectral evidence","une « preuve » spectrale (vision, rêve)"],["evil","maléfique, le mal"],["hysteria","l'hystérie"]],
        "⛪ Puritanisme & société": [["the Puritans","les puritains"],["a colony","une colonie"],["a settler","un colon"],["strict","strict"],["a sin","un péché"],["to obey","obéir"],["to be forbidden to","être interdit de"],["to be expected to","être censé"],["to be supposed to","être censé"],["a reputation","une réputation"],["an outcast","un(e) exclu(e)"],["gossip","les ragots"],["misogyny","la misogynie"],["a scapegoat","un bouc émissaire"]],
        "🏛️ Salem aujourd'hui": [["a walking tour","une visite à pied"],["haunted","hanté"],["a museum","un musée"],["a memorial","un mémorial"],["entertainment","le divertissement"],["to make money out of","faire de l'argent avec"],["accurate","fidèle, exact"],["disrespectful","irrespectueux"]],
        "🔗 Cause & conséquence": [["because + phrase","parce que"],["because of + nom","à cause de"],["as / since","comme, puisque"],["so","donc"],["therefore","par conséquent"],["as a result","en conséquence"],["consequently","par conséquent"],["that's why","c'est pourquoi"]],
        "📜 Doc 1 · The Puritans in Salem": [["a settler","un colon"],["the wilderness","l'étendue sauvage"],["pious","pieux"],["worship","le culte"],["faith","la foi"],["a household","un foyer"],["to purify","purifier"],["a Protestant","un protestant"],["religious convictions","des convictions religieuses"],["to escape persecution","fuir la persécution"],["a settlement","une colonie, un village de colons"],["harsh","rude, rigoureux"],["rocky soil","un sol rocailleux"],["unfamiliar","inconnu"],["survival","la survie"],["challenging","difficile, éprouvant"],["to rely on","compter sur, dépendre de"],["trade","le commerce"],["rigid gender roles","des rôles très stricts selon le sexe"],["obedient","obéissant"],["dedicated to","dévoué à"],["to be excluded from","être exclu de"],["a governor","un gouverneur"]],
        "🖼️ Doc 2 · Justice in Salem": [["a lithograph","une lithographie"],["a courtroom","une salle d'audience"],["a crowd","une foule"],["fearful","effrayé"],["shouting","qui crie"],["collapsed","effondré"],["shackles","des chaînes, des fers"],["a light beam","un rayon de lumière"],["chaos","le chaos"],["a guard","un garde"],["a spear","une lance"],["to raise one's arms","lever les bras"],["to beg","supplier"],["a plea","une plaidoirie"],["fair / unfair","juste / injuste"],["in the foreground","au premier plan"],["in the background","à l'arrière-plan"]],
        "🕰️ Doc 3 · A chronology of events": [["violent fits","de violentes crises"],["to convulse","avoir des convulsions"],["to claim","affirmer, prétendre"],["an evil hand","une main maléfique"],["under pressure","sous la pression"],["a slave","un(e) esclave"],["a beggar","un mendiant, une mendiante"],["elderly","âgé"],["to attend church","aller à l'église"],["to be convicted","être condamné"],["to spread (spread)","se répandre"],["to target","prendre pour cible"],["outspoken","qui a son franc-parler"],["socially marginal","marginal, exclu"],["executed","exécuté"],["to die in prison","mourir en prison"],["to dissolve a court","dissoudre un tribunal"],["to clear someone's name","blanchir quelqu'un"],["compensation","un dédommagement"],["mass hysteria","l'hystérie collective"],["injustice","l'injustice"],["fear-driven","guidé par la peur"]],
        "🎥 Doc 4 · Salem today": [["a walking tour","une visite à pied"],["a tour guide","un guide"],["to book a tour","réserver une visite"],["a ticket","un billet"],["haunted","hanté"],["a ghost story","une histoire de fantômes"],["a legend","une légende"],["spooky","qui fait frissonner"],["a cemetery / a graveyard","un cimetière"],["a memorial","un mémorial"],["a souvenir shop","une boutique de souvenirs"],["a tourist attraction","une attraction touristique"],["entertainment","le divertissement"],["to make money out of","faire de l'argent avec"],["accurate","fidèle, exact"],["disrespectful","irrespectueux"],["to raise awareness","sensibiliser"],["on the one hand… on the other hand","d'un côté… de l'autre"]]
      },
      exercices: [
        {c:"Obligation & pression sociale", p:"In Puritan society, women ___ obey their husbands.", a:"obligation, au passé", r:["had to","were expected to","were supposed to"], e:"Obligation au passé → had to (must n'a pas de prétérit)."},
        {c:"Obligation & pression sociale", p:"Children ___ allowed to play on Sundays.", a:"be, négatif, au prétérit", r:["were not","weren't"], e:"Interdiction → be not allowed to."},
        {c:"Prétérit & passif", p:"In 1692, two young girls ___ strange fits.", a:"have", r:["had"], e:"have → had (prétérit irrégulier)."},
        {c:"Prétérit & passif", p:"Bridget Bishop ___ in June 1692.", a:"hang, voix passive", r:["was hanged"], e:"Pour une exécution, hang est régulier : hanged."},
        {c:"Discours indirect", p:"\"I am innocent,\" she said. → She said that she ___ innocent.", a:"discours indirect", r:["was"], e:"Au discours indirect, on recule d'un temps : am → was."},
        {c:"Discours indirect", p:"\"Confess!\" the judge told her. → The judge told her ___ confess.", a:"discours indirect (ordre)", r:["to"], e:"Ordre rapporté → tell somebody to + base verbale."},
        {c:"Discours indirect", p:"\"Do you see the Devil?\" he asked. → He asked her ___ she saw the Devil.", a:"discours indirect (question)", r:["if","whether"], e:"Question fermée rapportée → if / whether."},
        {c:"Argumenter (cause, conséquence, avis)", p:"There was no real evidence. ___, many innocent people died.", a:"conséquence", r:["therefore","as a result","consequently"], e:"Conséquence → therefore, as a result, consequently."},
        {c:"Argumenter (cause, conséquence, avis)", p:"She was accused ___ she lived alone.", a:"cause", r:["because","as","since"], e:"Cause suivie d'une phrase → because (ou as, since)."},
        {c:"Obligation & pression sociale", p:"Puritans ___ to go to church every Sunday.", a:"require, passif", r:["were required"], e:"be required to = être tenu de (obligation officielle)."},
        {c:"Obligation & pression sociale", p:"Women ___ to be pious, obedient and dedicated to their families.", a:"expect, passif", r:["were expected"], e:"be expected to = être censé (pression sociale)."},
        {c:"Obligation & pression sociale", p:"Settlers ___ rely on trade and fishing to survive.", a:"obligation, au passé", r:["had to"], e:"Obligation au passé : had to."},
        {c:"Obligation & pression sociale", p:"Dancing on Sundays ___ forbidden.", a:"be, au prétérit", r:["was"], e:"be forbidden : être interdit (sujet singulier → was)."},
        {c:"Prétérit & passif", p:"Under pressure, the girls ___ three women of witchcraft.", a:"accuse", r:["accused"], e:"Prétérit régulier : -ed."},
        {c:"Prétérit & passif", p:"Fear ___ quickly in Salem.", a:"spread", r:["spread"], e:"spread est irrégulier et ne change pas : spread → spread."},
        {c:"Prétérit & passif", p:"Twenty people ___ in 1692.", a:"execute, passif", r:["were executed"], e:"Passif au prétérit : were + participe passé."},
        {c:"Prétérit & passif", p:"Tituba ___ by the girls.", a:"accuse, passif", r:["was accused"], e:"Passif au prétérit : was + participe passé + by."},
        {c:"Prétérit & passif", p:"The special court ___ in October 1692.", a:"dissolve, passif", r:["was dissolved"], e:"Passif au prétérit."},
        {c:"Discours indirect", p:"\"I am a simple woman,\" she said. → She said she ___ a simple woman.", a:"discours indirect", r:["was"], e:"am → was."},
        {c:"Discours indirect", p:"\"I saw her spirit,\" the girl said. → The girl said she ___ her spirit.", a:"discours indirect", r:["had seen"], e:"Prétérit → past perfect : had seen."},
        {c:"Discours indirect", p:"\"Tell the truth!\" the judge said. → The judge told her ___ the truth.", a:"discours indirect (ordre)", r:["to tell"], e:"Ordre → tell somebody to + base verbale."},
        {c:"Discours indirect", p:"\"Will you confess?\" he asked. → He asked her if she ___ confess.", a:"discours indirect (question)", r:["would"], e:"will → would."},
        {c:"Argumenter (cause, conséquence, avis)", p:"Many people were hanged ___ spectral evidence.", a:"cause + nom", r:["because of"], e:"because of + nom."},
        {c:"Argumenter (cause, conséquence, avis)", p:"The governor's wife was accused. ___, he dissolved the court.", a:"conséquence", r:["as a result","therefore","consequently"], e:"Conséquence en début de phrase, suivie d'une virgule."},
        {c:"Argumenter (cause, conséquence, avis)", p:"___ my opinion, the trials were unfair.", a:"à mon avis", r:["in"], e:"In my opinion = à mon avis."}
      ],
      quiz: {
        "Obligation & interdiction": [
          {q:"Puritans ___ go to church every Sunday.", c:["had to","must to","didn't have"], r:0, e:"Obligation au passé → had to."},
          {q:"Women ___ to speak in church.", c:["weren't allowed","didn't allowed","mustn't"], r:0, e:"Interdiction au passé → weren't allowed to."},
          {q:"You ___ dance: it was considered a sin!", c:["couldn't","didn't have to","needn't"], r:0, e:"Impossibilité / interdiction au passé → couldn't."},
          {q:"Society made women ___ silent.", c:["to stay","stay","staying"], r:1, e:"make somebody do something (sans to) = forcer quelqu'un à faire."}
        ],
        "Discours indirect": [
          {q:"\"I saw her with the Devil.\" → He said he ___ her with the Devil.", c:["saw","had seen","has seen"], r:1, e:"Prétérit → past perfect : had seen."},
          {q:"\"I will confess.\" → She said she ___ confess.", c:["will","would","wills"], r:1, e:"will → would."},
          {q:"Quelle phrase est correcte ?", c:["She said me that…","She told me that…","She told that…"], r:1, e:"tell + personne ; say sans personne (ou say to somebody)."},
          {q:"\"Where were you?\" → The judge asked her where ___.", c:["were you","she had been","had she been"], r:1, e:"Pas d'inversion au discours indirect + recul du temps."}
        ],
        "Cause & conséquence": [
          {q:"She was accused ___ her strange behaviour.", c:["because","because of","so"], r:1, e:"because of + nom."},
          {q:"The girls had fits; ___ people believed in witchcraft.", c:["therefore","because","as"], r:0, e:"Conséquence → therefore."},
          {q:"___ there was no evidence, the trials were unfair.", c:["So","As","Therefore"], r:1, e:"As + phrase = comme, puisque (cause)."},
          {q:"Many were hanged. ___, Salem is famous today.", c:["Because of","As a result","Since"], r:1, e:"Conséquence en début de phrase → As a result,"}
        ],
        "Les procès de Salem": [
          {q:"En quelle année ont eu lieu les procès de Salem ?", c:["1492","1692","1892"], r:1, e:"De 1692 à 1693, dans la colonie du Massachusetts."},
          {q:"Combien de personnes ont été exécutées ?", c:["2","20","200"], r:1, e:"19 personnes pendues et un homme écrasé sous des pierres ; plus de 200 personnes ont été accusées."},
          {q:"Qu'est-ce que la « spectral evidence » ?", c:["Une preuve scientifique","Un témoignage basé sur des visions ou des rêves","Un aveu écrit"], r:1, e:"Les témoins affirmaient voir l'esprit de l'accusé les attaquer : aucune preuve réelle."},
          {q:"Les puritains étaient…", c:["des protestants très stricts","des sorciers","des marins anglais"], r:0, e:"Des protestants venus d'Angleterre, qui vivaient selon des règles religieuses très strictes."}
        ],
        "Doc 1 · The Puritans": [
          {q:"Les puritains voulaient…", c:["purifier l'Église d'Angleterre","devenir catholiques","quitter toute religion"], r:0, e:"« who wanted to “purify” the Church of England »."},
          {q:"La colonie de la baie du Massachusetts a été fondée en…", c:["1492","1629","1692"], r:1, e:"En 1629 ; Salem est l'un des premiers villages."},
          {q:"« Shalom », d'où vient le nom Salem, veut dire…", c:["paix","foi","terre"], r:0, e:"shalom = peace (la paix), en hébreu."},
          {q:"« The wilderness », c'est…", c:["la nature sauvage","la sorcellerie","l'hiver"], r:0, e:"wilderness = étendue sauvage, nature non habitée."},
          {q:"Women were expected to be…", c:["leaders and judges","pious, obedient and dedicated to their families","rich and powerful"], r:1, e:"« Women were expected to be pious, obedient, and dedicated to their families. »"},
          {q:"« Pious » veut dire…", c:["pieux","paresseux","peureux"], r:0, e:"pious = pieux, très religieux."}
        ],
        "Doc 2 · Justice in Salem": [
          {q:"Le document 2 est…", c:["une photographie","une lithographie","une peinture murale"], r:1, e:"Une lithographie de Joseph E. Baker, vers 1892."},
          {q:"« A courtroom », c'est…", c:["une cour de récréation","une salle d'audience","une prison"], r:1, e:"courtroom = salle où se déroule le procès."},
          {q:"« Shackles », ce sont…", c:["des chaînes, des fers","des chaussures","des bougies"], r:0, e:"Des entraves en métal."},
          {q:"Comment dit-on « au premier plan » ?", c:["in the background","in the foreground","in the middle"], r:1, e:"foreground = premier plan, background = arrière-plan."},
          {q:"Quelle phrase exprime une opinion ?", c:["The woman raises her arms.","I believe that the trial is unfair.","There is a crowd."], r:1, e:"I believe that… = je crois que…"},
          {q:"Dans « accused », la syllabe prononcée /ə/ (schwa) est…", c:["ac-","-cused","aucune"], r:0, e:"/əˈkjuːzd/ : la première syllabe, non accentuée, est un schwa."}
        ],
        "Doc 3 · Chronologie": [
          {q:"Qui sont Betty Parris et Abigail Williams ?", c:["Deux juges","Deux cousines qui ont eu des crises","Deux sorcières pendues"], r:1, e:"Leurs crises, en janvier 1692, déclenchent l'affaire."},
          {q:"Qui a parlé d'une « evil hand » ?", c:["Le gouverneur","Un médecin du village","Tituba"], r:1, e:"« A local doctor suggested they were under an “evil hand.” »"},
          {q:"Les trois premières accusées sont…", c:["Tituba, Sarah Good et Sarah Osborne","Betty, Abigail et Anne","Les femmes du gouverneur"], r:0, e:"Une esclave, une mendiante et une femme âgée : des femmes marginales."},
          {q:"Pourquoi le gouverneur Phips a-t-il dissous le tribunal ?", c:["Sa femme a été accusée","Il n'avait plus d'argent","La guerre a commencé"], r:0, e:"« As the governor William Phips' wife was accused, he dissolved the special court »."},
          {q:"Qu'a fait le gouvernement en 1711 ?", c:["Il a rouvert les procès","Il a réhabilité de nombreuses victimes et dédommagé les familles","Il a brûlé Salem"], r:1, e:"« officially cleared many names and offered compensation to families »."},
          {q:"« Mass hysteria » veut dire…", c:["une grande messe","l'hystérie collective","une histoire de masse"], r:1, e:"mass hysteria = hystérie collective."}
        ],
        "Prétérit & passif": [
          {q:"Fear ___ quickly.", c:["spreaded","spread","spreads"], r:1, e:"spread → spread → spread."},
          {q:"Twenty people ___ executed.", c:["was","were","are"], r:1, e:"Sujet pluriel au prétérit → were."},
          {q:"The girls ___ violent fits.", c:["haved","had","has"], r:1, e:"have → had."},
          {q:"Sarah Good ___ of witchcraft.", c:["accused","was accused","is accuse"], r:1, e:"Passif au prétérit : was + participe passé."},
          {q:"Spectral evidence ___ no longer accepted after October 1692.", c:["was","were","did"], r:0, e:"Sujet singulier → was."},
          {q:"Many innocent people ___ in prison.", c:["died","dead","dyed"], r:0, e:"die → died (mourir)."}
        ]
      }
    },
    3: {
      titre: "🎄 Christmas: lost in consumerism?",
      difficulte: 1,
      resume: { voc: "Noël, le Grinch, le Boxing Day et la surconsommation pendant les fêtes.", gram: "le present perfect (et le prétérit), les noms en -ness, la règle du lion et écrire un poème engagé." },
      documents: [
        {titre:"The Grinch: the opening of the film", desc:"Vidéo · le début du film : qui est le Grinch, et pourquoi déteste-t-il Noël ?", etude:"grinch"},
        {titre:"What is Boxing Day?", desc:"Article de presse · les origines du 26 décembre et sa transformation en journée de soldes.", etude:"boxingday"},
        {titre:"Season's greedies", desc:"Dessin de presse · « Happy Holidays » ou « Happy Make-Your-Kids-Into-Greedy-Little-Materialistic-Consumption-Addicts Day » ?", etude:"cartoon"},
        {titre:"How the Grinch Stole Christmas", desc:"Poème · un extrait du conte de Dr. Seuss : et si Noël ne venait pas d'un magasin ?", etude:"poeme"}
      ],
      introDocs: "Problématique : <strong>Christmas: lost in consumerism?</strong> Étudie les documents dans l'ordre : 1. <strong>le Grinch</strong> (la vidéo) → 2. <strong>Boxing Day</strong> (l'article) → 3. <strong>le dessin de presse</strong> → 4. <strong>le poème</strong>. Tâche finale : écrire un poème qui dénonce la surconsommation à Noël.",
      vocab: {
        "🎄 Christmas": [["Christmas Eve","la veille de Noël (24 décembre)"],["Christmas Day","le jour de Noël"],["Boxing Day","le lendemain de Noël (26 décembre)"],["Santa Claus / Father Christmas","le Père Noël"],["a sleigh","un traîneau"],["a reindeer","un renne"],["a Christmas tree","un sapin de Noël"],["an ornament","une décoration, une boule"],["tinsel","les guirlandes"],["a stocking","une chaussette de Noël"],["the fireplace","la cheminée"],["a present / a gift","un cadeau"],["to wrap","emballer"],["wrapping paper","le papier cadeau"],["a ribbon","un ruban"],["a tag","une étiquette"],["gingerbread","le pain d'épices"],["mistletoe","le gui"],["to celebrate","fêter, célébrer"],["Merry Christmas! / Happy Holidays!","Joyeux Noël ! / Bonnes fêtes !"]],
        "🛍️ Consumerism": [["consumerism","la société de consommation"],["a consumer","un consommateur"],["to consume","consommer"],["consumption","la consommation"],["overconsumption","la surconsommation"],["to shop / shopping","faire les courses / le shopping"],["a shop / a store","un magasin"],["a retailer","un commerçant, un distributeur"],["a discount","une réduction"],["the sales","les soldes"],["to spend money","dépenser de l'argent"],["to waste","gaspiller"],["greedy","avide, cupide"],["materialistic","matérialiste"],["an addict","un accro, un drogué"],["a bargain","une bonne affaire"],["charity","la charité, une association caritative"],["generosity","la générosité"],["values","les valeurs"]],
        "📝 Poetry": [["a poem","un poème"],["a poet","un poète"],["a line","un vers"],["a stanza","une strophe"],["a rhyme / to rhyme","une rime / rimer"],["a repetition","une répétition"],["an alliteration","une allitération"],["an anaphora","une anaphore"],["the rhythm","le rythme"],["the message","le message"],["to denounce","dénoncer"],["committed","engagé"]],
        "🎬 Doc 1 · The Grinch": [["the Grinch","le Grinch"],["Whoville / the Whos","Chouville / les Chous"],["a cave","une grotte"],["a mountain top","le sommet d'une montagne"],["grumpy","grincheux"],["mean","méchant"],["lonely","seul, solitaire"],["to hate","détester"],["to steal (stole, stolen)","voler (dérober)"],["jolly","joyeux, jovial"],["noisy","bruyant"],["to decorate","décorer"],["a crowd","une foule"],["a heart","un cœur"],["a feeling","un sentiment"]],
        "📰 Doc 2 · Boxing Day": [["the origin","l'origine"],["the affluent","les gens aisés"],["the less fortunate / the needy","les plus démunis"],["surplus items","les objets en trop"],["a servant","un domestique"],["toil","le dur labeur"],["treats","des friandises, des gâteries"],["maritime","maritime"],["to evolve / evolution","évoluer / l'évolution"],["to morph into","se transformer en"],["a spectacle","un spectacle"],["a retailer","un commerçant"],["to entice","attirer, séduire"],["substantial","important, considérable"],["to stir debates","susciter des débats"],["to overshadow","éclipser, faire de l'ombre à"],["benevolence","la bienveillance"],["to shift / a shift","changer, se déplacer ; un changement"],["altruistic","altruiste"],["a legacy","un héritage"]],
        "🖼️ Doc 3 · The cartoon": [["a cartoon","un dessin de presse"],["a cartoonist","un dessinateur"],["a banner","une banderole"],["a ladder","une échelle"],["a lamppost","un lampadaire"],["a speech bubble","une bulle"],["political correctness","le politiquement correct"],["to be sick of","en avoir assez de"],["greedy","avide"],["materialistic","matérialiste"],["consumption","la consommation"],["an addict","un accro"],["ironic","ironique"],["to make fun of","se moquer de"],["religious","religieux"],["greediness","l'avidité"]],
        "📜 Doc 4 · The Grinch poem": [["to sneak (snuck)","se faufiler"],["wrapping","l'emballage"],["trappings","les ornements, les décorations"],["to dump","jeter, se débarrasser de"],["to stare","fixer du regard"],["to shake (shook)","trembler"],["a shocking surprise","une surprise choquante"],["the tall and the small","les grands et les petits"],["without","sans"],["somehow","d'une manière ou d'une autre"],["ice-cold","glacé"],["to puzzle","se creuser la tête"],["sore","douloureux"],["a package","un paquet"],["a store","un magasin"],["to grow (grew)","grandir"],["three sizes","trois tailles"]]
      },
      exercices: [
        {c:"Present perfect ou prétérit", p:"Yesterday afternoon, the Johnson family ___ the Christmas tree with lights and ornaments.", a:"decorate", r:["decorated"], e:"yesterday → prétérit."},
        {c:"Present perfect ou prétérit", p:"Last year, they ___ a new star for the top of the tree.", a:"buy", r:["bought"], e:"last year → prétérit. buy → bought (irrégulier)."},
        {c:"Present perfect ou prétérit", p:"Mrs. Johnson ___ gingerbread cookies, and the smell is spreading through the house.", a:"just / bake", r:["has just baked"], e:"just → present perfect : has just + participe passé."},
        {c:"Present perfect ou prétérit", p:"Last week, the children ___ their letters to Santa and left them on the table.", a:"write", r:["wrote"], e:"last week → prétérit. write → wrote."},
        {c:"Present perfect ou prétérit", p:"Mr. Johnson ___ the fireplace to make the room cosy.", a:"just / light", r:["has just lit"], e:"just → present perfect. light → lit → lit."},
        {c:"Present perfect ou prétérit", p:"The family ___ stockings by the fireplace every Christmas Eve for ten years.", a:"hang", r:["has hung"], e:"for ten years (et ça continue) → present perfect. hang → hung."},
        {c:"Present perfect ou prétérit", p:"They ___ a glass of milk and some cookies for Santa.", a:"already / prepare", r:["have already prepared"], e:"already → present perfect."},
        {c:"Present perfect ou prétérit", p:"Two hours ago, the children ___ to their rooms.", a:"go", r:["went"], e:"ago → prétérit. go → went."},
        {c:"Present perfect ou prétérit", p:"Mrs. Johnson ___ the last presents yesterday evening.", a:"wrap", r:["wrapped"], e:"yesterday evening → prétérit (attention au doublement du p)."},
        {c:"Present perfect ou prétérit", p:"Santa's sleigh ___ in the neighbourhood yet.", a:"not / arrive", r:["hasn't arrived","has not arrived"], e:"yet → present perfect à la forme négative."},
        {c:"Present perfect ou prétérit", p:"At six o'clock, the family ___ to open their presents.", a:"wake up", r:["woke up"], e:"at six o'clock → prétérit. wake → woke."},
        {c:"Present perfect ou prétérit", p:"Five minutes ago, the children ___ chocolate in their stockings.", a:"find", r:["found"], e:"ago → prétérit. find → found."},
        {c:"Present perfect ou prétérit", p:"He ___ hot chocolate every Christmas since 2010.", a:"make", r:["has made"], e:"since 2010 (jusqu'à aujourd'hui) → present perfect."},
        {c:"Present perfect ou prétérit", p:"Last night, it ___, and now the garden is covered in white.", a:"snow", r:["snowed"], e:"last night → prétérit."},
        {c:"Present perfect ou prétérit", p:"This is the best Christmas ever! They ___ such a magical Christmas before.", a:"never / spend", r:["have never spent"], e:"never … before → present perfect. spend → spent."},
        {c:"Les noms en -ness", p:"ill → ___", a:"nom en -ness", r:["illness"], e:"illness = la maladie."},
        {c:"Les noms en -ness", p:"deaf → ___", a:"nom en -ness", r:["deafness"], e:"deafness = la surdité."},
        {c:"Les noms en -ness", p:"blind → ___", a:"nom en -ness", r:["blindness"], e:"blindness = la cécité."},
        {c:"Les noms en -ness", p:"happy → ___", a:"nom en -ness", r:["happiness"], e:"Le y devient i : happiness = le bonheur."},
        {c:"Les noms en -ness", p:"forgive → ___", a:"nom en -ness", r:["forgiveness"], e:"forgiveness = le pardon (on part ici d'un verbe)."},
        {c:"Les noms en -ness", p:"mad → ___", a:"nom en -ness", r:["madness"], e:"madness = la folie."},
        {c:"Les noms en -ness", p:"greedy → ___", a:"nom en -ness", r:["greediness"], e:"y → i : greediness = l'avidité."},
        {c:"Les noms en -ness", p:"kind → ___", a:"nom en -ness", r:["kindness"], e:"kindness = la gentillesse."},
        {c:"Les noms en -ness", p:"correct → ___", a:"nom en -ness", r:["correctness"], e:"political correctness = le politiquement correct (comme dans le dessin !)."},
        {c:"Les noms en -ness", p:"lonely → ___", a:"nom en -ness", r:["loneliness"], e:"y → i : loneliness = la solitude (comme le Grinch)."},
        {c:"Les noms en -ness", p:"selfish → ___", a:"nom en -ness", r:["selfishness"], e:"selfishness = l'égoïsme."},
        {c:"Les noms en -ness", p:"The Grinch's ___ disappeared when his heart grew.", a:"mean → nom", r:["meanness"], e:"mean (méchant) → meanness (la méchanceté) : on garde les deux n !"},
      ],
      quiz: {
        "Present perfect": [
          {q:"Mrs. Johnson ___ baked cookies. The kitchen smells good!", c:["has just","just has","did just"], r:0, e:"has just + participe passé : une action qui vient de se terminer."},
          {q:"Yesterday, we ___ the tree.", c:["have decorated","decorated","has decorated"], r:1, e:"yesterday = moment passé précis → prétérit."},
          {q:"Santa ___ arrived yet.", c:["didn't","hasn't","haven't"], r:1, e:"yet → present perfect ; Santa → has."},
          {q:"Boxing Day ___ a big shopping day.", c:["has become","has became","becomes ago"], r:0, e:"become → became → become : has become."},
          {q:"Which word goes with the present perfect?", c:["ago","last year","already"], r:2, e:"already, just, yet, never, ever, since, for → present perfect."},
          {q:"I ___ seen such a magical Christmas!", c:["have never","never have","did never"], r:0, e:"have + never + participe passé."}
        ],
        "Les noms en -ness": [
          {q:"happy → ?", c:["happyness","happiness","happness"], r:1, e:"Le y devient i devant -ness."},
          {q:"What does “kindness” mean?", c:["la gentillesse","la tristesse","la colère"], r:0, e:"kind = gentil → kindness = la gentillesse."},
          {q:"greedy → ?", c:["greedness","greediness","greedyness"], r:1, e:"y → i : greediness."},
          {q:"What does the suffix -ness do?", c:["It turns an adjective into a noun","It turns a noun into a verb","It makes a plural"], r:0, e:"adjectif + ness = nom : sad → sadness."},
          {q:"“Political ___” (le politiquement correct)", c:["correction","correctness","correctity"], r:1, e:"correct → correctness."}
        ],
        "Doc 2 · Boxing Day": [
          {q:"Where does Boxing Day come from?", c:["Victorian England","the USA","Australia"], r:0, e:"« Boxing Day, hailing from Victorian England »."},
          {q:"Why is it called “Boxing” Day?", c:["Because of the sport","Because rich people gave boxes to the poor and to servants","Because people throw away their boxes"], r:1, e:"« the affluent boxed surplus items for the less fortunate »."},
          {q:"What has Boxing Day become?", c:["a religious day","a big shopping day","a sports day only"], r:1, e:"« it has become a significant shopping day »."},
          {q:"What is the debate about?", c:["Consumerism overshadowing the holiday's history","The price of boxes","The weather"], r:0, e:"« concerns about consumerism overshadowing the holiday's historical significance »."}
        ],
        "Doc 4 · The Grinch poem": [
          {q:"What did the Grinch steal?", c:["the Whos' presents, food and decorations","the Whos' houses","Santa's sleigh"], r:0, e:"« He stole all their presents… all their food, all their tinsel and trappings »."},
          {q:"What surprised the Grinch?", c:["The Whos were crying","The Whos were singing without presents","The Whos had called the police"], r:1, e:"« Every Who… Was singing! Without any presents at all! »"},
          {q:"What did the Grinch understand?", c:["Christmas doesn't come from a store","Christmas is only about gifts","He needed a bigger sleigh"], r:0, e:"« Maybe Christmas… doesn't come from a store. »"},
          {q:"What happened to the Grinch's heart?", c:["It broke","It grew three sizes","It stopped"], r:1, e:"« the Grinch's small heart Grew three sizes that day! »"}
        ]
      }
    }
  },
  c1: {
    1: {
      titre: "Thème 1",
      difficulte: 1,
      resume: { voc: "Connecteurs logiques, adjectifs nuancés et vocabulaire du débat de société.", gram: "les conditionnels, le regret et le souhait (I wish, if only), le subjonctif et le futur antérieur." },
      documents: [],
      vocab: {
        "🧩 Connecteurs logiques": [["however","cependant"],["nevertheless","néanmoins"],["whereas","alors que"],["furthermore","de plus"],["consequently","par conséquent"],["although","bien que"],["thus","ainsi"],["in spite of","malgré"],["provided that","à condition que"],["notwithstanding","nonobstant"]],
        "✨ Adjectifs nuancés": [["reluctant","réticent"],["thorough","minutieux"],["outspoken","franc, direct"],["ruthless","impitoyable"],["shrewd","astucieux, perspicace"],["daunting","intimidant"],["compelling","convaincant"],["unwieldy","encombrant, peu maniable"],["mundane","banal"],["far-fetched","tiré par les cheveux"]],
        "⚖️ Société & débat": [["to tackle an issue","s'attaquer à un problème"],["a breakthrough","une avancée majeure"],["a loophole","une faille juridique"],["to undermine","saper, affaiblir"],["a stakeholder","une partie prenante"],["to outweigh","l'emporter sur"],["bias","parti pris, biais"],["to foster","favoriser"],["a trade-off","un compromis"],["unprecedented","sans précédent"]]
      },
      exercices: [
        {c:"Conditionnels", p:"If I had studied harder, I ___ the exam.", a:"pass", r:["would have passed","'d have passed"], e:"3e conditionnel : if + past perfect, would have + participe passé."},
        {c:"Regret & souhait", p:"I wish I ___ more time to finish this project.", a:"have", r:["had"], e:"wish + prétérit pour un regret sur le présent."},
        {c:"Subjonctif", p:"She suggested that he ___ a doctor.", a:"see", r:["see","should see"], e:"Subjonctif après suggest that : base verbale (ou should + base)."},
        {c:"Futur antérieur", p:"By next year, they ___ the new hospital.", a:"build", r:["will have built","'ll have built"], e:"Futur antérieur : will have + participe passé."},
        {c:"Subjonctif", p:"It's high time we ___ action on climate change.", a:"take", r:["took"], e:"It's (high) time + prétérit."}
      ],
      quiz: {
        "Conditionnels avancés": [
          {q:"If I had taken the job, I ___ in London now.", c:["would live","would be living","would have lived"], r:1, e:"Conditionnel mixte : passé → conséquence présente."},
          {q:"If she were more organised, she ___ the deadline last week.", c:["wouldn't miss","wouldn't have missed","won't miss"], r:1, e:"Mixte : caractère présent → conséquence passée."},
          {q:"___ for your help, I would have failed.", c:["If it wasn't","Had it not been","Unless"], r:1, e:"Had it not been for = sans (registre soutenu)."},
          {q:"I'd rather you ___ smoke here.", c:["don't","didn't","won't"], r:1, e:"I'd rather + sujet + prétérit."}
        ],
        "Connecteurs": [
          {q:"___ the rain, the match went ahead.", c:["Although","Despite","However"], r:1, e:"Despite + nom. Although + proposition."},
          {q:"He is rich; ___, he is unhappy.", c:["nevertheless","whereas","because"], r:0, e:"nevertheless = néanmoins."},
          {q:"You can go out ___ you finish your work first.", c:["unless","provided that","whereas"], r:1, e:"provided that = à condition que."},
          {q:"I like tea, ___ my sister prefers coffee.", c:["whereas","therefore","moreover"], r:0, e:"whereas = alors que (opposition)."}
        ]
      }
    },
    2: {
      titre: "Thème 2",
      difficulte: 2,
      resume: { voc: "Expressions idiomatiques et faux amis.", gram: "l'inversion après les adverbes négatifs (never, hardly, not only…)." },
      documents: [],
      vocab: {
        "🗣️ Expressions idiomatiques": [["a piece of cake","du gâteau, très facile"],["to break the ice","briser la glace"],["to hit the nail on the head","mettre le doigt dessus"],["once in a blue moon","tous les trente-six du mois"],["to cost an arm and a leg","coûter les yeux de la tête"],["to beat around the bush","tourner autour du pot"],["to be on the same page","être sur la même longueur d'onde"],["to let the cat out of the bag","vendre la mèche"],["under the weather","patraque"],["the last straw","la goutte d'eau qui fait déborder le vase"]],
        "🎭 Faux amis": [["actually","en fait (≠ actuellement)"],["eventually","finalement (≠ éventuellement)"],["sensible","raisonnable (≠ sensible)"],["to pretend","faire semblant (≠ prétendre)"],["a library","une bibliothèque (≠ librairie)"],["to attend","assister à (≠ attendre)"],["deception","tromperie (≠ déception)"],["a lecture","un cours magistral (≠ lecture)"],["to resume","reprendre (≠ résumer)"],["genial","cordial, aimable (≠ génial)"]]
      },
      exercices: [
        {c:"Inversion", p:"Never ___ I seen such a beautiful sunset.", a:"have", r:["have"], e:"Inversion après une négation en tête de phrase : Never have I…"},
        {c:"Inversion", p:"Hardly ___ we arrived when it started to rain.", a:"have", r:["had"], e:"Hardly had + sujet + participe passé… when…"},
        {c:"Inversion", p:"Had I known, I ___ you.", a:"tell", r:["would have told","'d have told"], e:"Inversion = 3e conditionnel sans if : Had I known…"}
      ],
      quiz: {
        "Inversions": [
          {q:"Not only ___ late, but he also forgot the documents.", c:["he was","was he","he is"], r:1, e:"Not only + inversion : was he."},
          {q:"Rarely ___ such talent.", c:["we see","do we see","we do see"], r:1, e:"Rarely + auxiliaire + sujet."},
          {q:"___ you need help, call me.", c:["Should","Would","Could"], r:0, e:"Should you need = If you need (registre soutenu)."},
          {q:"Under no circumstances ___ leave the room.", c:["you should","should you","you must"], r:1, e:"Under no circumstances + inversion."},
          {q:"Little ___ that she was being watched.", c:["she knew","did she know","knew she"], r:1, e:"Little did she know… : inversion avec did."}
        ],
        "Idiomes": [
          {q:"« It costs an arm and a leg » signifie que c'est…", c:["dangereux","très cher","douloureux"], r:1, e:"cost an arm and a leg = coûter les yeux de la tête."},
          {q:"« Once in a blue moon » signifie…", c:["la nuit","très rarement","par hasard"], r:1, e:"= tous les trente-six du mois."},
          {q:"Stop beating around the ___ and tell me!", c:["tree","bush","garden"], r:1, e:"beat around the bush = tourner autour du pot."},
          {q:"« Actually » se traduit par…", c:["actuellement","en fait","activement"], r:1, e:"Faux ami : actually = en fait. Actuellement = currently."},
          {q:"« Eventually » se traduit par…", c:["éventuellement","finalement","évidemment"], r:1, e:"Faux ami : eventually = finalement."}
        ]
      }
    }
  }
};
