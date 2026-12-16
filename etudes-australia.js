// ===== Thème A1-A2 n°2 : Welcome to Australia (séquence 5e de Miss D) =====
// Problématique : Australia – between dangers and amazement.
// Documents dans l'ordre du plan : la carte → How is your trip going? → 72 Dangerous Animals (vidéo) → Come and Say G'day (vidéo) → Lonely Planet (Perth).
ETUDES["a1-2"] = {

  // ---------- Séance 1 : Discovering Australia ----------
  carte: {
    titre: "Australia in a nutshell",
    icone: "🗺️",
    intro: "Une carte illustrée pour découvrir l'Australie : ses paysages, ses animaux, ses villes… et sa nourriture ! 🦘 Rituel : à chaque cours, deux élèves présentent un élément de la carte en anglais, en moins d'une minute.",
    vocab: "🗺️ Doc 1 · Australia in a nutshell",
    doc: { type:"image", src:"documents/australia/carte-australie.jpg", alt:"Carte illustrée de l'Australie avec ses animaux (kangourou, koala, quokka, crocodile, wombat, émeu…), ses paysages (Uluru, déserts, Grande Barrière de corail), ses villes (Sydney, Melbourne, Perth…) et sa nourriture (pavlova, Vegemite, lamingtons, Anzac biscuits).", legende:"Look at the map! Clique sur la carte pour l'agrandir.",
      source:{ texte:"Carte illustrée de l'Australie, Liv Wan Illustration" } },
    etapes: [
      { titre:"Before looking", icone:"🔮", activites: [
        { type:"questions", titre:"1. Australia in 5 words", consigne:"Write 5 words that make you think of Australia.", consigneFr:"Écris 5 mots qui te font penser à l'Australie.", items:[
          {q:"Australia makes me think of…", r:"Proposition : kangaroos, koalas, the beach, surfing, the desert, sharks, Sydney, the sun, crocodiles…"} ]},
        { type:"qcm", titre:"2. True or false?", consigne:"Make guesses, then check with the map.", consigneFr:"Fais des hypothèses, puis vérifie avec la carte.", items:[
          {q:"There are no whales in Australia.", c:["True","False"], r:1, e:"False: look at the whale's tail in the Great Australian Bight!"},
          {q:"Australia is full of exotic plants and animals.", c:["True","False"], r:0, e:"True: kangaroos, koalas, quokkas, wombats, cassowaries, orchids…"},
          {q:"Australian tourism is only based on natural landscapes.", c:["True","False"], r:1, e:"False: there are cities, monuments (the Sydney Opera House), museums, food…"},
          {q:"Railways are very popular tourist attractions in Australia.", c:["True","False"], r:0, e:"True: look at the Kuranda Scenic Railway!"} ]}
      ]},
      { titre:"Look and classify", icone:"🔍", activites: [
        { type:"tableau", titre:"1. What can you see on the map?", consigne:"Put each thing from the map in the right column: click on a word, then on the column (or drag it).", consigneFr:"Range chaque élément de la carte dans la bonne colonne du tableau : clique sur un mot, puis sur la colonne (ou fais-le glisser).", categories:["Landscapes","Animals & plants","Cities & tourism","Food"], items:[
          ["the Great Sandy Desert",0],["Uluru",0],["the Great Barrier Reef",0],["the Great Dividing Range",0],["the Indian Ocean",0],["Tasmania",0],
          ["a kangaroo",1],["a koala",1],["a quokka",1],["a crocodile",1],["a black swan",1],["a wombat",1],["an echidna",1],["an orchid",1],
          ["Sydney Opera House",2],["Melbourne",2],["Perth",2],["the Kuranda Scenic Railway",2],["surfing",2],
          ["pavlova",3],["Vegemite",3],["lamingtons",3],["Anzac biscuits",3],["a pie floater",3] ]},
        { type:"relie", titre:"2. Animals of Australia", consigne:"Match each animal on the map with its translation.", consigneFr:"Relie chaque animal de la carte à sa traduction.", paires:[
          ["a kangaroo","un kangourou"],["a black swan","un cygne noir"],["a crocodile","un crocodile"],["an echidna","un échidné"],["a wombat","un wombat"],["a cockatoo","un cacatoès"],["a whale","une baleine"],["a crab","un crabe"] ]}
      ]},
      { titre:"Phonology: the I", icone:"🔊", activites: [
        { type:"classe", titre:"1. /aɪ/ like island or /ɪ/ like fish?", consigne:"Say the words in your head (or click on the words in the document): is the i pronounced /aɪ/ like in island, or /ɪ/ like in fish?", consigneFr:"Écoute dans ta tête (ou clique sur les mots du document) : le i se prononce-t-il /aɪ/ comme dans island, ou /ɪ/ comme dans fish ?", categories:["/aɪ/ (island)","/ɪ/ (fish)"], items:[
          ["island",0],["crocodile",0],["wildlife",0],["five",0],["white",0],["spider",0],["hike",0],["Pacific",1],["Sydney",1],["city",1],["visit",1],["swim",1],["fish",1],["inhabitant",1] ]},
        { type:"oral", titre:"2. Say it!", consigne:"Listen to the model, then record yourself. Make the difference between /aɪ/ and /ɪ/.", consigneFr:"Écoute le modèle, puis enregistre-toi. Fais bien la différence entre /aɪ/ et /ɪ/.", modele:"Australia is the world's largest island. I like the wildlife: crocodiles, spiders and fish! In Sydney, you can visit the city and swim." }
      ]},
      { titre:"Present a fact!", icone:"🖊️", activites: [
        { type:"redaction", titre:"My Australia fact", consigne:"Prepare the ritual: choose something on the map and present it in 3 or 4 short, simple sentences.", consigneFr:"Prépare le rituel : choisis un élément de la carte et présente-le en 3 ou 4 phrases courtes et simples.",
          amorces:["Today, I'm presenting…","It's a…","You can find it in…","It is…","I like it because…"],
          criteres:[
            {label:"Je dis ce que c'est", mots:["it's","it is","this is"], min:1},
            {label:"Je dis où on le trouve", mots:["in","near","north","south","east","west"], min:1},
            {label:"J'utilise au moins un adjectif", mots:["big","small","beautiful","dangerous","cute","famous","delicious","huge","amazing","popular"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 2 : How is your trip going? ----------
  trip: {
    titre: "How is your trip going?",
    icone: "✈️",
    intro: "Tom est en voyage en Australie avec sa famille. Il raconte à Emma ce qu'ils sont en train de faire. Quel temps grammatical utilise-t-il ? 🏄 Fun fact: Bondi Beach is one of the most famous beaches in the world.",
    vocab: "✈️ Doc 2 · How is your trip going?",
    doc: { type:"texte", poeme:true, parties: [
      {h:"« How is your trip going? »"},
      {p:"Emma: Hi Tom! How's your trip to Australia going?\nTom: Hey Emma! It's amazing! Right now, I am visiting the Great Barrier Reef with my siblings. We are snorkeling and seeing some incredible fishes and corals.\nEmma: Wow, that sounds fantastic! What are your parents doing?\nTom: They are in Sydney right now. They are visiting the Sydney Opera House and Bondi Beach. People surf there all the time, so I want to try it!\nEmma: That's awesome! I hear people hike around Uluru as well. Are you going there?\nTom: Yes, I am going next week. I can't wait! I saw pictures in which tourists are climbing the nearby trails for the best views.\nEmma: Sounds like you are having a great time! I want to go too!\nTom: You must definitely come next time! Right now, my brother is enjoying some local food. He is eating kangaroo burgers!\nEmma: Kangaroo burgers?! That's so different! I can't wait to hear more stories when you get back."} ],
      glossaire: { "siblings":"les frères et sœurs", "snorkeling":"faire de la plongée avec masque et tuba", "corals":"les coraux", "hike":"faire de la randonnée", "trails":"les sentiers", "views":"les vues", "nearby":"tout près", "awesome":"génial", "definitely":"absolument" } },
    etapes: [
      { titre:"Read and understand", icone:"📖", activites: [
        { type:"choix", titre:"1. Who is in Australia right now?", consigne:"Read the dialogue. Click on all the people who are in Australia right now, then check.", consigneFr:"Lis le dialogue et clique sur toutes les personnes qui sont en Australie en ce moment, puis vérifie.", items:[
          ["Emma",false],["Tom",true],["Tom's grandparents",false],["Tom's siblings",true],["Tom's aunt",false],["Tom's parents",true],["Tom's cousins",false],["Tom's girlfriend",false] ], e:"Tom, his siblings (his brother…) and his parents are in Australia. Emma is not: she wants to go too!" },
        { type:"relie", titre:"2. What are they doing? Where?", consigne:"Match each person with what they are doing.", consigneFr:"Relie chaque personne à ce qu'elle fait.", paires:[
          ["Tom and his siblings","are snorkeling at the Great Barrier Reef."],
          ["Tom's parents","are visiting the Sydney Opera House and Bondi Beach."],
          ["Tom's brother","is eating kangaroo burgers."],
          ["Tom, next week","is going to Uluru."],
          ["The tourists in the pictures","are climbing the trails near Uluru."] ]},
        { type:"cherche", titre:"3. Find the keywords", consigne:"Write the English word from the text. When it's correct, click on « Dans le texte » to see it.", consigneFr:"Écris le mot anglais du texte. Quand il est juste, clique sur « Dans le texte » pour le voir.", mots:[
          ["mes frères et sœurs",["siblings","my siblings"]],["faire de la plongée (masque et tuba)",["snorkeling"]],["des coraux",["corals"]],["randonner",["hike"]],["les sentiers",["trails"]],["les plus belles vues",["the best views","best views"]],["la nourriture locale",["local food"]],["génial",["awesome","amazing","fantastic"]] ]}
      ]},
      { titre:"Grammar: be + V-ing", icone:"✏️", activites: [
        { type:"clic", titre:"1. Spot the verbs!", consigne:"In the text, click on the -ING verbs after be (am / is / are). Then check.", consigneFr:"Dans le texte, clique sur les verbes en -ING qui viennent après be (am / is / are), puis vérifie.", cibles:["visiting","snorkeling","seeing","going","climbing","having","enjoying","eating"], e:"am visiting, are snorkeling, are seeing, am going, are climbing, are having, is enjoying, is eating : be + V-ing." },
        { type:"qcm", titre:"2. What are they?", consigne:"These verbs are in the…", consigneFr:"Ces verbes sont au…", items:[
          {q:"I am visiting, we are snorkeling, he is eating…", c:["present simple","present BE + V-ING","past BE + V-ING","past simple"], r:1, e:"am / is / are + V-ing = le présent en be + V-ing."},
          {q:"« Right now, my brother is enjoying some local food. » → It's…", c:["an action in progress","a close future","a habit"], r:0, e:"Right now = en ce moment : action en cours."},
          {q:"« I am going next week. » → It's…", c:["an action in progress","a close future","a habit"], r:1, e:"next week = un futur proche (avec un indicateur de temps)."},
          {q:"« Tourists are climbing the nearby trails » (on the pictures) → It's…", c:["a habit","the description of an image","the past"], r:1, e:"On décrit ce qu'on voit sur une image."},
          {q:"« People surf there all the time. » → It's…", c:["present simple (a habit)","present BE + V-ING (in progress)"], r:0, e:"all the time = une habitude → présent simple."} ]},
        { type:"grammaire", titre:"La leçon", ids:["g-being"] },
        { type:"trous", titre:"3. Exercise yourself!", consigne:"Put the verb in the present: be + V-ing.", consigneFr:"Conjugue le verbe au présent en be + V-ing.", items:[
          {p:"Look! A kangaroo ___ over the fence.", a:"jump", r:["is jumping","'s jumping"], e:"a kangaroo → is + jumping."},
          {p:"Right now, we ___ on Bondi Beach.", a:"surf", r:["are surfing","'re surfing"], e:"we → are + surfing (surf + ing)."},
          {p:"I ___ a postcard to my grandma.", a:"write", r:["am writing","'m writing"], e:"write → writing : on enlève le e."},
          {p:"My parents ___ in a hotel in Sydney this week.", a:"stay", r:["are staying","'re staying"], e:"they → are + staying."},
          {p:"Listen! The koalas ___.", a:"not / sleep", r:["aren't sleeping","are not sleeping"], e:"Négation : aren't + sleeping."},
          {p:"___ you ___ to Uluru next week?", a:"go", r:["Are you going","are you going"], e:"Question : Are + you + going ?"},
          {p:"My sister ___ in the sea.", a:"swim", r:["is swimming","'s swimming"], e:"swim → swimming : on double le m."} ]}
      ]},
      { titre:"Write!", icone:"🖊️", activites: [
        { type:"redaction", titre:"Emma is in Australia!", consigne:"Imagine: Emma is on holiday in Australia. What is she doing? Use the map (document 1). Write 5 sentences with be + V-ing.", consigneFr:"Imagine : Emma est en voyage en Australie. Que fait-elle ? Aide-toi de la carte (document 1). Écris 5 phrases au présent en be + V-ing.",
          amorces:["Right now, Emma is…","At the moment, she is…","Her friends are…","Look! She is…","Next week, she is going to…"],
          criteres:[
            {label:"J'utilise be + V-ing au moins 3 fois", mots:["is","are","am"], min:2},
            {label:"J'écris des verbes en -ing", mots:["visiting","surfing","swimming","eating","watching","hiking","snorkeling","taking","climbing","walking","exploring","sleeping"], min:3},
            {label:"J'utilise un indicateur de temps", mots:["right now","now","at the moment","today","next week","this week"], min:1},
            {label:"Je cite des lieux de la carte", mots:["sydney","uluru","melbourne","perth","reef","beach","desert","opera house","tasmania","brisbane"], min:2} ]}
      ]}
    ]
  },

  // ---------- Séances 3-5 : Dangerous animals! ----------
  animals: {
    titre: "72 Dangerous Animals: Australia",
    icone: "🐊",
    intro: "Une bande-annonce de documentaire sur les animaux les plus dangereux d'Australie. Attention : l'accent est difficile ! Regarde la vidéo trois fois : une fois sans rien noter, puis pour les activités, puis avec les sous-titres si besoin. 🦈 Fun fact: Australia has more venomous snakes than any other country.",
    vocab: "🐊 Doc 3 · Dangerous animals",
    doc: { type:"video", src:"https://ladigitale.dev/digiview/#/v/fd7dc7661d5cef7a", alt:"Vidéo : bande-annonce de la série 72 Dangerous Animals: Australia", legende:"Watch the video! Si elle ne s'affiche pas, ouvre-la dans un nouvel onglet.",
      source:{ texte:"72 Dangerous Animals: Australia (Netflix), bande-annonce sur YouTube", lien:"https://www.youtube.com/watch?v=6o1h0cpcMBs" } },
    etapes: [
      { titre:"Before watching", icone:"🔮", activites: [
        { type:"questions", titre:"1. What is it about?", consigne:"The title of the series is « 72 Dangerous Animals: Australia ». What is it about? Which animals will you see?", consigneFr:"Le titre de la série est « 72 Dangerous Animals: Australia ». De quoi va-t-on parler ? Quels animaux vas-tu voir ?", items:[
          {q:"I think the video is about…", r:"Proposition : the video is about the most dangerous animals in Australia, like sharks, crocodiles, snakes, spiders and jellyfish."} ]},
        { type:"relie", titre:"2. What can those dangerous animals do?", consigne:"Find the English verbs from the video.", consigneFr:"Retrouve les verbes anglais de la vidéo.", paires:[
          ["tuer","to kill"],["noyer","to drown"],["assommer quelqu'un","to knock (someone) out"],["empoisonner","to poison"],["attaquer quelqu'un","to attack"],["laisser des séquelles","to leave scars"],["mordre","to bite"],["frapper","to hit / to strike"],["piquer","to sting"] ]}
      ]},
      { titre:"Watch and listen", icone:"🎧", activites: [
        { type:"questions", titre:"1. Which animals did you see?", consigne:"Which of these animals did you see in the video? A shark, a snake, a wallaby, a crocodile, a starfish, a jellyfish, a spider, a toad / a frog, a quokka, a fox.", consigneFr:"Parmi ces animaux, lesquels as-tu vus dans la vidéo ? A shark, a snake, a wallaby, a crocodile, a starfish, a jellyfish, a spider, a toad / a frog, a quokka, a fox.", items:[
          {q:"In the video, I saw…"} ]},
        { type:"trous", titre:"2. Listen! Complete the text", consigne:"Listen to the beginning of the video and complete.", consigneFr:"Écoute le début de la vidéo et complète.", items:[
          {p:"Australia is the world's ___ island.", a:"le plus grand", r:["largest"], e:"the largest island = la plus grande île."},
          {p:"… resulted in more than ___ percent of the species found in Australia…", a:"un nombre", r:["eighty","80"], e:"more than eighty percent."},
          {p:"… being ___ to this vast land.", a:"qu'on ne trouve que là", r:["endemic"], e:"endemic = endémique : qu'on ne trouve que dans ce pays."},
          {p:"And for the ___, living here means living among…", a:"les habitants", r:["locals"], e:"the locals = les habitants du pays."},
          {p:"… some of the world's ___ animals.", a:"les plus dangereux", r:["most dangerous"], e:"the most dangerous = les plus dangereux (superlatif d'un adjectif long : the most + adjectif)."} ]},
        { type:"relie", titre:"3. Emotions", consigne:"Match each emotion with its translation. Which ones do you feel when you see these animals?", consigneFr:"Relie chaque émotion à sa traduction. Lesquelles ressens-tu face à ces animaux ?", paires:[
          ["cautious","prudent"],["reckless","imprudent"],["anxious","anxieux"],["carefree","insouciant"],["fearful","craintif"],["confident","sûr de soi"],["wary","méfiant"],["trustful","confiant"] ]}
      ]},
      { titre:"Grammar: the superlative", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-superlatif"] },
        { type:"trous", titre:"1. Superlative exercise", consigne:"Something is « the most » or « the least »: complete with the superlative.", consigneFr:"Quelque chose est « le plus » ou « le moins » : complète avec le superlatif.", items:[
          {p:"The blue whale is ___ animal in the world.", a:"big", r:["the biggest"], e:"adjectif court : the + big + g + est."},
          {p:"To me, the pizza is ___ meal.", a:"delicious", r:["the most delicious"], e:"adjectif long : the most + adjectif."},
          {p:"Going to Australia is ___ experience ever.", a:"fantastic", r:["the most fantastic"], e:"the most fantastic."},
          {p:"The falcon is ___ predator.", a:"fast", r:["the fastest"], e:"the fastest."},
          {p:"The sloth is ___ animal in the world.", a:"slow", r:["the slowest"], e:"the slowest."},
          {p:"Eating vegetables is ___.", a:"bad", r:["the worst"], e:"irrégulier : bad → the worst."},
          {p:"The dolphin is ___ animal.", a:"good", r:["the best"], e:"irrégulier : good → the best."},
          {p:"The elephant is ___ terrestrial mammal in the world.", a:"large", r:["the largest"], e:"large se termine par e : the largest."},
          {p:"The quokka is ___ animal in Australia.", a:"fluffy", r:["the fluffiest"], e:"y → i : the fluffiest."},
          {p:"I visited ___ museum.", a:"amazing", r:["the most amazing"], e:"the most amazing."} ]},
        { type:"trous", titre:"2. Comparative exercise", consigne:"A is « more » (+) or « less » (−) something than B: complete with the comparative.", consigneFr:"A est « plus » (+) ou « moins » (−) quelque chose que B : complète avec le comparatif.", items:[
          {p:"This book is ___ than yours.", a:"+ interesting", r:["more interesting"], e:"more + adjectif long + than."},
          {p:"The weather today is ___ than yesterday.", a:"+ bad", r:["worse"], e:"irrégulier : bad → worse."},
          {p:"Mrs Desmet is ___ than her brother.", a:"+ tall", r:["taller"], e:"tall + er."},
          {p:"The suitcase is ___ than the bag.", a:"+ heavy", r:["heavier"], e:"y → i + er."},
          {p:"That burger is ___ than a hot-dog.", a:"− expensive", r:["less expensive"], e:"infériorité : less + adjectif."},
          {p:"Mrs Desmet is ___ in class than alone.", a:"+ happy", r:["happier"], e:"y → i + er."},
          {p:"He is ___ than his brother.", a:"+ intelligent", r:["more intelligent"], e:"more + adjectif long."},
          {p:"English is ___ than Spanish.", a:"− difficult", r:["less difficult"], e:"less + adjectif."} ]},
        { type:"redaction", titre:"3. Describe the animals", consigne:"Describe the animals from the video with the superlative. Explain with because and can.", consigneFr:"Reprends les animaux de la vidéo et décris-les avec le superlatif. Justifie avec because et can.", sujet:"Exemples : The crocodile is the most dangerous animal because it can kill you. The quokka is the cutest animal because it's fluffy.",
          amorces:["The crocodile is the most…","The shark is the…","The jellyfish is the least…","because it can…","because it's…"],
          criteres:[
            {label:"J'utilise le superlatif (the most / -est)", mots:["the most","the least","biggest","deadliest","cutest","fastest","largest","smallest","scariest"], min:2},
            {label:"Je justifie avec because", mots:["because"], min:1},
            {label:"J'utilise can", mots:["can"], min:1} ]}
      ]},
      { titre:"Intermediate task", icone:"📰", activites: [
        { type:"redaction", titre:"Deadly animals in Australia", consigne:"With a partner, write a short article about two dangerous animals in Australia (tiger snake, stonefish, scorpion fish, shark, white-tailed spider…). What do they look like? Where can you find them? What can they do?", consigneFr:"Avec un camarade, écris un court article sur deux animaux dangereux d'Australie (tiger snake, stonefish, scorpion fish, shark, white-tailed spider…). À quoi ressemblent-ils ? Où les trouve-t-on ? De quoi sont-ils capables ?",
          amorces:["The … is one of the deadliest animals in Australia.","It lives in…","It has got…","It can…","Be careful!","It is the most… because…"],
          criteres:[
            {label:"Je présente 2 animaux", mots:["snake","stonefish","scorpion fish","shark","spider","crocodile","jellyfish","box jellyfish","octopus"], min:2},
            {label:"Je dis où ils vivent", mots:["lives in","live in","you can find"], min:1},
            {label:"J'utilise can / can't", mots:["can"], min:2},
            {label:"J'utilise un verbe de danger", mots:["kill","bite","sting","poison","attack","drown","hit"], min:2},
            {label:"J'utilise le superlatif", mots:["the most","deadliest","biggest","the least","dangerous"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 6 : Visiting Australia ----------
  gday: {
    titre: "Come and Say G'day",
    icone: "🦄",
    intro: "La publicité de l'office du tourisme australien : un kangourou, une licorne… et plein de choses à faire ! Regarde-la une première fois sans rien noter, puis une deuxième fois pour compléter les activités. 🦘 Fun fact: « G'day, mate! » means « Hello, my friend! » in Australian English.",
    vocab: "🦄 Doc 4 · Come and Say G'day",
    doc: { type:"video", src:"https://ladigitale.dev/digiview/#/v/fbd62f681fbd827c", alt:"Vidéo : publicité « Come and Say G'day » de Tourism Australia", legende:"Watch the video! Si elle ne s'affiche pas, ouvre-la dans un nouvel onglet.",
      source:{ texte:"Tourism Australia, « Come and Say G'day », sur YouTube", lien:"https://www.youtube.com/watch?v=DEjgK96R0GA" } },
    etapes: [
      { titre:"Before watching", icone:"🔮", activites: [
        { type:"questions", titre:"1. Tourism in Australia", consigne:"The title is « Tourism in Australia: Come and Say G'day ». What is it about?", consigneFr:"Le titre est « Tourism in Australia: Come and Say G'day ». De quoi va-t-on parler ?", items:[
          {q:"I think the video is about…", r:"Proposition : it's an advert about tourism in Australia. It invites tourists to come and visit the country."},
          {q:"What does « G'day » mean?", r:"G'day = Good day = Bonjour ! en anglais australien."} ]}
      ]},
      { titre:"Watch and note", icone:"🎧", activites: [
        { type:"questions", titre:"1. First viewing", consigne:"First viewing: don't write anything. Then say what you remember.", consigneFr:"Première écoute : sans rien noter. Ensuite, dis ce que tu as retenu.", items:[
          {q:"What type of document is it?", r:"It's an advert (a commercial) for tourism in Australia."},
          {q:"Who are the characters?", r:"Proposition : a kangaroo and a unicorn."},
          {q:"What did you see or hear?"} ]},
        { type:"questions", titre:"2. Second viewing: complete the table", consigne:"Second viewing: complete each column with what you see or hear.", consigneFr:"Deuxième écoute : complète chaque colonne avec ce que tu vois ou entends.", items:[
          {q:"ACTIVITIES (what can you do?)"},
          {q:"PLACES (where?)"},
          {q:"ADJECTIVES (to describe)"},
          {q:"AUSTRALIAN DIALECT / HISTORY"} ]}
      ]},
      { titre:"Grammar: can", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-can-aus"] },
        { type:"trous", titre:"1. What can we do in Australia?", consigne:"Complete with can + a verb from the list: surf, see, swim, visit, eat, hike.", consigneFr:"Complète avec can + un verbe de la liste : surf, see, swim, visit, eat, hike.", items:[
          {p:"In Sydney, we ___ the Opera House.", a:"visit", r:["can visit"], e:"can + base verbale."},
          {p:"At Bondi Beach, you ___ on big waves.", a:"surf", r:["can surf"], e:"can + base verbale."},
          {p:"In the Great Barrier Reef, tourists ___ with colourful fish.", a:"swim", r:["can swim"], e:"can + base verbale."},
          {p:"Around Uluru, people ___ on the trails.", a:"hike", r:["can hike"], e:"can + base verbale."},
          {p:"On Kangaroo Island, you ___ kangaroos and koalas.", a:"see", r:["can see"], e:"can + base verbale."},
          {p:"In Australia, you ___ pavlova and lamingtons.", a:"eat", r:["can eat"], e:"can + base verbale."} ]},
        { type:"redaction", titre:"2. In Australia, we can…", consigne:"What can you do in Australia, and in the city? Write at least 5 sentences with can.", consigneFr:"Que peut-on faire en Australie, et en ville ? Écris au moins 5 phrases avec can.",
          amorces:["In Australia, we can…","In Sydney, you can…","Tourists can…","You can also…"],
          criteres:[
            {label:"J'utilise can au moins 4 fois", mots:["can"], min:1},
            {label:"Je cite des lieux", mots:["sydney","melbourne","perth","uluru","reef","beach","brisbane","outback","city"], min:2},
            {label:"Je cite des activités", mots:["surf","swim","visit","see","hike","eat","snorkel","dive","watch","climb","explore"], min:3} ]}
      ]}
    ]
  },

  // ---------- Séance 7 : Visiting Australian cities ----------
  perth: {
    titre: "Best in Travel: a day in Perth",
    icone: "🌏",
    intro: "Une page du guide Lonely Planet : le programme d'une journée à Perth. C'est le modèle de ta tâche finale ! Clique sur le document pour l'agrandir. 🏉 Fun fact: Australian football (« footy ») is very different from soccer and rugby.",
    vocab: "🌏 Doc 5 · A day in Perth",
    doc: { type:"image", src:"documents/australia/lonely-planet-perth.jpg", alt:"Infographie « Day 1 » du Lonely Planet : Perth park perfection (Kings Park), Aboriginal culture (WA Museum Boola Bardip), Spectator sport (un match de football australien), Swan River dining (poisson et vue sur la rivière).", legende:"Read the tour! Clique sur l'image pour l'agrandir.",
      source:{ texte:"Lonely Planet, Best in Travel 2023 (photos : Ronan O'Connell ; Daniel Carson / Getty Images)" } },
    etapes: [
      { titre:"Read and understand", icone:"📖", activites: [
        { type:"qcm", titre:"1. What type of document is it?", consigne:"Look at the layout.", consigneFr:"Regarde la mise en page.", items:[
          {q:"This document is…", c:["a newspaper article","an infographic / a day tour plan","a poem"], r:1, e:"An infographic: a plan for one day, with titles, short texts and photos."},
          {q:"It is about…", c:["Sydney","Perth","Melbourne"], r:1, e:"Perth, in Western Australia (WA)."} ]},
        { type:"relie", titre:"2. Find a synonym", consigne:"Find a synonym for each difficult word.", consigneFr:"Trouve un synonyme pour chaque mot difficile.", paires:[
          ["to wander","to walk slowly, without a goal"],["wildlife","wild animals"],["the lore","the stories and traditional knowledge"],["the roar","a very loud noise"],["to admire","to look at with pleasure"],["fans","people who love a team"] ]},
        { type:"relie", titre:"3. The activities of the day", consigne:"Match each title in the guide with the activity.", consigneFr:"Relie chaque titre du guide à l'activité proposée.", paires:[
          ["Perth park perfection","walk in Kings Park and admire flora, wildlife and city views"],
          ["Aboriginal culture","learn the lore, history and traditions at the WA Museum"],
          ["Spectator sport","watch an Australian football match with 60,000 fans"],
          ["Swan River dining","eat grilled barramundi fish with a view"] ]},
        { type:"questions", titre:"4. Your own titles", consigne:"Invent another title for each activity.", consigneFr:"Invente un autre titre pour chaque activité.", items:[
          {q:"Activity 1 (Kings Park):", r:"Proposition : A walk in the park"},
          {q:"Activity 2 (the museum):", r:"Proposition : Meet the first Australians"},
          {q:"Activity 3 (the match):", r:"Proposition : Footy fever!"},
          {q:"Activity 4 (the restaurant):", r:"Proposition : Dinner by the river"} ]}
      ]},
      { titre:"Grammar: the imperative", icone:"✏️", activites: [
        { type:"classe", titre:"1. What is this form?", consigne:"These verbs come from the document. Are they in the imperative (an order, a piece of advice) or not?", consigneFr:"Ces verbes viennent du document. Sont-ils à l'impératif (un ordre, un conseil) ou non ?", categories:["Imperative","Not imperative"], items:[
          ["Wander in Perth's Kings Park",0],["admire 3000 species",0],["Head to the WA Museum",0],["join the roar of 60,000 fans",0],["fans watching a match",1],["pork belly is memorable",1] ]},
        { type:"grammaire", titre:"La leçon", ids:["g-imperatif"] },
        { type:"trous", titre:"2. Choose the right verb", consigne:"Choose the right verb and put it in the imperative: wait, give, ask, come, close.", consigneFr:"Choisis le bon verbe et mets-le à l'impératif : wait, give, ask, come, close.", items:[
          {p:"___ a minute.", a:"wait / give / ask / come / close", r:["Wait","wait"], e:"Wait a minute = attends une minute."},
          {p:"___ over here, please.", a:"wait / give / ask / come / close", r:["Come","come"], e:"Come over here = viens par ici."},
          {p:"___ the door when you go outside.", a:"wait / give / ask / come / close", r:["Close","close"], e:"Close the door = ferme la porte."},
          {p:"___ your teacher.", a:"wait / give / ask / come / close", r:["Ask","ask"], e:"Ask your teacher = demande à ton professeur."},
          {p:"___ me your phone number so that I can call you.", a:"wait / give / ask / come / close", r:["Give","give"], e:"Give me = donne-moi."} ]},
        { type:"trous", titre:"3. Negative imperative", consigne:"Put the verbs in the negative imperative.", consigneFr:"Mets les verbes à la forme négative de l'impératif.", items:[
          {p:"___ so hard.", a:"work", r:["Don't work","don't work","Do not work"], e:"Don't + base verbale."},
          {p:"___ there.", a:"go", r:["Don't go","don't go","Do not go"], e:"Don't go."},
          {p:"___ so rude.", a:"be", r:["Don't be","don't be","Do not be"], e:"Don't be."},
          {p:"___ to tidy up your room.", a:"forget", r:["Don't forget","don't forget","Do not forget"], e:"Don't forget."},
          {p:"___ inside the building.", a:"smoke", r:["Don't smoke","don't smoke","Do not smoke"], e:"Don't smoke."} ]},
        { type:"trous", titre:"4. Let's…", consigne:"To say « we » (let's go!), put Let's before the base verb.", consigneFr:"Pour dire « nous » (allons-y !), on met Let's devant la base verbale.", items:[
          {p:"___ to the beach!", a:"go", r:["Let's go","let's go"], e:"Let's + base verbale."},
          {p:"___ a kangaroo burger!", a:"try", r:["Let's try","let's try"], e:"Let's try."},
          {p:"___ the Opera House tomorrow.", a:"visit", r:["Let's visit","let's visit"], e:"Let's visit."} ]}
      ]},
      { titre:"Final task", icone:"🏁", activites: [
        { type:"redaction", titre:"Your 3-day tour of Australia", consigne:"You are a travel agent. Organise a 3-day trip for tourists arriving in Australia. For each day, give the time, a title and a short description of each activity, the food and what they will see. Then make it look like an infographic (Canva / Word).", consigneFr:"Tu es agent de voyages. Organise un séjour de 3 jours pour des touristes qui arrivent en Australie. Pour chaque jour, donne l'heure, un titre et une courte description de chaque activité, de la nourriture et de ce qu'ils pourront voir. Ensuite, mets-le en page comme une infographie (Canva / Word).",
          amorces:["Day 1 – Sydney","9 am: …","Visit…","Don't forget to…","In the afternoon, you can…","Taste…","Let's…"],
          criteres:[
            {label:"J'organise 3 jours", mots:["day 1","day 2","day 3"], min:3},
            {label:"J'utilise l'impératif", mots:["visit","discover","enjoy","taste","admire","head to","join","wander","try","don't","let's","explore","come"], min:3},
            {label:"J'utilise can", mots:["can"], min:1},
            {label:"J'utilise un superlatif", mots:["the most","the best","biggest","largest","the least","-est"], min:1},
            {label:"Je donne des horaires", mots:["am","pm","o'clock","morning","afternoon","evening"], min:2} ]},
        { type:"oral", titre:"Present your tour", consigne:"Present the first day of your trip orally, like a real travel agent.", consigneFr:"Présente le premier jour de ton séjour à l'oral, comme un vrai agent de voyages.", aide:["Welcome to Australia!","On day 1, we are visiting…","First, …","Then, …","Don't forget your sun cream!"] }
      ]}
    ]
  }
};
