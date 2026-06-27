const needs = {
  sommeil: {
    label: "Sommeil",
    title: "Je n'arrive pas à m'endormir",
    intro: "Le stress, les pensées en boucle, les écrans tardifs, les excitants ou une digestion difficile peuvent maintenir le corps en état d'alerte. L'objectif est de créer un signal calme et répétitif avant le coucher.",
    gestures: [
      "Baisser la lumière et éloigner les écrans 30 minutes avant de dormir.",
      "Éviter café, thé fort et boissons énergisantes en fin de journée.",
      "Créer un rituel court : boisson chaude, respiration lente, chambre aérée.",
      "Consulter si l'insomnie dure, s'aggrave ou gêne fortement la vie quotidienne."
    ],
    recipes: ["infusion-sommeil", "teinture-valeriane"],
    plants: ["valeriane", "melisse", "houblon", "lavande"],
    caution: "La valériane et le houblon peuvent favoriser la somnolence. Prudence avant conduite, avec alcool, sédatifs ou anxiolytiques."
  },
  stress: {
    label: "Stress",
    title: "Je me sens stressé.e",
    intro: "La charge de travail, les examens, le manque de récupération ou les pensées qui tournent en boucle peuvent activer durablement le système nerveux. Une routine simple peut aider à revenir au calme, surtout si elle combine respiration, chaleur, hydratation, réduction des stimulations et soutien social.",
    gestures: [
      "Faire une pause de 5 minutes entre deux sessions de travail.",
      "Respirer lentement : inspiration 4 secondes, expiration 6 secondes.",
      "Nommer 5 choses visibles, 4 sensations tactiles, 3 sons, 2 odeurs, 1 goût pour revenir au présent.",
      "Découper les tâches en petites étapes réalisables.",
      "Parler à quelqu'un si la pression devient trop lourde ou si l'anxiété devient fréquente."
    ],
    recipes: ["infusion-sommeil", "infusion-aubepine"],
    plants: ["melisse", "lavande", "valeriane", "aubepine", "basilicSacre"],
    caution: "Si le stress provoque crises d'angoisse, isolement, idées noires, symptômes physiques importants ou anxiété répétée, il faut chercher de l'aide rapidement."
  },
  fatigue: {
    label: "Fatigue",
    title: "Je suis épuisé.e",
    intro: "La fatigue peut venir du manque de sommeil, du stress chronique, d'une alimentation irrégulière, d'une surcharge mentale ou d'une carence. Les plantes et aliments toniques, comme le romarin, le gingembre, l'ortie ou l'avoine, peuvent accompagner ponctuellement, mais ils ne doivent pas masquer un épuisement durable.",
    gestures: [
      "Boire régulièrement et manger à horaires suffisamment stables.",
      "Prévoir une vraie pause sans écran dans la journée.",
      "Éviter de compenser uniquement avec café ou boissons énergisantes.",
      "Consulter si la fatigue est inhabituelle, prolongée ou associée à d'autres symptômes."
    ],
    recipes: ["infusion-boost", "infusion-ortie-romarin", "infusion-romarin", "teinture-fatigue"],
    plants: ["avoine", "ortie", "gingembre", "romarin", "angelique", "gentiane"],
    caution: "Les préparations toniques ne conviennent pas à tout le monde, notamment en cas de troubles digestifs, hypertension, grossesse ou traitement."
  },
  tete: {
    label: "Maux de tête",
    title: "J'ai mal à la tête",
    intro: "Les céphalées peuvent être liées à la fatigue, aux écrans, au stress, à la déshydratation, au cycle menstruel ou à une tension musculaire. Les gestes de base passent d'abord par le repos et l'hydratation.",
    gestures: [
      "Boire de l'eau et manger si le dernier repas est loin.",
      "Faire une pause visuelle : regarder au loin, fermer les yeux, détendre la mâchoire.",
      "S'isoler quelques minutes d'un environnement bruyant ou lumineux.",
      "Consulter en urgence si la douleur est brutale, très forte, inhabituelle ou accompagnée de troubles neurologiques."
    ],
    recipes: ["infusion-thym", "infusion-camomille", "onguent-tete"],
    plants: ["thym", "camomille", "lavande", "melisse"],
    caution: "Les maux de tête répétés ou très intenses nécessitent un avis médical. Les huiles essentielles, notamment menthe poivrée et lavande, doivent être utilisées avec beaucoup de prudence."
  },
  regles: {
    label: "Douleurs menstruelles",
    title: "J'ai des douleurs menstruelles",
    intro: "Le stress et la fatigue peuvent augmenter la perception de la douleur. Chaleur, repos, mouvement doux et suivi médical si nécessaire sont essentiels. Les plantes peuvent accompagner le confort, pas remplacer une prise en charge.",
    gestures: [
      "Utiliser une bouillotte ou une source de chaleur douce.",
      "Privilégier repos, hydratation et activité très douce si elle soulage.",
      "Noter l'intensité des douleurs et leur fréquence.",
      "Consulter si les douleurs sont très fortes, nouvelles, invalidantes ou associées à saignements inhabituels."
    ],
    recipes: ["infusion-camomille", "macerat-huileux"],
    plants: ["camomille", "lavande", "melisse", "gingembre"],
    caution: "Des douleurs menstruelles très invalidantes ne doivent pas être banalisées. Elles peuvent nécessiter un bilan médical."
  },
  concentration: {
    label: "Concentration",
    title: "Je décroche en révision",
    intro: "Le manque de sommeil, les notifications, la fatigue mentale et le stress diminuent l'attention. Les plantes stimulantes peuvent accompagner une session de travail, mais l'organisation reste la clé.",
    gestures: [
      "Travailler par blocs de 25 à 45 minutes avec pauses courtes.",
      "Mettre le téléphone hors de vue ou en mode avion.",
      "Commencer par une tâche simple pour lancer l'élan.",
      "Dormir suffisamment avant un examen plutôt que multiplier les nuits blanches."
    ],
    recipes: ["teinture-concentration", "infusion-boost", "infusion-romarin"],
    plants: ["romarin", "gingembre"],
    caution: "Les plantes stimulantes sont à éviter tard dans la journée si elles perturbent le sommeil."
  }
};

const recipes = {
  "infusion-sommeil": {
    title: "Infusion du soir relaxante",
    tone: "lavender",
    level: "Très facile",
    time: "10 minutes",
    use: "Sommeil, stress, rituel calme",
    plants: ["valeriane", "melisse", "houblon", "lavande"],
    description: "Une boisson chaude à base de valériane, mélisse, houblon et lavande pour créer un moment de transition avant le coucher.",
    ingredients: [
      "Valériane racine : 30 g",
      "Mélisse feuilles : 30 g",
      "Houblon cônes : 20 g",
      "Lavande fleurs : 20 g"
    ],
    steps: [
      "Mélanger les plantes sèches et conserver le mélange dans un bocal propre, sec et étiqueté.",
      "Pour une tasse, utiliser environ 1 cuillère à café du mélange pour 250 mL d'eau chaude.",
      "Laisser infuser 7 à 10 minutes à couvert, filtrer."
    ],
    directions: [
      "Boire 1 tasse de 250 mL, 30 à 45 minutes avant le coucher."
    ],
    caution: "Éviter avec alcool, sédatifs ou conduite après consommation. Demander conseil en cas de traitement, grossesse ou allaitement."
  },
  "teinture-valeriane": {
    title: "Teinture mère de valériane",
    tone: "sage",
    level: "Facile, macération longue",
    time: "3 à 4 semaines",
    use: "Rituel du soir, préparation concentrée",
    plants: ["valeriane"],
    description: "Une préparation hydroalcoolique concentrée à base de racine de valériane. Elle se prépare avec un alcool entre 37° et 45° et demande plus de précautions qu'une infusion.",
    ingredients: [
      "20 g de racine de valériane sèche",
      "100 ml d'alcool entre 37° et 45°",
      "Bocal propre, filtre, flacon compte-gouttes teinté"
    ],
    steps: [
      "Déposez 20 g de racine de valériane sèche au fond d'un bocal hermétique.",
      "Versez ensuite 100 ml d'alcool entre 37° et 45° sur la plante.",
      "Fermer, étiqueter avec la date et agiter régulièrement.",
      "Laisser macérer 3 à 4 semaines à l'abri de la lumière, puis filtrer et conserver dans un flacon teinté.",
      "Diluer 25 gouttes de la préparation dans un verre d'eau, 1 à 2 fois par jour. Pour la prise du soir, les consommer avant le coucher."
    ],
    caution: "Contient de l'alcool. Déconseillée aux mineur.e.s, pendant grossesse/allaitement, avec traitements sédatifs ou antécédents d'addiction. Avis professionnel recommandé."
  },
  "infusion-boost": {
    title: "Infusion coup de boost",
    tone: "amber",
    level: "Très facile",
    time: "10 minutes",
    use: "Fatigue ponctuelle, digestion lourde",
    plants: ["gingembre", "romarin", "angelique", "gentiane"],
    description: "Une infusion tonique inspirée de tes fiches gingembre, romarin, angélique et gentiane, à utiliser plutôt en journée quand la fatigue est ponctuelle.",
    ingredients: [
      "Gingembre en petits morceaux ou poudre",
      "Romarin feuilles",
      "Angélique ou gentiane en très petite quantité",
      "Citron ou miel selon goût"
    ],
    steps: [
      "Faire chauffer 250 mL d'eau.",
      "Infuser le gingembre et le romarin 7 à 10 minutes.",
      "Ajouter une très petite quantité de plante amère si elle est bien tolérée, puis filtrer."
    ],
    caution: "À éviter en soirée. Prudence en cas de reflux, ulcère, troubles biliaires, hypertension, grossesse ou traitement anticoagulant."
  },
  "infusion-romarin": {
    title: "Infusion simple de romarin",
    tone: "blue",
    level: "Très facile",
    time: "10 à 15 minutes",
    use: "Concentration, fatigue ponctuelle",
    plants: ["romarin"],
    description: "Une recette très simple pour découvrir le romarin sous forme d'infusion. Elle peut accompagner une session de travail en journée.",
    ingredients: [
      "Feuilles séchées de romarin",
      "1 L d'eau chaude"
    ],
    steps: [
      "Mettre 5 à 10 g de feuilles de romarin dans 1 L d'eau chaude.",
      "Couvrir et laisser infuser 10 à 15 minutes.",
      "Filtrer, puis boire 1 à 3 tasses dans la journée, idéalement pas trop tard."
    ],
    caution: "À éviter en cas de maladie du foie, obstruction des voies biliaires, allergie au romarin, grossesse/allaitement ou sensibilité digestive."
  },
  "infusion-ortie-romarin": {
    title: "Infusion ortie, romarin et gingembre",
    tone: "amber",
    level: "Facile",
    time: "10 minutes",
    use: "Manque d'énergie, journée de révision",
    plants: ["ortie", "romarin", "gingembre"],
    description: "Une infusion de journée qui associe des feuilles d'ortie, du romarin et du gingembre. La cannelle peut remplacer le gingembre selon les goûts.",
    ingredients: [
      "1 cuillère à soupe de feuilles d'ortie",
      "1 cuillère à soupe de feuilles de romarin",
      "Un peu de racine de gingembre frais râpée ou 1 bâton de cannelle",
      "1 L d'eau chaude"
    ],
    steps: [
      "Placer les plantes dans une théière ou un récipient résistant à la chaleur.",
      "Verser 1 L d'eau chaude, couvrir et laisser infuser environ 10 minutes.",
      "Filtrer et boire dans la journée, de préférence avant 16 h."
    ],
    caution: "Prudence en cas de traitement diurétique, anticoagulant, troubles rénaux, grossesse/allaitement ou reflux avec le gingembre."
  },
  "infusion-thym": {
    title: "Infusion de thym",
    tone: "sage",
    level: "Très facile",
    time: "10 minutes",
    use: "Rhume léger, gorge encombrée, tête lourde",
    plants: ["thym"],
    description: "Le thym est traditionnellement utilisé pour accompagner les toux grasses liées au rhume. Dans le site, il est aussi relié aux maux de tête quand ceux-ci accompagnent un refroidissement ou des tensions.",
    ingredients: [
      "1 à 2 cuillères à café de thym séché",
      "250 mL d'eau chaude",
      "Miel ou citron selon le goût"
    ],
    steps: [
      "Verser l'eau chaude sur le thym.",
      "Couvrir et laisser infuser 7 à 10 minutes.",
      "Filtrer, puis boire chaud en pensant aussi à bien s'hydrater."
    ],
    caution: "À éviter en cas d'allergie aux Lamiacées. Demander conseil si les symptômes durent plus d'une semaine, s'aggravent ou s'accompagnent de fièvre importante."
  },
  "infusion-camomille": {
    title: "Infusion de camomille matricaire",
    tone: "lavender",
    level: "Très facile",
    time: "10 minutes",
    use: "Détente, digestion, confort menstruel",
    plants: ["camomille"],
    description: "Une infusion douce, utile dans le site comme rituel de détente et de confort. Elle peut aussi accompagner les inconforts digestifs mineurs liés au stress.",
    ingredients: [
      "1 à 2 cuillères à café de fleurs de camomille matricaire",
      "250 mL d'eau chaude"
    ],
    steps: [
      "Verser l'eau chaude sur les fleurs.",
      "Couvrir et laisser infuser 5 à 10 minutes.",
      "Filtrer, puis boire tranquillement dans un moment calme."
    ],
    caution: "À éviter en cas d'allergie aux Astéracées. Les réactions allergiques à la camomille sont rares mais possibles."
  },
  "macerat-huileux": {
    title: "Macérat huileux pour les douleurs menstruelles",
    tone: "rose",
    level: "Intermédiaire",
    time: "3 à 4 semaines",
    use: "Douleurs menstruelles, usage externe",
    plants: ["camomille", "lavande"],
    description: "Une méthode générale pour extraire des composés liposolubles dans une huile végétale. Elle sert de base à certains soins externes, par exemple lavande ou camomille.",
    suitablePlants: [
      "Camomille matricaire",
      "Lavande officinale"
    ],
    equipment: [
      "Un bocal en verre propre et parfaitement sec",
      "Une huile végétale : huile d'olive ou de tournesol",
      "Une étamine, un filtre à café ou une passoire fine",
      "Un flacon ou une bouteille opaque pour la conservation"
    ],
    ingredients: [
      "Des fleurs ou des feuilles bien sèches de préférence, ou des plantes fraîches laissées à faner pendant 2 à 3 jours",
      "De l'huile végétale en quantité suffisante pour recouvrir entièrement les plantes"
    ],
    steps: [
      "<strong>Préparer les plantes.</strong> Découper grossièrement les feuilles ou les fleurs si nécessaire, puis remplir le bocal aux deux tiers environ.",
      "<strong>Ajouter l'huile.</strong> Verser l'huile jusqu'à recouvrir complètement les plantes, en laissant environ 2 cm d'huile au-dessus. Aucune partie de la plante ne doit dépasser de l'huile.",
      "<strong>Fermer et étiqueter.</strong> Fermer le bocal, puis inscrire le nom de la plante, l'huile utilisée et la date de préparation.",
      "<strong>Laisser macérer.</strong> Conserver le bocal à l'abri de la lumière, dans un endroit sec et à température ambiante, pendant 3 à 4 semaines. Mélanger doucement ou retourner le bocal une fois par jour ou tous les deux jours.",
      "<strong>Filtrer.</strong> Filtrer soigneusement l'huile à l'aide d'une étamine, d'un filtre à café ou d'une passoire fine. Presser les plantes afin de récupérer un maximum d'huile.",
      "<strong>Conserver.</strong> Transvaser le macérat dans un flacon en verre opaque, puis le conserver dans un endroit frais, sec et à l'abri de la lumière."
    ],
    conservation: "Un macérat huileux se conserve généralement entre 6 et 12 mois, selon l'huile utilisée et les conditions de conservation.",
    directions: [
      "Appliquer environ 1 à 2 cuillères à café, soit 5 à 10 mL, sur le bas-ventre et masser délicatement pendant 5 à 10 minutes, jusqu'à pénétration de l'huile.",
      "Renouveler l'application 2 à 4 fois par jour, selon les besoins, pendant la période des règles."
    ],
    caution: "Réservé à un usage externe. Ne pas appliquer sur une peau lésée ou irritée. En cas d'allergie connue à la plante utilisée, ne pas employer le macérat. Faire un test sur une petite zone de peau avant la première utilisation."
  },
  "onguent-tete": {
    title: "Onguent tête légère",
    tone: "rose",
    level: "Avancé, usage externe",
    time: "30 minutes + refroidissement",
    use: "Massage local, inconfort ponctuel",
    plants: ["camomille", "lavande"],
    description: "Une version prudente de ton idée d'onguent : cire d'abeille, macérats de camomille et lavande, avec huiles essentielles seulement si elles sont adaptées à la personne.",
    ingredients: [
      "12 g de cire d'abeille",
      "50 mL de macérat huileux de camomille",
      "50 mL de macérat huileux de lavande",
      "Vitamine E facultative pour limiter l'oxydation",
      "Huiles essentielles de lavande ou menthe poivrée : seulement avec avis fiable et dosage très faible"
    ],
    steps: [
      "Faire fondre la cire d'abeille au bain-marie.",
      "Hors du feu, ajouter les macérats et mélanger.",
      "Verser dans un pot propre, laisser refroidir, puis étiqueter.",
      "Appliquer une petite quantité en massage local, sans contact avec les yeux."
    ],
    caution: "Ne pas utiliser chez les enfants, pendant grossesse/allaitement, en cas d'épilepsie, d'asthme, d'allergie ou sans connaissance des huiles essentielles. Ne pas appliquer près des yeux."
  },
  "infusion-aubepine": {
    title: "Infusion aubépine, lavande et basilic sacré",
    tone: "lavender",
    level: "Facile",
    time: "10 minutes",
    use: "Stress, retour au calme",
    plants: ["aubepine", "lavande", "basilicSacre"],
    description: "Une infusion de détente autour de l'aubépine, de la lavande et du basilic sacré. Elle est à présenter comme une pause apaisante, pas comme un traitement.",
    ingredients: [
      "50 g de fleurs d'aubépine séchées",
      "35 g de feuilles de basilic sacré séchées",
      "15 g de fleurs de lavande séchées"
    ],
    steps: [
      "Mélanger les plantes dans un bocal propre.",
      "Pour 75 cL d'eau chaude non bouillante, utiliser environ 3 cuillères à soupe du mélange.",
      "Couvrir, laisser infuser 10 minutes, puis filtrer."
    ],
    caution: "L'aubépine peut poser question en cas de troubles cardiaques ou de traitement cardiovasculaire. Demander un avis médical dans ce cas."
  },
  "teinture-concentration": {
    title: "Teinture mémoire et concentration",
    tone: "blue",
    level: "Préparation avancée",
    time: "3 à 4 semaines",
    use: "Périodes de révision",
    plants: ["romarin", "gingembre"],
    description: "Préparation issue de ton idée de teinture mère concentration, autour du romarin et du gingembre. Elle se prépare avec un alcool entre 37° et 45° et doit rester ponctuelle et prudente.",
    ingredients: [
      "20 g de romarin sec par préparation",
      "20 g de gingembre sec par préparation",
      "100 ml d'alcool entre 37° et 45° pour chaque plante",
      "Bocal, filtre, flacon teinté"
    ],
    steps: [
      "Préparez chaque plante séparément : déposez 20 g de plante sèche au fond d'un bocal hermétique.",
      "Versez ensuite 100 ml d'alcool entre 37° et 45° sur chaque plante.",
      "Étiquetez les bocaux et laissez macérer 3 à 4 semaines à l'abri de la lumière.",
      "Filtrer puis mélanger uniquement après vérification des précautions propres à chaque plante.",
      "Diluer 25 gouttes de la préparation dans un verre d'eau, 1 à 2 fois par jour."
    ],
    caution: "Contient de l'alcool. Ne pas utiliser comme stimulant quotidien. Prudence avec traitements, hypertension, grossesse/allaitement."
  },
  "teinture-fatigue": {
    title: "Teinture énergie stable",
    tone: "rose",
    level: "Préparation avancée",
    time: "3 à 4 semaines",
    use: "Fatigue mentale ponctuelle",
    plants: ["gingembre", "romarin", "angelique", "gentiane"],
    description: "Une version harmonisée de ta teinture fatigue mentale, pensée pour accompagner une baisse d'énergie ponctuelle sans remplacer le repos. Elle se prépare avec un alcool entre 37° et 45°.",
    ingredients: [
      "20 g d'un mélange sec de gingembre, romarin et angélique ou gentiane selon tolérance",
      "100 ml d'alcool entre 37° et 45°"
    ],
    steps: [
      "Déposez 20 g du mélange de plantes sèches au fond d'un bocal hermétique.",
      "Versez ensuite 100 ml d'alcool entre 37° et 45° sur les plantes.",
      "Fermez et étiquetez le bocal.",
      "Agiter régulièrement et laisser macérer 3 à 4 semaines à l'abri de la lumière, puis filtrer et conserver dans un flacon teinté.",
      "Diluer 25 gouttes de la préparation dans un verre d'eau, 1 à 2 fois par jour."
    ],
    caution: "Contient de l'alcool. Éviter en cas de grossesse/allaitement, troubles digestifs importants, traitement en cours ou fatigue persistante."
  }
};

const plants = {
  avoine: {
    title: "Avoine cultivée",
    latin: "Avena sativa",
    family: "Poacées",
    tone: "amber",
    part: "Grain et parties aériennes selon l'usage",
    uses: "Énergie progressive, alimentation, soutien nutritionnel",
    actives: "Amidon, protéines, fibres dont bêta-glucanes, saponines, trigonelline, acide silicique, acides gras insaturés, vitamines B, minéraux",
    identity: "Céréale nourrissante intéressante pour parler de fatigue autrement : parfois, le premier soutien est l'apport régulier d'énergie, de fibres et de micronutriments.",
    care: "Se cultive en sol frais, plutôt riche, avec une exposition lumineuse. Pour le site, elle peut être présentée surtout comme plante alimentaire et pédagogique.",
    caution: "L'avoine peut contenir ou être contaminée par du gluten selon les filières. Prudence en cas de maladie cœliaque ou d'intolérance."
  },
  ortie: {
    title: "Ortie dioïque",
    latin: "Urtica dioica",
    family: "Urticacées",
    tone: "sage",
    part: "Feuilles",
    uses: "Traditionnellement : reminéralisation, drainage, tonus",
    actives: "Minéraux, flavonoïdes, acides phénoliques, chlorophylle, vitamines",
    identity: "Plante commune riche en minéraux, souvent utilisée en infusion de journée. Elle pique fraîche, mais les feuilles séchées ou infusées ne piquent plus.",
    care: "Sol riche et frais, mi-ombre ou soleil. Porter des gants pour la récolte et éviter les zones polluées.",
    caution: "Prudence avec traitements diurétiques, anticoagulants, troubles rénaux, grossesse/allaitement. Bien identifier la plante avant récolte."
  },
  thym: {
    title: "Thym commun",
    latin: "Thymus vulgaris",
    family: "Lamiacées",
    tone: "sage",
    part: "Feuilles et sommités fleuries",
    uses: "Toux grasse liée au rhume, gorge encombrée, cuisine",
    actives: "Thymol, carvacrol, flavonoïdes, tanins, acides phénoliques",
    identity: "Petite plante aromatique méditerranéenne, traditionnellement utilisée en tisane lors des refroidissements.",
    care: "Plein soleil, sol très drainé, arrosage modéré. Il supporte mieux la sécheresse que l'excès d'eau.",
    caution: "Éviter en cas d'allergie aux Lamiacées. Les huiles essentielles de thym sont puissantes et ne doivent pas être utilisées sans encadrement."
  },
  camomille: {
    title: "Camomille matricaire",
    latin: "Matricaria recutita",
    family: "Astéracées",
    tone: "lavender",
    part: "Capitules floraux",
    uses: "Digestion légère, détente, peau irritée en usage externe",
    actives: "Bisabolol, chamazulène, apigénine, flavonoïdes, coumarines",
    identity: "Plante douce et très connue des infusions du soir. Elle est aussi intéressante pour expliquer les liens entre stress, digestion et confort.",
    care: "Soleil, sol léger et drainé. Récolter les fleurs bien ouvertes, puis les sécher rapidement à l'abri du soleil direct.",
    caution: "À éviter en cas d'allergie aux Astéracées. Tester avec prudence en usage externe sur peau sensible."
  },
  aubepine: {
    title: "Aubépine",
    latin: "Crataegus monogyna / laevigata",
    family: "Rosacées",
    tone: "lavender",
    part: "Feuilles et fleurs",
    uses: "Stress léger, nervosité, retour au calme",
    actives: "Flavonoïdes, procyanidines oligomériques, acides phénoliques, triterpènes",
    identity: "Arbuste des haies, associé traditionnellement aux sensations de nervosité et au stress léger.",
    care: "Soleil ou mi-ombre, sol ordinaire bien drainé. Arbuste rustique, utile pour la biodiversité.",
    caution: "Demander un avis médical en cas de trouble cardiaque, essoufflement, douleur thoracique, traitement cardiovasculaire, grossesse ou allaitement."
  },
  basilicSacre: {
    title: "Basilic sacré",
    latin: "Ocimum tenuiflorum",
    family: "Lamiacées",
    tone: "blue",
    part: "Feuilles",
    uses: "Stress, rituel de pause, boisson aromatique",
    actives: "Eugénol, acide rosmarinique, linalol, flavonoïdes",
    identity: "Aussi appelé tulsi, il est utilisé dans plusieurs traditions comme plante de soutien lors des périodes de tension.",
    care: "Culture au chaud, lumière abondante, sol drainé et arrosage régulier sans excès.",
    caution: "Prudence avec traitements anticoagulants, diabète, grossesse/allaitement. À utiliser comme découverte, pas comme traitement."
  },
  valeriane: {
    title: "Valériane officinale",
    latin: "Valeriana officinalis",
    family: "Caprifoliacées",
    tone: "sage",
    part: "Racine",
    uses: "Sommeil, détente, nervosité légère",
    actives: "Acides valéréniques, valépotriates, huiles essentielles, flavonoïdes",
    identity: "Plante vivace à fleurs claires, traditionnellement utilisée pour accompagner la détente et l'endormissement.",
    care: "Mi-ombre à soleil doux, sol frais et riche. Arroser régulièrement sans détremper. Récolte de racines plutôt à l'automne sur plantes bien installées.",
    caution: "Peut entraîner de la somnolence. Prudence avec alcool, sédatifs, conduite, grossesse, allaitement et traitements."
  },
  melisse: {
    title: "Mélisse officinale",
    latin: "Melissa officinalis",
    family: "Lamiacées",
    tone: "blue",
    part: "Feuilles",
    uses: "Détente, digestion liée au stress",
    actives: "Acide rosmarinique, citral, citronellal, flavonoïdes",
    identity: "Plante aromatique au parfum citronné, souvent utilisée en infusion pour les tensions nerveuses légères et l'inconfort digestif.",
    care: "Soleil doux ou mi-ombre, sol frais et drainé. Se cultive bien en pot. Récolter les feuilles avant floraison pour un parfum plus intense.",
    caution: "Demander conseil en cas de traitement thyroïdien, grossesse ou allaitement."
  },
  houblon: {
    title: "Houblon",
    latin: "Humulus lupulus",
    family: "Cannabacées",
    tone: "lavender",
    part: "Cônes femelles",
    uses: "Sommeil, agitation légère",
    actives: "Humulone, lupulone, xanthohumol, huiles essentielles",
    identity: "Plante grimpante vigoureuse, connue pour ses cônes aromatiques et ses usages traditionnels autour de la détente.",
    care: "Prévoir un support solide. Soleil ou mi-ombre, sol riche et frais. Arroser en période sèche et couper les tiges sèches en fin de saison.",
    caution: "Peut être sédatif. Prudence avec traitements calmants, troubles hormonodépendants, grossesse et allaitement."
  },
  lavande: {
    title: "Lavande officinale",
    latin: "Lavandula angustifolia",
    family: "Lamiacées",
    tone: "lavender",
    part: "Fleurs",
    uses: "Détente, ambiance calme",
    actives: "Linalol, acétate de linalyle, tanins, flavonoïdes",
    identity: "Plante méditerranéenne parfumée, très utilisée pour créer une ambiance apaisante.",
    care: "Plein soleil, sol pauvre et très drainé. Peu d'arrosage une fois installée. Tailler légèrement après floraison.",
    caution: "Éviter les usages concentrés sans avis professionnel. Attention aux allergies et aux huiles essentielles."
  },
  romarin: {
    title: "Romarin officinal",
    latin: "Salvia rosmarinus",
    family: "Lamiacées",
    tone: "blue",
    part: "Feuilles",
    uses: "Tonique, digestion, concentration",
    actives: "Acide rosmarinique, carnosol, camphre, 1,8-cinéole",
    identity: "Arbrisseau aromatique méditerranéen, associé traditionnellement à la digestion et au tonus.",
    care: "Plein soleil, sol drainé, arrosage modéré. Très adapté en pot si le drainage est bon.",
    caution: "Prudence en cas d'hypertension, épilepsie, grossesse, troubles biliaires ou usage d'huile essentielle."
  },
  gingembre: {
    title: "Gingembre officinal",
    latin: "Zingiber officinale",
    family: "Zingibéracées",
    tone: "amber",
    part: "Rhizome",
    uses: "Tonique, digestion, nausées",
    actives: "Gingérols, shogaols, zingibérène",
    identity: "Rhizome aromatique piquant, utilisé en cuisine et en phytothérapie traditionnelle pour soutenir la digestion.",
    care: "Chaleur, lumière indirecte, substrat riche et humide mais drainé. Planter un rhizome sain en pot large.",
    caution: "Prudence avec anticoagulants, reflux, ulcère, calculs biliaires, grossesse ou doses élevées."
  },
  angelique: {
    title: "Angélique officinale",
    latin: "Angelica archangelica",
    family: "Apiacées",
    tone: "rose",
    part: "Racines, graines, tiges",
    uses: "Digestion, tonique général",
    actives: "Coumarines, furocoumarines, huiles essentielles, acides phénoliques",
    identity: "Grande plante aromatique à ombelles, traditionnellement utilisée comme tonique digestif.",
    care: "Mi-ombre à soleil doux, sol riche, profond et frais. Prévoir de l'espace : elle peut devenir très haute.",
    caution: "Déconseillée pendant la grossesse. Peut être photosensibilisante : prudence avec exposition solaire."
  },
  gentiane: {
    title: "Gentiane jaune",
    latin: "Gentiana lutea",
    family: "Gentianacées",
    tone: "amber",
    part: "Racine",
    uses: "Amertume digestive, appétit",
    actives: "Gentiopicroside, amarogentine, swertiamarine",
    identity: "Plante de montagne très amère, traditionnellement utilisée pour stimuler les fonctions digestives.",
    care: "Climat frais, sol profond, drainé et plutôt riche. Croissance lente, culture plus délicate que les aromatiques classiques.",
    caution: "Déconseillée en cas d'ulcère, reflux important, grossesse/allaitement ou traitement sans avis professionnel."
  }
};

const learningCards = [
  {
    title: "Bien faire sécher ses plantes",
    tone: "sage",
    content: `
      <p>Le séchage est une étape essentielle : une plante qui reste humide risque de moisir et de perdre une partie de ses propriétés.</p>
      <h4>Pour un séchage réussi</h4>
      <ul>
        <li>Retire les feuilles abîmées et vérifie qu'aucun insecte ne s'est glissé dans ta récolte.</li>
        <li>Choisis un endroit sec, bien aéré et à l'ombre. Le soleil direct peut dégrader certaines molécules intéressantes.</li>
        <li>Attache les tiges en petits bouquets et suspends-les la tête en bas. Les fleurs et les feuilles peuvent aussi être simplement étalées sur une grille ou un torchon propre.</li>
        <li>Coupe les grosses racines en deux dans le sens de la longueur : elles sécheront beaucoup plus facilement.</li>
        <li>Une fois bien sèches, conserve tes plantes dans un bocal hermétique, à l'abri de la lumière et de l'humidité.</li>
      </ul>
      <h4>Durées indicatives de conservation</h4>
      <ul>
        <li>Feuilles et fleurs : jusqu'à 1 an.</li>
        <li>Racines et graines : 2 à 3 ans.</li>
      </ul>
      <p class="learning-note"><strong>Petit indice :</strong> si la plante a perdu son odeur, a changé de couleur ou présente des traces de moisissure, mieux vaut ne plus l'utiliser.</p>
    `
  },
  {
    title: "Les molécules des plantes : à quoi servent-elles ?",
    tone: "blue",
    content: `
      <p>Les plantes fabriquent naturellement des milliers de molécules pour se protéger, attirer les insectes pollinisateurs ou encore communiquer avec leur environnement.</p>
      <p>Certaines sont aussi à l'origine des propriétés que l'on recherche en phytothérapie.</p>
      <h4>Les flavonoïdes et les acides phénoliques</h4>
      <p>Très répandus dans les plantes aromatiques, ils participent notamment à leurs propriétés antioxydantes.</p>
      <h4>Les tanins</h4>
      <p>Ce sont eux qui donnent parfois une sensation de bouche « qui se resserre » (astringence). En trop grande quantité, ils peuvent aussi irriter le système digestif.</p>
      <h4>Les saponines</h4>
      <p>Présentes dans de nombreuses plantes, elles peuvent devenir irritantes lorsqu'elles sont consommées en excès.</p>
      <h4>Les furocoumarines</h4>
      <p>Certaines plantes, comme l'angélique, en contiennent. Elles peuvent rendre la peau plus sensible au soleil : on parle de photosensibilisation.</p>
      <p class="learning-note">Chaque plante contient un mélange unique de molécules. C'est pourquoi deux plantes ayant des usages proches peuvent tout de même présenter des précautions différentes.</p>
    `
  },
  {
    title: "Réussir son macérat huileux",
    tone: "rose",
    content: `
      <p>Un macérat huileux consiste à laisser une plante infuser dans une huile afin d'en extraire certaines molécules. Il est principalement destiné à un usage externe (massage, soins de la peau...).</p>
      <h4>Pour éviter les mauvaises surprises</h4>
      <ul>
        <li>Utilise de préférence des plantes bien sèches, ou laisse faner les plantes fraîches pendant quelques heures afin qu'elles perdent une partie de leur eau.</li>
        <li>Choisis un bocal parfaitement propre et sec.</li>
        <li>Recouvre complètement la plante avec une huile de qualité, comme l'huile d'olive ou de tournesol.</li>
      </ul>
      <h4>Pense à étiqueter ton bocal</h4>
      <ul>
        <li>Le nom de la plante.</li>
        <li>L'huile utilisée.</li>
        <li>La date de préparation.</li>
        <li>Son usage.</li>
      </ul>
      <p class="learning-note">Si l'huile développe une mauvaise odeur, change de couleur de façon inhabituelle ou présente des traces de moisissure, il vaut mieux jeter la préparation.</p>
    `
  }
];

function renderNeed(key) {
  const need = needs[key];
  const panel = document.querySelector("#need-detail");
  const recipeLinks = need.recipes.map((id) => {
    const recipe = recipes[id];
    return `<a class="tag-link" href="#recipe-${id}">${recipe.title}</a>`;
  }).join("");
  const plantLinks = need.plants.map((id) => {
    const plant = plants[id];
    return `<a class="tag-link" href="#plant-${id}">${plant.title}</a>`;
  }).join("");

  panel.innerHTML = `
    <div class="result-header">
      <div>
        <p class="eyebrow">${need.label}</p>
        <h2>${need.title}</h2>
      </div>
      <span class="badge">Approche bien-être</span>
    </div>
    <div class="result-body">
      <div class="info-block full">
        <h3>Pourquoi ça peut arriver ?</h3>
        <p>${need.intro}</p>
      </div>
      <div class="info-block">
        <h3>Gestes simples</h3>
        <ul>${need.gestures.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="info-block">
        <h3>Recettes associées</h3>
        <div class="tag-list">${recipeLinks}</div>
      </div>
      <div class="info-block">
        <h3>Plantes liées</h3>
        <div class="tag-list">${plantLinks}</div>
      </div>
      <div class="info-block">
        <h3>Prudence</h3>
        <p>${need.caution}</p>
      </div>
    </div>
  `;
}

function renderPlantLinks(plantIds) {
  return plantIds.map((id) => {
    const plant = plants[id];
    return `<a class="tag-link" href="#plant-${id}">${plant.title}</a>`;
  }).join("");
}

function renderRecipes(needKey = "sommeil") {
  const grid = document.querySelector("#recipe-grid");
  const need = needs[needKey];
  grid.innerHTML = need.recipes.map((id) => {
    const recipe = recipes[id];
    const directions = recipe.directions
      || (id.startsWith("infusion-")
        ? ["Boire 1 tasse de 250 mL, 2 à 3 fois par jour, de préférence après les repas, pendant une semaine."]
        : id.startsWith("onguent-")
          ? ["Appliquer une fine couche sur la zone concernée 2 à 3 fois par jour, en massant délicatement jusqu'à absorption complète."]
          : null);
    const directionsTitle = id.startsWith("infusion-") ? "Posologie" : "Mode d'utilisation";

    return `
      <details class="content-card recipe-accordion" id="recipe-${id}" data-tone="${recipe.tone}">
        <summary>
          <span>
            <span class="eyebrow">${recipe.use}</span>
            <strong>${recipe.title}</strong>
          </span>
          <span class="summary-meta">${recipe.level} · ${recipe.time}</span>
        </summary>
        <div class="recipe-content">
          <div>
            <h3>Plantes utilisées</h3>
            <div class="tag-list">${renderPlantLinks(recipe.plants)}</div>
          </div>
          ${recipe.suitablePlants ? `
            <div>
              <h3>Plantes adaptées</h3>
              <ul class="steps">${recipe.suitablePlants.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
          ` : ""}
          ${recipe.equipment ? `
            <div>
              <h3>Matériel</h3>
              <ul class="steps">${recipe.equipment.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
          ` : ""}
          <div>
            <h3>Ingrédients</h3>
            <ul class="steps">${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
          </div>
          <div>
            <h3>Préparation</h3>
            <ol class="steps">${recipe.steps.map((item) => `<li>${item}</li>`).join("")}</ol>
          </div>
          ${recipe.conservation ? `
            <div>
              <h3>Conservation</h3>
              <p>${recipe.conservation}</p>
            </div>
          ` : ""}
          ${directions ? `
            <div>
              <h3>${directionsTitle}</h3>
              <ul class="steps">${directions.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
          ` : ""}
          <div>
            <h3>Précautions</h3>
            <p>${recipe.caution}</p>
          </div>
        </div>
      </details>
    `;
  }).join("");
  document.querySelector("#recettes .section-heading h2").textContent = `Recettes PhytoFun - ${need.label}`;
}

function createPlantCard(plantId, openAllDetails = false) {
  const plant = plants[plantId];
  const detailsOpen = openAllDetails ? " open" : "";

  return `
    <article class="plant-card" id="plant-${plantId}" data-tone="${plant.tone}">
      <div>
        <p class="eyebrow">${plant.latin}</p>
        <h3>${plant.title}</h3>
      </div>
      <p>${plant.identity}</p>
      <details open>
        <summary>Fiche d'identité</summary>
        <dl>
          <dt>Famille</dt>
          <dd>${plant.family}</dd>
          <dt>Partie utilisée</dt>
          <dd>${plant.part}</dd>
          <dt>Usages traditionnels</dt>
          <dd>${plant.uses}</dd>
          <dt>Principes actifs</dt>
          <dd>${plant.actives}</dd>
        </dl>
      </details>
      <details${detailsOpen}>
        <summary>Entretien de la plante</summary>
        <p>${plant.care}</p>
      </details>
      <details${detailsOpen}>
        <summary>Précautions</summary>
        <p>${plant.caution}</p>
      </details>
    </article>
  `;
}

function renderPlants(selectedPlantId = null) {
  const section = document.querySelector("#plantes");
  const grid = document.querySelector("#plant-grid");
  const emptyState = document.querySelector("#plant-empty");

  if (!selectedPlantId) {
    section.hidden = true;
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  if (selectedPlantId === "all") {
    section.hidden = false;
    emptyState.hidden = true;
    grid.innerHTML = Object.keys(plants)
      .map((plantId) => createPlantCard(plantId, true))
      .join("");
    return;
  }

  if (!plants[selectedPlantId]) return;

  section.hidden = false;
  emptyState.hidden = true;
  grid.innerHTML = createPlantCard(selectedPlantId);
}

function renderLearning() {
  const grid = document.querySelector("#learning-grid");
  grid.innerHTML = learningCards.map((card) => `
    <article class="learning-card" data-tone="${card.tone}">
      <h3>${card.title}</h3>
      <div class="learning-content">${card.content}</div>
    </article>
  `).join("");
}

document.querySelectorAll(".choice-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".choice-card").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderNeed(button.dataset.need);
    renderRecipes(button.dataset.need);
  });
});

document.querySelector("[data-show-all-plants]").addEventListener("click", () => {
  renderPlants("all");
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#recipe-"], a[href^="#plant-"]');
  if (!link) return;

  if (link.getAttribute("href").startsWith("#plant-")) {
    event.preventDefault();
    const plantId = link.getAttribute("href").replace("#plant-", "");
    renderPlants(plantId);
    document.querySelector("#plantes").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return;

  if (target.matches("details")) {
    target.open = true;
  }

  if (target.classList.contains("plant-card")) {
    target.querySelectorAll("details").forEach((detail) => {
      detail.open = true;
    });
  }
});

renderNeed("sommeil");
renderRecipes("sommeil");
renderPlants();
renderLearning();
