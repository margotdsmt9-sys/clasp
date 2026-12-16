// ===== Lecture VO : textes authentiques du domaine public, adaptés au niveau (2026-12-16) =====
// Un texte par thème de cours. Chargé après lecture-comprehension.js (il complète LECTURES et COMPREHENSION).
// A1-A2 : Halloween (Sandburg), Australia (Paterson), Indigenous Canada (Pauline Johnson)
// B1-B2 : Expeditions (Shackleton), Salem (procès de 1692), Christmas (O. Henry)

// ---------- A1-A2 ----------
LECTURES.a1.push({
  id: "pumpkin",
  difficulte: 1,
  resume: "Thème Halloween · Un petit poème où une citrouille se présente : les champs en automne, puis la nuit d'Halloween.",
  titre: "Theme in Yellow",
  auteur: "Adapted version from Carl Sandburg",
  source: "Adapted version from « Theme in Yellow », Carl Sandburg, Chicago Poems (1916). Domaine public.",
  texte: `In [autumn|automne], I am on the hills.
I am a big yellow and orange ball.
I [light up|j'illumine] the [fields|champs] of corn.
Children come to the fields and pick me.
On the last night of October, they cut a face in me: two eyes, a nose and a big mouth.
They put a [candle|bougie] inside my head.
I smile in the dark with my big yellow [teeth|dents].
Who am I? I am a pumpkin!`,
  questions: [
    ["Where is the pumpkin in autumn?", "On the hills, in the fields of corn."],
    ["What colour is it?", "Yellow and orange."],
    ["When do the children cut a face in it?", "On the last night of October: Halloween."],
    ["What do they put inside?", "A candle."]
  ]
});

LECTURES.a1.push({
  id: "paddle",
  difficulte: 2,
  resume: "Thème Indigenous Canada · Une poétesse mohawk raconte sa descente de rivière en canoë : le vent, l'eau froide, les rapides qui chantent.",
  titre: "The Song My Paddle Sings",
  auteur: "Adapted version from E. Pauline Johnson (Tekahionwake)",
  source: "Adapted version from « The Song My Paddle Sings », E. Pauline Johnson (Tekahionwake), poétesse mohawk (1892). Domaine public.",
  texte: `Wind from the west, wake up! Blow, wind, blow!
My [canoe|canoë] is waiting for you on the river.
But the wind is asleep in the mountains, so I take my [paddle|pagaie].
The river is fast and the water is cold.
My canoe runs on the river like a bird in the sky.
There are tall trees and grey rocks all around me.
Listen! I can hear the [rapids|rapides]: the water is singing.
I am not afraid. My paddle sings with the river, and my canoe dances on the water.`,
  questions: [
    ["Where is the canoe?", "On the river."],
    ["Why does the poet take the paddle?", "Because the wind is asleep in the mountains."],
    ["What is the water like?", "It is fast and cold."],
    ["What can she hear?", "The rapids: the water is singing."]
  ]
});

LECTURES.a1.push({
  id: "matilda",
  difficulte: 3,
  resume: "Thème Welcome to Australia · L'histoire de la chanson la plus célèbre d'Australie : un vagabond, un mouton volé… et un fantôme.",
  titre: "Waltzing Matilda",
  auteur: "Adapted version from A. B. « Banjo » Paterson",
  source: "Adapted version from « Waltzing Matilda », A. B. « Banjo » Paterson (1895). Domaine public.",
  texte: `Once upon a time in Australia, a [swagman|vagabond] sat next to a [billabong|point d'eau], under a big tree.
He waited for his tea and sang a song: « Who will come waltzing Matilda with me? » Matilda was not a woman: it was his bag!
Then a sheep came to drink at the billabong. The swagman was very hungry. He took the sheep and put it in his bag.
Suddenly, the [farmer|fermier] arrived on his horse, with three policemen. « Where is my sheep? » he asked.
The swagman jumped into the billabong. « You will never catch me! » he shouted.
Today, people say you can hear his [ghost|fantôme] near the billabong. He is still singing: « Who will come waltzing Matilda with me? »`,
  questions: [
    ["Where did the swagman sit?", "Next to a billabong, under a big tree."],
    ["What is « Matilda »?", "His bag."],
    ["What did he put in his bag?", "A sheep."],
    ["Who arrived on a horse?", "The farmer, with three policemen."],
    ["What can people hear today?", "The swagman's ghost, singing near the billabong."]
  ]
});

// ---------- B1-B2 ----------
LECTURES.b1.push({
  id: "endurance",
  difficulte: 2,
  resume: "Thème Voyages & expeditions · Shackleton raconte la fin de son navire, l'Endurance, écrasé par la banquise en 1915.",
  titre: "The End of the Endurance",
  auteur: "Adapted version from Ernest Shackleton",
  source: "Adapted version from South, Ernest Shackleton (1919). Domaine public.",
  texte: `On October 27, 1915, the [pack ice|banquise] finally won. For months, the ice had been [squeezing|écraser, comprimer] our ship, the Endurance, and now she was breaking. The noise was terrible: the wood [groaned|gémir] and cracked like a living creature in pain.
I gave the order to [abandon ship|abandonner le navire]. The men moved quickly but calmly. We took tents, food, [sledges|traîneaux], the dogs and the three lifeboats, and we set up a camp on the ice.
That night, I could not sleep. I walked up and down on the ice and looked at the ship. It is hard to describe what I felt: a ship is more than wood and ropes. For more than a year, she had been our home.
Our new task was easy to explain but very hard to do: we had to reach land and bring every man home [safely|sain et sauf]. The expedition had failed, but I was [determined|déterminé] that nobody would die.
On November 21, the Endurance [sank|couler (sink, sank, sunk)] under the ice. « She's going, boys! » I shouted. A few seconds later, she was gone.`,
  questions: [
    ["What happened on October 27, 1915?", "The pack ice crushed the Endurance and Shackleton gave the order to abandon ship."],
    ["How did the men react?", "They moved quickly but calmly."],
    ["Why couldn't Shackleton sleep?", "He was sad: the ship had been their home for more than a year."],
    ["What was their new task?", "To reach land and bring every man home safely."],
    ["Find a sentence that shows Shackleton's determination.", "« I was determined that nobody would die. »"]
  ]
});

LECTURES.b1.push({
  id: "sarah-good",
  difficulte: 3,
  type: "dialogue",
  personnages: ["Judge Hathorne", "Sarah Good"],
  resume: "Thème The Salem Witch Trials · Le vrai interrogatoire de Sarah Good, l'une des premières accusées de sorcellerie à Salem, le 1er mars 1692.",
  titre: "The Examination of Sarah Good",
  auteur: "Adapted version from the Salem court records (1692)",
  source: "Adapted version from the examination of Sarah Good by Judge John Hathorne, Salem Village, March 1, 1692 (court records). Domaine public.",
  texte: `Sarah Good, what evil [spirit|esprit] do you work with?
None.
Have you made a [contract|pacte] with the devil?
No.
Why do you hurt these children?
I do not hurt them. I [scorn|mépriser] it.
Who do you [employ|employer, utiliser] to hurt them, then?
I employ nobody.
What creature do you employ, then?
No creature. I am falsely [accused|accusé].
Why did you leave Mr. Parris's house [muttering|marmonner]?
I did not mutter. I only thanked him for what he gave my child.
Look at the children: they say you hurt them. What do you say?
It is not me. It is Sarah Osborne who [torments|tourmenter] them.`,
  questions: [
    ["Who is the judge? Who is accused?", "Judge Hathorne questions Sarah Good, who is accused of witchcraft."],
    ["What is Sarah Good accused of?", "Of working with an evil spirit, making a contract with the devil and hurting the children."],
    ["Does she admit it?", "No: she says she is falsely accused."],
    ["Who does she accuse at the end?", "Sarah Osborne."],
    ["Why is the judge's way of asking questions unfair?", "He supposes she is guilty: « Why do you hurt these children? » and not « Do you hurt them? »"]
  ]
});

LECTURES.b1.push({
  id: "gift-magi",
  difficulte: 2,
  resume: "Thème Christmas · Un couple pauvre sacrifie ce qu'il a de plus précieux pour s'offrir un cadeau de Noël. Une fin surprenante !",
  titre: "The Gift of the Magi",
  auteur: "Adapted version from O. Henry",
  source: "Adapted version from « The Gift of the Magi », O. Henry (1905). Domaine public.",
  texte: `One dollar and eighty-seven cents. That was all. And tomorrow would be Christmas.
Della counted the money three times. She had [saved|économiser] it, penny by penny, for months, but it was not enough to buy a nice present for Jim, her husband.
Jim and Della were poor, but they had two [treasures|trésors]. The first was Jim's gold watch, which had belonged to his father and his grandfather. The second was Della's beautiful brown hair, which fell below her knees.
Della had an idea. She went to a shop where a woman bought hair. « Twenty dollars », said the woman. Della sold her hair, and with the money she bought a simple and elegant [chain|chaîne] for Jim's watch.
In the evening, Jim came home. He stopped at the door and looked at Della's short hair with a strange expression. Then he gave her a little package. Inside, there were beautiful [combs|peignes] for her long hair: the combs she had wanted for years.
« I sold my watch to buy your combs », said Jim with a smile.
They had [sacrificed|sacrifier] the greatest treasures of their home for each other. But of all the people who give presents, these two were the [wisest|les plus sages]. They are the magi.`,
  questions: [
    ["How much money does Della have?", "One dollar and eighty-seven cents."],
    ["What are the two treasures of the couple?", "Jim's gold watch and Della's long hair."],
    ["What does Della do to buy a present?", "She sells her hair for twenty dollars."],
    ["Why is the ending surprising?", "Jim sold his watch to buy combs for her hair, and she sold her hair to buy a chain for his watch: the presents are useless."],
    ["Why does the narrator say they are « the wisest »?", "Because they gave what was most precious to them, out of love: the value of a gift is not its price."]
  ]
});

// ---------- Quiz interactifs ----------
Object.assign(COMPREHENSION, {
  "pumpkin": [
    {type:"vf", q:"The pumpkin is in the sea.", rep:false, why:"It is on the hills, in the fields of corn."},
    {type:"qcm", q:"What colour is the pumpkin?", choix:["Yellow and orange","Green and blue","Black and white","Red"]},
    {type:"vf", q:"The children cut a face in the pumpkin.", rep:true, why:"Two eyes, a nose and a big mouth."},
    {type:"qcm", q:"What do they put inside?", choix:["A candle","An apple","A spider","A sweet"]},
    {type:"ordre", q:"Put the pumpkin's story in order.", etapes:["The pumpkin is on the hills in autumn.","Children pick it.","They cut a face in it.","It smiles in the dark."]}
  ],
  "paddle": [
    {type:"vf", q:"The wind is blowing very hard.", rep:false, why:"The wind is asleep in the mountains."},
    {type:"qcm", q:"What does the poet use to move the canoe?", choix:["A paddle","The wind","A motor","A horse"]},
    {type:"vf", q:"The water of the river is cold.", rep:true, why:"« The river is fast and the water is cold. »"},
    {type:"qcm", q:"The canoe runs on the river like…", choix:["a bird in the sky","a fish","a car","a bear"]},
    {type:"vf", q:"The poet is afraid of the rapids.", rep:false, why:"« I am not afraid. »"}
  ],
  "matilda": [
    {type:"qcm", q:"What is « Matilda »?", choix:["The swagman's bag","His wife","His horse","His dog"]},
    {type:"vf", q:"The swagman was hungry.", rep:true, why:"He was very hungry, so he took the sheep."},
    {type:"qcm", q:"Who arrived with the farmer?", choix:["Three policemen","Three swagmen","His children","Nobody"]},
    {type:"vf", q:"The police caught the swagman.", rep:false, why:"He jumped into the billabong: « You will never catch me! »"},
    {type:"ordre", q:"Put the story in order.", etapes:["The swagman sat next to a billabong.","A sheep came to drink.","He put the sheep in his bag.","The farmer arrived with three policemen.","He jumped into the billabong."]}
  ],
  "endurance": [
    {type:"vf", q:"The Endurance was destroyed by a storm.", rep:false, why:"It was crushed by the pack ice."},
    {type:"qcm", q:"How did the men react when they abandoned the ship?", choix:["Quickly but calmly","They panicked","They refused to leave","They cried"]},
    {type:"qcm", q:"What did they take with them?", choix:["Tents, food, sledges, dogs and lifeboats","Only food","Nothing","The ship's wood"]},
    {type:"vf", q:"Shackleton slept well that night.", rep:false, why:"« That night, I could not sleep. »"},
    {type:"ordre", q:"Put the events in order.", etapes:["The ice squeezed the ship for months.","Shackleton gave the order to abandon ship.","The men set up a camp on the ice.","The Endurance sank under the ice."]}
  ],
  "sarah-good": [
    {type:"qcm", q:"Who asks the questions?", choix:["Judge Hathorne","Sarah Good","Mr. Parris","The children"]},
    {type:"vf", q:"Sarah Good admits she is a witch.", rep:false, why:"She says she is falsely accused."},
    {type:"vf", q:"The children say that Sarah Good hurts them.", rep:true, why:"« Look at the children: they say you hurt them. »"},
    {type:"qcm", q:"Who does Sarah Good accuse?", choix:["Sarah Osborne","Mr. Parris","The judge","Nobody"]},
    {type:"qcm", q:"The judge's questions show that he…", choix:["already thinks she is guilty","thinks she is innocent","is afraid of her","does not listen to the children"]}
  ],
  "gift-magi": [
    {type:"qcm", q:"How much money does Della have at the beginning?", choix:["$1.87","$20","$87","$100"]},
    {type:"vf", q:"Jim's watch belonged to his father and grandfather.", rep:true, why:"It is a family treasure."},
    {type:"qcm", q:"What does Della buy for Jim?", choix:["A chain for his watch","A new watch","Combs","A coat"]},
    {type:"vf", q:"Jim can use his present.", rep:false, why:"He sold his watch, so the chain is useless."},
    {type:"ordre", q:"Put the story in order.", etapes:["Della counts her money.","She sells her hair.","She buys a chain for Jim's watch.","Jim gives her combs.","Jim says he sold his watch."]}
  ]
});
