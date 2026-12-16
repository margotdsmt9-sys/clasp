// ===== Lecture VO : les textes de chaque niveau (une liste par niveau) =====
// D'autres textes peuvent être ajoutés dans des fichiers à part (ex. lecture-sleepy.js).
// Dans le texte, entoure un mot de [crochets|traduction] pour afficher sa traduction au survol.
const LECTURES = {
  a1: [{
    id: "market",
    difficulte: 1,
    resume: "Chaque samedi, Emma va au marché avec son grand-père : fruits, fromage et chocolat chaud.",
    titre: "A Day at the Market",
    texte: `Every Saturday, Emma goes to the [market|marché] with her grandfather. They walk there together because it is not far from their house. Emma takes a big basket and her grandfather takes his old brown hat.
At the market, there are a lot of [stalls|stands] and a lot of people. It is noisy and colourful. The sellers shout: « Fresh fish! », « Beautiful tomatoes! », « Two kilos for three euros! »
Emma loves the fruit stall. She buys red apples, yellow bananas and some [strawberries|fraises]. The fruit seller is a young woman with long black hair. She always gives Emma a free orange.
Her grandfather prefers the cheese stall. He always talks with the [seller|vendeur], a tall man with a big smile. They talk about football, the weather and the old days. Emma thinks it is a bit boring, but she likes the smell of the cheese.
Then they go to the flower stall. Emma's grandmother loves flowers, so they buy a small [bunch|bouquet] of yellow tulips for her.
At eleven o'clock, they are tired and their basket is very heavy. They sit at a small café and drink hot chocolate. Emma's grandfather tells her stories about the market when he was a little boy: there were horses, and there were no cars!
At twelve o'clock, they walk back home. Grandma is waiting for them with a big smile. Emma is happy: Saturday is her [favourite|préféré] day of the week.`,
    questions: [
      ["When does Emma go to the market?", "Every Saturday."],
      ["Who goes with her?", "Her grandfather."],
      ["What fruit does she buy?", "Red apples, yellow bananas and some strawberries."],
      ["What do they drink at the café?", "Hot chocolate."]
    ]
  }],
  b1: [{
    id: "abroad",
    difficulte: 1,
    resume: "À 19 ans, le narrateur part un an à Dublin : le mal du pays au début, puis les rencontres qui l'ont fait grandir.",
    titre: "The Year I Moved Abroad",
    texte: `When I was nineteen, I decided to spend a year in Dublin. I had never lived [abroad|à l'étranger] before, and I was both excited and terrified. My parents drove me to the airport, and my mother cried at the gate. I pretended I was fine, but my hands were shaking.
The first weeks were hard. I couldn't understand the local [accent|accent]: people spoke very fast, and they used words I had never heard at school. When someone asked me « How's the craic? », I had no idea what to answer. I felt [homesick|qui a le mal du pays] almost every evening. I missed my family, my friends, even my noisy little brother. I spent hours on the phone, and I seriously thought about going home.
My room was small and cold, and it rained almost every day. I ate pasta every evening because I didn't know how to cook anything else. I remember one Sunday when I didn't speak to anybody all day. That was probably the worst moment of the year.
Things changed when I found a part-time job in a bookshop. At first, I was very shy and I was afraid of making mistakes when customers asked me questions. But my colleagues were friendly and patient. They corrected my English with a smile, they taught me Irish expressions, and they [encouraged|encourager] me to join a hiking club.
With the hiking club, I discovered the beautiful green hills of Wicklow, the cliffs by the sea and the little villages where people sing in the pubs. I made friends from Ireland, Poland, Brazil and Spain. We cooked together, we laughed at our mistakes, and slowly, Dublin started to feel like home.
At the end of the year, I didn't want to leave. This time, I was the one who cried at the airport.
Looking back, I think that year has [shaped|façonner] the person I am today. I learnt to be independent, to ask for help and to talk to strangers. If I hadn't taken that risk, I would never have discovered how [resilient|résilient] I could be. My advice? If you have the chance to live abroad, take it. The beginning will be difficult, but it will be worth it.`,
    questions: [
      ["How old was the narrator when they moved to Dublin?", "Nineteen."],
      ["Why were the first weeks difficult?", "They couldn't understand the accent and they felt homesick."],
      ["What changed the situation?", "Finding a part-time job in a bookshop, with friendly colleagues."],
      ["Find a sentence in the third conditional.", "If I hadn't taken that risk, I would never have discovered how resilient I could be."]
    ]
  }],
  c1: [{
    id: "choice",
    difficulte: 1,
    resume: "Un court essai sur le paradoxe du choix : pourquoi trop d'options peut nous rendre moins heureux.",
    titre: "The Paradox of Choice",
    texte: `We tend to assume that more choice inevitably leads to greater [freedom|liberté] and, by extension, greater happiness. Yet a growing body of research suggests the opposite may be true.
Faced with dozens of [nearly identical|presque identiques] options, consumers often experience a kind of paralysis. Rather than feeling [empowered|avoir plus de pouvoir], they [second-guess|remettre en question] their decisions and are left with a lingering sense of regret.
Not only does excessive choice [drain|épuiser] our mental energy, but it also raises our expectations to an [unrealistic|irréaliste] level. Had we been offered fewer alternatives, we might well have been more [content|satisfait] with what we chose.
The lesson, perhaps, is not to [reject|rejeter] choice altogether, but to learn when "good enough" is, in fact, good enough.`,
    questions: [
      ["What common assumption does the author challenge?", "That more choice always leads to more freedom and happiness."],
      ["What two negative effects of excessive choice are mentioned?", "It drains our mental energy and raises our expectations too high."],
      ["Find an example of inversion in the text.", "« Not only does excessive choice… » or « Had we been offered fewer alternatives… »"],
      ["What does the author recommend in the conclusion?", "Learning to accept that 'good enough' is sometimes good enough."]
    ]
  }]
};
