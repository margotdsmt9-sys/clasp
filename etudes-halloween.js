// ===== Thème A1-A2 n°1 : This is Halloween (séquence 5e de Miss D) =====
// Documents dans l'ordre du plan de séquence : créatures → a world of fear → origines → Halloween today → monstres.
ETUDES["a1-1"] = {

  // ---------- Séance 1 : Halloween? ----------
  creatures: {
    titre: "Halloween creatures",
    icone: "👻",
    intro: "Six images pour entrer dans le thème. Qui sont ces créatures ? Comment sont-elles ? Que savent-elles faire ? 🐈‍⬛ Fun fact #1 : Black cats are Halloween stars! In the Middle Ages, people believed black cats had magical powers or were witches in disguise.",
    vocab: "👻 Doc 1 · Creatures",
    doc: { type:"galerie", images:[
      {src:"documents/halloween/witch.jpg", alt:"Une sorcière sur un balai", legende:"1"},
      {src:"documents/halloween/ghost.jpg", alt:"Un fantôme blanc", legende:"2"},
      {src:"documents/halloween/pumpkin.jpg", alt:"Une citrouille sculptée", legende:"3"},
      {src:"documents/halloween/haunted-house.jpg", alt:"Une maison hantée avec des chauves-souris", legende:"4"},
      {src:"documents/halloween/vampire.jpg", alt:"Un vampire avec une cape", legende:"5"},
      {src:"documents/halloween/zombie.jpg", alt:"Un zombie vert", legende:"6"} ],
      legende:"Look at the images! Clique sur une image pour l'agrandir." },
    etapes: [
      { titre:"Before looking", icone:"🔮", activites: [
        { type:"questions", titre:"1. Topic of the chapter?", consigne:"Before you look at the pictures: what does the word « Halloween » make you think of? Write all the words you know (a mind map).", consigneFr:"Avant de regarder les images : à quoi te fait penser le mot « Halloween » ? Écris tous les mots que tu connais (une carte mentale).", items:[
          {q:"Halloween makes me think of…", r:"Proposition : a pumpkin, a witch, a ghost, a vampire, a skeleton, candy, a costume, trick or treat, the night, the 31st of October, scary, black and orange…"} ]}
      ]},
      { titre:"Look and describe", icone:"🔍", activites: [
        { type:"relie", titre:"1. Who's who?", consigne:"Match each picture (in order, from 1 to 6) with its name.", consigneFr:"Relie chaque image (dans l'ordre, de 1 à 6) à son nom.", paires:[
          ["Image 1","a witch"],["Image 2","a ghost"],["Image 3","a pumpkin (a jack-o'-lantern)"],["Image 4","a haunted house"],["Image 5","a vampire"],["Image 6","a zombie"] ]},
        { type:"classe", titre:"2. Find words to describe them", consigne:"Sort each adjective: is it about colour, shape or size?", consigneFr:"Range chaque adjectif : parle-t-il de la couleur, de la forme ou de la taille ?", categories:["Colour","Shape","Size"], items:[
          ["orange",0],["green",0],["purple",0],["white",0],["black",0],["red",0],
          ["round",1],["pointy",1],["square",1],["long",1],
          ["big",2],["small",2],["tall",2],["tiny",2],["huge",2] ]},
        { type:"qcm", titre:"3. Make a sentence!", consigne:"Choose the right description.", consigneFr:"Choisis la bonne description.", items:[
          {q:"Image 1", c:["The witch has got a long pointy nose and a purple hat.","The witch has got a round orange face.","The witch is small and white."], r:0, e:"a long pointy nose, a pointy purple hat."},
          {q:"Image 3", c:["The pumpkin is green and square.","The pumpkin is big, round and orange.","The pumpkin is tall and thin."], r:1, e:"big, round and orange."},
          {q:"Image 5", c:["The vampire has got a black and red cape.","The vampire has got green skin.","The vampire has got a broom."], r:0, e:"a black and red cape, sharp teeth (fangs)."},
          {q:"Image 6", c:["The zombie is pink and beautiful.","The zombie has got green skin and big eyes.","The zombie has got a pointy hat."], r:1, e:"green skin, big eyes, old clothes."} ]}
      ]},
      { titre:"Grammar: can / be able to", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-can"] },
        { type:"qcm", titre:"1. What can they do?", consigne:"« A zombie can eat brains! » Choose the correct sentence.", consigneFr:"« A zombie can eat brains! » Choisis la phrase juste.", items:[
          {q:"The witch…", c:["can fly on a broom.","cans fly on a broom.","can to fly on a broom."], r:0, e:"can + base verbale, sans -s ni to."},
          {q:"The ghost…", c:["is able walk through walls.","is able to walk through walls.","able to walks through walls."], r:1, e:"be able to + base verbale."},
          {q:"The vampire…", c:["can't go out in the sun.","doesn't can go out in the sun.","can't goes out in the sun."], r:0, e:"Négation : can't + base verbale."},
          {q:"The zombie…", c:["can run fast.","can't run fast.","can running fast."], r:1, e:"Un zombie est lent : he can't run fast!"} ]},
        { type:"trous", titre:"2. Can or can't?", consigne:"Complete with can or can't.", consigneFr:"Complète avec can ou can't selon le sens.", items:[
          {p:"A vampire ___ drink blood.", a:"capacité", r:["can"], e:"C'est possible pour lui → can."},
          {p:"A pumpkin ___ walk!", a:"incapacité", r:["can't","cannot"], e:"Impossible → can't."},
          {p:"A ghost ___ fly through the haunted house.", a:"capacité", r:["can"], e:"can + base verbale."},
          {p:"A witch ___ cast spells. (be able to)", a:"be able to", r:["is able to"], e:"a witch → is able to + base verbale."} ]}
      ]},
      { titre:"Write!", icone:"🖊️", activites: [
        { type:"redaction", titre:"Choose 3 other creatures", consigne:"Choose 3 other Halloween creatures (a werewolf, a mummy, a skeleton, a bat, a spider…). Say what they can or can't do.", consigneFr:"Choisis 3 autres créatures d'Halloween (a werewolf, a mummy, a skeleton, a bat, a spider…) et dis ce qu'elles peuvent ou ne peuvent pas faire.", sujet:"Choose 3 other creatures and tell me what they CAN or CAN'T do.", mots:"30 à 50 mots",
          amorces:["A werewolf can…","A mummy can't…","A skeleton is able to…","A bat can…","but it can't…"],
          criteres:[
            {label:"J'utilise can au moins 2 fois", mots:["can"], min:1},
            {label:"J'utilise can't", mots:["can't","cannot"], min:1},
            {label:"J'utilise be able to", mots:["able to"], min:1},
            {label:"Je parle d'au moins 3 créatures", mots:["werewolf","mummy","skeleton","bat","spider","witch","ghost","vampire","zombie","monster","black cat"], min:3} ]}
      ]}
    ]
  },

  // ---------- Séance 2 : A world of fear ----------
  fear: {
    titre: "A world of fear",
    icone: "🌧️",
    intro: "Un dialogue d'Halloween à écouter. Il pleut, il fait nuit… Où sont les personnages, et que se passe-t-il ? 🗽 Fun fact #2 : The world's largest Halloween parade is in New York! Over 50,000 people dress up and march through the streets every October 31st.",
    vocab: "🌧️ Doc 2 · A world of fear",
    doc: { type:"audio", titre:"Halloween dialogue", src:"documents/halloween/halloween-dialogue.mp3",
      legende:"Écoute d'abord sans rien noter. Ensuite, réécoute en cherchant : Who? Where? When? What? Le texte du dialogue est caché sous le lecteur : ne l'ouvre qu'à la fin !",
      transcription:[
        "— Hey Mark, are you sure about going to this manor? There is a full moon and I can hear thunder in the distance. Creepy.",
        "— It's alright. Don't worry. We are not going to go inside the manor, simply in front of it to take a picture for my blog.",
        "— I trust you.",
        "— Wait. What's behind that tree? I think it's a ghost. I can't be certain because it's raining now.",
        "— Let's just leave. I'm not feeling good." ] },
    etapes: [
      { titre:"Before listening", icone:"🔮", activites: [
        { type:"questions", titre:"1. Listen! Reactions?", consigne:"Listen to the first seconds: what noises can you hear? What do they make you think of?", consigneFr:"Écoute les premières secondes : quels bruits entends-tu ? Qu'est-ce que ça t'évoque ?", items:[
          {q:"What can you hear? How do you feel?", r:"Proposition : I can hear the rain (and maybe the wind / thunder). It's dark and scary: I feel scared / it's eerie!"} ]}
      ]},
      { titre:"Listening", icone:"🎧", activites: [
        { type:"questions", titre:"1. Who? Where? When? What?", consigne:"Listen to the dialogue and take notes: who is speaking, where, when, and what happens?", consigneFr:"Écoute le dialogue et prends des notes : qui parle, où, quand, et que se passe-t-il ?", items:[
          {q:"Who is speaking?", r:"Mark and his friend (a girl)."},
          {q:"Where are they?", r:"Near a manor (they want to go in front of the manor), next to a tree."},
          {q:"When is it?", r:"At night: there is a full moon (maybe on Halloween night!)."},
          {q:"What happens?", r:"Mark wants to take a picture of the manor for his blog. There is thunder and it's raining. They see something behind a tree: maybe a ghost! His friend is scared and wants to leave."} ]},
        { type:"qcm", titre:"2. True or false?", consigne:"Listen to the dialogue again and answer.", consigneFr:"Réécoute le dialogue et réponds.", items:[
          {q:"What can she hear in the distance?", c:["A wolf","Thunder","The wind","A car"], r:1, e:"« I can hear thunder in the distance. »"},
          {q:"They are going inside the manor.", c:["True","False"], r:1, e:"False: « We are not going to go inside the manor, simply in front of it to take a picture for my blog. »"},
          {q:"The ghost is…", c:["in front of the tree","behind the tree","next to the tree","next to the manor"], r:1, e:"« What's behind that tree? I think it's a ghost. »"},
          {q:"Mark is sure it's a ghost.", c:["True","False"], r:1, e:"False: « I think it's a ghost. I can't be certain because it's raining now. »"},
          {q:"What's the weather like at the end?", c:["It's sunny.","It's raining.","It's snowing."], r:1, e:"« it's raining now »"} ]}
      ]},
      { titre:"The weather", icone:"⛈️", activites: [
        { type:"relie", titre:"1. Weather cast", fiche:{src:"documents/halloween/weather-cast.jpg", alt:"Fiche Weather cast", legende:"Fiche récap : Weather cast"}, consigne:"Match each weather word with its translation (use the Weather cast sheet).", consigneFr:"Relie chaque mot de la météo à sa traduction (aide-toi de la fiche Weather cast).", paires:[
          ["stormy","orageux"],["rainy","pluvieux"],["cloudy","nuageux"],["windy","venteux"],["foggy","brumeux (brouillard)"],["eerie","inquiétant, sinistre"],["cold","froid"],["damp","humide"],["dark","sombre"],["misty","brumeux (légère brume)"] ]},
        { type:"qcm", titre:"2. What's the weather like?", consigne:"Choose the right sentence.", consigneFr:"Choisis la bonne phrase.", items:[
          {q:"🌧️", c:["It's raining. / It's rainy.","It's sunny.","It's windy."], r:0, e:"rain = la pluie → It's raining / It's rainy."},
          {q:"🌫️", c:["It's stormy.","It's foggy.","It's hot."], r:1, e:"fog = le brouillard → It's foggy."},
          {q:"💨", c:["It's cloudy.","It's windy.","It's damp."], r:1, e:"wind = le vent → It's windy."},
          {q:"⛈️", c:["It's stormy.","It's misty.","It's cold."], r:0, e:"a storm = un orage → It's stormy."} ]}
      ]},
      { titre:"Grammar: where is the spider?", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-thereis"] },
        { type:"relie", titre:"1. Prepositions of place", fiche:{src:"documents/halloween/prepositions.jpg", alt:"Fiche récap des prépositions de lieu", legende:"Fiche récap : les prépositions de lieu"}, consigne:"Match each preposition with its translation (use the sheet).", consigneFr:"Relie chaque préposition à sa traduction (aide-toi de la fiche).", paires:[
          ["behind","derrière"],["above","au-dessus de"],["in front of","devant"],["next to","à côté de"],["under","sous"],["on","sur"],["in","dans"] ]},
        { type:"trous", titre:"2. Where is it?", consigne:"Look at the prepositions sheet and complete.", consigneFr:"Regarde la fiche des prépositions et complète.", items:[
          {p:"The haunted manor is ___ the boy.", a:"derrière", r:["behind"], e:"derrière = behind."},
          {p:"The ghosts are ___ the girl.", a:"au-dessus de", r:["above"], e:"au-dessus de = above."},
          {p:"The forest is ___ the boy.", a:"devant", r:["in front of"], e:"devant = in front of."},
          {p:"The mummy is ___ the boy.", a:"à côté de", r:["next to"], e:"à côté de = next to."},
          {p:"The spider is ___ the chair.", a:"sous", r:["under"], e:"sous = under."},
          {p:"The pumpkin is ___ the table.", a:"sur", r:["on"], e:"sur = on."} ]}
      ]},
      { titre:"Homework: identify the animal!", icone:"🦉", activites: [
        { type:"image", titre:"1. What is it?", consigne:"Choose a word, then click on the right animal in the picture.", consigneFr:"Choisis un mot, puis clique sur le bon animal dans l'image.", src:"documents/halloween/animals.jpg", alt:"Six animaux d'Halloween : un corbeau, des chiens, un chat noir, une chouette, une chauve-souris, un loup", cibles:[
          {nom:"a crow", zone:[0,0,17,100]},{nom:"dogs", zone:[17,0,33,100]},{nom:"a black cat", zone:[33,0,53,100]},{nom:"an owl", zone:[53,0,67,100]},{nom:"a bat", zone:[67,0,85,100]},{nom:"a wolf", zone:[85,0,100,100]} ]},
        { type:"relie", titre:"2. What sound does it make?", consigne:"Match each animal with its noise.", consigneFr:"Relie chaque animal au bruit qu'il fait.", paires:[
          ["a wolf","to howl (hurler)"],["a dog","to bark (aboyer)"],["an angry dog","to growl (grogner)"],["an owl","to hoot (hululer)"],["a cat","to meow (miauler)"],["a crow","to caw (croasser)"],["a bat","to screech (pousser un cri aigu)"] ]},
        { type:"questions", titre:"3. Associate the words with the animals", consigne:"Describe each animal with these words: strange, wild, stray, menacing, ferocious, dangerous, noisy, mad, tiny, curious, weird, aggressive.", consigneFr:"Avec ces mots, décris chaque animal : strange, wild, stray, menacing, ferocious, dangerous, noisy, mad, tiny, curious, weird, aggressive.", items:[
          {q:"The wolf is…", r:"Proposition : The wolf is wild, ferocious and dangerous."},
          {q:"The black cat is…", r:"Proposition : The black cat is curious, strange (and sometimes a stray cat)."},
          {q:"The dogs are…", r:"Proposition : The dogs are menacing, aggressive and noisy."},
          {q:"The bat is…", r:"Proposition : The bat is tiny, weird and noisy."} ]}
      ]},
      { titre:"Intermediate task: write a little story", icone:"🖊️", activites: [
        { type:"redaction", titre:"A scary Halloween night", consigne:"Intermediate task: write a short Halloween story (in pairs in class, alone here). Don't forget: Who? Where? When? What?", consigneFr:"Tâche intermédiaire : écris une petite histoire d'Halloween (à deux en classe, seul ici). N'oublie pas : Who? Where? When? What?", sujet:"Write a little Halloween story. Say who the characters are, where and when it happens, what the weather is like and where the monsters are.", mots:"50 à 80 mots",
          amorces:["It's the 31st of October…","It's dark and stormy…","There is a haunted house…","Behind the door, there is…","A ghost can…","Suddenly,…"],
          criteres:[
            {label:"Je dis quel temps il fait", mots:["stormy","rainy","raining","cloudy","windy","foggy","eerie","cold","damp","dark","misty"], min:2},
            {label:"J'utilise au moins 3 prépositions de lieu", mots:["behind","above","in front of","next to","under","on","in"], min:3},
            {label:"J'utilise there is / there are", mots:["there is","there are","there's"], min:1},
            {label:"J'utilise can ou can't", mots:["can","can't"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 3 : The origins of Halloween ----------
  origins: {
    titre: "The Origins and Symbols of Halloween",
    icone: "🔥",
    intro: "D'où vient Halloween ? Un texte sur la fête celte de Samhain, les navets, les citrouilles et le « souling ». 🍫 Fun fact #3 : The most popular Halloween candy is… Reese's! Every year, millions of peanut butter cups are sold around October 31st.",
    vocab: "🔥 Doc 3 · The origins",
    doc: { type:"texte", parties: [
      {h:"The Origins and Symbols of Halloween"},
      {p:"Halloween originated from the ancient Celtic festival called Samhain. The Celts lived more than 2,000 years ago in Ireland and Britain. They celebrated Samhain on November 1 because it marked the end of summer and the start of winter. The Celts believed that on this night, the barrier between the living and the dead was thin. They lit bonfires and wore costumes to protect themselves from spirits."},
      {p:"In Ireland, people carved faces into turnips to scare away ghosts. When they moved to America, they found pumpkins easier to carve, so they used them instead — that is how the modern jack-o'-lantern started."},
      {p:"The colors used for Halloween — orange and black — came from Samhain too. Black represented the ending of summer, and orange represented the harvest."},
      {p:"Finally, the tradition of trick-or-treating began from a medieval custom called “souling”. Children went from door to door, often singing or praying in exchange for small cakes."} ],
      glossaire: {
        "originated": "a commencé, vient de",
        "ancient": "très ancien, antique",
        "celtic": "celte (les Celtes)",
        "barrier": "la barrière, la frontière",
        "thin": "fin, mince",
        "bonfires": "des feux de joie",
        "spirits": "les esprits",
        "carved": "ont sculpté, ont creusé",
        "turnips": "des navets",
        "instead": "à la place",
        "harvest": "la récolte",
        "medieval": "du Moyen Âge",
        "custom": "une coutume, une tradition",
        "praying": "en priant",
        "exchange": "in exchange for = en échange de"
      } },
    etapes: [
      { titre:"Before reading", icone:"🔮", activites: [
        { type:"qcm", titre:"1. True or false?", consigne:"Before you read: are these sentences true or false? Then check in the text.", consigneFr:"Avant de lire : à ton avis, ces phrases sont-elles vraies ou fausses ? Vérifie ensuite dans le texte.", items:[
          {q:"Halloween comes from the USA.", c:["True","False"], r:1, e:"False: it comes from Samhain, a Celtic festival in Ireland and Britain."},
          {q:"Halloween is more than 2,000 years old.", c:["True","False"], r:0, e:"True: the Celts lived more than 2,000 years ago."},
          {q:"The first jack-o'-lanterns were pumpkins.", c:["True","False"], r:1, e:"False: in Ireland, people carved turnips!"},
          {q:"Orange and black have a meaning.", c:["True","False"], r:0, e:"True: black = the end of summer, orange = the harvest."} ]}
      ]},
      { titre:"Reading", icone:"📖", activites: [
        { type:"questions", titre:"1. Let's read! Who? Where? When? What? Keywords?", consigne:"First reading: find the main information and the key words.", consigneFr:"Première lecture : trouve les informations principales et les mots-clés.", items:[
          {q:"Who?", r:"The Celts (and later the Irish, the Americans, the children)."},
          {q:"Where?", r:"In Ireland and Britain, then in America."},
          {q:"When?", r:"More than 2,000 years ago, on November 1 (the night of Samhain)."},
          {q:"What? Keywords?", r:"Samhain, the end of summer, the dead, bonfires, costumes, turnips, pumpkins, jack-o'-lantern, orange and black, souling, trick-or-treating."} ]},
        { type:"qcm", titre:"2. Answer the questions using the text", consigne:"Choose the right answer.", consigneFr:"Choisis la bonne réponse.", items:[
          {q:"Where does Halloween come from?", c:["A Roman festival","A Celtic festival called Samhain","An American party","A Christian festival"], r:1, e:"« Halloween originated from the ancient Celtic festival called Samhain. »"},
          {q:"What did the Celts believe happened on the night of Samhain?", c:["The sun disappeared completely","The dead returned to life","The barrier between the living and the dead became weak","Animals could talk"], r:2, e:"« the barrier between the living and the dead was thin »"},
          {q:"Why did people wear costumes during Samhain?", c:["To entertain each other","To honor the gods","To protect themselves from spirits","To scare their neighbors"], r:2, e:"« to protect themselves from spirits »"},
          {q:"What was originally carved to scare away ghosts in Ireland?", c:["Pumpkins","Turnips","Apples","Rocks"], r:1, e:"« people carved faces into turnips »"},
          {q:"Why did people switch to pumpkins when they arrived in America?", c:["They were tastier","They were cheaper","They were easier to carve","They were a sacred symbol"], r:2, e:"« they found pumpkins easier to carve »"},
          {q:"What does the color black represent in Halloween?", c:["Death and danger","The end of summer","Evil witches","Nighttime fun"], r:1, e:"« Black represented the ending of summer »"},
          {q:"What does the color orange symbolize in Halloween?", c:["Fire","Sunset","Pumpkins","The harvest"], r:3, e:"« orange represented the harvest »"},
          {q:"What is a jack-o'-lantern?", c:["A Celtic warrior","A magical creature","A carved pumpkin with a face","A protective spell"], r:2, e:"« that is how the modern jack-o'-lantern started »"},
          {q:"What was “souling”?", c:["A Celtic game","A way to speak to ghosts","A medieval tradition where children asked for cakes in return for prayers","A harvest dance for good luck"], r:2, e:"« Children went from door to door, often singing or praying in exchange for small cakes. »"},
          {q:"How have Halloween traditions changed over time?", c:["People stopped celebrating Halloween completely","People now celebrate Samhain instead of Halloween","Some old customs were brought to America and changed, like using pumpkins","Halloween is now only about costumes and candy"], r:2, e:"Les traditions ont voyagé et changé : les navets sont devenus des citrouilles."} ]}
      ]},
      { titre:"Grammar: the past simple", icone:"✏️", activites: [
        { type:"clic", titre:"1. Underline the verbs. What's special here?", consigne:"In the text, click on the regular verbs in the past (they all end the same way!). Then check.", consigneFr:"Dans le texte, clique sur les verbes réguliers au prétérit (ils se terminent tous de la même façon !), puis vérifie.", cibles:["originated","lived","celebrated","marked","believed","carved","moved","used","started","represented"], bonus:["called"],
          e:"originated, lived, celebrated, marked, believed, carved, moved, used, started, represented… Ils finissent tous par -ED : ce sont des verbes réguliers au prétérit. Le texte parle d'un passé terminé (il y a 2 000 ans)." },
        { type:"classe", titre:"2. Regular or irregular?", consigne:"These verbs are in the text. Sort them: regular verb (-ed) or irregular verb?", consigneFr:"Ces verbes sont dans le texte. Range-les : verbe régulier (-ed) ou irrégulier ?", categories:["Regular (-ed)","Irregular"], items:[
          ["celebrated",0],["believed",0],["carved",0],["moved",0],["started",0],["represented",0],
          ["lit (light)",1],["wore (wear)",1],["found (find)",1],["came (come)",1],["began (begin)",1],["went (go)",1],["was (be)",1] ]},
        { type:"grammaire", titre:"La leçon", ids:["g-preterit-reg"] },
        { type:"trous", titre:"3. Exercise yourself! My Halloween party", consigne:"Complete the story. Put the verb in brackets in the past.", consigneFr:"Complète l'histoire avec le prétérit du verbe entre parenthèses.", items:[
          {p:"Last year, my friends and I ___ Halloween at my house.", a:"celebrate", r:["celebrated"], e:"Régulier : celebrate → celebrated."},
          {p:"We ___ some candles.", a:"light", r:["lit"], e:"light est irrégulier → lit."},
          {p:"We ___ big pumpkins together.", a:"carve", r:["carved"], e:"carve → carved (on ajoute seulement -d)."},
          {p:"My brother ___ a zombie costume.", a:"wear", r:["wore"], e:"wear → wore (irrégulier)."},
          {p:"I ___ a vampire.", a:"be", r:["was"], e:"be → was (I was, you were)."},
          {p:"Everyone ___ really scary!", a:"look", r:["looked"], e:"Régulier : look → looked."},
          {p:"Before the party, we ___ all the furniture to make space for dancing.", a:"move", r:["moved"], e:"move → moved (on ajoute seulement -d)."},
          {p:"We ___ black and orange decorations.", a:"use", r:["used"], e:"use → used."},
          {p:"When our neighbors saw the house, they ___ it was haunted!", a:"believe", r:["believed"], e:"believe → believed."},
          {p:"Later, we ___ trick-or-treating in the street.", a:"go", r:["went"], e:"go → went (irrégulier)."},
          {p:"We ___ funny Halloween songs.", a:"sing", r:["sang"], e:"sing → sang (irrégulier)."},
          {p:"At the end of the night, we ___ our bags full of candy.", a:"find", r:["found"], e:"find → found (irrégulier)."},
          {p:"It ___ one of the best Halloweens ever!", a:"be", r:["was"], e:"be → was."},
          {p:"We ___ planning the next one right away!", a:"start", r:["started"], e:"start → started."} ]}
      ]},
      { titre:"Write!", icone:"🖊️", activites: [
        { type:"redaction", titre:"Last Halloween, I…", consigne:"Say what you did last October 31st (or invent it!).", consigneFr:"Raconte ce que tu as fait le 31 octobre dernier (ou invente !).", sujet:"Last Halloween, I… Tell me what you did.", mots:"30 à 50 mots",
          amorces:["Last Halloween, I…","I wore a… costume.","I carved…","I went trick-or-treating with…","It was…"],
          criteres:[
            {label:"J'utilise au moins 3 verbes réguliers en -ed", mots:["celebrated","carved","watched","played","decorated","visited","danced","stayed","looked","walked","knocked","started","used","wanted","liked","loved"], min:3},
            {label:"J'utilise au moins 1 verbe irrégulier", mots:["went","wore","ate","was","were","had","made","bought","saw","found","sang","lit"], min:1},
            {label:"J'utilise un mot de temps", mots:["last halloween","last year","yesterday","then","after that","finally","ago"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 4 : Halloween today ----------
  today: {
    titre: "Halloween costumes: then and now",
    icone: "🎭",
    intro: "Deux photos, deux époques. Les costumes d'Halloween d'aujourd'hui sont-ils aussi effrayants qu'avant ? 🎃 Fun fact #4 : The world record for the heaviest pumpkin is over 1,200 kg! That's heavier than a small car. It was grown in Italy in 2021!",
    vocab: "🎭 Doc 4 · Then and now",
    doc: { type:"texte", parties: [
      {p:"Halloween costumes from the first half of the 20th century were terrifying. People often opted for more morbid, serious costumes than the pop culture-inspired ones of today."} ],
      figures:[
        {src:"documents/halloween/costumes-today.jpg", alt:"Des enfants déguisés aujourd'hui devant une maison décorée : astronaute, citrouille, sorcière, squelette…", legende:"Photo 1 : Halloween costumes today"},
        {src:"documents/halloween/costume-1905.jpg", alt:"Photo en noir et blanc de 1905 : une personne déguisée en fantôme dans une école de campagne", legende:"Photo 2 : a person wearing a ghost costume in a rural schoolhouse, 1905"} ],
      source:{ texte:"Cerini, CNN (20/10/2020), « Halloween costumes : then and now »" },
      glossaire: { "terrifying":"terrifiant", "opted":"opted for = ont choisi", "morbid":"morbide, qui fait penser à la mort", "serious":"sérieux", "inspired":"inspiré de", "century":"le siècle" } },
    etapes: [
      { titre:"Look and describe", icone:"🔍", activites: [
        { type:"questions", titre:"1. Look! Describe the pictures", consigne:"Look at the two photos under the text and describe them.", consigneFr:"Regarde les deux photos sous le texte et décris-les.", items:[
          {q:"Describe photo 1.", r:"Proposition : In photo 1, there are seven children in front of a house. They are wearing colourful costumes: an astronaut, a pumpkin, a witch, a skeleton… They look happy. There are pumpkins and spiders."},
          {q:"Describe photo 2.", r:"Proposition : Photo 2 is an old black and white photo (1905). There is a person in a white ghost costume with a scary mask. There is a pumpkin and plants. It's dark and eerie."} ]},
        { type:"classe", titre:"2. Halloween then or Halloween today?", consigne:"Sort these adjectives: do they describe Halloween then or now?", consigneFr:"Range ces adjectifs : décrivent-ils plutôt Halloween autrefois (then) ou aujourd'hui (now) ?", categories:["Then","Now"], items:[
          ["scary",0],["frightening",0],["terrifying",0],["morbid",0],["serious",0],
          ["friendly",1],["amusing",1],["family-oriented",1],["fun",1],["colourful",1] ]},
        { type:"qcm", titre:"3. Then or now?", consigne:"Is each sentence about the photo from 1905 (then) or about today (now)?", consigneFr:"Ces phrases parlent-elles de la photo de 1905 (then) ou d'aujourd'hui (now) ?", items:[
          {q:"The costumes are colourful.", c:["Then","Now"], r:1, e:"Photo 1 : les costumes sont colorés."},
          {q:"The costume is morbid and serious.", c:["Then","Now"], r:0, e:"« People often opted for more morbid, serious costumes »"},
          {q:"The costumes are inspired by pop culture (films, cartoons).", c:["Then","Now"], r:1, e:"« the pop culture-inspired ones of today »"},
          {q:"The photo is in black and white.", c:["Then","Now"], r:0, e:"Photo de 1905."} ]}
      ]},
      { titre:"Reading", icone:"📖", activites: [
        { type:"questions", titre:"1. Read the text! Difference in Halloween then and now?", consigne:"Read the CNN sentence. Explain the difference between costumes then and costumes now.", consigneFr:"Lis la phrase de CNN et explique la différence entre les costumes d'avant et ceux d'aujourd'hui.", items:[
          {q:"What were the costumes like in the first half of the 20th century?", r:"They were terrifying, morbid and serious."},
          {q:"What are the costumes like today?", r:"They are inspired by pop culture: films, series, cartoons, video games. They are funnier and more colourful."} ]},
        { type:"clic", titre:"2. Spot the comparison", consigne:"In the text, click on the two little words we use to compare.", consigneFr:"Dans le texte, clique sur les deux petits mots qui servent à comparer.", cibles:["more","than"], e:"more morbid, serious costumes THAN… : more + adjectif + than = plus… que." }
      ]},
      { titre:"Grammar: the comparative", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-comparatif"] },
        { type:"classe", titre:"1. Short or long adjective?", consigne:"Sort each adjective: short adjective (+ -er) or long adjective (more + adjective)?", consigneFr:"Range chaque adjectif : adjectif court (+ -er) ou long (more + adjectif) ?", categories:["Short: -er","Long: more…"], items:[
          ["small",0],["tall",0],["scary",0],["funny",0],["big",0],["dark",0],["pale",0],
          ["frightening",1],["colourful",1],["terrifying",1],["serious",1],["famous",1],["interesting",1] ]},
        { type:"trous", titre:"2. Compare!", consigne:"Put the adjective in the comparative.", consigneFr:"Mets l'adjectif au comparatif.", items:[
          {p:"The 1905 costume is ___ than the costumes of today.", a:"scary", r:["scarier"], e:"Adjectif en -y → -ier : scarier."},
          {p:"Today's costumes are ___ than the 1905 costume.", a:"colourful", r:["more colourful","more colorful"], e:"Adjectif long → more + adjectif."},
          {p:"The ghost is ___ than the children.", a:"tall", r:["taller"], e:"Adjectif court → -er."},
          {p:"The pumpkin is ___ than the witch's hat.", a:"big", r:["bigger"], e:"Consonne-voyelle-consonne → on double : bigger."},
          {p:"The 1905 photo is ___ than photo 1.", a:"dark", r:["darker"], e:"dark → darker."},
          {p:"The children look ___ than the ghost.", a:"happy", r:["happier"], e:"happy → happier."},
          {p:"Old costumes were ___ than modern ones.", a:"terrifying", r:["more terrifying"], e:"Adjectif long → more terrifying."},
          {p:"This costume is ___ than that one. (moins effrayant)", a:"frightening", r:["less frightening"], e:"Infériorité : less + adjectif + than."} ]}
      ]},
      { titre:"Pronunciation: Halloween or 'alloween?", icone:"🔊", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-h"] },
        { type:"qcm", titre:"1. Do you pronounce the H?", consigne:"Listen to the words in the vocabulary (🔊). Do you hear the H?", consigneFr:"Écoute les mots dans le vocabulaire (🔊). Le H se prononce-t-il ?", items:[
          {q:"Halloween", c:["Yes, /h/","No, silent H"], r:0, e:"On souffle : HHHalloween !"},
          {q:"horrible", c:["Yes, /h/","No, silent H"], r:0, e:"horrible, horror, haunted : le H s'entend."},
          {q:"an hour", c:["Yes, /h/","No, silent H"], r:1, e:"Exception : hour, honest, honour → H muet (d'où « AN hour »)."},
          {q:"haunted", c:["Yes, /h/","No, silent H"], r:0, e:"A haunted house : deux H soufflés !"},
          {q:"harvest", c:["Yes, /h/","No, silent H"], r:0, e:"harvest = la récolte, avec un H soufflé."} ]},
        { type:"oral", titre:"2. Say it!", consigne:"Listen to the model, then record yourself. Breathe out on each H, like when you make a window foggy!", consigneFr:"Écoute le modèle, puis enregistre-toi. Souffle bien sur chaque H, comme si tu embuais une vitre !", modele:"Happy Halloween! The horrible haunted house is behind the hill. Here comes a hairy horror!" }
      ]},
      { titre:"Write!", icone:"🖊️", activites: [
        { type:"redaction", titre:"Compare the two pictures again!", consigne:"Compare the two photos. Use the adjectives from the vocabulary sheet.", consigneFr:"Avec les adjectifs de la fiche de vocabulaire, compare les deux photos.", sujet:"Using the adjectives below, compare the two pictures.", mots:"40 à 60 mots",
          amorces:["In photo 1,…","In photo 2,…","The ghost is scarier than…","Today's costumes are more colourful than…","I prefer… because…"],
          criteres:[
            {label:"J'utilise au moins 2 comparatifs en -er", mots:["scarier","taller","bigger","smaller","darker","funnier","paler","older","younger","happier","creepier","uglier"], min:2},
            {label:"J'utilise au moins 1 comparatif avec more", mots:["more"], min:1},
            {label:"J'utilise than", mots:["than"], min:1},
            {label:"Je décris avec des adjectifs de couleur ou de taille", mots:["black","white","orange","red","colourful","colorful","big","small","tall","long"], min:2} ]}
      ]}
    ]
  },

  // ---------- Séance 5 : Pop-culture monsters + tâche finale ----------
  monsters: {
    titre: "Pop-culture monsters",
    icone: "🦴",
    intro: "Les monstres de la pop culture : décris-les, revois les parties du corps… et prépare ton propre monstre pour le concours ! 😱 Fun fact #5 : Some people have a fear of Halloween. It's called Samhainophobia, and yes, it's a real phobia!",
    vocab: "🦴 Doc 5 · Pop-culture monsters",
    doc: { type:"image", src:"documents/halloween/pop-monsters.jpg", alt:"Huit monstres dessinés : un gobelin avec un couteau, un squelette, une sorcière sur son balai avec un chat noir, un fantôme, un zombie, un loup-garou, une momie et un vampire", legende:"Pop-culture costumes? Look! Describe the different monsters.",
      },
    etapes: [
      { titre:"Look! Describe the different monsters", icone:"🔍", activites: [
        { type:"questions", titre:"1. Pop-culture costumes?", consigne:"Which monsters do you know from films, series or cartoons?", consigneFr:"Quels monstres connais-tu grâce aux films, aux séries ou aux dessins animés ?", items:[
          {q:"Which monsters can you see? Do you know them from films or cartoons?", r:"Proposition : I can see a goblin, a skeleton, a witch, a ghost, a zombie, a werewolf, a mummy and a vampire. I know Dracula (a vampire) and the zombies from films."} ]},
        { type:"relie", titre:"2. Who is it?", consigne:"Match each description with the right monster in the picture.", consigneFr:"Relie chaque description au bon monstre de l'image.", paires:[
          ["He's small and green. He's got pointy ears and a knife.","a goblin"],
          ["He's white and bony. He hasn't got any skin.","a skeleton"],
          ["She's got a pointy purple hat and a broom. Her cat is black.","a witch"],
          ["It's pale and it can fly through walls.","a ghost"],
          ["He's green, his clothes are old and he's slow.","a zombie"],
          ["He's hairy, he's got a long muzzle and sharp teeth.","a werewolf"],
          ["She's covered with white bandages.","a mummy"],
          ["He's got purple skin, fangs and an orange and black cape.","a vampire"] ]}
      ]},
      { titre:"Body parts", icone:"🦴", activites: [
        { type:"image", titre:"Point at the monsters!", consigne:"Click on a word, then click on the right part of the body of the skeleton or the werewolf.", consigneFr:"Clique sur un mot, puis sur la bonne partie du corps du squelette ou du loup-garou.", src:"documents/halloween/body-parts-vierge.jpg", alt:"Un squelette et un loup-garou, sans les mots", cibles:[{nom:"Head/skull", zones:[[14.6, 7.2, 34.4, 40.0]]},{nom:"Eyes", zones:[[17.7, 20.0, 31.9, 33.0], [67.2, 20.0, 76.9, 28.0]]},{nom:"Mouth", zones:[[18.2, 32.0, 31.9, 41.0], [54.7, 28.0, 72.9, 40.0]]},{nom:"Shoulder", zones:[[15.7, 46.4, 21.4, 55.6], [28.2, 46.4, 34.2, 55.6]]},{nom:"Elbow", zones:[[10.8, 50.4, 18.2, 63.0], [30.2, 49.6, 37.6, 62.0]]},{nom:"Arm", zones:[[10.5, 48.0, 19.6, 65.0], [30.2, 48.0, 39.6, 65.0], [58.7, 47.0, 66.1, 65.0], [81.4, 47.0, 87.7, 65.0]]},{nom:"Fingers", zones:[[7.1, 57.6, 13.4, 70.0], [35.5, 57.6, 42.4, 70.0]]},{nom:"Leg", zones:[[16.5, 67.0, 24.8, 90.0], [26.0, 67.0, 34.7, 89.0], [64.9, 68.0, 84.9, 84.0]]},{nom:"Knee", zones:[[18.0, 69.6, 23.3, 79.0], [27.6, 70.4, 33.0, 80.0]]},{nom:"Foot", zones:[[14.2, 85.0, 22.6, 94.0], [29.0, 82.0, 37.6, 92.0]]},{nom:"Ears", zones:[[67.2, 6.0, 80.3, 22.0]]},{nom:"Nose/Muzzle", zones:[[54.4, 16.0, 68.3, 32.0]]},{nom:"Eyebrows", zones:[[68.3, 16.4, 77.4, 23.6]]},{nom:"Teeth", zones:[[55.8, 29.0, 72.9, 40.0], [18.2, 32.0, 31.9, 41.0]]},{nom:"Fur", zones:[[54.7, 6.0, 86.6, 66.0]]},{nom:"Chest/Torso", zones:[[63.8, 37.0, 86.6, 60.0], [18.2, 43.0, 31.9, 60.0]]},{nom:"Stomach/Belly", zones:[[65.5, 58.0, 86.0, 80.0]]},{nom:"Nails/Claws", zones:[[57.5, 59.0, 65.5, 71.0], [82.0, 59.0, 90.0, 71.0]]},{nom:"Tail", zones:[[79.7, 58.0, 92.8, 77.0]]},{nom:"Paw/Foot", zones:[[60.9, 77.0, 70.6, 88.0], [77.4, 76.0, 87.7, 88.0]]}] },
      ]},
      { titre:"Describe and compare", icone:"🧟", activites: [
        { type:"trous", titre:"1. Explain what the monsters CAN do", consigne:"Look at the picture of the monsters and complete with can or can't.", consigneFr:"Regarde l'image des monstres et complète avec can ou can't.", items:[
          {p:"The witch ___ fly on her broom.", a:"capacité", r:["can"], e:"can + base verbale."},
          {p:"The ghost ___ walk through walls.", a:"capacité", r:["can"], e:"can + base verbale."},
          {p:"The mummy ___ run fast: she's covered with bandages!", a:"incapacité", r:["can't","cannot"], e:"can't + base verbale."},
          {p:"The goblin ___ fight with his knife.", a:"capacité", r:["can"], e:"can + base verbale."} ]},
        { type:"classe", titre:"2. Skeleton or werewolf?", consigne:"Sort each sentence: is it about the skeleton or the werewolf?", consigneFr:"Range chaque phrase : parle-t-elle du squelette ou du loup-garou ?", categories:["The skeleton","The werewolf"], items:[
          ["He's got a big round skull.",0],["He is bony.",0],["He hasn't got any fur.",0],["He is white.",0],
          ["He's got sharp claws.",1],["He's got a long tail.",1],["He is hairy.",1],["He's got a long muzzle and sharp teeth.",1] ]},
        { type:"trous", titre:"3. What can they do? Compare them!", consigne:"Complete with can / can't or a comparative.", consigneFr:"Complète avec can / can't ou un comparatif.", items:[
          {p:"The werewolf ___ bite with his sharp teeth.", a:"capacité", r:["can"], e:"can + base verbale."},
          {p:"The skeleton ___ eat: he hasn't got a stomach!", a:"incapacité", r:["can't","cannot"], e:"Impossible → can't."},
          {p:"The werewolf is ___ than the skeleton.", a:"hairy", r:["hairier"], e:"hairy → hairier."},
          {p:"The skeleton is ___ than the werewolf.", a:"bony", r:["bonier"], e:"bony → bonier."},
          {p:"The werewolf's teeth are ___ than the skeleton's teeth.", a:"sharp", r:["sharper"], e:"sharp → sharper."} ]}
      ]},
      { titre:"Grammar: his, her, its…", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-pronoms"] },
        { type:"trous", titre:"1. Personal pronouns and possessive adjectives", consigne:"Complete with the right subject pronoun or possessive adjective.", consigneFr:"Complète avec le bon pronom sujet ou adjectif possessif.", items:[
          {p:"I am a witch. ___ hat is pointy.", a:"mon", r:["my"], e:"I → my."},
          {p:"The werewolf is scary. ___ teeth are sharp.", a:"ses (à lui)", r:["his"], e:"Possesseur masculin → his."},
          {p:"The witch is old. ___ nose is long.", a:"son (à elle)", r:["her"], e:"Possesseur féminin → her."},
          {p:"Look at the bat! ___ wings are black.", a:"ses (à l'animal)", r:["its"], e:"Possesseur animal ou objet → its (sans apostrophe !)."},
          {p:"The zombies are slow. ___ clothes are old.", a:"leurs", r:["their"], e:"they → their."},
          {p:"We are vampires. ___ capes are red.", a:"nos", r:["our"], e:"we → our."},
          {p:"Are you a ghost? Is ___ costume white?", a:"ton", r:["your"], e:"you → your."},
          {p:"Her hat is pointier than ___ nose. (son nez à lui)", a:"son (à lui)", r:["his"], e:"Le nez d'un homme → his nose."} ]}
      ]},
      { titre:"Final task: create your own monster!", icone:"🏆", activites: [
        { type:"redaction", titre:"Monster contest", consigne:"You are participating in a contest for your school Halloween exhibition. Create a terrifying creature and describe it: its physical traits, its personality, where it lives and its habits. Three monsters will be elected: Funniest, Scariest and Ugliest Monster!", sujet:"Describe your monster in 200 words maximum.", mots:"80 à 200 mots",
          amorces:["My monster is called…","It is… tall / It has got…","Its eyes are… / Its fur is…","It is bigger / scarier than…","It can… but it can't…","It lives in… next to / behind…","Every night, it…","Last Halloween, it…"],
          criteres:[
            {label:"Je décris le physique avec des parties du corps", mots:["head","eyes","nose","mouth","teeth","ears","arms","legs","hands","feet","fingers","claws","tail","fur","skin","hair","skull","belly","paws"], min:4},
            {label:"J'utilise au moins 4 adjectifs (taille, couleur, texture…)", mots:["tall","small","big","tiny","huge","fat","thin","bony","hairy","furry","slimy","spiky","pointy","sharp","green","black","red","purple","scary","ugly","pale","dark","long","short","muscular","strong"], min:4},
            {label:"J'utilise its / his / her", mots:["its","his","her"], min:1},
            {label:"J'utilise can / can't ou be able to", mots:["can","can't","able to"], min:1},
            {label:"J'utilise un comparatif", mots:["than"], min:1},
            {label:"Je dis où il vit (avec une préposition)", mots:["lives in","lives under","lives behind","lives next to","lives in front of","lives on","live in"], min:1},
            {label:"Je parle de ses habitudes au présent simple", mots:["eats","sleeps","likes","hates","goes","comes","plays","scares","lives","hides","drinks","wakes"], min:2} ]},
        { type:"oral", titre:"Present your monster to the class", consigne:"Practise presenting your monster (about 1 minute). Listen to yourself: do you breathe out your H? Is everything clear?", consigneFr:"Entraîne-toi à présenter ton monstre à l'oral (1 minute environ). Réécoute-toi : est-ce que ton H est bien soufflé ? Est-ce qu'on comprend tout ?",
          aide:["Hello everybody! This is my monster…","It is called…","It has got…","It can…","It lives…","Vote for my monster!"] }
      ]}
    ]
  }
};
