// ===== Lecture VO : dialogue ajouté au niveau A1-A2 =====
// Source : Anna Matteo, VOA Learning English (Voice of America). Domaine public.
// Format dialogue : une réplique par ligne, les personnages parlent chacun leur tour (personnages[0], personnages[1], ...).
LECTURES.a1.push({
  id: "bundle-up",
  difficulte: 2,
  resume: "Un dialogue drôle : Jo part à un rendez-vous par grand froid, et Sam imagine toutes les catastrophes possibles pour lui faire mettre un gros manteau.",
  titre: "Bundle Up!",
  type: "dialogue",
  personnages: ["Sam", "Jo"],
  auteur: "Anna Matteo · VOA Learning English",
  source: "Texte : Anna Matteo pour VOA Learning English (voanews.com), domaine public.",
  texte: `Brrr! It is [freezing|glacial] outside. This [cold snap|vague de froid] came out of nowhere!
I don't care how cold it is. I'm going on a [hot date|rendez-vous galant]!
Is that all you're wearing? You need to [bundle up|te couvrir chaudement] or [Jack Frost|le Bonhomme Hiver (le gel)] will be [nipping|mordiller] at more than your nose!
I'll be fine. I'm wearing my new coat.
That is NOT a winter coat. I mean, it looks great, but it's much too thin. You will [catch a cold|attraper un rhume]. I know. You can wear my new [down coat|doudoune]. It keeps you warm up to minus 30 degrees Celsius!
I'm going on a date… not exploring the Arctic Circle! Thanks. But I am not wearing that big, thick black coat. [Besides|De toute façon], the taxi will take me from door to door.
But what if something goes wrong? What if the car [skids|dérape] on the ice and is involved in an accident? You'll have to walk to the restaurant. You might freeze to death!
No, I won't. I'll just call an Uber to come and get me.
And what if that vehicle [runs out of fuel|tombe en panne d'essence]? Then you'll have to walk to get more.
No, the Uber driver will. I'll just call another car.
What if that new Uber driver is a [pregnant|enceinte] woman and she [goes into labor|commence à accoucher]? You'll have to help. You'll have to wait outside in the cold until help arrives! And the roads are already covered with five centimeters of snow! It could take the ambulance an hour to get to you! If you're wearing that thin coat… you'll [catch your death|attraper la mort]!! The [EMTs|secouristes] will find you [frozen solid|complètement gelé] like a block of ice!!
Stop! Stop!! You win! Give me your coat!
Good decision.
Here's my [ride|voiture (qui vient me chercher)]…
Don't forget [gloves|gants]… a hat… and a [scarf|écharpe]! Okay, goodbye. Have fun!`,
  questions: [
    ["Why is Jo going out tonight?", "Jo is going on a date."],
    ["What is the problem with Jo's new coat?", "It looks great, but it is much too thin: it is not a winter coat."],
    ["Why doesn't Jo want to wear Sam's down coat at first?", "Because it is big, thick and black, and the taxi will take Jo from door to door."],
    ["Name two problems Sam imagines.", "The car could skid on the ice, the next car could run out of fuel, the driver could go into labor, the ambulance could take an hour…"],
    ["How does the dialogue end?", "Jo gives up and takes Sam's coat. Sam also reminds Jo to take gloves, a hat and a scarf."],
    ["Is Sam's reasoning realistic? Why is it funny?", "No: Sam imagines a chain of more and more unlikely problems. The exaggeration makes it funny."]
  ],
  exercice: {
    titre: "Résumé à trous",
    consigne: "Glisse chaque mot à la bonne place pour compléter le résumé du dialogue. Sur téléphone, touche un mot puis touche le trou. Attention : trois mots ne servent à rien !",
    texte: `It is [[freezing]] outside because of a sudden cold snap, but Jo is going on a [[date]]. Jo's new coat looks great, but it is much too [[thin]]. Sam offers a warm [[down]] coat, but Jo doesn't want to wear it because it is big and [[thick]]. Sam imagines a lot of problems: the taxi could [[skid]] on the ice, the next car could run out of [[fuel]], and the driver could be a pregnant woman who goes into [[labor]]. The ambulance could take an [[hour]] to arrive, and Jo could freeze to [[death]]. In the end, Jo gives up, takes the coat and doesn't forget gloves, a hat and a [[scarf]].`,
    intrus: ["boots", "train", "sunny"]
  }
});
