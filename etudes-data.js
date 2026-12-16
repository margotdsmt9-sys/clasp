// ===== Contenu des pages d'étude des documents =====
// ETUDES["niveau-thème"][identifiant du document] = { titre, intro, vocab (nom du groupe dans data.js), doc, pdf, etapes:[{titre, activites:[…]}] }
// Types d'activités : relie, questions, cherche, clic, surligne, qcm, ordre, image, classe, trous, phono, grammaire, redaction (voir etude.js)
const ETUDES = {
  // ================= B1-B2 · Thème 1 : Voyages & expeditions (Shackleton) =================
  "b1-1": {
    // ===== Document 1 : l'annonce « Men wanted » =====
    annonce: {
      titre: "Men wanted: the Endurance ad",
      icone: "📰",
      intro: "Une petite annonce célèbre, que Shackleton aurait publiée dans un journal londonien pour recruter son équipage.",
      vocab: "📰 Doc 1 · The Endurance ad",
      doc: { type:"annonce", titre:"Men wanted",
        lignes:["for hazardous journey. Low wages, bitter cold, long hours of complete darkness. Safe return doubtful. Honour and recognition in event of success."],
        signature:"Ernest Shackleton · 4 Burlington st.",
        legende:"An advert said to have been placed in a London newspaper by Shackleton for his Endurance expedition." },
      etapes: [
        { titre:"Guess who?", icone:"🔮", activites: [
          { type:"qcm", titre:"1. Great explorers", consigne:"Warm-up: who did what?", consigneFr:"Warm-up : qui a fait quoi ?", items:[
            {q:"Who reached the South Pole first, in 1911?", c:["Roald Amundsen","Christopher Columbus","Neil Armstrong"], r:0, e:"The Norwegian Roald Amundsen reached the South Pole on 14 December 1911."},
            {q:"Who sailed across the Atlantic to the Americas in 1492?", c:["James Cook","Christopher Columbus","Ernest Shackleton"], r:1, e:"Christopher Columbus, in 1492."},
            {q:"Who was the first man to walk on the Moon, in 1969?", c:["Yuri Gagarin","Neil Armstrong","Edmund Hillary"], r:1, e:"Neil Armstrong, on 21 July 1969."},
            {q:"Who first reached the top of Mount Everest, in 1953?", c:["Edmund Hillary and Tenzing Norgay","Amundsen and Scott","Lewis and Clark"], r:0, e:"Edmund Hillary and Tenzing Norgay, on 29 May 1953."},
            {q:"Who led the Endurance expedition to Antarctica in 1914?", c:["Robert Scott","Ernest Shackleton","Roald Amundsen"], r:1, e:"Sir Ernest Shackleton, a British-Irish explorer."} ]},
          { type:"questions", titre:"2. “Hazardous journey…?”", consigne:"Before reading: what does this title bring to mind?", consigneFr:"Avant de lire : à quoi te fait penser ce titre ?", items:[
            {q:"What is a hazardous journey? What could happen during this journey?", r:"A hazardous journey is a dangerous trip. The explorers could get lost, be very cold, get injured or even die."} ]}
        ]},
        { titre:"Reading", icone:"🔍", activites: [
          { type:"cherche", titre:"1. Find these words in the ad", mots:[
            ["périlleux",["hazardous"]],["un voyage",["journey"]],["un salaire (des salaires)",["wages"]],["faible, bas",["low"]],["un froid mordant",["bitter cold"]],
            ["l'obscurité",["darkness"]],["le retour",["return"]],["douteux, incertain",["doubtful"]],["l'honneur",["honour"]],["la reconnaissance",["recognition"]],["en cas de",["in event of"]] ]},
          { type:"qcm", titre:"2. Understand the document", items:[
            {q:"What kind of document is it?", c:["A letter","An advert in a newspaper","A diary"], r:1, e:"It's an advert (an ad) said to have been placed in a London newspaper."},
            {q:"What does Shackleton want?", c:["To sell a ship","To recruit men for his expedition","To find a job"], r:1, e:"“Men wanted”: he is looking for men to join his expedition."},
            {q:"What does “said to have been placed” mean?", c:["We are sure it was published","People say it was published, but we are not sure","It was never written"], r:1, e:"Historians have never found this ad in a newspaper: it may be a legend!"},
            {q:"What is the mood of the ad?", c:["Funny and relaxed","Serious and dangerous","Sad and romantic"], r:1, e:"Everything announces danger: cold, darkness, doubtful return."} ]},
          { type:"classe", titre:"3. Pros and cons of this journey", consigne:"Sort each element: is it a risk (con) or a reward (pro)?", consigneFr:"Range chaque élément : est-ce un risque (con) ou une récompense (pro) ?", categories:["Cons 😟","Pros 😃"], items:[
            ["hazardous journey",0],["low wages",0],["bitter cold",0],["long hours of complete darkness",0],["safe return doubtful",0],["honour",1],["recognition",1],["success",1] ]},
          { type:"questions", titre:"4. What do you think?", items:[
            {q:"Why would people answer this ad?", r:"I think they would answer because they want adventure, honour and recognition. They want to be part of history."},
            {q:"Do you think all journeys are perilous? Would you answer this ad?", r:"In my opinion, not all journeys are perilous, but exploring unknown places is always risky. I would not answer this ad because I hate the cold! / I would answer it because I love adventure."} ]}
        ]},
        { titre:"Grammar & pronunciation", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : les adjectifs en -ED et en -ING", ids:["g-edin"] },
          { type:"trous", titre:"1. -ED or -ING?", consigne:"Turn the verb into an adjective ending in -ed or -ing.", consigneFr:"Transforme le verbe en adjectif en -ed ou en -ing.", items:[
            {p:"The journey was really ___.", a:"exhaust", r:["exhausting"], e:"Le voyage provoque la fatigue → -ing."},
            {p:"The men were ___ after months on the ice.", a:"exhaust", r:["exhausted"], e:"Ce que les hommes ressentent → -ed."},
            {p:"Complete darkness is ___.", a:"frighten", r:["frightening"], e:"Ce qui fait peur → -ing."},
            {p:"Shackleton's story is very ___.", a:"inspire", r:["inspiring"], e:"Ce qui inspire → -ing."},
            {p:"I'm ___ in polar expeditions.", a:"interest", r:["interested"], e:"Ce que je ressens → -ed."},
            {p:"The crew was ___ when they saw land.", a:"amaze", r:["amazed"], e:"Ce que l'équipage ressent → -ed."},
            {p:"Low wages are ___ for the sailors.", a:"disappoint", r:["disappointing"], e:"Ce qui déçoit → -ing."},
            {p:"Were you ___ by the ad?", a:"tempt", r:["tempted"], e:"Ce que tu ressens → -ed."} ]},
          { type:"phono", titre:"2. Stress the -ING adjectives", consigne:"Listen to each word (🔊) and click on the stressed syllable (the one you say the loudest).", consigneFr:"Écoute chaque mot (🔊) et clique sur la syllabe accentuée (celle qu'on prononce le plus fort).", mots:[
            {mot:"exciting", syll:["ex","ci","ting"], schwa:[1]}, {mot:"terrifying", syll:["ter","ri","fy","ing"], schwa:[0]},
            {mot:"amazing", syll:["a","ma","zing"], schwa:[1]}, {mot:"frightening", syll:["fright","en","ing"], schwa:[0]},
            {mot:"exhausting", syll:["ex","haus","ting"], schwa:[1]}, {mot:"interesting", syll:["in","te","res","ting"], schwa:[0]},
            {mot:"disappointing", syll:["dis","ap","poin","ting"], schwa:[2]}, {mot:"challenging", syll:["chal","len","ging"], schwa:[0]} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"Your own ad", sujet:"Imagine you are an explorer in 2026. Write an ad to recruit people for a new expedition, like Shackleton did.", mots:"40 à 70 mots",
            amorces:["Men and women wanted…","for an exciting / a terrifying journey to…","You will face…","You must be…","Rewards:…","Contact:…"],
            criteres:[
              {label:"J'utilise au moins 3 adjectifs en -ed ou -ing", mots:["exciting","terrifying","amazing","frightening","exhausting","interesting","challenging","inspiring","tiring","thrilling","excited","terrified","frightened","exhausted","interested","amazed"], min:3},
              {label:"Je présente les risques et les récompenses", mots:["danger","dangerous","hazardous","cold","risk","doubtful","honour","recognition","success","glory","money"], min:3},
              {label:"Je dis où l'on va", mots:["mars","moon","ocean","space","antarctica","arctic","pole","planet","jungle","desert","volcano","island"], min:1} ]}
        ]}
      ]
    },
    // ===== Document 2 : extrait du journal + carte, puis activité « mix & match » =====
    journal: {
      titre: "Excerpt from Lee's journal",
      icone: "📔",
      intro: "Thomas Orde-Lees, membre de l'équipage de l'Endurance, a tenu un journal pendant toute l'expédition. Voici quatre extraits, puis la carte du voyage.",
      vocab: "📔 Doc 2 · Lee's journal",
      doc: { type:"texte", parties:[
        {h:"Monday, 10 August, 1914"},
        {p:"Very seasick and homesick. Ship does everything but sink which is the only thing I pray for, to put me out of my misery, unless a large German battleship comes along and rescues us. It was suicidal of me to come along on the mad jaunt."},
        {h:"Sunday, 14 February, 1915"},
        {p:"All hands except myself (I was on the wheel) went out onto the ice and commenced to work at it with pick axes, ice saws, etc. By slow degrees we got as much as ten yards run. This broke up most of the young ice in front of us, which was only about nine inches thick and as many yards wide."},
        {h:"Saturday, 7 August, 1915"},
        {p:"All hands are beginning to feel the restriction of being confined on board. It is a good thing that permission has now been given for members to go out on the floe again for exercise."},
        {p:"Another emperor penguin was secured today. Poor things they have to pay dearly for their inquisitiveness. They come walking towards us in a dignified manner probably believing the ship to be a rock & us penguins."},
        {h:"Tuesday, 26 October 1915"},
        {p:"In view of having to abandon the ship we lowered three boats onto the floe, sledges & stores, but slept quietly enough on board for the night of the 26th to 27th."} ],
        figures:[{src:"documents/exploration/carte-endurance.jpg", alt:"Carte de l'Imperial Trans-Antarctic Expedition : trajet de l'Endurance, dérive sur la glace, Elephant Island et South Georgia, avec les dates.", legende:"Map · Imperial Trans-Antarctic Expedition, from Endurance's arrest to final rescue."}] },
      etapes: [
        { titre:"Before reading", icone:"🔮", activites: [
          { type:"relie", titre:"Match the words and their definitions", paires:[
            ["seasick","Feeling ill because of the movement of a boat"],["homesick","Sad because you are far from home"],["a jaunt","A short trip for pleasure"],
            ["all hands","All the members of the crew"],["a pick axe","A tool used to break hard ground or ice"],["a floe","A large flat piece of floating ice"],
            ["confined","Kept in a small space"],["inquisitiveness","Curiosity"],["a sledge","A vehicle used to travel on snow"],["stores","Food and supplies"] ]}
        ]},
        { titre:"Reading", icone:"🔍", activites: [
          { type:"qcm", titre:"1. What's the nature of the document?", items:[
            {q:"This document is…", c:["a newspaper article","a diary (a journal)","a novel"], r:1, e:"Dates, “I”, personal feelings: it's a diary."},
            {q:"Who wrote it?", c:["Shackleton","A member of the crew","A journalist"], r:1, e:"Thomas Orde-Lees, a member of the Endurance crew."},
            {q:"How does Lee feel in August 1914?", c:["Happy and excited","Seasick, homesick and desperate","Proud"], r:1, e:"“Very seasick and homesick… It was suicidal of me to come along.”"},
            {q:"What do the men do in February 1915?", c:["They break the ice with tools","They go fishing","They sleep"], r:0, e:"They work “with pick axes, ice saws” to free the ship."},
            {q:"Why do the penguins come towards the men?", c:["They are hungry","They are curious and think the ship is a rock","They want to attack them"], r:1, e:"“probably believing the ship to be a rock & us penguins”."},
            {q:"What happens in October 1915?", c:["The ship reaches land","The men prepare to abandon the ship","The men go home"], r:1, e:"“In view of having to abandon the ship we lowered three boats onto the floe”."} ]},
          { type:"questions", titre:"2. Give a title to each entry", consigne:"In pairs, give a title to each paragraph of the journal.", items:[
            {q:"10 August 1914", r:"Seasick and regretting the trip"},
            {q:"14 February 1915", r:"Fighting against the ice"},
            {q:"7 August 1915", r:"Life on board and curious penguins"},
            {q:"26 October 1915", r:"Getting ready to abandon the ship"} ]},
          { type:"clic", titre:"3. Feelings and difficulties", consigne:"Click on the words showing that the journey is tough and that Lee is suffering.", consigneFr:"Clique sur les mots qui montrent que le voyage est difficile et que Lee souffre.", cibles:["seasick","homesick","misery","suicidal","mad","restriction","confined","abandon"], bonus:["sink","dearly","slow"] },
          { type:"ordre", titre:"4. The map: put the journey in order", consigne:"Look at the map under the journal: you'll find these stages on it. Put them back in chronological order.", consigneFr:"Regarde la carte sous le journal : on y trouve ces étapes. Remets-les dans l'ordre chronologique.", items:[
            "18 January 1915: the Endurance is trapped in the ice.",
            "27 October 1915: the Endurance is crushed by the ice.",
            "21 November 1915: the Endurance sinks.",
            "9 April 1916: the men launch the boats towards Elephant Island.",
            "15 April 1916: landfall on Elephant Island.",
            "24 April 1916: Shackleton leaves on the James Caird lifeboat.",
            "10 May 1916: Shackleton arrives in South Georgia.",
            "30 August 1916: the ship Yelcho reaches Elephant Island and rescues the rest of the crew." ]}
        ]},
        { titre:"Mix & match: the risks", icone:"🧩", activites: [
          { type:"classe", titre:"The Orde-Lees diary: what kind of risk?", consigne:"Read each quotation and pick the type of risk it matches best.", consigneFr:"Lis chaque citation et choisis la catégorie de risque qui lui correspond le mieux.", categories:["Ice pressure on the ship","Extreme temperatures and blizzards","The wreck of the Endurance","Despair and doubting the voyage","Suicidal thoughts at sea","Anxiety about the war and being far from home","Rationing and food shortages","Eating dog food","Blubber used as food","Camping on unstable ice floes","Lack of drinking water"], items:[
            ["“Severe blizzard. Temperature -33. Dogs buried.”",1],
            ["“War between Germany and France had barely been declared… events developed with such alarming rapidity…”",5],
            ["“Seal's blubber is a wonderful fuel…”",8],
            ["“Oct. 27th - Ship abandoned. Total wreck.”",2],
            ["“Rum barrel buried in the coal.”",6],
            ["“Woe betide the ship that happens to find herself in one of the pressure cracks… a nip & destruction by crushing are the inevitable consequence.”",0],
            ["“The difficulty was enhanced by the danger… of the ice at the bottom of and around the pool giving way and immersing us all.”",9],
            ["“I am beginning to funk it as usual & wish I had not come. I don't see the use of Polar exploration at all.”",3],
            ["“Meals even have been rather scrappy, the constant shifting of stores makes various items inaccessible in turn...”",6],
            ["“Snow freezes on the deck and is very difficult to cut off.”",1],
            ["“It is blowing a howling blizzard. Almost impossible to remain out in the open for more than a few minutes.”",1],
            ["“Very seasick and homesick… Ship does everything but sink which is the only thing I pray for… It was suicidal of me to come along on the mad jaunt.”",4],
            ["“Later I gave the cook my seal's head to boil… the wardroom soon reeked of the rank smell of the blubber…”",8],
            ["“…such a tremendous nip that her stern was raised nine feet out of the water and the propellor was actually above the surface.”",0],
            ["“We were all hard at work preparing to abandon the ship as she had had her sternpost almost wrenched out and water was pouring in through the crack.”",2],
            ["“Gallons of boiling water were then poured down and at last all was clear…”",10],
            ["“I write my eyes full of tears and my heart full of fears, and dolefully proceed to the galley…”",3],
            ["“We were only too thankful that we had this dog pemmican with us as it was quite wholesome as human food…”",7],
            ["“There are signs of war all round… battleships keep steaming in & out and searchlights at night.”",5],
            ["“Oct. 28th - Camp on ice-floe which cracks at 2:30 a.m. Main mast falls 11:00 a.m.”",9] ]}
        ]},
        { titre:"Grammar: the passive", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : la voix passive", ids:["g-passif"] },
          { type:"questions", titre:"1. Translate", items:[
            {q:"“Another emperor penguin was secured today.”", r:"Un autre manchot empereur a été capturé aujourd'hui. (On ne dit pas qui l'a capturé : le passif met l'accent sur le manchot, la « victime ».)"} ]},
          { type:"trous", titre:"2. Turn these sentences into the passive", consigne:"Complete the sentence in the passive voice (keep the same tense as the active sentence).", consigneFr:"Complète la phrase au passif (même temps que la phrase active).", items:[
            {p:"The ice crushed the ship. → The ship ___ by the ice.", a:"passif prétérit", r:["was crushed"], e:"crushed (prétérit) → was crushed."},
            {p:"The men lowered three boats. → Three boats ___ by the men.", a:"passif prétérit", r:["were lowered"], e:"Sujet pluriel → were + participe passé."},
            {p:"The crew abandoned the ship. → The ship ___ .", a:"passif prétérit", r:["was abandoned"], e:"Le complément d'agent (by the crew) peut disparaître."},
            {p:"They secured a penguin. → A penguin ___ .", a:"passif prétérit", r:["was secured"], e:"secure → secured."},
            {p:"Shackleton gives the orders. → The orders ___ by Shackleton.", a:"passif présent", r:["are given"], e:"Présent : are + participe passé (give → given)."},
            {p:"The Yelcho rescued the men. → The men ___ by the Yelcho.", a:"passif prétérit", r:["were rescued"], e:"were + participe passé."} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"A perilous journey", sujet:"You went on a 2-week journey in Antarctica. Write to your family (or in your diary) to tell them how perilous your journey was.", mots:"80 à 120 mots",
            amorces:["Dear family,","Monday, …","The journey was…","We were…","Our ship was…","I was so frightened when…","I hope…"],
            criteres:[
              {label:"J'utilise au moins 2 verbes au passif", mots:["was crushed","was trapped","were trapped","was abandoned","were rescued","was rescued","was caught","were caught","was secured","was lost","were lost","was destroyed","was broken"], min:2},
              {label:"J'utilise au moins 2 adjectifs en -ed ou -ing", mots:["exhausted","exhausting","frightened","frightening","terrified","terrifying","amazed","amazing","tired","tiring","bored","boring","worried","worrying"], min:2},
              {label:"J'utilise au moins 4 mots du vocabulaire de l'Antarctique", mots:["ice","floe","blizzard","cold","freezing","penguin","seal","sledge","crew","ship","seasick","homesick","darkness","iceberg"], min:4} ]}
        ]}
      ]
    },
    // ===== Document 3 : les espoirs dans le journal d'Orde-Lees =====
    espoirs: {
      titre: "The Orde-Lees diary: hopes and advantages",
      icone: "🌅",
      intro: "Malgré les dangers, l'équipage garde espoir. Qu'est-ce qui les fait tenir ? Neuf citations du journal de Thomas Orde-Lees.",
      vocab: "🌅 Doc 3 · Hopes and advantages",
      doc: { type:"cartes", consigne:"Read the nine quotations from the journal.", consigneFr:"Lis les neuf citations du journal.", ordreAffiche:[0,1,2,3,4,5,6,7,8], cartes:[
        "“Truly we are privileged in seeing these natural wonders.”",
        "“We are all confident, however, that one day soon the ice will suddenly split up in all directions and we shall find ourselves in one of the great mile-wide fifty mile long leads…”",
        "“Sir Ernest maintains his wonderfully buoyant spirits and betrays no trace of anxiety. He is so wonderfully hopeful all the time.”",
        "“We are in a far more advantageous position to do so than we were six months ago.”",
        "“A most beautiful warm dry sunny Sunday. Most of us took the opportunity to air our sleeping bags…”",
        "“We all have such implicit confidence in his skill and experience that no one ever doubts for a moment that he will put up a better fight than anyone else possibly could.”",
        "“It has been a great treat though to get a little normal exercise again.”",
        "“Sir Ernest is deserving of all praise… but for his cheery optimism we should all be despondently irritable.”",
        "“Even as it is one is sometimes a little inclined to wonder whether she will stand each successive and often progressive bump… That he means to win was obvious from his tone though he did not boast that he would do so.”" ] },
      etapes: [
        { titre:"By endurance we conquer", icone:"🔮", activites: [
          { type:"questions", titre:"What is the mood?", consigne:"« By endurance we conquer » is the Shackleton family motto. What does it mean? What kind of atmosphere does it set?", consigneFr:"« By endurance we conquer » est la devise de la famille Shackleton. Qu'est-ce qu'elle veut dire ? Quelle ambiance annonce-t-elle ?", items:[
            {q:"What does “By endurance we conquer” mean?", r:"It means that we win thanks to our patience and our resistance: if we never give up, we will succeed."},
            {q:"What is the mood of this motto?", r:"It is positive, determined and hopeful, even in difficult situations."} ]},
          { type:"relie", titre:"Match the words and their opposites", paires:[
            ["hopeful","desperate"],["confident","anxious"],["optimism","pessimism"],["privileged","unlucky"],["advantageous","disadvantageous"],["cheery","gloomy"],["warm","freezing"],["buoyant spirits","low spirits"] ]}
        ]},
        { titre:"Reading", icone:"🔍", activites: [
          { type:"classe", titre:"1. Hopes and advantages", consigne:"Read each quotation and pick the category it matches best.", consigneFr:"Lis chaque citation et choisis la catégorie qui lui correspond le mieux.", categories:["Leadership and collective hope","The beauty and privilege of exploring","Hope of success despite obstacles","Concrete and logistical advantages"], items:[
            ["“Truly we are privileged in seeing these natural wonders.”",1],
            ["“We are all confident, however, that one day soon the ice will suddenly split up in all directions…”",2],
            ["“Sir Ernest maintains his wonderfully buoyant spirits and betrays no trace of anxiety.”",0],
            ["“We are in a far more advantageous position to do so than we were six months ago.”",3],
            ["“A most beautiful warm dry sunny Sunday. Most of us took the opportunity to air our sleeping bags…”",3],
            ["“We all have such implicit confidence in his skill and experience…”",0],
            ["“It has been a great treat though to get a little normal exercise again.”",3],
            ["“Sir Ernest is deserving of all praise… but for his cheery optimism we should all be despondently irritable.”",0],
            ["“…one is sometimes a little inclined to wonder whether she will stand each successive bump… That he means to win was obvious…”",2] ]},
          { type:"clic", titre:"2. Portrait of a leader", consigne:"Click on the words that describe Shackleton's personality.", consigneFr:"Clique sur les mots qui décrivent le caractère de Shackleton.", cibles:["buoyant","hopeful","cheery","optimism","skill","experience"], bonus:["wonderfully","confidence","praise"] },
          { type:"qcm", titre:"3. Check your understanding", items:[
            {q:"How does Shackleton behave?", c:["He is anxious and angry","He stays hopeful and optimistic","He wants to go home"], r:1, e:"“He is so wonderfully hopeful all the time.”"},
            {q:"What do the men think of him?", c:["They don't trust him","They have complete confidence in him","They want a new leader"], r:1, e:"“We all have such implicit confidence in his skill and experience”."},
            {q:"What are the men waiting for?", c:["The ice to split up and open a way","Summer holidays","A plane"], r:0, e:"They hope the ice will “split up” and open “leads” (passages in the ice)."},
            {q:"What would happen without Shackleton's optimism?", c:["The men would be irritable and discouraged","Nothing","The men would be happier"], r:0, e:"“but for his cheery optimism we should all be despondently irritable”."} ]},
          { type:"questions", titre:"4. Shackleton's aspirations", consigne:"Sum up in a few lines what drives Shackleton and his crew.", consigneFr:"Résume en quelques lignes ce qui motive Shackleton et son équipage.", items:[
            {q:"Why do they keep going?", r:"They keep going because they trust their leader, who is always optimistic. They feel privileged to see natural wonders and they hope the ice will open. Shackleton wants to win and bring everybody home safely."} ]}
        ]},
        { titre:"Grammar: the present participle", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : le participe présent", ids:["g-ing"] },
          { type:"trous", titre:"Build sentences with V-ing", consigne:"Fill in the gap with the present participle of the verb.", consigneFr:"Complète avec le participe présent du verbe.", items:[
            {p:"___ to be rescued, the men waited for months.", a:"hope", r:["Hoping"], e:"hope → hoping (le e disparaît)."},
            {p:"___ the ice, they sailed towards the open sea.", a:"leave", r:["Leaving"], e:"leave → leaving."},
            {p:"___ the penguins, Lee wrote in his diary.", a:"watch", r:["Watching"], e:"watch → watching."},
            {p:"___ five men, Shackleton sailed to South Georgia.", a:"choose", r:["Choosing"], e:"choose → choosing."},
            {p:"___ his men, Shackleton never showed his anxiety.", a:"encourage", r:["Encouraging"], e:"encourage → encouraging."},
            {p:"___ on the floe, the crew played football.", a:"camp", r:["Camping"], e:"camp → camping."} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"Speech to your crew", sujet:"You are leaving for an expedition. Tell your crew why you are doing this and why they should keep hope.", mots:"80 à 120 mots",
            amorces:["Men and women of my crew,","We are leaving for…","Hoping to…","I am confident that…","Together, we will…","By endurance we conquer!"],
            criteres:[
              {label:"J'utilise au moins 2 participes présents en début de phrase", mots:["hoping","leaving","knowing","believing","facing","working","sailing","trusting"], min:2},
              {label:"J'exprime l'espoir et la confiance", mots:["hope","confident","optimistic","believe","trust","success","win","together","proud"], min:3},
              {label:"Je donne au moins une raison de partir", mots:["because","to discover","to explore","glory","honour","adventure","science"], min:1} ]}
        ]}
      ]
    },
    // ===== Document 4 : l'article du Guardian (scans 3D) + « Exploring with technology » =====
    technologie: {
      titre: "Shackleton's ship in 3D & exploring with technology",
      icone: "🛰️",
      intro: "Plus d'un siècle après le naufrage, des robots sous-marins ont scanné l'épave de l'Endurance. Comment la technologie change-t-elle l'exploration ?",
      vocab: "🛰️ Doc 4 · Exploring with technology",
      doc: { type:"texte", parties:[
        {h:"The Guardian · Esther Addley · Thursday 10 October 2024"},
        {h:"New images show remarkable state of preservation of Ernest Shackleton's ship"},
        {p:"Composite images of Endurance compiled from 25,000 digital scans mapped by underwater robots."},
        {p:"(Video) 3D scan reveals Sir Ernest Shackleton's ship Endurance in extraordinary detail."},
        {p:"More than a century after it sank below the icy Weddell Sea in Antarctica, forcing its crew to embark on one of the most celebrated survival quests in history, new images have revealed the remarkable state of preservation of Ernest Shackleton's ship Endurance."} ],
        source:{texte:"The Guardian, Esther Addley, « New images show remarkable state of preservation of Ernest Shackleton's ship », 10 October 2024", lien:"https://www.theguardian.com/world/2024/oct/10/new-images-show-remarkable-state-of-preservation-of-ernest-shackletons-ship"} },
      etapes: [
        { titre:"Anticipation", icone:"🔮", activites: [
          { type:"questions", titre:"“3D scans reconstitution”", consigne:"Before reading: what could 3D scans be used for?", consigneFr:"Avant de lire : à quoi peuvent servir des scans en 3D ?", items:[
            {q:"What is a 3D scan? What can we do with it?", r:"A 3D scan is a digital copy of an object in three dimensions. We can use it to study an object without touching it, for example a wreck at the bottom of the sea."} ]}
        ]},
        { titre:"Reading the article", icone:"🔍", activites: [
          { type:"qcm", titre:"1. Look and read: type? topic?", items:[
            {q:"What kind of document is it?", c:["A diary","An online newspaper article with a video","An advert"], r:1, e:"An article from The Guardian, a British newspaper, with a 3D video."},
            {q:"When was it published?", c:["In 1915","In 2022","In October 2024"], r:2, e:"Thursday 10 October 2024."},
            {q:"How many digital scans were used?", c:["250","25,000","2.5 million"], r:1, e:"“compiled from 25,000 digital scans”."},
            {q:"Who (or what) made the scans?", c:["Divers","Underwater robots","Satellites"], r:1, e:"“mapped by underwater robots”."},
            {q:"What do the images show?", c:["That the ship is in very good condition","That the ship has disappeared","That the ship is still floating"], r:0, e:"“the remarkable state of preservation” of the ship."} ]},
          { type:"cherche", titre:"2. Find these words in the article", mots:[
            ["a coulé",["sank"]],["glacé, glacial",["icy"]],["forçant",["forcing"]],["l'équipage",["crew"]],["se lancer dans",["embark"]],["célèbre",["celebrated"]],
            ["la survie",["survival"]],["ont révélé",["revealed"]],["l'état de conservation",["state of preservation"]],["des robots sous-marins",["underwater robots"]] ]},
          { type:"questions", titre:"3. In your opinion, WHY and HOW do we “discover”?", items:[
            {q:"Why do we still explore today?", r:"We explore to understand the past and the world, to protect the environment and because human beings are curious. We don't want to leave any mystery."},
            {q:"How do we discover today?", r:"We use technology: underwater robots, drones, satellites, 3D scans… They can go where humans can't go."} ]}
        ]},
        { titre:"Exploring with technology", icone:"🛰️", activites: [
          { type:"relie", titre:"1. Match the challenge to the technology", consigne:"Which modern technology solves each problem faced by the explorers of the past?", consigneFr:"Quelle technologie résout aujourd'hui chaque problème des explorateurs d'autrefois ?", paires:[
            ["Explorers navigated only by the stars, a compass and dead reckoning, often getting lost.","Satellite navigation (GPS)"],
            ["A stranded crew had no way to call for help; rescue could take months or never come.","Satellite phones / emergency beacons"],
            ["Ships sailed into storms and pack ice with no warning at all.","Weather satellites"],
            ["Nobody could see what lay beneath thick polar ice sheets or detect hidden crevasses.","Ice-penetrating radar"],
            ["Mapping the ocean floor meant sending divers down at great risk, only to shallow depths.","Autonomous underwater vehicles (AUVs)"],
            ["Aerial views of unexplored land were impossible without a manned, expensive flight.","Drones"],
            ["Astronomers could only study space through what a telescope on Earth could see.","Space telescopes"],
            ["Identifying a new plant or animal species took years of physical comparison.","DNA sequencing"] ]},
          { type:"questions", titre:"2. Discussion", consigne:"Answer in full sentences.", consigneFr:"Réponds avec des phrases complètes.", items:[
            {q:"Choose ONE technology. Explain in 2-3 sentences how it would have changed the outcome of Shackleton's expedition.", r:"With satellite phones, Shackleton could have called for help when the ship was trapped. A rescue ship could have been sent quickly, so the men wouldn't have waited months on Elephant Island."},
            {q:"Does modern technology make exploration less adventurous or less dangerous? Give one argument for and one against.", r:"On the one hand, it is less dangerous because we can call for help and predict storms. On the other hand, it is still adventurous because nature remains unpredictable and technology can fail."},
            {q:"Name one place that still has not been fully explored. Why?", r:"The deep ocean has not been fully explored because it is very deep, dark and the pressure is enormous, so it is difficult and expensive to send machines there."} ]}
        ]},
        { titre:"Grammar: passive & relatives", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon", ids:["g-passif","g-relatifs"] },
          { type:"trous", titre:"Talk about technology", consigne:"Fill in the gap with the passive or the correct relative pronoun.", consigneFr:"Complète avec le passif ou le bon pronom relatif.", items:[
            {p:"The wreck ___ by underwater robots in 2022.", a:"find, passif", r:["was found"], e:"Passif prétérit : was + participe passé."},
            {p:"Today, the ocean floor ___ by autonomous vehicles.", a:"map, passif présent", r:["is mapped"], e:"Passif présent : is + participe passé."},
            {p:"25,000 scans ___ to create the images.", a:"use, passif prétérit", r:["were used"], e:"Sujet pluriel → were."},
            {p:"A drone is a machine ___ can fly without a pilot.", a:"relatif", r:["which","that"], e:"Pour une chose → which / that."},
            {p:"Esther Addley is the journalist ___ wrote the article.", a:"relatif", r:["who","that"], e:"Pour une personne → who / that."},
            {p:"Storms ___ predicted by weather satellites.", a:"be, passif présent", r:["are"], e:"Passif présent pluriel : are + participe passé."} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"The expedition of the future", sujet:"In groups of 2 or 3, imagine the expedition of the future. Where are you going? What new technology do you need (you can invent it!)? Post an ad to recruit team members, as Shackleton did.", mots:"60 à 100 mots",
            amorces:["Explorers wanted…","for an amazing journey to…","Our ship / spacecraft is equipped with…","which can…","You will be…","Honour and recognition…"],
            criteres:[
              {label:"Je dis où va l'expédition", mots:["mars","moon","ocean","space","antarctica","planet","deep sea","volcano","jungle","arctic"], min:1},
              {label:"J'utilise au moins 3 mots de la technologie", mots:["robot","robots","drone","drones","satellite","satellites","gps","radar","scan","scans","technology","spacecraft","telescope","beacon"], min:3},
              {label:"J'utilise who / which ou un passif", mots:["which","who","is equipped","are equipped","is controlled","will be","is guided"], min:1},
              {label:"J'utilise des adjectifs en -ed / -ing", mots:["amazing","exciting","challenging","terrifying","interested","excited","thrilling"], min:1} ]}
        ]}
      ]
    }
  },
  "b1-2": {
    // ===== Document 1 : texte sur les puritains + fiche « CE puritanism » =====
    puritains: {
      titre: "Exploring the History of the Puritans in Salem",
      icone: "📜",
      intro: "Un texte pour comprendre qui étaient les puritains, pourquoi ils ont fondé Salem et quelle place les femmes avaient dans leur société.",
      vocab: "📜 Doc 1 · The Puritans in Salem",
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
          { type:"cherche", titre:"1. Find these words in the text", consigne:"Type the English word from the text. Once it's correct, click on « Dans le texte » to see it highlighted.", consigneFr:"Écris le mot anglais du texte. Quand il est juste, clique sur « Dans le texte » pour le voir.", mots:[
            ["un colon / des colons",["settlers","settler"]],["une étendue sauvage",["wilderness"]],["pieux, pieuse",["pious"]],["le culte",["worship"]],
            ["la foi",["faith"]],["un foyer / des foyers",["households","household"]],["la persécution",["persecution"]],["la survie",["survival"]],["purifier",["purify"]],["le commerce",["trade"]] ]},
          { type:"clic", titre:"2. The environment", consigne:"Click on the adjectives describing the environment the Puritans discover, then check.", consigneFr:"Clique sur les adjectifs qui décrivent l'environnement que les puritains découvrent, puis vérifie.", cibles:["harsh","rocky","unfamiliar","challenging"], bonus:["difficult"],
            e:"harsh winters (des hivers rudes), rocky soil (un sol rocailleux), an unfamiliar environment (un environnement inconnu), challenging (difficile, éprouvant)." },
          { type:"surligne", titre:"3. Highlight the key ideas", consigne:"Pick a colour, then click on the words: green for anything related to religion, blue for the hardships of daily life, purple for the place of women.", consigneFr:"Choisis une couleur puis clique sur les mots : en vert ce qui fait penser à la religion, en bleu aux difficultés de la vie, en violet à la place des femmes.", categories:[
            {nom:"Religion", couleur:"#6f8f62", mots:["religious","convictions","Protestants","purify","Church","Catholicism","Bible-centered","worship","God","faith","persecution","pious","values"]},
            {nom:"Difficultés", couleur:"#5f7fa0", mots:["wilderness","harsh","winters","rocky","soil","unfamiliar","survival","challenging","difficult","survive","relied"]},
            {nom:"Femmes", couleur:"#8e6a96", mots:["women","gender","roles","pious","obedient","dedicated","families","excluded","households","children","power"]} ]}
        ]},
        { titre:"Post-reading", icone:"💬", activites: [
          { type:"qcm", titre:"1. Right or wrong?", consigne:"Choose the correct answer.", consigneFr:"Choisis la bonne réponse.", items:[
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
          { type:"questions", titre:"3. Answer and quote the text", consigne:"Answer in English and quote the text to back up your answer.", consigneFr:"Réponds en anglais et cite le texte pour justifier.", items:[
            {q:"What is the difference between Puritans and Catholics?", r:"The Puritans were Protestants. They believed the Church of England “had retained too many practices from Roman Catholicism” and they wanted “a simpler, more Bible-centered form of worship”."},
            {q:"Why did the Puritans create the Massachusetts Bay Colony?", r:"They wanted “to escape religious persecution in England” and they believed “God had chosen them to build a new society in the wilderness”."},
            {q:"Where does the name “Salem” come from? Why is it interesting?", r:"It comes from the Hebrew word “shalom”, meaning peace. It is ironic because Salem later became famous for the violent witch trials of 1692."},
            {q:"How was life in Salem?", r:"Life was hard: “the harsh winters, rocky soil, and unfamiliar environment made survival challenging”. The settlers “relied heavily on trade, fishing” and on the Indigenous peoples."},
            {q:"How were women treated?", r:"They were expected “to be pious, obedient, and dedicated to their families”. They “had little political or legal power” and “were often excluded from leadership roles”."},
            {q:"Do you believe Anne Bradstreet to be a model of Puritan womanhood?", r:"In my opinion, she is not a typical Puritan woman: she was a published poet, so she had a public voice, whereas women were expected to stay at home and be obedient. But she was also pious and dedicated to her family."} ]}
        ]},
        { titre:"Grammar: obligation, interdiction & social pressure", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon", ids:["g-pression"] },
          { type:"classe", titre:"1. Classify the expressions", consigne:"Put each expression in the right column.", consigneFr:"Range chaque expression dans la bonne colonne.", categories:["Obligation","Interdiction","Pression sociale"], items:[
            ["must",0],["have to",0],["need to",0],["be required to",0],["be forced to",0],["be told to",0],
            ["mustn't",1],["can't",1],["be forbidden to",1],["be not allowed to",1],["be not permitted to",1],["shouldn't",1],
            ["should",2],["be expected to",2],["be pressured to",2],["be meant to",2],["be important to",2] ]},
          { type:"trous", titre:"2. Talk about the text", consigne:"Fill in the gap with the correct past form.", consigneFr:"Complète avec la bonne forme au passé.", items:[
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
      doc: { type:"image", src:"documents/salem/witch-trial-baker-1892.jpg", alt:"Lithographie : une jeune femme accusée de sorcellerie se tient debout dans un tribunal, face aux juges et à une foule effrayée.", legende:"Figure 1 · Lithograph representing a witch on trial in Salem, by Joseph E. Baker, c. 1892." },
      etapes: [
        { titre:"Before looking", icone:"🔮", activites: [
          { type:"questions", titre:"What is a trial?", consigne:"Answer in a few words, in English.", consigneFr:"Réponds en quelques mots, en anglais.", items:[
            {q:"What is a trial? What happens there?", r:"A trial is a meeting in a court where judges decide if an accused person is guilty or innocent. Lawyers speak, witnesses testify and the judge gives a sentence."},
            {q:"Who takes part in a trial?", r:"The judge, the jury, the accused, the lawyers (the defence and the prosecution), the witnesses and sometimes a crowd."} ]}
        ]},
        { titre:"Words & image", icone:"🔍", activites: [
          { type:"relie", titre:"1. Match the words and the definitions", paires:[
            ["courtroom","A place where trials happen"],["accused","Someone who is on trial"],["judge","The person who decides guilt or innocence"],["crowd","People gathered together in one place"],
            ["fearful","Very scared"],["shouting","Speaking loudly, often in panic or anger"],["collapsed","Fallen to the ground, unable to stand"],["shackles","Metal restraints used to limit a person's movements"],
            ["light beam","A strong ray of light coming from above"],["chaos","Disorder, confusion, no control"] ]},
          { type:"image", titre:"2. Find them in the picture", consigne:"Select a word, then click on the matching spot in the picture.", consigneFr:"Choisis un mot, puis clique sur l'image à l'endroit qui correspond.", src:"documents/salem/witch-trial-baker-1892.jpg", alt:"La lithographie du procès", cibles:[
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
          { type:"questions", titre:"3. Present the document", consigne:"Introduce the document in 4 or 5 sentences (type, author, date, what you can see, the message).", consigneFr:"Présente le document en 4 ou 5 phrases (nature, auteur, date, ce que l'on voit, le message).", items:[
            {q:"Present the document.", r:"This document is a lithograph by Joseph E. Baker, made around 1892. It represents a witch trial in Salem in 1692. In the foreground, a young woman is standing with her arms raised and a man has collapsed on the floor. In the background, there are judges, a fearful crowd and guards. The artist shows that the trials were based on fear and hysteria."} ]}
        ]},
        { titre:"Grammar & pronunciation", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : exprimer son opinion", ids:["g-opinion","g-decrire"] },
          { type:"trous", titre:"Give your opinion about the picture", consigne:"Fill in the missing word.", consigneFr:"Complète avec le mot qui manque.", items:[
            {p:"In my ___, the trial is unfair.", a:"opinion / avis", r:["opinion","view"], e:"In my opinion / In my view = à mon avis."},
            {p:"I ___ that the woman is innocent.", a:"croire", r:["believe","think"], e:"I believe that… = je crois que…"},
            {p:"It ___ to me that the judges are afraid.", a:"sembler", r:["seems"], e:"It seems to me that… = il me semble que…"},
            {p:"In the ___, there is a collapsed man.", a:"premier plan", r:["foreground"], e:"in the foreground = au premier plan ; in the background = à l'arrière-plan."},
            {p:"The woman ___ to be praying.", a:"sembler", r:["seems","appears"], e:"She seems to… = elle semble…"},
            {p:"I'm ___ that this trial is based on fear.", a:"convaincu", r:["convinced","sure"], e:"I'm convinced that… = je suis convaincu(e) que…"} ]},
          { type:"phono", titre:"Pronunciation: the schwa /ə/", consigne:"Listen to each word (🔊) and click on the syllable(s) pronounced /ə/ (a very short, neutral « e » sound).", consigneFr:"Écoute chaque mot (🔊) et clique sur la ou les syllabes prononcées /ə/ (un « e » très court et neutre).", mots:[
            {mot:"accused", syll:["ac","cused"], schwa:[0]}, {mot:"witness", syll:["wit","ness"], schwa:[1]},
            {mot:"innocent", syll:["in","no","cent"], schwa:[1,2]}, {mot:"evidence", syll:["e","vi","dence"], schwa:[2]},
            {mot:"Salem", syll:["Sa","lem"], schwa:[1]}, {mot:"Puritan", syll:["Pu","ri","tan"], schwa:[2]},
            {mot:"America", syll:["A","me","ri","ca"], schwa:[0,3]} ]}
        ]},
        { titre:"Writing", icone:"🖊️", activites: [
          { type:"redaction", titre:"Choose one creative subject", consigne:"Choose a topic, write your text, then present it to the class.", consigneFr:"Choisis un sujet, écris ton texte puis présente-le à la classe.", mots:"80 à 120 mots",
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
      traceEcrite: { titre:"La frise chronologique des procès de Salem", texte:"Voici la trace écrite à garder : la frise complète, de janvier 1692 à 1711. Télécharge-la ou imprime-la pour la coller dans ton cahier.", pdf:"documents/salem/frise-salem-witch-trials.pdf", apercu:"documents/salem/frise-salem-apercu.jpg" },
      doc: { type:"cartes", consigne:"Here are the 8 events of the timeline, in random order. Read them carefully.", consigneFr:"Voici les 8 événements de la chronologie, dans le désordre. Lis-les attentivement.",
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
          { type:"questions", titre:"Make hypotheses", consigne:"Before reading: how do you think the trials began and ended? How long did they last?", consigneFr:"Avant de lire : comment les procès ont-ils commencé et fini ? Combien de temps ont-ils duré ?", items:[
            {q:"How did it start?", r:"I think it started with young girls who behaved strangely and accused other people of witchcraft."},
            {q:"How did it end? For how long?", r:"I suppose it ended when important people were accused. The trials lasted about one year, from 1692 to 1693."} ]}
        ]},
        { titre:"Reading", icone:"🔍", activites: [
          { type:"ordre", titre:"1. Put the events in the right order", consigne:"Use the ▲▼ arrows to put the 8 events back in order, then check.", consigneFr:"Utilise les flèches ▲▼ pour remettre les 8 événements dans l'ordre, puis vérifie.", items:[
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
          { type:"cherche", titre:"3. Find these words in the text", consigne:"Find the matching English word in the cards.", consigneFr:"Retrouve dans les cartes le mot anglais qui correspond.", mots:[
            ["des crises",["fits"]],["avoir des convulsions (prétérit)",["convulsed"]],["une mendiante",["beggar"]],["âgée",["elderly"]],
            ["condamné (en justice)",["convicted"]],["s'est répandue",["spread"]],["qui a son franc-parler",["outspoken"]],["exécutés",["executed"]],
            ["a dissous",["dissolved"]],["un dédommagement",["compensation"]],["l'hystérie collective",["mass hysteria"]],["une injustice",["injustice"]] ]},
          { type:"surligne", titre:"4. Victims and causes", consigne:"Highlight in red the words referring to the victims, and in blue those explaining why the trials took place.", consigneFr:"En rouge, surligne les mots qui désignent les victimes ; en bleu, ceux qui expliquent pourquoi les procès ont eu lieu.", categories:[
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
          { type:"trous", titre:"1. Link the events", consigne:"Fill in the gap with a linking word (because, because of, so, therefore, as a result…).", consigneFr:"Complète avec un mot de liaison (because, because of, so, therefore, as a result…).", items:[
            {p:"The girls had violent fits, ___ a doctor suggested they were under an evil hand.", a:"conséquence", r:["so","therefore","as a result","consequently","and so"], e:"Conséquence → so, therefore…"},
            {p:"Many innocent people were convicted ___ spectral evidence.", a:"cause + nom", r:["because of"], e:"because of + nom."},
            {p:"Other girls accused people ___ they wanted to save their lives.", a:"cause + phrase", r:["because","as","since"], e:"because + phrase."},
            {p:"Fear spread quickly. ___, 200 people were accused.", a:"conséquence, début de phrase", r:["as a result","therefore","consequently"], e:"En début de phrase : As a result, / Therefore, / Consequently,"},
            {p:"___ his wife was accused, the governor dissolved the court.", a:"cause, début de phrase", r:["as","since","because"], e:"As + phrase = comme (cause)."},
            {p:"There was no real evidence; ___, the trials are seen as a terrible injustice.", a:"conséquence", r:["therefore","as a result","consequently","so"], e:"therefore = par conséquent."} ]},
          { type:"trous", titre:"2. The past (prétérit & passif)", consigne:"Put the verb in the correct form.", consigneFr:"Mets le verbe à la bonne forme.", items:[
            {p:"In January 1692, two girls ___ having violent fits.", a:"begin", r:["began"], e:"begin → began."},
            {p:"Fear ___ quickly in the village.", a:"spread", r:["spread"], e:"spread → spread (même forme)."},
            {p:"Twenty people ___ in 1692.", a:"execute, passif", r:["were executed"], e:"Passif au prétérit : were + participe passé."},
            {p:"Tituba ___ of witchcraft.", a:"accuse, passif", r:["was accused"], e:"was accused of = a été accusée de."},
            {p:"Spectral evidence ___ no longer accepted after October 1692.", a:"be", r:["was"], e:"be au prétérit, singulier : was."} ]},
          { type:"phono", titre:"Pronunciation: the schwa /ə/", consigne:"Listen to each word (🔊) and click on the syllable(s) pronounced /ə/.", consigneFr:"Écoute chaque mot (🔊) et clique sur la ou les syllabes prononcées /ə/.", mots:[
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
          { type:"questions", titre:"What is Salem today?", consigne:"Before watching: what do you know about Salem today? Make some hypotheses.", consigneFr:"Avant de regarder : que sais-tu de Salem aujourd'hui ? Fais des hypothèses.", items:[
            {q:"What is Salem today? What can tourists do there?", r:"Salem is a small town in Massachusetts which is very touristic. People come to visit museums, memorials and cemeteries, to take ghost tours and to celebrate Halloween."},
            {q:"Why do you think so many tourists go to Salem in October?", r:"I think they go there for Halloween, because Salem is famous for its witches."} ]},
          { type:"relie", titre:"Words you will need", consigne:"Match each word with its definition.", consigneFr:"Relie chaque mot à sa définition.", paires:[
            ["a walking tour","A visit of a town on foot, with a guide"],["a tour guide","The person who shows tourists around"],["haunted","Visited by ghosts"],
            ["a legend","An old story that may not be true"],["spooky","Strange and a bit frightening"],["a memorial","A place built to remember people who died"],
            ["a souvenir shop","A shop where tourists buy objects to remember their trip"],["accurate","Correct, true to the facts"] ]}
        ]},
        { titre:"Listening", icone:"🎧", activites: [
          { type:"questions", titre:"1. First listening: what is the video about?", consigne:"First viewing: don't take any notes. Then answer.", consigneFr:"Première écoute, sans prendre de notes. Puis réponds.", items:[
            {q:"What kind of document is it?", r:"It's a promotional video (an advertisement) for a guided walking tour of Salem, sold on Viator, a website that sells tours and activities."},
            {q:"What is the video about?", r:"It presents a tour that mixes the real history of the 1692 witch trials with ghost stories and haunted places."},
            {q:"Who is the video for?", r:"It is for tourists who want to visit Salem and book a tour."} ]},
          { type:"questions", titre:"2. Second listening: take notes", consigne:"Second viewing: write down what you hear and what you see. Come up with your own categories, then compare with the suggested answer.", consigneFr:"Deuxième écoute : note ce que tu entends et ce que tu vois. Trouve toi-même les catégories, puis compare avec la proposition.", items:[
            {q:"Places you can see or visit", r:"Proposition de catégorie : PLACES (cemetery, houses, streets, memorial…)."},
            {q:"Facts about the history of the trials", r:"Proposition de catégorie : HISTORY (1692, the trials, the accused, the judges…)."},
            {q:"Ghosts, legends and haunted places", r:"Proposition de catégorie : HAUNTING / ENTERTAINMENT (ghost stories, spooky places, legends…)."},
            {q:"Practical information for tourists", r:"Proposition de catégorie : TOURISM (the guide, the length of the tour, the price, how to book…)."} ]},
          { type:"classe", titre:"3. History or entertainment?", consigne:"Sort each element: is it history, or entertainment for tourists?", consigneFr:"Range chaque élément : est-ce de l'histoire, ou du divertissement pour touristes ?", categories:["History","Entertainment"], items:[
            ["the 1692 witch trials",0],["the names of the victims",0],["the judges and the court",0],["a memorial to the victims",0],["Puritan houses",0],["spectral evidence",0],
            ["ghost stories",1],["haunted houses",1],["witch costumes",1],["souvenir shops",1],["spooky legends",1],["Halloween parties",1] ]}
        ]},
        { titre:"Think about it", icone:"💬", activites: [
          { type:"qcm", titre:"1. What do you think?", consigne:"There isn't always one single right answer: read the explanation carefully.", consigneFr:"Il n'y a pas toujours une seule bonne réponse : lis bien l'explication.", items:[
            {q:"What is the main goal of a video like this one?", c:["To teach history in a neutral way","To make people want to book a tour","To judge the victims"], r:1, e:"It's a promotional video: its goal is to attract tourists, even if it also gives some history."},
            {q:"The victims of 1692 were…", c:["real witches","innocent people accused because of fear","actors"], r:1, e:"They were innocent people: the trials were based on fear and spectral evidence."},
            {q:"Mixing history and ghost stories can…", c:["make history more attractive but less accurate","make history more accurate","have no effect"], r:0, e:"It can attract people to history, but it can also distort the facts."} ]},
          { type:"questions", titre:"2. Compare with what you know", items:[
            {q:"Based on your knowledge, does this video accurately reflect the history of the town? Justify.", r:"In my opinion, it does not completely reflect the history: the victims were not witches but innocent people, mostly women, who were hanged because of fear. Ghost stories make the trials look like entertainment, whereas it was a real tragedy."},
            {q:"Who makes money out of the history of Salem today?", r:"Tour companies, shops, museums and the town itself make money out of it, because many tourists come every year."} ]}
        ]},
        { titre:"Grammar: debating", icone:"✏️", activites: [
          { type:"grammaire", titre:"La leçon : donner son avis et débattre", ids:["g-opinion","g-debat"] },
          { type:"trous", titre:"Build your arguments", consigne:"Fill in the missing word.", consigneFr:"Complète avec le mot qui manque.", items:[
            {p:"On the one hand, tourism helps people learn history. On the ___ hand, it can be disrespectful.", a:"d'un autre côté", r:["other"], e:"On the one hand… on the other hand…"},
            {p:"I see your ___, but I disagree.", a:"point de vue", r:["point"], e:"I see your point, but… = je comprends ton point de vue, mais…"},
            {p:"I ___ with you: it's a good way to remember the victims.", a:"être d'accord", r:["agree"], e:"I agree with you. (sans « am » !)"},
            {p:"___, Salem makes a lot of money out of the trials.", a:"De plus", r:["moreover","what's more","what is more"], e:"Moreover / What's more = de plus."},
            {p:"To ___, I think history should be respected.", a:"pour conclure", r:["conclude"], e:"To conclude, = pour conclure."},
            {p:"___ my view, ghost tours are disrespectful.", a:"à mon avis", r:["in"], e:"In my view = à mon avis."} ]}
        ]},
        { titre:"Debate", icone:"🖊️", activites: [
          { type:"redaction", titre:"Is it acceptable to turn history into entertainment?", consigne:"Pick a side and prepare your arguments for the class debate. Feel free to use other examples: the Titanic, the French Revolution…", consigneFr:"Choisis ton camp et prépare tes arguments pour le débat en classe. Tu peux prendre d'autres exemples : le Titanic, la Révolution française…", mots:"80 à 120 mots",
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
