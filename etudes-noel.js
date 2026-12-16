// ===== Pages d'étude · B1-B2 · Thème 3 : Christmas: lost in consumerism? =====
// Même format que etudes-data.js (types d'activités décrits dans etude.js).
ETUDES["b1-3"] = {
  // ===== Document 1 : vidéo d'introduction du film « The Grinch » =====
  grinch: {
    titre: "The Grinch: the opening of the film",
    icone: "🎬",
    intro: "Le début du film « The Grinch ». Qui est ce personnage vert, et pourquoi déteste-t-il autant Noël ?",
    vocab: "🎬 Doc 1 · The Grinch",
    doc: { type:"video", src:"https://ladigitale.dev/digiview/#/v/32aa8ea721bf41c5", alt:"Extrait vidéo : le début du film The Grinch", legende:"Regarde l'extrait trois fois : une première fois sans rien noter, une deuxième fois pour remplir le tableau, une troisième fois en te concentrant sur la consommation." },
    etapes: [
      { titre:"Before watching", icone:"🔮", activites: [
        { type:"questions", titre:"1. Who is he?", consigne:"Look at the picture of the Grinch dressed up as Santa (in the video) and make hypotheses about the story.", consigneFr:"Regarde l'image du Grinch déguisé en Père Noël (dans la vidéo) et fais des hypothèses sur l'histoire.", items:[
          {q:"Who is this character? What does he look like?", r:"He's the Grinch. He's a green, hairy creature. He looks ugly, angry and mean, and he is dressed as Santa Claus."},
          {q:"What do you think the story is about?", r:"I think it's a Christmas movie about a monster who hates Christmas and wants to steal it from the people in his town."} ]},
        { type:"qcm", titre:"2. Are those words real?", consigne:"Dr. Seuss makes up lots of words! Do these words really exist in English?", consigneFr:"Dr. Seuss invente beaucoup de mots ! Ces mots existent-ils vraiment en anglais ?", items:[
          {q:"Whoville", c:["Real word","Invented word"], r:1, e:"Whoville is the invented town of the Whos."},
          {q:"grumpy", c:["Real word","Invented word"], r:0, e:"grumpy = grincheux. It's a real word!"},
          {q:"Grinch", c:["Real word","Invented word"], r:1, e:"Invented by Dr. Seuss in 1957… but today “a grinch” means someone who hates Christmas!"},
          {q:"tinsel", c:["Real word","Invented word"], r:0, e:"tinsel = les guirlandes brillantes."},
          {q:"Who-pudding", c:["Real word","Invented word"], r:1, e:"An invented Christmas dish of the Whos."},
          {q:"jolly", c:["Real word","Invented word"], r:0, e:"jolly = joyeux. « Holly, jolly Christmas »."} ]}
      ]},
      { titre:"Watching", icone:"🎧", activites: [
        { type:"questions", titre:"1. First viewing", consigne:"First viewing: don't take any notes. Then answer with what you remember.", consigneFr:"Première écoute, sans prendre de notes. Puis réponds avec ce que tu as retenu.", items:[
          {q:"What type of document is it?", r:"It's an extract from an animated film: the opening of “The Grinch”."},
          {q:"What is the theme of the document?", r:"It's about Christmas, and about a character who hates Christmas and the people who celebrate it."},
          {q:"Were your hypotheses right?", r:"Yes: the Grinch is a mean, lonely creature who hates Christmas."} ]},
        { type:"questions", titre:"2. Second viewing: fill in the table", consigne:"Second viewing: take notes in the three columns (who? what? where? how?).", consigneFr:"Deuxième écoute : prends des notes dans les trois colonnes (qui ? quoi ? où ? comment ?).", items:[
          {q:"Christmas elements (what you see and hear)", r:"Proposition : Christmas trees, lights, decorations, presents, snow, songs, a big crowd shopping in Whoville…"},
          {q:"Characters", r:"Proposition : the Grinch, his dog Max, the Whos (the inhabitants of Whoville)…"},
          {q:"Opinions / feelings", r:"Proposition : the Whos are happy, excited and jolly; the Grinch is grumpy, annoyed, angry and lonely. He hates the noise and the crowds."} ]},
        { type:"classe", titre:"3. Third viewing: who feels what?", consigne:"Sort each adjective: does it describe the Grinch or the Whos?", consigneFr:"Range chaque adjectif : décrit-il le Grinch ou les Whos ?", categories:["The Grinch","The Whos"], items:[
          ["grumpy",0],["lonely",0],["mean",0],["annoyed",0],["bitter",0],["jolly",1],["excited",1],["noisy",1],["cheerful",1],["generous",1] ]},
        { type:"questions", titre:"4. Focus on consumption", consigne:"Third viewing: focus on what shows that people consume a lot at Christmas (pictures, words).", consigneFr:"Troisième écoute : concentre-toi sur ce qui montre que l'on consomme beaucoup à Noël (images, paroles).", items:[
          {q:"What shows that people buy a lot at Christmas?", r:"Proposition : the shops are full, people carry lots of bags and presents, there are huge decorations and lights everywhere, everything is about buying more."},
          {q:"Why do you think the Grinch hates Christmas?", r:"I think he hates the noise, the crowds and the excess. Maybe he is also lonely and sad because he has no one to celebrate with."} ]}
      ]},
      { titre:"What's the message?", icone:"💬", activites: [
        { type:"qcm", titre:"Check your understanding", items:[
          {q:"What type of document is it?", c:["A documentary","An extract from an animated film","An advert"], r:1, e:"It's the opening of the film “The Grinch”."},
          {q:"Who are the Whos?", c:["The Grinch's family","The inhabitants of Whoville","Santa's elves"], r:1, e:"The Whos live in Whoville, at the bottom of the Grinch's mountain."},
          {q:"What is the atmosphere in Whoville?", c:["Sad and quiet","Festive, noisy and colourful","Dangerous"], r:1, e:"Everybody is preparing Christmas with joy and lots of decorations."},
          {q:"What could be the message of the film?", c:["Christmas is only about presents","Christmas is about sharing and being together, not about buying","Christmas is boring"], r:1, e:"The film criticises the excess of Christmas and reminds us of its real values."} ]},
        { type:"redaction", titre:"Trace écrite : What's the message of The Grinch?", sujet:"In 4 or 5 sentences, present the document: type of document, characters, atmosphere and message.", mots:"50 à 70 mots",
          amorces:["This document is an extract from…","The main character is…","The Whos are…","The atmosphere is…","The Grinch hates Christmas because…","I think the message is…"],
          criteres:[
            {label:"Je présente le document (type, personnages)", mots:["extract","film","movie","animated","character","the grinch","the whos"], min:2},
            {label:"J'utilise au moins 4 mots du vocabulaire", mots:["grumpy","lonely","mean","jolly","noisy","presents","decorations","shopping","christmas","hate","steal","crowd"], min:4},
            {label:"Je donne mon avis sur le message", mots:["i think","in my opinion","the message","i believe"], min:1} ]}
      ]}
    ]
  },

  // ===== Document 2 : article sur le Boxing Day =====
  boxingday: {
    titre: "What is Boxing Day?",
    icone: "📰",
    intro: "Un article de presse sur le 26 décembre : d'où vient le Boxing Day, et comment est-il devenu une grande journée de soldes ?",
    vocab: "📰 Doc 2 · Boxing Day",
    doc: { type:"texte", parties: [
      {h:"What is Boxing Day: Origins, traditions, and evolving celebrations explained"},
      {h:"1. What is the origin of Boxing Day?"},
      {p:"Boxing Day, hailing from Victorian England, extends beyond the boxing sport association. Its nomenclature originated when the affluent boxed surplus items for the less fortunate. Servants, lauded for their toil, received 'special boxes' filled with treats. Concurrently, maritime tradition saw ships carrying sealed boxes of fortunes destined for the needy."},
      {h:"2. How has Boxing Day evolved commercially?"},
      {p:"The historical essence of Boxing Day has morphed with time into a commercial spectacle. Beyond traditional festivities, it has become a significant shopping day. Retailers entice consumers with substantial discounts both in physical stores and online, commencing as early as Christmas Eve."},
      {p:"The commercial evolution has stirred debates, raising concerns about consumerism overshadowing the holiday's historical significance. The focus has shifted from benevolence and charity to consumer spending, marking a noteworthy shift in the day's ethos."},
      {p:"Boxing Day's journey from its altruistic origins to its global eminence and commercial makeover paints a vivid portrait of a holiday evolving across time and culture. Anchored in historical benevolence yet infused with contemporary dynamics, its narrative weaves together charitable legacies, diverse festivities, sporting fervor, and a burgeoning commercial landscape, marking it as a dynamic and evolving cultural phenomenon."}
    ]},
    source: { texte:"article de presse publié le 26 décembre 2023 (« What is Boxing Day: Origins, traditions, and evolving celebrations explained »)" },
    etapes: [
      { titre:"Before reading", icone:"🔮", activites: [
        { type:"questions", titre:"1. “Boxing Day”?", consigne:"Before reading: what do you think Boxing Day is?", consigneFr:"Avant de lire : d'après toi, qu'est-ce que le Boxing Day ?", items:[
          {q:"What do you think Boxing Day is?", r:"I think it is a holiday in Britain on 26th December. Maybe it has something to do with boxes… or with the sport!"} ]},
        { type:"relie", titre:"2. Match the words to their synonyms", consigne:"These tricky words appear in the text: match each one with a simpler synonym.", consigneFr:"Ces mots difficiles sont dans le texte : relie-les à un synonyme plus simple.", paires:[
          ["affluent","rich"],["the less fortunate","the poor"],["toil","hard work"],["to entice","to attract"],["substantial","big, important"],["to commence","to start"],["benevolence","kindness"],["to morph into","to turn into"] ]}
      ]},
      { titre:"Reading", icone:"🔍", activites: [
        { type:"cherche", titre:"1. Find these words in the text", consigne:"Type the English word from the text. Once it's correct, click on « Dans le texte » to see it highlighted.", consigneFr:"Écris le mot anglais du texte. Quand il est juste, clique sur « Dans le texte » pour le voir.", mots:[
          ["les domestiques",["servants"]],["des friandises",["treats"]],["les commerçants",["retailers"]],["des réductions",["discounts"]],["les consommateurs",["consumers"]],
          ["la veille de Noël",["christmas eve"]],["la charité",["charity"]],["les dépenses",["spending"]],["un héritage (des héritages)",["legacies","legacy"]],["les festivités",["festivities"]] ]},
        { type:"surligne", titre:"2. Highlight the key elements", consigne:"Pick a colour, then click on the words: green for generosity (the origins), red for business (today).", consigneFr:"Choisis une couleur puis clique sur les mots : en vert ce qui parle de générosité (les origines), en rouge ce qui parle de commerce (aujourd'hui).", categories:[
          {nom:"Generosity", couleur:"#6f8f62", mots:["boxed","less","fortunate","servants","treats","needy","benevolence","charity","altruistic","charitable","legacies"]},
          {nom:"Commerce", couleur:"#b4483a", mots:["commercial","spectacle","shopping","retailers","entice","consumers","discounts","stores","online","consumerism","spending","makeover"]} ]},
        { type:"qcm", titre:"3. Who? Where? When? What?", items:[
          {q:"Where does Boxing Day come from?", c:["Victorian England","Australia","the United States"], r:0, e:"« hailing from Victorian England »."},
          {q:"Who received boxes?", c:["the affluent","servants and the less fortunate","retailers"], r:1, e:"« the affluent boxed surplus items for the less fortunate. Servants… received 'special boxes' »."},
          {q:"When do the sales start?", c:["on Boxing Day only","as early as Christmas Eve","in January"], r:1, e:"« commencing as early as Christmas Eve »."},
          {q:"What is the topic of paragraph 2?", c:["The sport of boxing","How Boxing Day has become commercial","Maritime traditions"], r:1, e:"« How has Boxing Day evolved commercially? »"} ]},
        { type:"qcm", titre:"4. Right or wrong?", items:[
          {q:"Boxing Day is named after the sport.", c:["Right","Wrong"], r:1, e:"It « extends beyond the boxing sport association »: the name comes from the boxes given to the poor."},
          {q:"Ships used to carry boxes for poor people.", c:["Right","Wrong"], r:0, e:"« ships carrying sealed boxes of fortunes destined for the needy »."},
          {q:"Today, Boxing Day is a big shopping day.", c:["Right","Wrong"], r:0, e:"« it has become a significant shopping day »."},
          {q:"Everybody is happy with this evolution.", c:["Right","Wrong"], r:1, e:"« The commercial evolution has stirred debates »."},
          {q:"Today the focus is more on charity than on spending.", c:["Right","Wrong"], r:1, e:"« The focus has shifted from benevolence and charity to consumer spending »."} ]}
      ]},
      { titre:"Pronunciation: the Lion rule", icone:"🔊", activites: [
        { type:"grammaire", titre:"La règle du lion", ids:["g-lion"] },
        { type:"phono", titre:"Find the stressed syllable", consigne:"Listen to each word (🔊) and click on the stressed syllable (the one just before -ion, -ial, -ian…), then check.", consigneFr:"Écoute chaque mot (🔊) et clique sur la syllabe accentuée (celle juste avant -ion, -ial, -ian…), puis vérifie.", mots:[
          {mot:"tradition", syll:["tra","di","tion"], schwa:[1]}, {mot:"commercial", syll:["com","mer","cial"], schwa:[1]},
          {mot:"special", syll:["spe","cial"], schwa:[0]}, {mot:"substantial", syll:["sub","stan","tial"], schwa:[1]},
          {mot:"evolution", syll:["e","vo","lu","tion"], schwa:[2]}, {mot:"association", syll:["as","so","ci","a","tion"], schwa:[3]},
          {mot:"Victorian", syll:["Vic","to","rian"], schwa:[1]}, {mot:"celebration", syll:["ce","le","bra","tion"], schwa:[2]} ]}
      ]},
      { titre:"Grammar: the present perfect", icone:"✏️", activites: [
        { type:"clic", titre:"1. Spot the present perfect", consigne:"In the text, click on the past participles of the verbs in the present perfect (has + past participle), then check.", consigneFr:"Dans le texte, clique sur les participes passés des verbes au present perfect (has + participe passé), puis vérifie.", cibles:["morphed","become","stirred","shifted"], bonus:["evolved"],
          e:"has morphed, has become, has stirred, has shifted (et « How has Boxing Day evolved » dans le titre). On utilise le present perfect car ces changements ont commencé dans le passé et ont un résultat aujourd'hui." },
        { type:"grammaire", titre:"La leçon", ids:["g-pp"] },
        { type:"trous", titre:"2. Present perfect or past simple?", consigne:"Put the verb in the present perfect or the simple past.", consigneFr:"Conjugue le verbe au present perfect ou au prétérit.", items:[
          {p:"In Victorian England, rich people ___ boxes to the poor.", a:"give", r:["gave"], e:"Moment passé terminé → prétérit."},
          {p:"Boxing Day ___ a big shopping day.", a:"become", r:["has become"], e:"Changement avec un résultat aujourd'hui → present perfect."},
          {p:"Shops ___ their sales yet.", a:"not / start", r:["haven't started","have not started"], e:"yet → present perfect."},
          {p:"Last year, I ___ a new coat in the sales.", a:"buy", r:["bought"], e:"last year → prétérit."},
          {p:"The focus ___ from charity to spending.", a:"shift", r:["has shifted"], e:"Évolution jusqu'à aujourd'hui → present perfect."},
          {p:"I ___ never ___ to London on Boxing Day.", a:"be (en un seul trou : have + never + been)", r:["have never been"], e:"have + never + been."} ]}
      ]},
      { titre:"Writing: mediation", icone:"🖊️", activites: [
        { type:"redaction", titre:"Explain Boxing Day in your own words", consigne:"Rephrase the article in your own words, as if you were explaining it to a classmate.", consigneFr:"Reformule l'article avec tes propres mots, comme si tu l'expliquais à un camarade.", mots:"60 à 90 mots",
          choix:[
            {titre:"Paragraph 1: the origins", sujet:"Explain where Boxing Day comes from and why it is called “Boxing” Day.", amorces:["Boxing Day comes from…","It is called Boxing Day because…","Rich people used to…","Servants received…"]},
            {titre:"Paragraph 2: a commercial day", sujet:"Explain how Boxing Day has changed and why some people criticise it.", amorces:["Today, Boxing Day has become…","Shops have…","Some people think that…","The focus has shifted from…"]} ],
          criteres:[
            {label:"J'utilise au moins 2 verbes au present perfect", mots:["has become","has changed","has shifted","has evolved","have become","have started","has turned","have offered","has morphed"], min:2},
            {label:"J'utilise au moins 4 mots du vocabulaire du document", mots:["servants","poor","rich","boxes","treats","charity","shopping","discounts","retailers","consumers","sales","consumerism","generosity"], min:4},
            {label:"Je relie mes idées (because, but, today, however…)", mots:["because","but","today","however","so","nowadays"], min:2} ]}
      ]}
    ]
  },

  // ===== Document 3 : dessin de presse « Happy Holidays » =====
  cartoon: {
    titre: "Season's greedies",
    icone: "🖼️",
    intro: "Un dessin de presse en deux images. Un homme change la banderole « Happy Holidays »… mais la nouvelle version est-elle vraiment meilleure ?",
    vocab: "🖼️ Doc 3 · The cartoon",
    doc: { type:"image", src:"documents/christmas/cartoon-consumerism.jpg", alt:"Dessin en deux cases. À gauche, un homme sur une échelle accroche une banderole « Happy Holidays » ; un passant crie « I'm sick of all this political correctness! Can we just call it what it is??? ». À droite, la banderole dit « Happy Make-Your-Kids-Into-Greedy-Little-Materialistic-Consumption-Addicts Day! » et l'homme demande « Better? ».", legende:"Dessin de presse signé Crowson, The Wichita Eagle (2005)." },
    etapes: [
      { titre:"Before looking", icone:"🔮", activites: [
        { type:"questions", titre:"1. Is Christmas only celebrated by Christians?", consigne:"Think it over and give your opinion in a few words.", consigneFr:"Réfléchis et donne ton avis en quelques mots.", items:[
          {q:"Is Christmas only celebrated by Christians?", r:"No, it isn't. Today many people celebrate Christmas even if they are not religious: it's a time to be with family, give presents and have a nice meal."},
          {q:"Why do some people say “Happy Holidays” instead of “Merry Christmas”?", r:"Because not everybody is Christian: “Happy Holidays” includes everybody, whatever their religion."} ]},
        { type:"relie", titre:"2. Find the antonym", consigne:"These words appear in the cartoon: match each one with its opposite.", consigneFr:"Ces mots sont dans le dessin : relie chacun à son contraire.", paires:[
          ["greedy","generous"],["little","big"],["materialistic","spiritual"],["sick of","fond of"],["better","worse"] ]}
      ]},
      { titre:"Describe the cartoon", icone:"🔍", activites: [
        { type:"qcm", titre:"1. Source and type of document", items:[
          {q:"What type of document is it?", c:["A photo","A cartoon (dessin de presse)","An advert"], r:1, e:"It's a cartoon published in a newspaper."},
          {q:"How many pictures are there?", c:["one","two","three"], r:1, e:"Two panels: before and after."},
          {q:"Where was it published?", c:["The Wichita Eagle, a US newspaper","The Times","A school book"], r:0, e:"You can read “The Wichita Eagle” and the date (2005) along the right-hand edge of the drawing."} ]},
        { type:"questions", titre:"2. Left panel", consigne:"Describe the left-hand panel.", consigneFr:"Décris la case de gauche.", items:[
          {q:"What can you see?", r:"A man is standing on a ladder against a lamppost. He is hanging a banner which says “Happy Holidays”. It's snowing. Another man is shouting at him."},
          {q:"What is the man in the street angry about?", r:"He's sick of “political correctness”: he wants the banner to say “Merry Christmas” instead of “Happy Holidays”. He wants to “call it what it is”."} ]},
        { type:"questions", titre:"3. Right panel", consigne:"Describe the right-hand panel.", consigneFr:"Décris la case de droite.", items:[
          {q:"What has changed?", r:"The banner now says “Happy Make-Your-Kids-Into-Greedy-Little-Materialistic-Consumption-Addicts Day!”. The man on the ladder asks “Better?”."},
          {q:"Why is it funny (ironic)?", r:"The man in the street wanted the real name of the holiday (Christmas, a religious celebration). The man on the ladder says what Christmas really is today: a day where children become greedy and addicted to buying things."},
          {q:"What does “Season's greedies” mean? Which expression does it imitate?", r:"It imitates “Season's greetings”. “Greedies” comes from “greedy”: Christmas has become the season of greed."} ]},
        { type:"classe", titre:"4. Religious or commercial?", consigne:"Sort each element: is it linked to the religious side of Christmas or to its commercial side?", consigneFr:"Range chaque élément : est-ce lié au côté religieux de Noël ou à son côté commercial ?", categories:["Religious","Commercial"], items:[
          ["the birth of Jesus",0],["going to church",0],["Christmas carols",0],["the nativity scene",0],
          ["greedy kids",1],["consumption addicts",1],["the sales",1],["Boxing Day shopping",1],["materialistic gifts",1] ]}
      ]},
      { titre:"Grammar: nouns in -ness", icone:"✏️", activites: [
        { type:"grammaire", titre:"La leçon", ids:["g-ness"] },
        { type:"trous", titre:"Transform the adjective into a noun", consigne:"Add -ness (watch out: y turns into i).", consigneFr:"Ajoute -ness (attention au y qui devient i).", items:[
          {p:"correct → political ___", a:"-ness", r:["correctness"], e:"political correctness = le politiquement correct."},
          {p:"greedy → ___", a:"-ness", r:["greediness"], e:"y → i."},
          {p:"happy → ___", a:"-ness", r:["happiness"], e:"y → i."},
          {p:"kind → ___", a:"-ness", r:["kindness"], e:"la gentillesse."},
          {p:"ill → ___", a:"-ness", r:["illness"], e:"la maladie."},
          {p:"blind → ___", a:"-ness", r:["blindness"], e:"la cécité."},
          {p:"deaf → ___", a:"-ness", r:["deafness"], e:"la surdité."},
          {p:"mad → ___", a:"-ness", r:["madness"], e:"la folie."},
          {p:"forgive → ___", a:"-ness", r:["forgiveness"], e:"le pardon."},
          {p:"selfish → ___", a:"-ness", r:["selfishness"], e:"l'égoïsme."} ]},
        { type:"phono", titre:"Reminder: the Lion rule", consigne:"Click on the stressed syllable of these words from the topic.", consigneFr:"Clique sur la syllabe accentuée de ces mots du thème.", mots:[
          {mot:"consumption", syll:["con","sump","tion"], schwa:[1]}, {mot:"religion", syll:["re","li","gion"], schwa:[1]},
          {mot:"religious", syll:["re","li","gious"], schwa:[1]}, {mot:"addiction", syll:["ad","dic","tion"], schwa:[1]} ]}
      ]},
      { titre:"Writing", icone:"🖊️", activites: [
        { type:"redaction", titre:"Is Christmas all about religion today?", sujet:"Give your opinion in 5 or 6 sentences. Use nouns in -ness and the present perfect.", mots:"60 à 90 mots",
          amorces:["Christmas used to be…","Today, Christmas has become…","For many people, it is about…","Greediness…","Happiness doesn't come from…","In my opinion,…"],
          criteres:[
            {label:"J'utilise au moins 2 noms en -ness", mots:["greediness","happiness","kindness","selfishness","correctness","sadness","loneliness","madness","forgiveness","goodness","generousness"], min:2},
            {label:"J'utilise au moins 1 verbe au present perfect", mots:["has become","has changed","have become","has turned","has lost","have forgotten","has evolved"], min:1},
            {label:"J'utilise au moins 3 mots du vocabulaire", mots:["religious","religion","commercial","consumption","greedy","materialistic","presents","shopping","family","values","church"], min:3},
            {label:"Je donne mon avis", mots:["i think","in my opinion","i believe","in my view"], min:1} ]}
      ]}
    ]
  },

  // ===== Document 4 : extrait du poème « How the Grinch Stole Christmas » =====
  poeme: {
    titre: "How the Grinch Stole Christmas",
    icone: "📜",
    intro: "Un extrait du conte en vers de Dr. Seuss (1957). Le Grinch a volé tous les cadeaux de Whoville… mais Noël arrive quand même !",
    vocab: "📜 Doc 4 · The Grinch poem",
    doc: { type:"texte", poeme:true, parties: [
      {h:"Excerpt from “How the Grinch Stole Christmas”, by Dr. Seuss"},
      {p:"The Grinch hated the Who's down in Who-ville they say,\nso he snuck down in secret, early Christmas day.\nHe stole all their presents, he stole all their wrapping,\nhe stole all their food, all their tinsel and trappings.\nThen he took it all up to the top of Mt. Crumpit,\npacked high on his sleigh, he was ready to dump it."},
      {p:"He stared down at Who-ville!\nThe Grinch popped his eyes!\nThen he shook!\nWhat he saw was a shocking surprise!"},
      {p:"Every Who down in Who-ville, the tall and the small,\nWas singing! Without any presents at all!\nHe hadn't stopped Christmas from coming!\nIt came!\nSomehow or other, it came just the same!"},
      {p:"And the Grinch, with his Grinch-feet ice-cold in the snow,\nStood puzzling and puzzling: 'How could it be so?'\n'It came without ribbons! It came without tags!'\n'It came without packages, boxes or bags!'\nAnd he puzzled three hours, till his puzzler was sore.\nThen the grinch thought of something he hadn't before!\n'Maybe Christmas,' he thought, 'doesn't come from a store.'\n'Maybe Christmas ... perhaps ... means a little bit more!'"},
      {p:"And what happened then ...?\nWell ... in Who-ville they say\nThat the Grinch's small heart\nGrew three sizes that day!"}
    ]},
    source: { texte:"Dr. Seuss, How the Grinch Stole Christmas! (Random House, 1957), extrait" },
    etapes: [
      { titre:"Before reading", icone:"🔮", activites: [
        { type:"questions", titre:"1. Read these two lines", consigne:"« Every Who down in Who-ville, the tall and the small, / Was singing! Without any presents at all! »", items:[
          {q:"What type of document is it? How do you know?", r:"It's a poem: there are lines, stanzas and rhymes (small / all)."},
          {q:"What do you think the poem is about?", r:"I think it's about the real values of Christmas: the Whos are happy and sing together even without presents."} ]},
        { type:"relie", titre:"2. Match the words and their meaning", paires:[
          ["a sleigh","a vehicle pulled by reindeer on the snow"],["wrapping","the paper around a present"],["a ribbon","a long thin piece of material to decorate a present"],["a tag","a small label with a name on it"],["tinsel","shiny decorations for the Christmas tree"],["a store","a shop"],["to steal","to take something that is not yours"] ]}
      ]},
      { titre:"Reading", icone:"🔍", activites: [
        { type:"ordre", titre:"1. Sum up the story", consigne:"Put the stages of the poem back in order (one sentence per stanza).", consigneFr:"Remets les étapes du poème dans l'ordre (une phrase par strophe).", items:[
          "The Grinch sneaks into Whoville and steals all the presents, food and decorations.",
          "He takes everything to the top of Mt. Crumpit and looks down at Whoville.",
          "He is shocked: the Whos are singing without any presents.",
          "He thinks for a long time and understands that Christmas doesn't come from a store.",
          "His small heart grows three sizes." ]},
        { type:"surligne", titre:"2. The rhymes", consigne:"Highlight in green the words that rhyme at the end of the lines, and in blue the repetitions (anaphoras).", consigneFr:"Surligne en vert les mots qui riment à la fin des vers, et en bleu les répétitions (anaphores).", categories:[
          {nom:"Rhymes", couleur:"#6f8f62", mots:["say","day","wrapping","trappings","crumpit","dump","eyes","surprise","small","all","same","snow","so","tags","bags","sore","before","store","more"]},
          {nom:"Repetitions", couleur:"#5f7fa0", mots:["stole","came","without","puzzling","maybe","christmas"]} ]},
        { type:"qcm", titre:"3. Check your understanding", items:[
          {q:"When does the Grinch go to Whoville?", c:["on Christmas Eve, at night","early on Christmas day","on Boxing Day"], r:1, e:"« early Christmas day »."},
          {q:"What does he want to do with the presents?", c:["give them back","dump them (throw them away)","sell them"], r:1, e:"« he was ready to dump it »."},
          {q:"How do the Whos react?", c:["They cry","They sing together","They call the police"], r:1, e:"« Was singing! Without any presents at all! »"},
          {q:"What does the Grinch understand?", c:["Christmas means more than presents","He needs to steal more","The Whos are rich"], r:0, e:"« Maybe Christmas… means a little bit more! »"},
          {q:"What does “his heart grew three sizes” mean?", c:["He became ill","He became kinder and more generous","He became angrier"], r:1, e:"A bigger heart = more love and generosity."} ]},
        { type:"questions", titre:"4. Poetry tools", consigne:"Spot the poetic devices.", consigneFr:"Repère les procédés poétiques.", items:[
          {q:"Find an anaphora (the same words at the beginning of several lines or phrases).", r:"« He stole all their presents, he stole all their wrapping, he stole all their food… » / « It came without ribbons! It came without tags! »"},
          {q:"Find an alliteration (the same sound repeated).", r:"« packed high on his sleigh » / « the tall and the small » / « puzzling and puzzling… his puzzler »."},
          {q:"Why do you think the poet uses so many exclamation marks?", r:"To show the Grinch's surprise and emotions, and to make the poem lively when we read it aloud."} ]}
      ]},
      { titre:"Final task: write a poem", icone:"🖊️", activites: [
        { type:"questions", titre:"1. What's the message?", consigne:"« 'Maybe Christmas,' he thought, 'doesn't come from a store.' / 'Maybe Christmas ... perhaps ... means a little bit more!' »", items:[
          {q:"Explain the message behind this passage.", r:"The Grinch understands that Christmas is not about buying presents in stores. It's about being together, sharing and loving each other."},
          {q:"What are the values at the heart of Christmas?", r:"Family, friendship, generosity, kindness, sharing, solidarity and happiness."} ]},
        { type:"redaction", titre:"2. Tâche finale : a poem against consumerism", consigne:"You are participating in a school contest to write the best poem denouncing consumerism during the Christmas holidays.", sujet:"Write a poem of 3 or 4 stanzas denouncing overconsumption at Christmas. Use rhymes, repetitions, and the grammar of the unit.", mots:"80 à 120 mots",
          amorces:["Every year at Christmas time,…","Shops have…","We buy, we buy, we buy…","Maybe Christmas…","Happiness doesn't come from…","Kindness…"],
          criteres:[
            {label:"J'utilise des répétitions (anaphore) et des rimes", mots:["we buy","maybe","without","every","more","store"], min:2},
            {label:"J'utilise au moins 1 verbe au present perfect", mots:["has become","have bought","has lost","have forgotten","has turned","have spent","has changed"], min:1},
            {label:"J'utilise au moins 1 nom en -ness", mots:["happiness","kindness","greediness","sadness","loneliness","selfishness","madness","goodness"], min:1},
            {label:"J'utilise au moins 4 mots du vocabulaire de Noël et de la consommation", mots:["presents","gifts","shopping","shops","store","consumers","buy","spend","money","greedy","sales","family","love","share","christmas","tree","ribbons","wrapping"], min:4} ]}
      ]}
    ]
  }
};

// ===== Coups de pouce et activités orales (ajoutés au thème Christmas) =====
(function(){
  const E = ETUDES["b1-3"];
  // Mots difficiles de l'article : soulignés dans le texte, explication au clic
  E.boxingday.doc.glossaire = {
    "hailing": "hailing from = qui vient de, originaire de",
    "nomenclature": "le nom (ici : le nom « Boxing Day »)",
    "affluent": "riche, aisé",
    "surplus": "en trop, en surplus",
    "fortunate": "less fortunate = les plus pauvres, les moins chanceux",
    "lauded": "félicité, remercié (= praised)",
    "toil": "le dur travail",
    "concurrently": "en même temps, à la même époque",
    "maritime": "de la mer, de la marine",
    "destined": "destiné à",
    "needy": "the needy = les pauvres, les gens dans le besoin",
    "essence": "l'esprit, le sens profond",
    "morphed": "s'est transformé (= changed)",
    "spectacle": "un grand spectacle, un événement",
    "retailers": "les commerçants, les magasins",
    "entice": "attirer, appâter",
    "commencing": "en commençant (= starting)",
    "stirred": "a provoqué, a lancé (des débats)",
    "overshadowing": "qui fait de l'ombre à, qui cache",
    "benevolence": "la bonté, la générosité",
    "noteworthy": "remarquable, important",
    "ethos": "les valeurs, l'esprit",
    "altruistic": "généreux, tourné vers les autres",
    "eminence": "la célébrité, l'importance",
    "makeover": "la transformation, le relooking",
    "anchored": "ancré, enraciné",
    "infused": "rempli de, imprégné de",
    "fervor": "la passion, l'enthousiasme",
    "burgeoning": "en plein essor, qui grandit vite"
  };
  // Version simplifiée de l'article (même contenu, mots plus simples)
  E.boxingday.doc.simple = [
    {h:"What is Boxing Day?"},
    {h:"1. Where does Boxing Day come from?"},
    {p:"Boxing Day started in England in the 19th century. It has nothing to do with the sport of boxing! Its name comes from the boxes that rich people filled with things they didn't need, and gave to poor people. Servants worked hard all year, so on 26th December they received special boxes with presents and food. At the same time, ships carried closed boxes of money for poor people."},
    {h:"2. How has Boxing Day changed?"},
    {p:"Over time, Boxing Day has become a big commercial event. Today it is one of the most important shopping days of the year. Shops offer big discounts, in stores and online, and sometimes the sales start on Christmas Eve."},
    {p:"Many people are not happy about this change. They think that shopping has become more important than the history of the day. People used to think about being generous and helping others; now they think about spending money."},
    {p:"So Boxing Day has changed a lot: it started as a day of generosity, and it has become a famous day of shopping. Today it mixes charity, family traditions, sport and a lot of shopping."}
  ];
  const oral = (doc, act) => E[doc].etapes.push({ titre:"Speak!", icone:"🎙️", activites:[act] });
  oral('grinch', { type:"oral", titre:"Present the Grinch", consigne:"Record yourself: introduce the Grinch and explain why he hates Christmas (30 seconds to 1 minute).", consigneFr:"Enregistre-toi : présente le personnage du Grinch et dis pourquoi il déteste Noël (30 secondes à 1 minute).",
    aide:["The Grinch is a green creature who…","He lives on Mount Crumpit…","He hates Christmas because…","I think he is…"] });
  oral('boxingday', { type:"oral", titre:"Read aloud", consigne:"Listen to the model, then read this passage aloud. Remember the « lion rule »: the stress never falls on the ending of words in -ion, -ic, -ical.", consigneFr:"Écoute le modèle, puis lis ce passage à voix haute. Attention à la règle du lion : l'accent tonique ne tombe pas sur la fin des mots en -ion, -ic, -ical.",
    modele:"The historical essence of Boxing Day has morphed with time into a commercial spectacle. Beyond traditional festivities, it has become a significant shopping day." });
  oral('cartoon', { type:"oral", titre:"Describe the cartoon", consigne:"Record yourself: describe the cartoon and explain its message (about 1 minute).", consigneFr:"Enregistre-toi : décris le dessin et explique son message (1 minute environ).",
    aide:["This is a cartoon by…","On the left, we can see…","On the right, the banner says…","The cartoonist criticizes…","I think the cartoonist wants to show that…"] });
  oral('poeme', { type:"oral", titre:"Recite the poem", consigne:"Listen to the model, then recite this stanza with expression. Keep the rhythm and the rhymes.", consigneFr:"Écoute le modèle, puis récite cette strophe en mettant le ton. Respecte bien le rythme et les rimes.", poeme:true,
    modele:"And the Grinch, with his Grinch-feet ice-cold in the snow,\nStood puzzling and puzzling: 'How could it be so?'\n'It came without ribbons! It came without tags!'\n'It came without packages, boxes or bags!'" });
})();
