// ===== Contenu des pages d'étude des documents =====
// ETUDES["niveau-thème"][identifiant du document] = { titre, intro, vocab (nom du groupe dans data.js), doc, pdf, etapes:[{titre, activites:[…]}] }
// Types d'activités : relie, questions, cherche, clic, surligne, qcm, ordre, image, classe, trous, phono, grammaire, redaction (voir etude.js)
const ETUDES = {
  "b1-2": {
    // ===== Document 1 : texte sur les puritains + fiche « CE puritanism » =====
    puritains: {
      titre: "Exploring the History of the Puritans in Salem",
      icone: "📜",
      intro: "Un texte pour comprendre qui étaient les puritains, pourquoi ils ont fondé Salem et quelle place les femmes avaient dans leur société.",
      vocab: "📜 Doc 1 · The Puritans in Salem",
      pdf: [{titre:"Le texte (PDF)", lien:"documents/salem/puritan-history-in-salem.pdf"},{titre:"La fiche d'exercices (PDF)", lien:"documents/salem/ce-puritanism.pdf"}],
      doc: { type:"texte", parties: [
        {h:"Exploring the History of the Puritans in Salem, Massachusetts"},
        {p:"Salem was home to the Puritans, a group of English settlers with strong religious convictions who played a significant role in shaping the early history of New England. The Puritans were a group of Protestants in England who wanted to “purify” the Church of England. They believed the church had retained too many practices from Roman Catholicism and wanted a simpler, more Bible-centered form of worship."},
        {h:"The Founding of Salem"},
        {p:"The Puritans established the Massachusetts Bay Colony in 1629, and Salem became one of their first settlements. The name Salem comes from the Hebrew word “shalom,” meaning peace."},
        {p:"The Puritans arrived in New England to escape religious persecution in England. They believed God had chosen them to build a new society in the wilderness, where they could live according to their faith. The harsh winters, rocky soil, and unfamiliar environment made survival challenging. Farming was difficult, and the settlers relied heavily on trade, fishing, and their interactions with the Indigenous peoples, including the Naumkeag and Pawtucket tribes, to survive."},
        {h:"The Role of Women in Puritan Society"},
        {p:"Puritan society had rigid gender roles. Women were expected to be pious, obedient, and dedicated to their families. They had little political or legal power and were often excluded from leadership roles. However, women played vital roles in maintaining households and passing on religious values to their children."}
      ]},
      etapes: [
        { titre:"Pre-reading", icone:"🔮", activites: [
          { type:"relie", titre:"1. Who's who?", consigne:"Choose the right description for each character.", paires:[
            ["King Charles I","King of England from 1625 to 1649, strictly anti-Puritan, often fought with Parliament before being executed."],
            ["John Winthrop","First governor of the Massachusetts Bay Colony in New England, who wanted to build a society on strict religious grounds."],
            ["Anne Bradstreet","Early American poet. She moved to Massachusetts in 1630 and became the first published female poet in colonial America."] ]},
          { type:"questions", titre:"2. Make hypotheses", consigne:"Based on exercise 1, imagine what and where the Massachusetts Bay Colony is.", items:[
            {q:"Where is it?", r:"I think it is in North America, on the east coast of today's United States, in a region called New England."},
            {q:"What is it?", r:"I suppose it is a colony created by English settlers who left England, maybe for religious reasons, to build a new society."} ]}
        ]},
        { titre:"Reading", icone:"🔍", activites: [
          { type:"cherche", titre:"1. Find these words in the text", consigne:"Écris le mot anglais du texte. Quand il est juste, clique sur « Dans le texte » pour le voir.", mots:[
            ["un colon / des colons",["settlers","settler"]],["une étendue sauvage",["wilderness"]],["pieux, pieuse",["pious"]],["le culte",["worship"]],
            ["la foi",["faith"]],["un foyer / des foyers",["households","household"]],["la persécution",["persecution"]],["la survie",["survival"]],["purifier",["purify"]],["le commerce",["trade"]] ]},
          { type:"clic", titre:"2. The environment", consigne:"Clique sur les adjectifs qui décrivent l'environnement que les puritains découvrent, puis vérifie.", cibles:["harsh","rocky","unfamiliar","challenging"], bonus:["difficult"],
            e:"harsh winters (des hivers rudes), rocky soil (un sol rocailleux), an unfamiliar environment (un environnement inconnu), challenging (difficile, éprouvant)." },
          { type:"surligne", titre:"3. Highlight the key ideas", consigne:"Choisis une couleur puis clique sur les mots : en vert ce qui fait penser à la religion, en bleu aux difficultés de la vie, en violet à la place des femmes.", categories:[
            {nom:"Religion", couleur:"#6f8f62", mots:["religious","convictions","Protestants","purify","Church","Catholicism","Bible-centered","worship","God","faith","persecution","pious","values"]},
            {nom:"Difficultés", couleur:"#5f7fa0", mots:["wilderness","harsh","winters","rocky","soil","unfamiliar","survival","challenging","difficult","survive","relied"]},
            {nom:"Femmes", couleur:"#8e6a96", mots:["women","gender","roles","pious","obedient","dedicated","families","excluded","households","children","power"]} ]}
        ]},
        { titre:"Post-reading", icone:"💬", activites: [
          { type:"qcm", titre:"1. Right or wrong?", consigne:"Choisis la bonne réponse.", items:[
            {q:"The Puritans wanted to purify the Church of England.", c:["Right","Wrong"], r:0, e:"« who wanted to “purify” the Church of England »."},
            {q:"The Puritans were Catholics.", c:["Right","Wrong"], r:1, e:"They were Protestants. They thought the Church had kept too many Catholic practices."},
            {q:"Salem was founded before the Massachusetts Bay Colony.", c:["Right","Wrong"], r:1, e:"The colony was established in 1629 and Salem became one of its first settlements."},
            {q:"Farming was easy for the settlers.", c:["Right","Wrong"], r:1, e:"« Farming was difficult, and the settlers relied heavily on trade, fishing… »"},
            {q:"The settlers survived thanks to the Indigenous peoples, among other things.", c:["Right","Wrong"], r:0, e:"« their interactions with the Indigenous peoples, including the Naumkeag and Pawtucket tribes »."},
            {q:"Women often had leadership roles.", c:["Right","Wrong"], r:1, e:"« They … were often excluded from leadership roles »."} ]},
          { type:"qcm", titre:"2. Check your understanding", items:[
            {q:"Where does the name “Salem” come from?", c:["A Latin word meaning “faith”","The Hebrew word “shalom”, meaning peace","The name of an Indigenous tribe"], r:1, e:"« The name Salem comes from the Hebrew word “shalom,” meaning peace. »"},
            {q:"Why did the Puritans come to New England?", c:["To find gold","To escape religious persecution","To fight the Indigenous peoples"], r:1, e:"« to escape religious persecution in England »."},
            {q:"What did they believe?", c:["That God had chosen them to build a new society","That the King was always right","That women should lead the colony"], r:0, e:"« They believed God had chosen them to build a new society in the wilderness »."},
            {q:"What role did women play?", c:["They had a lot of political power","They maintained households and passed on religious values","They were judges"], r:1, e:"« women played vital roles in maintaining households and passing on religious values to their children »."} ]},
          { type:"questions", titre:"3. Answer and quote the text", consigne:"Réponds en anglais et cite le texte pour justifier.", items:[
            {q:"What is the difference between Puritans and Catholics?", r:"The Puritans were Protestants. They believed the Church of England “had retained too many practices from Roman Catholicism” and they wanted “a simpler, more Bible-centered form of worship”."},
            {q:"Why did the Puritans create the Massachusetts Bay Colony?", r:"They wanted “to escape religious persecution in England” and they believed “God had chosen them to build a new society in the wilderness”."},
            {q:"Where does the name “Salem” come from? Why is it interesting?", r:"It comes from the Hebrew word “shalom”, meaning peace. It is ironic because Salem later became famous for the violent witch trials of 1692."},
            {q:"How was life in Salem?", r:"Life was hard: “the harsh winters, rocky soil, and unfamiliar environment made survival challenging”. The settlers “relied heavily on trade, fishing” and on the Indigenous peoples."},
            {q:"How were women treated?", r:"They were expected “to be pious, obedient, and dedicated to their families”. They “had little political or legal power” and “were often excluded from leadership roles”."},
            {q:"Do you believe Anne Bradstreet to be a model of Puritan womanhood?", r:"In my opinion, she is not a typical Puritan woman: she was a published poet, so she had a public voice, whereas women were expected to stay at home and be obedient. But she was also pious and dedicated to her family."} ]}
        ]},
        { titre:"Grammar: obligation, interdiction & social pressure", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon", ids:["g-pression"] },
          { type:"classe", titre:"1. Classify the expressions", consigne:"Range chaque expression dans la bonne colonne.", categories:["Obligation","Interdiction","Pression sociale"], items:[
            ["must",0],["have to",0],["need to",0],["be required to",0],["be forced to",0],["be told to",0],
            ["mustn't",1],["can't",1],["be forbidden to",1],["be not allowed to",1],["be not permitted to",1],["shouldn't",1],
            ["should",2],["be expected to",2],["be pressured to",2],["be meant to",2],["be important to",2] ]},
          { type:"trous", titre:"2. Talk about the text", consigne:"Complète avec la bonne forme au passé.", items:[
            {p:"Puritan women ___ to be pious and obedient.", a:"expect, pression sociale", r:["were expected"], e:"be expected to au prétérit : were expected to."},
            {p:"Women ___ allowed to have leadership roles.", a:"be, négatif", r:["were not","weren't"], e:"Interdiction au passé : weren't allowed to."},
            {p:"The settlers ___ to rely on trade and fishing to survive.", a:"have, obligation", r:["had"], e:"Obligation au passé : had to."},
            {p:"The Puritans ___ to leave England because of persecution.", a:"force, passif", r:["were forced"], e:"be forced to : être forcé de."},
            {p:"Children ___ to obey their parents.", a:"tell, passif", r:["were told"], e:"be told to : on leur disait de…"},
            {p:"In Puritan society, you ___ dance or play on Sundays.", a:"interdiction (can)", r:["couldn't","could not"], e:"can't au passé : couldn't."} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"Sum up and explain the text", sujet:"In 5 or 6 sentences, sum up and explain the text. Use the grammar forms of the lesson.", mots:"60 à 90 mots",
            amorces:["The Puritans were…","They left England because…","In the colony, settlers had to…","Women were expected to…","They were not allowed to…","In my opinion,…"],
            criteres:[
              {label:"J'utilise au moins 3 expressions d'obligation, d'interdiction ou de pression sociale", mots:["had to","must","were expected to","was expected to","were not allowed","weren't allowed","were forced","were told","should","couldn't","were forbidden","were required","were supposed to"], min:3},
              {label:"J'utilise au moins 4 mots du vocabulaire du document", mots:["settler","wilderness","pious","worship","faith","household","persecution","survival","harsh","colony","obedient","trade"], min:4},
              {label:"Je donne mon avis", mots:["i think","in my opinion","i believe","in my view","it seems to me"], min:1} ]}
        ]}
      ]
    },
    // ===== Document 2 : lithographie de Joseph E. Baker (1892) =====
    justice: {
      titre: "Justice in Salem",
      icone: "🖼️",
      intro: "Une lithographie de Joseph E. Baker (vers 1892) qui représente une femme accusée de sorcellerie lors d'un procès à Salem.",
      vocab: "🖼️ Doc 2 · Justice in Salem",
      pdf: [{titre:"La fiche d'exercices (PDF)", lien:"documents/salem/justice-in-salem.pdf"}],
      doc: { type:"image", src:"documents/salem/witch-trial-baker-1892.jpg", alt:"Lithographie : une jeune femme accusée de sorcellerie se tient debout dans un tribunal, face aux juges et à une foule effrayée.", legende:"Figure 1 · Lithograph representing a witch on trial in Salem, by Joseph E. Baker, c. 1892." },
      etapes: [
        { titre:"Before looking", icone:"🔮", activites: [
          { type:"questions", titre:"What is a trial?", consigne:"Réponds en quelques mots, en anglais.", items:[
            {q:"What is a trial? What happens there?", r:"A trial is a meeting in a court where judges decide if an accused person is guilty or innocent. Lawyers speak, witnesses testify and the judge gives a sentence."},
            {q:"Who takes part in a trial?", r:"The judge, the jury, the accused, the lawyers (the defence and the prosecution), the witnesses and sometimes a crowd."} ]}
        ]},
        { titre:"Words & image", icone:"🔍", activites: [
          { type:"relie", titre:"1. Match the words and the definitions", paires:[
            ["courtroom","A place where trials happen"],["accused","Someone who is on trial"],["judge","The person who decides guilt or innocence"],["crowd","People gathered together in one place"],
            ["fearful","Very scared"],["shouting","Speaking loudly, often in panic or anger"],["collapsed","Fallen to the ground, unable to stand"],["shackles","Metal restraints used to limit a person's movements"],
            ["light beam","A strong ray of light coming from above"],["chaos","Disorder, confusion, no control"] ]},
          { type:"image", titre:"2. Find them in the picture", consigne:"Choisis un mot, puis clique sur l'image à l'endroit qui correspond.", src:"documents/salem/witch-trial-baker-1892.jpg", alt:"La lithographie du procès", cibles:[
            {nom:"the judges", zone:[2,8,30,52]}, {nom:"the accused", zone:[62,20,82,58]}, {nom:"the light beam", zone:[42,4,64,42]},
            {nom:"the collapsed man", zone:[32,80,75,99]}, {nom:"the guards", zone:[80,18,100,92]}, {nom:"the shackles", zone:[36,30,47,42]}, {nom:"the crowd", zone:[40,32,72,65]} ]}
        ]},
        { titre:"Understanding the image", icone:"💬", activites: [
          { type:"qcm", titre:"1. Look carefully", items:[
            {q:"Where does the scene take place?", c:["In a church","In a courtroom","In the street"], r:1, e:"We can see judges, a clerk's table and a crowd: it's a courtroom."},
            {q:"How does the accused woman look?", c:["Calm and relaxed","Desperate, with her arms raised","Angry and violent"], r:1, e:"She raises her arms towards the light, as if she was begging for help."},
            {q:"How do the judges react?", c:["They are laughing","They are shouting and pointing","They are sleeping"], r:1, e:"One judge raises his hand and seems to shout: the room is full of chaos."},
            {q:"What is on the floor in the foreground?", c:["A collapsed man","A dog","A broom"], r:0, e:"A young man has collapsed on the floor, maybe fainted with fear."},
            {q:"What does the light beam suggest?", c:["The trial is happening at night","The accused is innocent or protected by God","There is a fire"], r:1, e:"The light falls on the woman: it can suggest her innocence or a divine sign."} ]},
          { type:"questions", titre:"2. Answer the questions (1-2 lines each)", items:[
            {q:"What is happening in the scene?", r:"A woman is on trial for witchcraft in a courtroom in Salem. The judges, the crowd and the guards are looking at her and some people are shouting."},
            {q:"Why is the woman placed in the centre/right foreground? Why is she called a witch?", r:"She is the main character, so the artist puts her in the light, above the others. She is called a witch because people accuse her of using magic and of being linked to the Devil."},
            {q:"How do people around the woman react?", r:"They are fearful: some are shouting, some are praying, a man has collapsed and the guards hold their spears."},
            {q:"What details show fear or violence?", r:"The raised hands, the open mouths, the collapsed man, the shackles in the air and the guards with spears and swords."},
            {q:"What does the image suggest about justice in Salem?", r:"It suggests that justice was based on fear and chaos, not on facts or real evidence."},
            {q:"Does the image make you think the trial is fair or unfair? What is it based on?", r:"I think it is unfair because the crowd is in panic, the woman is alone against everybody and nobody seems to listen to her."} ]},
          { type:"questions", titre:"3. Present the document", consigne:"Présente le document en 4 ou 5 phrases (nature, auteur, date, ce que l'on voit, le message).", items:[
            {q:"Present the document.", r:"This document is a lithograph by Joseph E. Baker, made around 1892. It represents a witch trial in Salem in 1692. In the foreground, a young woman is standing with her arms raised and a man has collapsed on the floor. In the background, there are judges, a fearful crowd and guards. The artist shows that the trials were based on fear and hysteria."} ]}
        ]},
        { titre:"Grammar & pronunciation", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : exprimer son opinion", ids:["g-opinion","g-decrire"] },
          { type:"trous", titre:"Give your opinion about the picture", consigne:"Complète avec le mot qui manque.", items:[
            {p:"In my ___, the trial is unfair.", a:"opinion / avis", r:["opinion","view"], e:"In my opinion / In my view = à mon avis."},
            {p:"I ___ that the woman is innocent.", a:"croire", r:["believe","think"], e:"I believe that… = je crois que…"},
            {p:"It ___ to me that the judges are afraid.", a:"sembler", r:["seems"], e:"It seems to me that… = il me semble que…"},
            {p:"In the ___, there is a collapsed man.", a:"premier plan", r:["foreground"], e:"in the foreground = au premier plan ; in the background = à l'arrière-plan."},
            {p:"The woman ___ to be praying.", a:"sembler", r:["seems","appears"], e:"She seems to… = elle semble…"},
            {p:"I'm ___ that this trial is based on fear.", a:"convaincu", r:["convinced","sure"], e:"I'm convinced that… = je suis convaincu(e) que…"} ]},
          { type:"phono", titre:"Pronunciation: the schwa /ə/", consigne:"Écoute chaque mot (🔊) et clique sur la ou les syllabes prononcées /ə/ (un « e » très court et neutre).", mots:[
            {mot:"accused", syll:["ac","cused"], schwa:[0]}, {mot:"witness", syll:["wit","ness"], schwa:[1]},
            {mot:"innocent", syll:["in","no","cent"], schwa:[1,2]}, {mot:"evidence", syll:["e","vi","dence"], schwa:[2]},
            {mot:"Salem", syll:["Sa","lem"], schwa:[1]}, {mot:"Puritan", syll:["Pu","ri","tan"], schwa:[2]},
            {mot:"America", syll:["A","me","ri","ca"], schwa:[0,3]} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"Choose one creative subject", consigne:"Choisis un sujet, écris ton texte puis présente-le à la classe.", mots:"80 à 120 mots",
            choix:[
              {titre:"⚖️ You are the JUDGE", sujet:"Write a short speech explaining why the person in the image is guilty.", amorces:["This woman stands before us and…","Her actions have caused…","The people of Salem are…","Such behaviour shows…","Therefore, I declare…"]},
              {titre:"🙏 You are the ACCUSED", sujet:"Write a plea explaining why you are innocent.", amorces:["I am innocent because…","I only raised my arms to…","The fear in this room comes from…","I am a simple woman who…","I beg you to…"]} ],
            criteres:[
              {label:"J'utilise au moins 4 mots du document", mots:["courtroom","accused","judge","crowd","fearful","shouting","collapsed","shackles","chaos","guilty","innocent","witch","evidence"], min:4},
              {label:"J'exprime mon opinion", mots:["i think","i believe","in my opinion","i'm convinced","i am convinced","it seems","i'm sure","i am sure"], min:1},
              {label:"J'explique avec un mot de cause ou de conséquence", mots:["because","therefore","so","as a result","that's why","since"], min:1},
              {label:"Je m'adresse poliment au tribunal", mots:["your honour","your honor","with all due respect","i beg you"], min:1} ]}
        ]}
      ]
    },
    // ===== Document 3 : chronologie des procès =====
    chronologie: {
      titre: "Salem Witch Trials: a chronology of events",
      icone: "🕰️",
      intro: "Comment tout a commencé, comment la peur s'est répandue et comment les procès ont pris fin.",
      vocab: "🕰️ Doc 3 · A chronology of events",
      pdf: [{titre:"La chronologie (PDF)", lien:"documents/salem/timeline-salem-trials.pdf"}],
      doc: { type:"cartes", consigne:"Voici les 8 événements de la chronologie, dans le désordre. Lis-les attentivement.",
        original:"documents/salem/timeline-salem-trials.jpg", alt:"La frise chronologique des procès de Salem, de janvier 1692 à 1711.",
        ordreAffiche:[4,0,6,2,7,1,5,3],
        cartes:[
          "Two young cousins, Betty Parris and Abigail Williams, began having violent fits. They screamed, convulsed, and claimed to see spirits.",
          "A local doctor suggested they were under an “evil hand.”",
          "Under pressure, the girls accused three women of witchcraft: Tituba, Betty's slave; Sarah Good, a poor beggar; and Sarah Osborne, an elderly woman who did not attend church regularly.",
          "The court accepted “spectral evidence,” meaning a person could be convicted if someone claimed to see their spirit.",
          "Fear spread quickly. Other girls began accusing more people to save their lives. They often targeted outspoken and socially marginal women.",
          "20 people were executed, mostly women. 200 were accused and some died in prison.",
          "As the governor William Phips' wife was accused, he dissolved the special court. Spectral evidence was no longer accepted.",
          "The government officially cleared many names and offered compensation to families. The Trials later became a symbol of mass hysteria, injustice, and the dangers of fear-driven societies." ] },
      etapes: [
        { titre:"Imagine!", icone:"🔮", activites: [
          { type:"questions", titre:"Make hypotheses", consigne:"Avant de lire : comment les procès ont-ils commencé et fini ? Combien de temps ont-ils duré ?", items:[
            {q:"How did it start?", r:"I think it started with young girls who behaved strangely and accused other people of witchcraft."},
            {q:"How did it end? For how long?", r:"I suppose it ended when important people were accused. The trials lasted about one year, from 1692 to 1693."} ]}
        ]},
        { titre:"Reading", icone:"🔍", activites: [
          { type:"ordre", titre:"1. Put the events in the right order", consigne:"Utilise les flèches ▲▼ pour remettre les 8 événements dans l'ordre, puis vérifie. Ensuite, regarde le document original.", items:[
            "Betty Parris and Abigail Williams began having violent fits.",
            "A local doctor suggested they were under an “evil hand.”",
            "Under pressure, the girls accused Tituba, Sarah Good and Sarah Osborne.",
            "The court accepted “spectral evidence.”",
            "Fear spread quickly and more people were accused.",
            "Twenty people had been executed and 200 accused.",
            "The governor dissolved the special court.",
            "The government cleared many names and offered compensation." ]},
          { type:"relie", titre:"2. Who were they?", paires:[
            ["Betty Parris","One of the two young cousins who began having fits"],["Abigail Williams","Betty's cousin, one of the first accusers"],
            ["Tituba","Betty's slave, one of the first accused"],["Sarah Good","A poor beggar accused of witchcraft"],
            ["Sarah Osborne","An elderly woman who did not attend church regularly"],["William Phips","The governor who dissolved the special court"] ]},
          { type:"cherche", titre:"3. Find these words in the text", consigne:"Retrouve dans les cartes le mot anglais qui correspond.", mots:[
            ["des crises",["fits"]],["avoir des convulsions (prétérit)",["convulsed"]],["une mendiante",["beggar"]],["âgée",["elderly"]],
            ["condamné (en justice)",["convicted"]],["s'est répandue",["spread"]],["qui a son franc-parler",["outspoken"]],["exécutés",["executed"]],
            ["a dissous",["dissolved"]],["un dédommagement",["compensation"]],["l'hystérie collective",["mass hysteria"]],["une injustice",["injustice"]] ]},
          { type:"surligne", titre:"4. Victims and causes", consigne:"En rouge, surligne les mots qui désignent les victimes ; en bleu, ceux qui expliquent pourquoi les procès ont eu lieu.", categories:[
            {nom:"Victimes", couleur:"#b8665a", mots:["Tituba","Sarah","Good","Osborne","beggar","elderly","slave","women","outspoken","marginal","executed","wife"]},
            {nom:"Causes", couleur:"#5f7fa0", mots:["fits","evil","pressure","spectral","evidence","fear","spread","save","hysteria"]} ]}
        ]},
        { titre:"Understanding", icone:"💬", activites: [
          { type:"qcm", titre:"1. Check your understanding", items:[
            {q:"What happened to Betty and Abigail in January 1692?", c:["They ran away","They began having violent fits","They were executed"], r:1, e:"« began having violent fits. They screamed, convulsed, and claimed to see spirits »."},
            {q:"What is “spectral evidence”?", c:["A written confession","Proof based on someone seeing the spirit of the accused","Scientific evidence"], r:1, e:"« a person could be convicted if someone claimed to see their spirit »."},
            {q:"Why did other girls accuse more people?", c:["To save their lives","To get money","Because the judge paid them"], r:0, e:"« Other girls began accusing more people to save their lives »."},
            {q:"Who was often targeted?", c:["Rich men","Outspoken and socially marginal women","Children"], r:1, e:"« They often targeted outspoken and socially marginal women »."},
            {q:"Why did the governor stop the trials?", c:["Because his wife was accused","Because he was ill","Because the King asked him"], r:0, e:"« As the governor William Phips' wife was accused, he dissolved the special court »."},
            {q:"What happened in 1711?", c:["New trials began","Many names were cleared and families received compensation","Salem was destroyed"], r:1, e:"« the government officially cleared many names and offered compensation to families »."} ]},
          { type:"questions", titre:"2. Think about it", items:[
            {q:"Why were the first three accused women easy targets?", r:"Because they were marginal: Tituba was a slave, Sarah Good was a poor beggar and Sarah Osborne did not go to church regularly. Nobody protected them."},
            {q:"Why did the Trials become “a symbol of mass hysteria”?", r:"Because fear spread quickly, people accused others without real evidence and twenty innocent people were executed."} ]}
        ]},
        { titre:"Grammar & pronunciation", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : cause et conséquence", ids:["g-cause"] },
          { type:"trous", titre:"1. Link the events", consigne:"Complète avec un mot de liaison (because, because of, so, therefore, as a result…).", items:[
            {p:"The girls had violent fits, ___ a doctor suggested they were under an evil hand.", a:"conséquence", r:["so","therefore","as a result","consequently","and so"], e:"Conséquence → so, therefore…"},
            {p:"Many innocent people were convicted ___ spectral evidence.", a:"cause + nom", r:["because of"], e:"because of + nom."},
            {p:"Other girls accused people ___ they wanted to save their lives.", a:"cause + phrase", r:["because","as","since"], e:"because + phrase."},
            {p:"Fear spread quickly. ___, 200 people were accused.", a:"conséquence, début de phrase", r:["as a result","therefore","consequently"], e:"En début de phrase : As a result, / Therefore, / Consequently,"},
            {p:"___ his wife was accused, the governor dissolved the court.", a:"cause, début de phrase", r:["as","since","because"], e:"As + phrase = comme (cause)."},
            {p:"There was no real evidence; ___, the trials are seen as a terrible injustice.", a:"conséquence", r:["therefore","as a result","consequently","so"], e:"therefore = par conséquent."} ]},
          { type:"trous", titre:"2. The past (prétérit & passif)", consigne:"Mets le verbe à la bonne forme.", items:[
            {p:"In January 1692, two girls ___ having violent fits.", a:"begin", r:["began"], e:"begin → began."},
            {p:"Fear ___ quickly in the village.", a:"spread", r:["spread"], e:"spread → spread (même forme)."},
            {p:"Twenty people ___ in 1692.", a:"execute, passif", r:["were executed"], e:"Passif au prétérit : were + participe passé."},
            {p:"Tituba ___ of witchcraft.", a:"accuse, passif", r:["was accused"], e:"was accused of = a été accusée de."},
            {p:"Spectral evidence ___ no longer accepted after October 1692.", a:"be", r:["was"], e:"be au prétérit, singulier : was."} ]},
          { type:"phono", titre:"Pronunciation: the schwa /ə/", consigne:"Écoute chaque mot (🔊) et clique sur la ou les syllabes prononcées /ə/.", mots:[
            {mot:"settlement", syll:["set","tle","ment"], schwa:[1,2]}, {mot:"Massachusetts", syll:["Mas","sa","chu","setts"], schwa:[1]},
            {mot:"governor", syll:["go","ver","nor"], schwa:[1,2]}, {mot:"colony", syll:["co","lo","ny"], schwa:[1]},
            {mot:"pressure", syll:["pres","sure"], schwa:[1]}, {mot:"persecution", syll:["per","se","cu","tion"], schwa:[3]} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"News report, October 1692", sujet:"You are a journalist in October 1692. Write a news report (8-10 lines) to explain how the trials started, what happened and why the governor stopped them.", mots:"100 à 150 mots",
            amorces:["Breaking news from Salem!","It all started in January, when…","Because of…","As a result,…","Under pressure,…","Today, the governor…","Many people now believe that…"],
            criteres:[
              {label:"J'utilise au moins 3 mots de cause ou de conséquence", mots:["because","because of","so","therefore","as a result","consequently","that's why","since"], min:3},
              {label:"J'utilise au moins 2 verbes au passif", mots:["was accused","were accused","were executed","was executed","were hanged","was hanged","was dissolved","was accepted","were convicted","was convicted"], min:2},
              {label:"J'utilise au moins 5 mots du vocabulaire du thème", mots:["fits","spectral evidence","witchcraft","court","governor","accused","executed","fear","hysteria","beggar","slave","prison","trial","judge"], min:5} ]}
        ]}
      ]
    },
    // ===== Document 4 : vidéo Viator, Salem aujourd'hui =====
    video: {
      titre: "History and Haunting Walking Tour of Salem",
      icone: "🎥",
      intro: "Une vidéo qui présente une visite guidée de Salem aujourd'hui. Que reste-t-il de 1692 ? Peut-on transformer l'histoire en divertissement ?",
      vocab: "🎥 Doc 4 · Salem today",
      doc: { type:"video", src:"https://ladigitale.dev/digiview/#/v/0b858b7c1948955c", alt:"Vidéo Viator : History and Haunting Walking Tour of Salem, Massachusetts", legende:"Regarde la vidéo trois fois : une première fois sans rien noter, puis deux fois en prenant des notes pour les activités." },
      etapes: [
        { titre:"Look and react!", icone:"🔮", activites: [
          { type:"questions", titre:"What is Salem today?", consigne:"Avant de regarder : que sais-tu de Salem aujourd'hui ? Fais des hypothèses.", items:[
            {q:"What is Salem today? What can tourists do there?", r:"Salem is a small town in Massachusetts which is very touristic. People come to visit museums, memorials and cemeteries, to take ghost tours and to celebrate Halloween."},
            {q:"Why do you think so many tourists go to Salem in October?", r:"I think they go there for Halloween, because Salem is famous for its witches."} ]},
          { type:"relie", titre:"Words you will need", consigne:"Relie chaque mot à sa définition.", paires:[
            ["a walking tour","A visit of a town on foot, with a guide"],["a tour guide","The person who shows tourists around"],["haunted","Visited by ghosts"],
            ["a legend","An old story that may not be true"],["spooky","Strange and a bit frightening"],["a memorial","A place built to remember people who died"],
            ["a souvenir shop","A shop where tourists buy objects to remember their trip"],["accurate","Correct, true to the facts"] ]}
        ]},
        { titre:"Listening", icone:"🎧", activites: [
          { type:"questions", titre:"1. First listening: what is the video about?", consigne:"Première écoute, sans prendre de notes. Puis réponds.", items:[
            {q:"What kind of document is it?", r:"It's a promotional video (an advertisement) for a guided walking tour of Salem, sold on Viator, a website that sells tours and activities."},
            {q:"What is the video about?", r:"It presents a tour that mixes the real history of the 1692 witch trials with ghost stories and haunted places."},
            {q:"Who is the video for?", r:"It is for tourists who want to visit Salem and book a tour."} ]},
          { type:"questions", titre:"2. Second listening: take notes", consigne:"Deuxième écoute : note ce que tu entends et ce que tu vois. Trouve toi-même les catégories, puis compare avec la proposition.", items:[
            {q:"Places you can see or visit", r:"Proposition de catégorie : PLACES (cemetery, houses, streets, memorial…)."},
            {q:"Facts about the history of the trials", r:"Proposition de catégorie : HISTORY (1692, the trials, the accused, the judges…)."},
            {q:"Ghosts, legends and haunted places", r:"Proposition de catégorie : HAUNTING / ENTERTAINMENT (ghost stories, spooky places, legends…)."},
            {q:"Practical information for tourists", r:"Proposition de catégorie : TOURISM (the guide, the length of the tour, the price, how to book…)."} ]},
          { type:"classe", titre:"3. History or entertainment?", consigne:"Range chaque élément : est-ce de l'histoire, ou du divertissement pour touristes ?", categories:["History","Entertainment"], items:[
            ["the 1692 witch trials",0],["the names of the victims",0],["the judges and the court",0],["a memorial to the victims",0],["Puritan houses",0],["spectral evidence",0],
            ["ghost stories",1],["haunted houses",1],["witch costumes",1],["souvenir shops",1],["spooky legends",1],["Halloween parties",1] ]}
        ]},
        { titre:"Think about it", icone:"💬", activites: [
          { type:"qcm", titre:"1. What do you think?", consigne:"Il n'y a pas toujours une seule bonne réponse : lis bien l'explication.", items:[
            {q:"What is the main goal of a video like this one?", c:["To teach history in a neutral way","To make people want to book a tour","To judge the victims"], r:1, e:"It's a promotional video: its goal is to attract tourists, even if it also gives some history."},
            {q:"The victims of 1692 were…", c:["real witches","innocent people accused because of fear","actors"], r:1, e:"They were innocent people: the trials were based on fear and spectral evidence."},
            {q:"Mixing history and ghost stories can…", c:["make history more attractive but less accurate","make history more accurate","have no effect"], r:0, e:"It can attract people to history, but it can also distort the facts."} ]},
          { type:"questions", titre:"2. Compare with what you know", items:[
            {q:"Based on your knowledge, does this video accurately reflect the history of the town? Justify.", r:"In my opinion, it does not completely reflect the history: the victims were not witches but innocent people, mostly women, who were hanged because of fear. Ghost stories make the trials look like entertainment, whereas it was a real tragedy."},
            {q:"Who makes money out of the history of Salem today?", r:"Tour companies, shops, museums and the town itself make money out of it, because many tourists come every year."} ]}
        ]},
        { titre:"Grammar: debating", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : donner son avis et débattre", ids:["g-opinion","g-debat"] },
          { type:"trous", titre:"Build your arguments", consigne:"Complète avec le mot qui manque.", items:[
            {p:"On the one hand, tourism helps people learn history. On the ___ hand, it can be disrespectful.", a:"d'un autre côté", r:["other"], e:"On the one hand… on the other hand…"},
            {p:"I see your ___, but I disagree.", a:"point de vue", r:["point"], e:"I see your point, but… = je comprends ton point de vue, mais…"},
            {p:"I ___ with you: it's a good way to remember the victims.", a:"être d'accord", r:["agree"], e:"I agree with you. (sans « am » !)"},
            {p:"___, Salem makes a lot of money out of the trials.", a:"De plus", r:["moreover","what's more","what is more"], e:"Moreover / What's more = de plus."},
            {p:"To ___, I think history should be respected.", a:"pour conclure", r:["conclude"], e:"To conclude, = pour conclure."},
            {p:"___ my view, ghost tours are disrespectful.", a:"à mon avis", r:["in"], e:"In my view = à mon avis."} ]}
        ]},
        { titre:"Debate", icone:"🖊️", activites: [
          { type:"redaction", titre:"Is it acceptable to turn history into entertainment?", consigne:"Choisis ton camp et prépare tes arguments pour le débat en classe. Tu peux prendre d'autres exemples : le Titanic, la Révolution française…", mots:"80 à 120 mots",
            choix:[
              {titre:"👍 Yes, it is acceptable", sujet:"Explain why turning history into entertainment can be a good thing.", amorces:["Firstly,…","Thanks to tourism, people…","It helps young people…","Moreover,…","For example, the Titanic…","To conclude,…"]},
              {titre:"👎 No, it isn't", sujet:"Explain why turning history into entertainment can be a problem.", amorces:["Firstly,…","The victims were…","It is disrespectful because…","Moreover, companies make money out of…","However,…","To conclude,…"]} ],
            criteres:[
              {label:"J'organise mes idées (firstly, moreover, however, to conclude…)", mots:["firstly","secondly","moreover","what's more","however","on the one hand","on the other hand","to conclude","finally"], min:3},
              {label:"Je donne mon opinion", mots:["i think","i believe","in my opinion","in my view","i'm convinced","i am convinced","i agree","i disagree"], min:1},
              {label:"J'utilise au moins 4 mots du vocabulaire du thème", mots:["tourism","tourists","victims","history","entertainment","disrespectful","memorial","haunted","trials","accurate","money","witch"], min:4},
              {label:"Je donne un exemple", mots:["for example","for instance","like"], min:1} ]}
        ]}
      ]
    }
  }
};
