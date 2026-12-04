// ===== Lecture VO : exercices de compréhension interactifs, un groupe par texte (clé = id du texte) =====
// Types : vf (vrai/faux), qcm (la bonne réponse en premier, le site mélange), ordre (étapes dans le bon ordre, le site mélange).
const COMPREHENSION = {
  "market": [
    {type:"vf", q:"Emma goes to the market every Sunday.", rep:false, why:"She goes every Saturday."},
    {type:"qcm", q:"Who goes to the market with Emma?", choix:["Her grandfather","Her mother","Her best friend","Her teacher"]},
    {type:"vf", q:"The market is far from their house.", rep:false, why:"It is not far: they walk there."},
    {type:"qcm", q:"What does Emma buy?", choix:["Apples, bananas and strawberries","Cheese and bread","Oranges and lemons","Hot chocolate"]},
    {type:"vf", q:"Emma's grandfather prefers the cheese stall.", rep:true, why:"He always talks with the cheese seller."},
    {type:"ordre", q:"Put Emma's Saturday in order.", etapes:["Emma and her grandfather walk to the market.","Emma buys some fruit.","Her grandfather talks with the cheese seller.","They drink hot chocolate at a café."]}
  ],
  "bundle-up": [
    {type:"vf", q:"It is very cold outside.", rep:true, why:"\"It is freezing outside.\""},
    {type:"qcm", q:"Where is Jo going?", choix:["On a date","To school","To the Arctic Circle","To the hospital"]},
    {type:"vf", q:"Jo's new coat is a good winter coat.", rep:false, why:"It looks great, but it is much too thin."},
    {type:"qcm", q:"What does Sam offer Jo?", choix:["A warm down coat","A taxi","An umbrella","A cup of tea"]},
    {type:"qcm", q:"What is Sam's personality in this dialogue?", choix:["Sam worries a lot and exaggerates","Sam is lazy","Sam is angry with Jo","Sam doesn't care about Jo"]},
    {type:"ordre", q:"Put Sam's imaginary problems in order.", etapes:["The taxi skids on the ice.","Jo calls an Uber.","The Uber runs out of fuel.","The driver is pregnant and goes into labor.","The ambulance takes an hour to arrive."]},
    {type:"vf", q:"In the end, Jo takes Sam's coat.", rep:true, why:"\"Stop! You win! Give me your coat!\""}
  ],
  "abroad": [
    {type:"qcm", q:"Where did the narrator spend a year?", choix:["In Dublin","In London","In Edinburgh","In New York"]},
    {type:"vf", q:"The narrator had already lived abroad before.", rep:false, why:"\"I had never lived abroad before.\""},
    {type:"qcm", q:"How did the narrator feel at the beginning?", choix:["Both excited and terrified","Only happy","Bored","Angry"]},
    {type:"qcm", q:"\"Homesick\" means…", choix:["missing your home and family","feeling ill at home","loving your new home","being afraid of houses"]},
    {type:"vf", q:"The narrator worked full-time in a supermarket.", rep:false, why:"It was a part-time job in a bookshop."},
    {type:"ordre", q:"Put the events in order.", etapes:["The narrator decides to spend a year in Dublin.","The first weeks are hard and lonely.","The narrator finds a job in a bookshop.","Colleagues encourage the narrator to join a hiking club."]},
    {type:"qcm", q:"What did this year teach the narrator?", choix:["That they could be resilient","That travelling is dangerous","That bookshops are boring","That Dublin is too expensive"]}
  ],
  "sleepy-hollow": [
    {type:"qcm", q:"What does the headless horseman look for every night?", choix:["His lost head","His horse","His wife","Gold"]},
    {type:"vf", q:"Ichabod Crane is short and fat.", rep:false, why:"He is tall and thin, like a crane (a bird)."},
    {type:"qcm", q:"What is Ichabod's job?", choix:["He is a teacher","He is a farmer","He is a soldier","He is a horse rider"]},
    {type:"vf", q:"Ichabod is interested in Katrina partly because her family is rich.", rep:true, why:"He dreams of becoming master of the Van Tassel farm."},
    {type:"qcm", q:"Who is Brom Van Brunt?", choix:["Ichabod's rival for Katrina's heart","Katrina's father","The headless horseman's brother","Ichabod's best friend"]},
    {type:"ordre", q:"Put the story in order.", etapes:["Ichabod falls in love with Katrina.","Ichabod goes to a party at the Van Tassel home.","People tell scary stories about the headless horseman.","A rider without a head follows Ichabod in the dark.","A head hits Ichabod and knocks him off his horse.","People find Ichabod's hat and a broken pumpkin."]},
    {type:"vf", q:"The town people found Ichabod the next day.", rep:false, why:"They found his horse and his hat, but not Ichabod."},
    {type:"qcm", q:"Who was probably the headless horseman that night?", choix:["Brom Van Brunt, with a pumpkin","A real ghost","Katrina","An old farmer from New York"], why:"Brom laughs every time someone mentions the pumpkin…"}
  ],
  "three-bears": [
    {type:"vf", q:"The Three Bears live in a house in a wood.", rep:true},
    {type:"qcm", q:"Why do the Bears go for a walk?", choix:["Their porridge is too hot","They are looking for the old Woman","They want to buy food","It is a sunny day"]},
    {type:"vf", q:"The little old Woman is a good, honest person.", rep:false, why:"She is \"an impudent, bad old Woman\"."},
    {type:"qcm", q:"Which porridge does she eat?", choix:["The Little, Small, Wee Bear's","The Great, Huge Bear's","The Middle Bear's","All three"]},
    {type:"qcm", q:"What happens to the little chair?", choix:["The bottom comes out of it","She takes it home","It is too hard","The Great Bear sits on it"]},
    {type:"ordre", q:"Put the old Woman's visit in order.", etapes:["She looks in at the window and opens the door.","She tastes the three porridges.","She sits in the three chairs.","She falls asleep in the little bed.","The Little Bear's shrill voice wakes her up.","She jumps out of the window."]},
    {type:"vf", q:"The Bears saw the old Woman again later.", rep:false, why:"\"The Three Bears never saw anything more of her.\""}
  ],
  "choice": [
    {type:"qcm", q:"What common belief does the author question?", choix:["More choice always makes us happier","Shopping is a waste of time","People should never choose","Research is often wrong"]},
    {type:"vf", q:"According to the text, many nearly identical options can paralyse consumers.", rep:true},
    {type:"qcm", q:"After choosing among too many options, people often feel…", choix:["regret","empowered","bored","grateful"]},
    {type:"vf", q:"The author says we should reject choice altogether.", rep:false, why:"The lesson is not to reject choice, but to accept that \"good enough\" is sometimes good enough."},
    {type:"qcm", q:"Which sentence contains an inversion?", choix:["Not only does excessive choice drain our mental energy…","We tend to assume that more choice leads to freedom.","The lesson, perhaps, is not to reject choice.","Yet a growing body of research suggests the opposite."]},
    {type:"ordre", q:"Put the steps of the author's argument in order.", etapes:["A common assumption: more choice means more happiness.","Research suggests the opposite may be true.","Too many options cause paralysis and regret.","Excessive choice drains energy and raises expectations.","Conclusion: learn when \"good enough\" is good enough."]}
  ]
};
