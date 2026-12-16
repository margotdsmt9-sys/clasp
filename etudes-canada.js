// ===== Thème A1-A2 n°3 : Indigenous Canada (séquence 5e de Miss D) =====
// Problématique : Why is Canada defined as multicultural?
// Documents dans l'ordre du plan : la carte en perles → National Indigenous Peoples Day → Indigenous History Month (vidéo)
// → Canada Explore (vidéo) → les crosses de hockey → la fresque « Untethered ».
ETUDES["a1-3"] = {

  // ---------- Séance 1 : A complex Canada ----------
  carte: {
    titre: "A beaded map of Canada",
    icone: "🗺️",
    intro: "Une carte du Canada entièrement brodée de perles par des artistes autochtones. Que nous apprend-elle sur le pays ? Rituel : à chaque cours, un groupe présente une communauté autochtone du Canada en 2 ou 3 phrases.",
    vocab: "🗺️ Doc 1 · A beaded map of Canada",
    doc: { type:"image", src:"documents/canada/beadwork-map.jpg", alt:"Carte du Canada réalisée en perles brodées : chaque province a ses couleurs, ses fleurs, ses animaux et ses symboles autochtones.",
      source:{ texte:"Beadwork by Amanda Laliberte, Ashley Copage, Ashley McKenzie-Dion, Didi Grandjambe, Jennelle Doyle, Joelle Charlie, Kyla Woodward, Lenore Augustine, Marissa Magneson, Mellz Compton, Monique Jolly and Rena Laboucan. Graphic design by Justin Romero." } },
    etapes: [
      { titre:"Before looking", icone:"🔮", activites: [
        { type:"questions", titre:"1. Symbols of Indigenous culture", consigne:"In your opinion, what are the symbols of Indigenous culture? Write a few words.", consigneFr:"Selon toi, quels sont les symboles de la culture autochtone ? Écris quelques mots.", items:[
          {q:"In my opinion, the symbols of Indigenous culture are…", r:"Proposition : nature, animals, art, songs, dances, drums, feathers, beads… Attention au cliché de « l'Indien » des films : les peuples autochtones sont très divers !"} ]}
      ]},
      { titre:"Look and describe", icone:"🔍", activites: [
        { type:"qcm", titre:"1. What is this document?", consigne:"Look at the document: what type of document is it, and what does it show?", consigneFr:"Observe le document : sa nature et ce qu'il représente.", items:[
          {q:"This document is…", c:["a photo of a beaded map","a painting","a tourist brochure"], r:0, e:"It's a photo of a map made with beads (beadwork)."},
          {q:"It represents…", c:["Canada and its provinces","the United States","Australia"], r:0, e:"It's a map of Canada: each province has its own colours and symbols."},
          {q:"Who made it?", c:["Indigenous artists","a tourist office","a school"], r:0, e:"Twelve Indigenous artists made the beadwork."} ]},
        { type:"tableau", titre:"2. What can you see?", consigne:"Put what you see on the map in the table: click on a word, then on the column (or drag it).", consigneFr:"Range ce que tu vois sur la carte dans le tableau : clique sur un mot, puis sur la colonne (ou fais-le glisser).", categories:["Nature","Animals","Art & culture"], items:[
          ["flowers",0],["trees",0],["mountains",0],["lakes",0],["rivers",0],["snow",0],["the ocean",0],
          ["a bird",1],["a fish",1],["a bear",1],["a whale",1],
          ["beads",2],["colours",2],["patterns",2],["a flag",2],["a teepee",2] ]},
        { type:"trous", titre:"3. There is / There are", consigne:"Complete with There is or There are.", consigneFr:"Complète avec There is ou There are.", items:[
          {p:"___ many colours on the map.", a:"There are", r:["there are"], e:"many colours = pluriel → There are."},
          {p:"___ a flower in each province.", a:"There is", r:["there is","there's"], e:"a flower = singulier → There is."},
          {p:"___ lakes and rivers in the north.", a:"There are", r:["there are"], e:"lakes and rivers = pluriel → There are."},
          {p:"___ a lot of snow in the Arctic.", a:"There is", r:["there is","there's"], e:"snow est indénombrable → There is."} ]},
        { type:"grammaire", titre:"Point grammaire", ids:["g-avis"] }
      ]},
      { titre:"Give your opinion", icone:"💬", activites: [
        { type:"qcm", titre:"1. What is the purpose of the document?", consigne:"In your opinion, what is the purpose of the document? There can be more than one good answer: read the explanation.", consigneFr:"À ton avis, quel est le but du document ? Plusieurs réponses peuvent se défendre : lis l'explication.", items:[
          {q:"I think the purpose of the document is to…", c:["be touristic: make people visit Canada","be artistic: show Indigenous art","be informative: show the provinces","promote Indigenous culture"], r:3, e:"Toutes ces idées sont possibles, mais le but principal est de promouvoir (promote) la culture autochtone : la carte montre que les communautés autochtones sont partout au Canada."} ]},
        { type:"redaction", titre:"2. My opinion", consigne:"Describe the map in 3 sentences (There is / There are), then give your opinion on its purpose.", consigneFr:"Décris la carte en 3 phrases (There is / There are), puis donne ton avis sur son but.",
          amorces:["It's a beaded map of Canada.","There is… / There are…","I think that…","I suppose…","I believe…","In my opinion,…"],
          criteres:[
            {label:"J'utilise There is / There are", mots:["there is","there are","there's"], min:2},
            {label:"Je donne mon avis", mots:["i think","i believe","i suppose","in my opinion"], min:1},
            {label:"J'utilise un mot du but", mots:["touristic","artistic","informative","promote"], min:1} ]}
      ]},
      { titre:"Trace écrite", icone:"📝", activites: [
        { type:"questions", titre:"What did we learn?", consigne:"Complete the summary with your own words, then compare with the suggested answer.", consigneFr:"Complète la trace écrite avec tes mots, puis compare avec la proposition.", items:[
          {q:"Canada has…", r:"Canada has different provinces. There are Indigenous communities all around Canada: it's a multicultural country. Indigenous art uses nature, colours and beads."} ]}
      ]}
    ]
  },

  // ---------- Séance 2 : Who is Indigenous? ----------
  peoplesday: {
    titre: "National Indigenous Peoples Day",
    icone: "🪶",
    intro: "Un court texte du Multicultural Council of Saskatchewan. Que fête-t-on le 21 juin au Canada, et qui sont les peuples autochtones ? ☀️ Fun fact: June 21 is the summer solstice, the longest day of the year.",
    vocab: "🪶 Doc 2 · National Indigenous Peoples Day",
    doc: { type:"texte", parties: [
      {h:"National Indigenous Peoples Day"},
      {p:"June 21 is National Indigenous Peoples Day. This is a day for all Canadians to recognize and celebrate the unique heritage, diverse cultures and outstanding contributions of First Nations, Inuit and Métis peoples. The Canadian Constitution recognizes these three groups as Aboriginal peoples, also known as Indigenous peoples."},
      {p:"Although these groups share many similarities, they each have their own distinct heritage, language, cultural practices and spiritual beliefs."},
      {p:"In cooperation with Indigenous organizations, the Government of Canada chose June 21, the summer solstice, for National Aboriginal Day, now known as National Indigenous Peoples Day. For generations, many Indigenous peoples and communities have celebrated their culture and heritage on or near this day due to the significance of the summer solstice as the longest day of the year."} ],
      figures:[{src:"documents/canada/peoples-day.jpg", alt:"Illustration : des enfants autochtones en canoë et en kayak, avec des objets traditionnels (raquettes, maïs, flèches)."}],
      glossaire: { "heritage":"l'héritage, le patrimoine", "outstanding":"remarquable, exceptionnel", "contributions":"les apports", "Aboriginal":"autochtone", "although":"bien que", "share":"partager", "beliefs":"les croyances", "solstice":"le solstice (jour le plus long ou le plus court)", "significance":"l'importance" },
      source:{ texte:"Multicultural Council of Saskatchewan (MCoS), « Indigenous History »", lien:"https://mcos.ca/events/indigenous-history/" } },
    etapes: [
      { titre:"Before reading", icone:"🔮", activites: [
        { type:"questions", titre:"1. Make hypotheses", consigne:"Read only the title: « National Indigenous Peoples Day ». What do you think it is?", consigneFr:"Lis seulement le titre : « National Indigenous Peoples Day ». À ton avis, qu'est-ce que c'est ?", items:[
          {q:"I think National Indigenous Peoples Day is…", r:"Proposition : a day to celebrate the Indigenous peoples of Canada, their culture and their history."} ]},
        { type:"relie", titre:"2. Opposites", consigne:"Match each word from the text with its opposite.", consigneFr:"Relie chaque mot du texte à son contraire.", paires:[
          ["outstanding","mediocre"],["own","shared"],["beliefs","science"],["known","unknown"] ]}
      ]},
      { titre:"Read and understand", icone:"📖", activites: [
        { type:"questions", titre:"1. In one sentence", consigne:"Sum up the text in one sentence, in French or in English.", consigneFr:"Résume le texte en une phrase, en français ou en anglais.", items:[
          {q:"This text is about…", r:"Proposition : Le 21 juin, le Canada célèbre les trois peuples autochtones (Premières Nations, Inuits et Métis), leur culture et leur héritage."} ]},
        { type:"qcm", titre:"2. Right or wrong?", consigne:"True or false? Read the explanation and find the proof in the text.", consigneFr:"Vrai ou faux ? Lis l'explication pour justifier avec le texte.", items:[
          {q:"National Indigenous Peoples Day is on July 21st.", c:["Right","Wrong"], r:1, e:"Wrong: « June 21 is National Indigenous Peoples Day »."},
          {q:"It is a day to celebrate the cultures of Indigenous peoples.", c:["Right","Wrong"], r:0, e:"Right: « to recognize and celebrate the unique heritage, diverse cultures… »."},
          {q:"June 21 is the shortest day of the year.", c:["Right","Wrong"], r:1, e:"Wrong: « the summer solstice as the longest day of the year »."},
          {q:"There are two Indigenous groups in Canada.", c:["Right","Wrong"], r:1, e:"Wrong: there are three groups: First Nations, Inuit and Métis."},
          {q:"The three groups all have the same language.", c:["Right","Wrong"], r:1, e:"Wrong: « they each have their own distinct heritage, language… »."} ]},
        { type:"relie", titre:"3. Who are they?", consigne:"Match each Indigenous people with its definition.", consigneFr:"Relie chaque peuple autochtone à sa définition.", paires:[
          ["First Nations","the earliest known inhabitants of Canada"],["Inuit","people living in the Arctic"],["Métis","people of mixed European and Indigenous descent"] ]},
        { type:"cherche", titre:"4. Find in the text", consigne:"Find the English words in the text.", consigneFr:"Retrouve dans le texte l'équivalent anglais de ces mots.", mots:[
          ["un patrimoine, un héritage",["heritage"]],["des croyances",["beliefs"]],["partager",["share"]],["le jour le plus long",["the longest day","longest day"]],["des générations",["generations"]] ]}
      ]},
      { titre:"Quantifiers", icone:"🔢", activites: [
        { type:"clic", titre:"1. Spot the quantifiers", consigne:"In the text, click on the words that express a quantity, then check.", consigneFr:"Dans le texte, clique sur les mots qui expriment une quantité, puis vérifie.", cibles:["all","many","three","each"], e:"all Canadians, many similarities, many Indigenous peoples, these three groups, they each have… : ce sont des quantifieurs." },
        { type:"qcm", titre:"2. Synonyms of many", consigne:"Which word or expression also means « a lot of »?", consigneFr:"Quel mot ou expression veut aussi dire « beaucoup de » ?", items:[
          {q:"many similarities = … similarities", c:["a lot of","a little","few"], r:0, e:"a lot of = beaucoup de (dénombrable ou indénombrable)."},
          {q:"many people = … people", c:["plenty of","much","little"], r:0, e:"plenty of = plein de, beaucoup de."},
          {q:"many cultures = … cultures", c:["a great number of","a bit of","much"], r:0, e:"a great number of = un grand nombre de (dénombrable)."} ]},
        { type:"grammaire", titre:"Point grammaire", ids:["g-quantif"] },
        { type:"trous", titre:"3. Many or much?", consigne:"Complete with many (countable) or much (uncountable).", consigneFr:"Complète avec many (dénombrable) ou much (indénombrable).", items:[
          {p:"There are ___ Indigenous communities in Canada.", a:"many", r:["many"], e:"communities se compte → many."},
          {p:"They don't have ___ time to prepare the celebration.", a:"much", r:["much"], e:"time ne se compte pas → much."},
          {p:"How ___ languages do they speak?", a:"many", r:["many"], e:"languages se compte → How many."},
          {p:"There isn't ___ snow in June.", a:"much", r:["much"], e:"snow ne se compte pas → much."} ]}
      ]},
      { titre:"Your opinion", icone:"🖊️", activites: [
        { type:"redaction", titre:"In your opinion, what is National Indigenous Peoples Day?", consigne:"Answer in 3 to 5 sentences. Use words from the text, a quantifier and an opinion phrase.", consigneFr:"Réponds en 3 à 5 phrases. Utilise des mots du texte, un quantifieur et une expression d'opinion.",
          amorces:["In my opinion, National Indigenous Peoples Day is…","It is on June 21 because…","Canadians celebrate…","There are three groups:…","I think it is important because…"],
          criteres:[
            {label:"Je donne mon avis", mots:["i think","i believe","i suppose","in my opinion"], min:1},
            {label:"Je cite les trois peuples", mots:["first nations","inuit","métis","metis"], min:2},
            {label:"J'utilise un quantifieur", mots:["many","much","a lot of","plenty of","all","each","some"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 3 : What is Indigenous? ----------
  history: {
    titre: "Spotlight on Indigenous culture",
    icone: "🎬",
    intro: "Une vidéo pour le mois de l'histoire autochtone (Indigenous History Month, en juin). Regarde-la une première fois sans rien noter, puis note tous les mots que tu as retenus.",
    vocab: "🎬 Doc 3 · Indigenous History Month",
    doc: { type:"video", src:"https://ladigitale.dev/digiview/#/v/339638fc117d1adf", alt:"Vidéo : The word Indigenous explained, CBC Kids News", legende:"Watch the video! Si elle ne s'affiche pas, ouvre-la dans un nouvel onglet.",
      source:{ texte:"The word Indigenous explained, CBC Kids News (YouTube)", lien:"https://www.youtube.com/watch?v=CISeEFTsgDA" } },
    etapes: [
      { titre:"First viewing", icone:"👀", activites: [
        { type:"questions", titre:"1. What did you hear?", consigne:"After the first viewing, write the words you heard for each category.", consigneFr:"Après la première écoute, note les mots que tu as entendus pour chaque catégorie.", items:[
          {q:"Characters (who?):", r:"A young Algonquin presenter (CBC Kids News), and the three Indigenous groups: First Nations, Inuit and Métis."},
          {q:"Place (where?):", r:"Canada (all across the country, and the Arctic for the Inuit)."},
          {q:"Topic (what?):", r:"The meaning of the word « Indigenous », and the right words to use."} ]}
      ]},
      { titre:"Listen for details", icone:"🎧", activites: [
        { type:"questions", titre:"1. Second viewing", consigne:"Watch the video again and answer the questions. Then compare with the suggested answer.", consigneFr:"Regarde à nouveau la vidéo et réponds aux questions, puis compare avec la proposition.", items:[
          {q:"Which First Nations communities do you hear?", r:"Algonquin, Cree, Mohawk, Haudenosaunee… and many others."},
          {q:"How many Indigenous people live in Canada today?", r:"About 1 million people identify as Indigenous."},
          {q:"For how many years have they lived in Canada?", r:"For over 12,000 years, long before it was called Canada."},
          {q:"Which words are offensive today?", r:"« Indian », « Native » and « Aboriginal » are not used much anymore, and they can be offensive. It is better to use the name of the Nation (Cree, Mohawk…), or « Indigenous »."},
          {q:"How many Indigenous languages are there?", r:"The First Nations alone include over 50 different nations, with 50 different languages."} ]},
        { type:"questions", titre:"2. Third viewing: the culture", consigne:"Write the elements of culture you hear, and what the word « Canada » means.", consigneFr:"Note les éléments de culture que tu entends, et ce que veut dire le mot « Canada ».", items:[
          {q:"Elements of Indigenous culture:", r:"Each nation has its own culture, languages, laws and spiritual beliefs. They gave Canada words, inventions (the canoe, the kayak), ideas and games."},
          {q:"The word « Canada » means…", r:"« Canada » comes from « kanata », a First Nations word from the St. Lawrence region that means « village » or « settlement »."} ]}
      ]},
      { titre:"Identity card", icone:"🧠", activites: [
        { type:"redaction", titre:"Indigenous culture in Canada", consigne:"Make an « identity card » of Indigenous culture in Canada: who, where, since when, which languages, which traditions.", consigneFr:"Fais la « carte d'identité » de la culture autochtone du Canada : qui, où, depuis quand, quelles langues, quelles traditions.",
          amorces:["There are three groups:…","They live…","They have lived in Canada for…","They speak…","Their culture is about…","« Canada » means…"],
          criteres:[
            {label:"Je cite les peuples", mots:["first nations","inuit","métis","metis"], min:2},
            {label:"Je parle de la culture", mots:["culture","language","languages","tradition","traditions","art","nature","music","dance"], min:2},
            {label:"J'utilise un quantifieur", mots:["many","much","a lot of","plenty of","all","some"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 4 : Discovering Indigenous art ----------
  explore: {
    titre: "Canada Explore: Indigenous tourism",
    icone: "🥁",
    intro: "Une vidéo de tourisme qui présente les cultures autochtones du Canada. Que nous apprend-elle de plus que les documents précédents ? 🎨 Indice : l'art !",
    vocab: "🥁 Doc 4 · Canada Explore",
    doc: { type:"video", src:"https://ladigitale.dev/digiview/#/v/58c3bb63ca34d809", alt:"Vidéo : Indigenous Canada – A Story to Tell", legende:"Watch the video! Écoute bien le passage « They need to leave… » vers 1:00. Si elle ne s'affiche pas, ouvre-la dans un nouvel onglet.",
      source:{ texte:"Indigenous Canada – A Story to Tell (YouTube)", lien:"https://www.youtube.com/watch?v=OzpKdPEBLfQ" } },
    etapes: [
      { titre:"Watch and classify", icone:"🔍", activites: [
        { type:"tableau", titre:"1. What can you see and hear?", consigne:"Put the elements of the video in the table: click on a word, then on the column (or drag it).", consigneFr:"Range les éléments de la vidéo dans le tableau : clique sur un mot, puis sur la colonne (ou fais-le glisser).", categories:["Natural elements (place)","Cultural elements (topic)","Characters"], items:[
          ["mountains",0],["forests",0],["lakes",0],["rivers",0],["the sea",0],["animals",0],
          ["dance",1],["songs",1],["music",1],["drums",1],["jewellery",1],["clothes",1],["weaving",1],["stories",1],
          ["Indigenous people",2],["elders",2],["dancers",2],["tourists",2] ]},
        { type:"questions", titre:"2. What is new?", consigne:"What does this document show that the other documents don't?", consigneFr:"Qu'est-ce que ce document apporte de plus par rapport aux documents précédents ?", items:[
          {q:"This document shows…", r:"L'art : le tissage, la danse, le chant, la musique, la création de bijoux, les tenues traditionnelles."} ]}
      ]},
      { titre:"« We have a story to tell »", icone:"📜", activites: [
        { type:"questions", titre:"1. What story? How?", consigne:"In the video, we hear « We have a story to tell ». Answer with a partner.", consigneFr:"Dans la vidéo, on entend « We have a story to tell ». Réponds avec un camarade.", items:[
          {q:"What story do they tell?", r:"Their story: their history, their culture, their knowledge, their relationship with nature."},
          {q:"How do they tell it?", r:"Through art: dance, songs, music, clothes, traditions and jewellery."} ]}
      ]},
      { titre:"Obligation", icone:"⚖️", activites: [
        { type:"grammaire", titre:"Point grammaire", ids:["g-obligation"] },
        { type:"qcm", titre:"1. Strong, medium or weak?", consigne:"How strong is the obligation?", consigneFr:"Quelle est la force de l'obligation ?", items:[
          {q:"You must respect Indigenous traditions.", c:["strong","medium","weak"], r:0, e:"must = obligation forte (souvent personnelle ou morale)."},
          {q:"Tourists have to follow the rules of the community.", c:["strong","medium","weak"], r:1, e:"have to = obligation moyenne, imposée de l'extérieur."},
          {q:"They need to share their culture.", c:["strong","medium","weak"], r:2, e:"need to = un besoin, obligation plus faible."},
          {q:"You mustn't touch the sacred objects.", c:["interdiction","absence of obligation"], r:0, e:"mustn't = interdiction."},
          {q:"You don't have to dance.", c:["interdiction","absence of obligation"], r:1, e:"don't have to = ce n'est pas obligatoire."} ]},
        { type:"trous", titre:"2. Must, have to or need to?", consigne:"Complete with must, have to / has to or need to. Sometimes, more than one answer is possible.", consigneFr:"Complète avec must, have to / has to ou need to. Plusieurs réponses sont parfois possibles.", items:[
          {p:"Indigenous people ___ share their story with the world.", a:"need to", r:["need to","must","have to"], e:"need to (besoin) ; must ou have to sont aussi possibles."},
          {p:"You ___ be quiet during the ceremony.", a:"must", r:["must","have to"], e:"must = obligation forte."},
          {p:"She ___ wear traditional clothes for the dance.", a:"has to", r:["has to","must","needs to"], e:"Avec she : has to / needs to (n'oublie pas le -s)."},
          {p:"You ___ take photos: it's forbidden!", a:"mustn't", r:["mustn't","must not"], e:"Interdiction → mustn't."} ]}
      ]},
      { titre:"Art and Indigenous communities", icone:"🖊️", activites: [
        { type:"redaction", titre:"Why do they need art?", consigne:"With everything you have seen, explain the link between art and Indigenous communities in 4 or 5 sentences. Use obligation.", consigneFr:"Avec tout ce que tu as vu depuis le début, explique en 4 ou 5 phrases le lien entre l'art et les communautés autochtones. Utilise l'obligation.",
          amorces:["Indigenous communities have a story to tell.","They tell it through…","They need to…","We must…","In my opinion,…"],
          criteres:[
            {label:"J'exprime l'obligation", mots:["must","have to","has to","need to","needs to"], min:2},
            {label:"Je cite des formes d'art", mots:["dance","song","songs","music","jewellery","jewelry","clothes","painting","art"], min:2},
            {label:"Je donne mon avis", mots:["i think","i believe","i suppose","in my opinion"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 5 : Mixing of cultures ----------
  hockey: {
    titre: "First Nations hockey sticks",
    icone: "🏒",
    intro: "Un article d'un média néo-zélandais sur des crosses de hockey peintes par des artistes des Premières Nations. 🏒 Fun fact: hockey is Canada's national winter sport, and its origins are partly Indigenous!",
    vocab: "🏒 Doc 5 · First Nations hockey sticks",
    doc: { type:"texte", parties: [
      {h:"First Nations artists design ice hockey sticks for world junior champs"},
      {p:"Saturday, January 7, 2023 • By Kelvin McDonald"},
      {p:"Four Canadian First Nations artists have designed one-of-a-kind ice hockey sticks for the World Junior Hockey Championship which wrapped up in Nova Scotia this week."},
      {p:"The annual international tournament for under-20 hockey teams was an opportunity for the artists to have their artwork viewed by millions of people."},
      {p:"\"It's exciting. It's an honour. It's a special time to just be part of this,\" Mi'kmaq artist Lorne Julien told First Nations broadcaster APTN."},
      {p:"The artists chosen to design the hockey sticks were Lorne Julien, Emma Hassencahl-Perley, Robin Jipjaweg Paul and Natalie Sappier (Samaqani Cocahq)."},
      {p:"Hockey sticks are customarily presented at the end of every game to the person from each team chosen as the player of the game."},
      {p:"Each artist was tasked with creating 20 sticks."},
      {p:"Julien told APTN he put 100 hours of work into painting his design, a double-curve motif with an eagle in flight."},
      {p:"He said the eagle is representative of love and protection, which are principles of the Seven Sacred Teachings."},
      {p:"His design also featured an orange heart in honour of the suspected unmarked graves at former residential schools."} ],
      figures:[
        {src:"documents/canada/hockey-sticks.jpg", alt:"Une rangée de crosses de hockey peintes de motifs autochtones colorés."},
        {src:"documents/canada/lorne-julien.jpg", alt:"L'artiste mi'kmaq Lorne Julien avec une crosse qu'il a peinte (un aigle).", legende:"Mi'kmaq artist Lorne Julien with the hockey sticks he designed. Source: APTN"} ],
      glossaire: { "one-of-a-kind":"unique en son genre", "wrapped up":"s'est terminé", "annual":"annuel", "opportunity":"une occasion", "artwork":"une œuvre d'art", "broadcaster":"une chaîne de télévision", "customarily":"habituellement, selon la coutume", "tasked with":"chargé de", "motif":"un motif", "eagle":"un aigle", "in flight":"en vol", "featured":"comportait, présentait", "unmarked graves":"des tombes anonymes", "former":"ancien", "residential schools":"les pensionnats autochtones" },
      source:{ texte:"Kelvin McDonald, Te Ao Māori News, 7 January 2023", lien:"https://www.teaonews.co.nz/author/kelvin-mcdonald/" } },
    etapes: [
      { titre:"Before reading", icone:"🔮", activites: [
        { type:"qcm", titre:"1. Who? When? Where?", consigne:"Find the information around the text: date, newspaper, author.", consigneFr:"Repère les informations autour du texte : date, journal, auteur.", items:[
          {q:"When was the article published?", c:["January 7, 2023","June 21, 2023","January 7, 2003"], r:0, e:"Saturday, January 7, 2023: c'est récent !"},
          {q:"Who wrote it?", c:["Kelvin McDonald","Lorne Julien","APTN"], r:0, e:"By Kelvin McDonald."},
          {q:"Te Ao Māori News is a newspaper from…", c:["New Zealand","Canada","the USA"], r:0, e:"New Zealand: c'est un média autochtone (maori). Les peuples autochtones du monde entier se soutiennent !"} ]}
      ]},
      { titre:"Read and highlight", icone:"🖍️", activites: [
        { type:"surligne", titre:"1. Three colours", consigne:"Choose a colour, then click on the words: purple for Indigenous peoples, green for culture and symbols, blue for sport.", consigneFr:"Choisis une couleur puis clique sur les mots : en violet les peuples autochtones, en vert la culture et les symboles, en bleu le sport.", categories:[
          {nom:"Indigenous people", couleur:"#7d4f8c", mots:["First","Nations","artists","Mi'kmaq","Julien","Lorne","APTN"]},
          {nom:"Culture & symbols", couleur:"#4f7d3e", mots:["eagle","love","protection","Seven","Sacred","Teachings","double-curve","motif","heart","orange","artwork","design"]},
          {nom:"Sport", couleur:"#3d6a99", mots:["hockey","sticks","Championship","tournament","teams","game","player","under-20"]} ]},
        { type:"qcm", titre:"2. Understand the article", consigne:"Choose the right answer.", consigneFr:"Choisis la bonne réponse.", items:[
          {q:"How many artists designed the sticks?", c:["four","twenty","one hundred"], r:0, e:"« Four Canadian First Nations artists »."},
          {q:"How many sticks did each artist create?", c:["4","20","100"], r:1, e:"« Each artist was tasked with creating 20 sticks »."},
          {q:"Who receives a stick at the end of a game?", c:["the player of the game","the coach","the artist"], r:0, e:"« presented… to the person chosen as the player of the game »."},
          {q:"What does the eagle represent?", c:["love and protection","war and strength","speed"], r:0, e:"« the eagle is representative of love and protection »."},
          {q:"Why is there an orange heart?", c:["to honour the children of residential schools","because orange is his favourite colour","for the team's colours"], r:0, e:"In honour of the unmarked graves at former residential schools."} ]},
        { type:"questions", titre:"3. Mediation", consigne:"Say what the article is about in 2 or 3 sentences. Use the words you highlighted.", consigneFr:"Reformule l'article en 2 ou 3 phrases, en t'aidant des mots que tu as surlignés.", items:[
          {q:"This article is about…", r:"Proposition : Four First Nations artists painted hockey sticks for the World Junior Hockey Championship. Lorne Julien painted an eagle, a symbol of love and protection, and an orange heart for the children of residential schools."} ]}
      ]},
      { titre:"Past tense", icone:"⏮️", activites: [
        { type:"clic", titre:"1. Spot the verbs in the past", consigne:"In the text, click on all the verbs in the past, then check.", consigneFr:"Dans le texte, clique sur tous les verbes au prétérit, puis vérifie.", cibles:["wrapped","was","told","were","put","said","featured","chose"], bonus:["designed","chosen","viewed","tasked","presented"], e:"wrapped, was, told, were, put, said, featured : ce sont les verbes au prétérit. (designed, chosen, viewed, tasked… sont des participes passés.)" },
        { type:"classe", titre:"2. Regular or irregular?", consigne:"Sort the verbs in the past: regular (-ed) or irregular.", consigneFr:"Range les verbes au prétérit : réguliers (-ed) ou irréguliers.", categories:["Regular (-ed)","Irregular"], items:[
          ["wrapped",0],["featured",0],["designed",0],["painted",0],["celebrated",0],
          ["was",1],["were",1],["told",1],["put",1],["said",1],["chose",1] ]},
        { type:"grammaire", titre:"Point grammaire", ids:["g-preterit"] },
        { type:"trous", titre:"3. Put the verbs in the past", consigne:"Put the verb in brackets in the past.", consigneFr:"Conjugue le verbe entre parenthèses au prétérit.", items:[
          {p:"Lorne Julien (paint) ___ an eagle on the sticks.", a:"painted", r:["painted"], e:"Régulier : paint → painted."},
          {p:"The tournament (take) ___ place in Nova Scotia.", a:"took", r:["took"], e:"Irrégulier : take → took."},
          {p:"The artists (be) ___ very proud.", a:"were", r:["were"], e:"be → were (pluriel)."},
          {p:"He (work) ___ for 100 hours.", a:"worked", r:["worked"], e:"Régulier : work → worked."},
          {p:"Millions of people (see) ___ the sticks.", a:"saw", r:["saw"], e:"Irrégulier : see → saw."} ]}
      ]},
      { titre:"Trace écrite", icone:"📝", activites: [
        { type:"questions", titre:"Residential schools", consigne:"Read the explanation, then write one sentence: why did the artist paint an orange heart?", consigneFr:"Lis l'explication, puis note en une phrase pourquoi l'artiste a peint un cœur orange.", items:[
          {q:"Why an orange heart?", r:"Les pensionnats autochtones (residential schools) étaient des écoles où l'on envoyait de force les enfants autochtones pour leur faire oublier leur langue et leur culture. Le cœur orange rend hommage à ces enfants. Au Canada, on porte du orange le 30 septembre en leur mémoire."} ]},
        { type:"redaction", titre:"Art on hockey sticks", consigne:"Explain in 3 or 4 sentences in the past why these hockey sticks are important.", consigneFr:"Explique en 3 ou 4 phrases au prétérit pourquoi ces crosses de hockey sont importantes.",
          amorces:["Four First Nations artists…","They painted…","The eagle represents…","I think it is important because…"],
          criteres:[
            {label:"J'utilise le prétérit", mots:["painted","designed","was","were","chose","created","put"], min:2},
            {label:"Je parle des symboles", mots:["eagle","heart","love","protection","symbol"], min:1},
            {label:"Je donne mon avis", mots:["i think","i believe","in my opinion"], min:1} ]}
      ]}
    ]
  },

  // ---------- Séance 6 : Indigenous art and poetry ----------
  mural: {
    titre: "Untethered: a mural",
    icone: "🎨",
    intro: "Une fresque murale qui mêle peinture et poésie. Quel message transmet-elle ? ✍️ C'est aussi le point de départ de ta tâche finale : écrire des calligrammes !",
    vocab: "🎨 Doc 6 · Untethered",
    doc: { type:"image", src:"documents/canada/mural-untethered.jpg", alt:"Fresque murale : le visage d'une femme autochtone aux yeux fermés, entourée de fleurs ; ses cheveux rouges forment une banderole où est écrit un poème. Une passante marche devant le mur bleu.",
      legende:"« is it my blood that makes me wander? the bones of my ancestors how they pull on me offering so many directions »",
      source:{ texte:"« Untethered » – poem and words by Jónína Kirton, illustrated and painted by Jan Castillo, 2018, Wall-to-Wall Mural and Culture Festival (photo by Tripti Prasad)" } },
    etapes: [
      { titre:"Before looking", icone:"🔮", activites: [
        { type:"questions", titre:"1. Indigenous art?", consigne:"Which words do you think of when you hear « Indigenous art »?", consigneFr:"Quels mots associes-tu à « Indigenous art » ?", items:[
          {q:"Indigenous art makes me think of…", r:"Proposition : a poem, a painting, a song, a mural, beads, a dance, a calligram…"} ]}
      ]},
      { titre:"Look and describe", icone:"🔍", activites: [
        { type:"qcm", titre:"1. About the document", consigne:"Find the information around the picture.", consigneFr:"Repère les informations autour de l'image.", items:[
          {q:"What is the title?", c:["Untethered","Wall-to-Wall","Blood"], r:0, e:"The title is « Untethered »."},
          {q:"What type of document is it?", c:["a mural (street art)","a book cover","an advert"], r:0, e:"It's a mural, painted on a wall: street art."},
          {q:"Who wrote the poem?", c:["Jónína Kirton","Jan Castillo","Tripti Prasad"], r:0, e:"Jónína Kirton wrote the poem; Jan Castillo painted it; Tripti Prasad took the photo."} ]},
        { type:"choix", titre:"2. What can you see?", consigne:"Click on everything you can see on the mural, then check.", consigneFr:"Clique sur tout ce que tu vois sur la fresque, puis vérifie.", items:[
          ["a woman",true],["flowers",true],["hair",true],["a poem",true],["someone walking",true],["a wall",true],["a car",false],["a bear",false],["snow",false],["a hockey stick",false] ], e:"There is a woman with long red hair, flowers, a poem, a blue wall and someone walking in the street." },
        { type:"redaction", titre:"3. Describe the mural", consigne:"Describe the mural in 3 or 4 sentences.", consigneFr:"Décris la fresque en 3 ou 4 phrases.",
          amorces:["It's a mural.","In the middle, there is…","There are…","On the right / On the left,…","I think…"],
          criteres:[
            {label:"J'utilise There is / There are", mots:["there is","there are","there's"], min:1},
            {label:"Je situe les éléments", mots:["in the middle","on the left","on the right","in the background","in the foreground"], min:1},
            {label:"J'utilise des adjectifs", mots:["red","blue","long","beautiful","big","colourful","colorful"], min:2} ]}
      ]},
      { titre:"Read the poem", icone:"📖", activites: [
        { type:"qcm", titre:"1. Untethered", consigne:"« tether » = a rope that ties an animal. What does « untethered » mean?", consigneFr:"« tether » = une longe, une attache. Que veut dire « untethered » ?", items:[
          {q:"Untethered means…", c:["free, not attached","angry","tired"], r:0, e:"Untethered = détaché, libre. La femme se sent libre, mais ses ancêtres la guident."},
          {q:"« the bones of my ancestors » are…", c:["the people of her family who lived before her","her friends","her children"], r:0, e:"Ancestors = les ancêtres."},
          {q:"What is the message of the mural?", c:["Remember who you are and where you come from","Hockey is great","Visit Canada"], r:0, e:"C'est un rappel, une façon de parler et de se souvenir de qui l'on est : les racines autochtones."} ]},
        { type:"oral", titre:"2. Read the poem aloud", consigne:"Listen to the model, then read the poem aloud. Make pauses.", consigneFr:"Écoute le modèle, puis lis le poème à voix haute en marquant bien les pauses.", modele:"Is it my blood that makes me wander?\nThe bones of my ancestors,\nhow they pull on me,\noffering so many directions.", aide:["Fais une pause à chaque retour à la ligne.","Monte la voix à la fin de la question."] }
      ]},
      { titre:"Write a calligram", icone:"✍️", activites: [
        { type:"questions", titre:"1. What is a calligram?", consigne:"A calligram is a poem with words that draw a shape. Look at this student's example (« nature can swirl like a falling leaf… »): what shape does it draw?", consigneFr:"Un calligramme est un poème dont les mots dessinent une forme. Observe cet exemple d'élève (« nature can swirl like a falling leaf… ») : quelle forme dessine-t-il ?", items:[
          {q:"The words draw…", r:"Les mots descendent en zigzag, comme une feuille qui tombe en tourbillonnant."} ],
          fiche:{ src:"documents/canada/calligramme.jpg", alt:"Exemple de calligramme : « nature can swirl like a falling leaf, sometimes turning to butterfly, or bereft on the ground turning to dust »", legende:"Exemple de calligramme" } },
        { type:"redaction", titre:"2. Tâche intermédiaire : at the Native summer camp", consigne:"You are at a Native summer camp. Choose one part of Indigenous culture and write 5 or 6 lines to explain why it is important to the other children.", consigneFr:"Tu participes à un camp d'été autochtone. Choisis un aspect de la culture autochtone et écris 5 ou 6 lignes pour expliquer son importance aux autres enfants.",
          amorces:["Hello everyone! Today, I want to talk about…","It is very important because…","In the past, Indigenous people…","We must / We need to…","In my opinion,…"],
          criteres:[
            {label:"J'exprime l'obligation", mots:["must","have to","need to"], min:1},
            {label:"J'utilise le prétérit", mots:["was","were","lived","used","painted","celebrated","danced"], min:1},
            {label:"Je donne mon avis", mots:["i think","i believe","i suppose","in my opinion"], min:1} ]},
        { type:"redaction", titre:"3. Tâche finale : three calligrams", consigne:"For the National Indigenous Month, write a set of 3 short calligrams about one Indigenous community: its identity (people), nature (animals, plants) and art (jewellery, mural, dance, poem, music). Then read them to your class.",
          sujet:"Écris d'abord tes trois poèmes ici, puis dessine-les en calligrammes sur une feuille.",
          amorces:["Identity: We are…","Nature: The eagle…","Art: Our drums…"],
          criteres:[
            {label:"Je parle de l'identité", mots:["we are","people","community","ancestors","first nations","inuit","métis","metis"], min:1},
            {label:"Je parle de la nature", mots:["river","tree","trees","lake","snow","eagle","bear","wolf","flower","forest","moon","sun"], min:2},
            {label:"Je parle de l'art", mots:["dance","song","music","drum","drums","beads","jewellery","jewelry","mural","poem","painting"], min:2} ]}
      ]}
    ]
  }
};
