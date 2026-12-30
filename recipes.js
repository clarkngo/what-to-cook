/*
  All recipes live here. To add one, copy a block, change it, and commit.
  README.md explains every field.

  Ingredients:  [amount, "unit", "name", "optional note"]
    - amount null  = "to taste"
    - unit ""      = just a count; write the name as "egg|eggs" (one|many)
  Steps:        "text"  or  ["text", minutes]  to get a timer button
*/
const RECIPES = [
  {
    id: "chinese-fried-rice",
    title: "Chinese fried rice",
    summary: "Sweet Chinese sausage, veggies and rice coated in savory egg. No soy sauce needed.",
    minutes: 20,
    serves: 2,
    tags: ["Chinese", "Rice"],
    color: "jade",
    art: "friedRice",
    ingredients: [
      [3, "cup", "cooked jasmine rice", "cold, ideally from yesterday"],
      [2, "", "Chinese-style sausage|Chinese-style sausages", "Kam Yen Jan, thinly sliced; or use diced ham or Spam"],
      [0.5, "", "onion|onions", "diced"],
      [0.5, "cup", "frozen peas and carrots"],
      [2, "", "egg|eggs"],
      [1, "tsp", "chicken bouillon powder", "beaten into the eggs"],
      [3, "tbsp", "neutral oil", "don’t skimp, it coats the rice"],
      [0.25, "tsp", "MSG (Ajinomoto)", "or skip it"],
      [null, "", "salt"],
      [2, "", "scallion|scallions", "sliced, to garnish"]
    ],
    steps: [
      "Prep everything first, because the cooking goes fast. Slice the sausage, dice the onion, slice the scallions and break up the cold rice. Beat the eggs with the chicken bouillon powder.",
      ["Heat a wok or large pan over medium-high with a little of the oil. Sauté the onion, sausage and frozen veggies until the onion is soft and the sausage is cooked through. Set it all aside.", 5],
      "Add the rest of the oil to the pan and pour in the beaten eggs. Stir while they go from runny to almost dry.",
      ["While the eggs are still a little wet, add the rice. Toss and press out any clumps until the egg coats the grains and the rice is steaming hot.", 4],
      "Add back the onion, sausage and veggies and toss to mix.",
      "Season with the MSG and salt to taste. Go easy on the salt, since the sausage and bouillon are already salty.",
      "Garnish with the scallions and serve."
    ],
    chef: "The real trick is the oil. Use more than you think you need, and add the rice while the egg is still runny, so the oil and egg coat every grain together.",
    tip: "MSG’s bad reputation has been debunked: controlled studies have not found consistent ill effects from normal amounts, and the FDA considers it safe. The same glutamate is naturally in tomatoes, mushrooms, parmesan and many other foods.",
    trivia: [
      "Careful cutting is older than fried rice. The Analects say Confucius would not eat food that was not cut properly. Small pieces cook fast over a hot fire, which is often said to have saved scarce fuel, and they are easy to pick up with chopsticks.",
      "One knife did it all: the caidao. People call it a cleaver, but it is a thin, wide chef’s knife, not one for bones. It slices, dices, flattens garlic, and scoops everything up to carry it to the wok.",
      "Fried rice itself goes back to at least the Sui dynasty (589–618), and is believed to have started as a way to use up leftovers. So chop up whatever you have. At home, you don’t have to dice it all."
    ]
  },
  {
    id: "egg-flower-soup",
    title: "Egg flower soup",
    summary: "Silky ribbons of egg in a gingery broth. The answer when you barely want to cook.",
    minutes: 15,
    serves: 2,
    tags: ["Chinese", "Soup"],
    color: "yolk",
    art: "eggSoup",
    ingredients: [
      [4, "cup", "chicken stock", "or vegetable stock"],
      [2, "", "egg|eggs"],
      [2, "tbsp", "cornstarch"],
      [3, "tbsp", "cold water"],
      [3, "slice", "fresh ginger"],
      [2, "tsp", "light soy sauce"],
      [0.25, "tsp", "white pepper"],
      [0.5, "tsp", "toasted sesame oil"],
      [2, "", "green onion|green onions", "thinly sliced"],
      [null, "", "salt"]
    ],
    steps: [
      ["Bring the stock and ginger to a gentle simmer.", 5],
      "Beat the eggs in a cup with a spout until no streaks of white remain. In another cup, stir the cornstarch into the cold water.",
      "Fish out the ginger. Season the stock with the soy sauce, white pepper and salt to taste.",
      ["Stir the cornstarch again, then pour it in slowly while stirring. Simmer until the soup turns glossy and coats a spoon.", 1],
      "Turn the heat to low. Stir the soup in one slow circle and pour in the egg in a thin stream.",
      "Wait 10 seconds without touching it, then stir gently once or twice to open up the ribbons.",
      "Take it off the heat. Finish with sesame oil and green onions."
    ],
    tip: "Thicken first, then add the egg. The thicker broth holds the ribbons up so they stay silky."
  },
  {
    id: "creamy-mushroom-pasta",
    title: "Creamy mushroom pasta",
    summary: "Deeply browned mushrooms, garlic and parmesan in a sauce that clings.",
    minutes: 30,
    serves: 2,
    tags: ["Italian", "Pasta", "Meatless"],
    color: "plum",
    art: "mushroomPasta",
    ingredients: [
      [7, "oz", "spaghetti or fettuccine"],
      [10, "oz", "cremini mushrooms", "sliced"],
      [1, "tbsp", "olive oil"],
      [2, "tbsp", "butter"],
      [1, "", "shallot|shallots", "finely chopped"],
      [3, "clove", "garlic", "minced"],
      [1, "tsp", "thyme leaves", "or a third as much dried"],
      [0.75, "cup", "heavy cream"],
      [0.5, "cup", "finely grated parmesan", "plus extra to serve"],
      [2, "tsp", "lemon juice"],
      [1, "tbsp", "chopped parsley"],
      [null, "", "salt and black pepper"]
    ],
    steps: [
      "Put a large pot of salted water on to boil.",
      ["Heat the olive oil in a wide pan over medium-high. Spread out the mushrooms and leave them alone until the undersides are deep brown.", 4],
      ["Stir, season with salt, and cook until the pan is dry and the mushrooms are browned all over.", 4],
      "Meanwhile, cook the pasta for 1 minute less than the packet says. Save a mugful of the water before you drain it.",
      ["Lower the mushrooms to medium. Add the butter, shallot, garlic and thyme and cook until soft.", 2],
      ["Pour in the cream and simmer until it thickens slightly.", 2],
      "Add the drained pasta and a splash of its water. Toss off the heat with the parmesan until glossy, adding more water if it tightens up.",
      "Stir in the lemon juice, plenty of black pepper and the parsley. Serve right away."
    ],
    tip: "Salt the mushrooms after they brown. Salting early draws out water and they steam."
  },
  {
    id: "sliced-beef-sukiyaki",
    title: "Sliced beef sukiyaki",
    summary: "Thin beef, tofu and greens simmered in sweet soy, eaten straight from the pan.",
    minutes: 35,
    serves: 4,
    tags: ["Japanese", "Hot pot"],
    color: "chili",
    art: "sukiyaki",
    ingredients: [
      [1, "lb", "thinly sliced beef", "ribeye or chuck, hot pot cut"],
      [0.5, "cup", "soy sauce"],
      [0.5, "cup", "mirin"],
      [0.25, "cup", "sake"],
      [3, "tbsp", "sugar"],
      [1, "cup", "dashi or water"],
      [1, "tbsp", "neutral oil or beef fat"],
      [14, "oz", "firm tofu", "in thick slices"],
      [4, "cup", "napa cabbage", "cut in wide pieces"],
      [8, "", "shiitake mushroom|shiitake mushrooms", "stems removed"],
      [1, "pack", "enoki mushrooms", "root end trimmed"],
      [4, "", "green onion|green onions", "in 2-inch lengths"],
      [7, "oz", "shirataki noodles", "rinsed and drained"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      ["Bring the soy sauce, mirin, sake, sugar and dashi to a simmer in a small pot, stirring until the sugar dissolves. Set this sauce aside.", 2],
      "Arrange the tofu, cabbage, mushrooms, green onions and noodles on a big plate so everything is within reach.",
      "Heat the oil in a wide, shallow pan over medium-high. Sear the green onions until lightly charred, then push them aside.",
      "Add a few slices of beef and a splash of sauce. Cook until browned, then move the beef to a plate.",
      ["Arrange the cabbage, tofu, mushrooms and noodles in the pan in separate groups. Pour in the sauce, cover and simmer until the cabbage is tender.", 8],
      ["Lay the remaining beef on top and simmer until no pink is left.", 2],
      "Return the seared beef and bring the pan to the table. Serve with rice, and add a little water if the sauce gets too salty."
    ],
    tip: "Traditionally each bite is dipped in beaten raw egg. If you want that, use pasteurized eggs."
  },
  {
    id: "sinigang",
    title: "Sinigang",
    summary: "Pork ribs and vegetables in a sour tamarind broth that wakes you right up.",
    minutes: 90,
    serves: 4,
    tags: ["Filipino", "Soup"],
    color: "lime",
    art: "sinigang",
    ingredients: [
      [2, "lb", "pork spare ribs or belly", "in 2-inch pieces"],
      [8, "cup", "water"],
      [1, "", "onion|onions", "quartered"],
      [3, "", "tomato|tomatoes", "quartered"],
      [2, "tbsp", "fish sauce", "plus more to taste"],
      [1, "", "daikon radish (labanos)|daikon radishes (labanos)", "small, sliced into rounds"],
      [12, "", "long bean (sitaw)|long beans (sitaw)", "or a big handful of green beans, in 2-inch lengths"],
      [1, "", "Asian eggplant|Asian eggplants", "sliced thick"],
      [2, "", "long green chili (siling haba)|long green chilies (siling haba)", "left whole"],
      [1.5, "oz", "tamarind soup mix (sinigang mix)", "about one 40 g packet; brands vary, so add it gradually"],
      [1, "bunch", "water spinach (kangkong)", "or regular spinach, tough stems removed"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      "Put the pork and water in a large pot and bring to a boil. Skim off the gray foam until the broth looks clean.",
      ["Add the onion, tomatoes and fish sauce. Cover and simmer gently until the pork is fork-tender. Top up with hot water if the meat pokes out.", 60],
      ["Press the soft tomatoes against the side of the pot to break them up. Add the radish and simmer.", 5],
      ["Add the long beans, eggplant and whole chilies. Simmer until everything is just tender.", 5],
      "Stir in most of the tamarind mix and taste. Keep adding until it is as sour as you like, then adjust with fish sauce.",
      ["Push the water spinach under the broth and cook until it wilts.", 1],
      "Serve very hot with rice, and a little dish of fish sauce for the pork."
    ],
    tip: "Add the tamarind near the end. Mixes differ in salt and sourness, and it is easier to add more than to water it down."
  },
  {
    id: "buto-buto",
    title: "Buto-buto",
    summary: "Pork neck bones simmered until the meat slips off, with corn, potato and greens in a clear broth.",
    minutes: 110,
    serves: 4,
    tags: ["Filipino", "Soup"],
    color: "sea",
    art: "butoButo",
    ingredients: [
      [2.5, "lb", "pork neck bones (buto-buto)", "or meaty spare ribs"],
      [10, "cup", "water", "plus extra for the first boil"],
      [1, "", "onion|onions", "quartered"],
      [4, "clove", "garlic", "smashed"],
      [1, "tsp", "whole black peppercorns"],
      [2, "tbsp", "fish sauce", "plus more to taste"],
      [2, "", "ear of corn|ears of corn", "cut in thick rounds"],
      [3, "", "potato|potatoes", "medium, quartered"],
      [0.5, "", "small green cabbage|small green cabbages", "in wedges"],
      [2, "", "baby bok choy (pechay)", "leaves separated"],
      [2, "", "green onion|green onions", "sliced"],
      [null, "", "salt"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      ["Cover the bones with water in a large pot and boil hard until gray foam rises.", 5],
      "Drain, then rinse the bones and the pot. This is what keeps the broth clear.",
      ["Return the bones with the measured water, onion, garlic, peppercorns and fish sauce. Bring to a boil, then cover and simmer gently until the meat is nearly falling off.", 75],
      ["Add the corn and potatoes and simmer until a knife slides into the potatoes.", 15],
      ["Add the cabbage and cook until it starts to soften.", 3],
      ["Add the bok choy and cook until bright green.", 1],
      "Taste and season with salt or more fish sauce. Scatter with green onions and serve with rice. Watch for small bones."
    ],
    tip: "For dipping, mix fish sauce with calamansi or lemon juice and a crushed chili. For a sour version, use the tamarind and vegetables from sinigang."
  },
  {
    id: "pork-belly-sisig",
    title: "Pork belly sisig",
    summary: "All belly, boiled tender then broiled crisp, chopped small and tossed with calamansi, onion and chili.",
    minutes: 80,
    serves: 4,
    tags: ["Filipino"],
    color: "plum",
    art: "sisig",
    ingredients: [
      [2, "lb", "pork belly", "skin on, in 1.5-inch thick strips"],
      [3, "", "bay leaf|bay leaves"],
      [1, "tsp", "whole black peppercorns"],
      [1, "tbsp", "salt", "for the boiling water"],
      [1, "", "large red onion|large red onions", "finely chopped"],
      [3, "", "Thai chili|Thai chilies", "sliced, or fewer for less heat"],
      [3, "tbsp", "calamansi juice", "or lemon juice"],
      [2, "tbsp", "soy sauce"],
      [3, "tbsp", "mayonnaise", "optional, for a creamy version"],
      [1, "tbsp", "butter"],
      [4, "", "egg|eggs", "optional, one per person"],
      [null, "", "black pepper"],
      [null, "", "calamansi or lemon wedges and rice, to serve"]
    ],
    steps: [
      ["Put the pork in a pot with the bay leaves, peppercorns and salt. Cover with water, bring to a boil, then simmer until a fork goes in easily.", 45],
      "Drain the pork and pat it very dry, especially the skin. Heat the broiler with a rack about 6 inches below it.",
      ["Lay the pork on a rack over a foil-lined tray. Broil until browned and crisp on top. Stay close, because the fat can spit and burn.", 8],
      ["Turn the pork and broil the other side until crisp.", 6],
      ["Rest the pork until cool enough to handle, then chop it into small pieces.", 5],
      "Toss the pork with the soy sauce, calamansi juice, chilies, black pepper and most of the onion. Stir in the mayonnaise if using.",
      ["Melt the butter in a cast iron pan over high heat. Spread in the sisig and leave it alone until the bottom is sizzling and crisp.", 3],
      "Top with the rest of the onion. Fry the eggs in another pan and lay them on top, then serve from the hot pan with calamansi and rice."
    ],
    tip: "An air fryer works in place of the broiler: about 15 minutes at 400°F, turning halfway. Chop with a knife, since a food processor turns it to paste."
  },
  {
    id: "mango-float-graham",
    title: "Mango float graham",
    summary: "No-bake layers of graham crackers, sweet cream and ripe mango. Make it ahead, because it needs to chill.",
    minutes: 270,
    serves: 8,
    tags: ["Filipino", "Dessert"],
    color: "yolk",
    art: "mangoFloat",
    ingredients: [
      [4, "", "ripe mango|ripe mangoes", "Ataulfo or Manila if you can find them"],
      [2, "cup", "heavy cream", "or all-purpose cream, very cold"],
      [0.75, "cup", "sweetened condensed milk", "or to taste"],
      [1, "tsp", "vanilla extract"],
      [16, "", "graham cracker sheet|graham cracker sheets", "one or two crushed for the top"],
      [1, "pinch", "salt"]
    ],
    steps: [
      "Chill the mixing bowl along with the cream. Peel the mangoes and cut the flesh into thin slices. Keep the best slices for the top.",
      "Whip the cold cream to soft peaks. All-purpose cream only thickens a little, which is fine.",
      "Fold in the condensed milk, vanilla and salt. Taste, and add more condensed milk if your mangoes are tart.",
      "Line the bottom of a dish with graham crackers, breaking them to fit. Spread over a third of the cream, then a layer of mango.",
      "Repeat with crackers, cream and mango. Finish with a last layer of crackers and cream, and arrange the best mango slices on top.",
      "Scatter with crushed graham. Cover and chill for at least 4 hours, or overnight, until the crackers are soft like cake.",
      "Cut into squares and serve cold."
    ],
    tip: "The full 8 servings fit an 8-inch square dish. For an ice cream cake version, freeze it overnight and let it stand 10 minutes before slicing."
  },
  {
    id: "sansrival",
    title: "Sansrival",
    summary: "Crisp, chewy cashew meringue stacked with silky buttercream. A weekend project, best made ahead.",
    minutes: 240,
    serves: 10,
    tags: ["Filipino", "Dessert"],
    color: "jade",
    art: "sansrival",
    ingredients: [
      [6, "", "egg white|egg whites", "at room temperature; save the yolks"],
      [0.5, "tsp", "cream of tartar"],
      [1, "cup", "sugar", "for the meringue"],
      [1.5, "cup", "roasted unsalted cashews", "finely chopped, for the meringue"],
      [6, "", "egg yolk|egg yolks", "for the buttercream"],
      [0.75, "cup", "sugar", "for the buttercream"],
      [0.25, "cup", "water"],
      [1, "cup", "unsalted butter", "soft but still cool"],
      [1, "tsp", "vanilla extract"],
      [0.25, "tsp", "salt"],
      [0.75, "cup", "roasted cashews", "chopped, to finish"]
    ],
    steps: [
      "Heat the oven to 325°F. Draw three 8-inch circles on parchment, flip the sheets over onto baking trays, and grease them well.",
      "Beat the egg whites and cream of tartar until foamy. Add the meringue sugar a spoonful at a time, beating until stiff and glossy. Gently fold in the cashews for the meringue.",
      ["Spread the meringue evenly inside the circles. Bake until golden and dry on top, swapping the trays halfway.", 30],
      ["Loosen the layers from the parchment while still warm, then cool them flat on a rack. They crisp up as they cool.", 30],
      "For the buttercream, beat the yolks until thick and pale. Meanwhile, boil the buttercream sugar and water without stirring until a thermometer reads 240°F.",
      "With the mixer running, pour the hot syrup into the yolks in a thin stream, keeping it off the beaters. Beat until the bowl feels completely cool.",
      "Beat in the butter a piece at a time, then the vanilla and salt, until smooth and fluffy.",
      "Stack the meringue layers with buttercream between them. Cover the top and sides with the rest, and press on the finishing cashews.",
      ["Chill until firm. Slice with a sharp knife and serve cold.", 90]
    ],
    tip: "If the buttercream looks curdled, keep beating. If it is soupy, chill the bowl for 10 minutes and beat again. The syrup may not fully cook the yolks, so use pasteurized eggs if that matters to you."
  },
  {
    id: "spaghetti-bolognese",
    title: "Spaghetti bolognese",
    summary: "A slow meat sauce with a little milk and wine, rich enough to coat every strand.",
    minutes: 90,
    serves: 4,
    tags: ["Italian", "Pasta"],
    color: "chili",
    art: "bolognese",
    ingredients: [
      [2, "tbsp", "olive oil"],
      [1, "", "onion|onions", "finely chopped"],
      [1, "", "carrot|carrots", "finely chopped"],
      [1, "stalk", "celery", "finely chopped"],
      [3, "clove", "garlic", "minced"],
      [1, "lb", "ground beef", "or half beef, half pork"],
      [2, "tbsp", "tomato paste"],
      [0.5, "cup", "dry red or white wine", "or beef stock"],
      [14, "oz", "canned crushed tomatoes"],
      [1, "cup", "beef stock"],
      [0.5, "cup", "whole milk"],
      [1, "", "bay leaf|bay leaves"],
      [14, "oz", "spaghetti"],
      [null, "", "salt and black pepper"],
      [null, "", "grated parmesan, to serve"]
    ],
    steps: [
      ["Heat the oil in a heavy pot over medium. Cook the onion, carrot and celery with a pinch of salt until soft and sweet.", 8],
      ["Turn up the heat and add the beef. Break it up, then leave it alone in between stirs so it browns well.", 8],
      ["Stir in the garlic and tomato paste and cook until the paste darkens.", 2],
      ["Pour in the wine and scrape up the browned bits. Let it bubble until nearly gone.", 2],
      ["Add the tomatoes, stock, milk and bay leaf. Simmer on low, partly covered, stirring now and then, until thick.", 60],
      "Near the end, boil the spaghetti in salted water until just firm. Save a mugful of the water before you drain it.",
      "Remove the bay leaf and season the sauce. Toss it with the spaghetti and a splash of pasta water until coated. Serve with parmesan."
    ],
    tip: "The sauce freezes well for about 3 months, so a double batch is worth it."
  },
  {
    id: "carbonara",
    title: "Carbonara",
    summary: "Crisp pork, egg, sharp cheese and black pepper. No cream needed.",
    minutes: 25,
    serves: 2,
    tags: ["Italian", "Pasta"],
    color: "yolk",
    art: "carbonara",
    ingredients: [
      [7, "oz", "spaghetti"],
      [4, "oz", "guanciale or pancetta", "or thick bacon, in short strips"],
      [1, "", "egg|eggs"],
      [3, "", "egg yolk|egg yolks"],
      [1, "cup", "finely grated pecorino romano", "or parmesan, plus extra to serve"],
      [1, "tsp", "freshly cracked black pepper"],
      [null, "", "salt, for the pasta water"]
    ],
    steps: [
      "Put a pot of water on to boil and salt it lightly, since the pork and cheese are salty.",
      ["Start the guanciale in a cold, wide pan over medium heat. Cook until crisp and the fat has melted, then take the pan off the heat.", 8],
      "Beat the egg, yolks, cheese and pepper into a thick paste.",
      "Cook the spaghetti until just firm. Save a mugful of the water, then move the pasta into the pan with the pork and toss.",
      "Let the pan cool for 30 seconds. Loosen the egg paste with a spoonful of warm pasta water, then pour it over the pasta.",
      "Toss fast off the heat, adding pasta water a splash at a time, until the sauce is glossy. Serve right away with more cheese and pepper."
    ],
    tip: "If the sauce stays thin, warm the pan over very low heat while tossing. High heat scrambles the egg. The egg is only lightly cooked, so use pasteurized eggs if that matters to you."
  },
  {
    id: "aglio-e-olio",
    title: "Aglio e olio",
    summary: "Spaghetti with golden garlic, olive oil and chili. Dinner from the pantry.",
    minutes: 20,
    serves: 2,
    tags: ["Italian", "Pasta", "Meatless"],
    color: "sea",
    art: "aglioOlio",
    ingredients: [
      [7, "oz", "spaghetti"],
      [6, "clove", "garlic", "thinly sliced"],
      [0.33, "cup", "extra virgin olive oil"],
      [0.5, "tsp", "red chili flakes"],
      [3, "tbsp", "chopped parsley"],
      [1, "tsp", "lemon juice", "optional"],
      [null, "", "salt"],
      [null, "", "grated parmesan, optional"]
    ],
    steps: [
      "Boil the spaghetti in salted water until 2 minutes short of the packet time. Save a mugful of the water.",
      ["Meanwhile, warm the oil and garlic in a wide pan over medium-low. Cook gently until the garlic is pale gold.", 4],
      "Add the chili flakes, stir for a few seconds, and take the pan off the heat before the garlic browns.",
      ["Add the drained pasta and a good splash of its water. Toss over medium-high heat until the sauce turns creamy and clings.", 2],
      "Stir in the parsley and lemon juice. Taste for salt and serve right away."
    ],
    tip: "Brown garlic tastes bitter. If it goes too far, start the oil and garlic again. It only costs a few minutes."
  },
  {
    id: "oyakodon",
    title: "Oyakodon",
    summary: "Chicken and egg simmered in sweet soy dashi, slid over a bowl of hot rice.",
    minutes: 25,
    serves: 2,
    tags: ["Japanese", "Rice"],
    color: "lime",
    art: "oyakodon",
    ingredients: [
      [10, "oz", "boneless chicken thighs", "in bite-size pieces"],
      [1, "", "onion|onions", "small, thinly sliced"],
      [4, "", "egg|eggs"],
      [0.5, "cup", "dashi", "or light chicken stock"],
      [2, "tbsp", "soy sauce"],
      [2, "tbsp", "mirin"],
      [2, "tsp", "sugar"],
      [3, "cup", "hot cooked rice"],
      [1, "", "green onion|green onions", "sliced"]
    ],
    steps: [
      "Divide the hot rice between bowls. Beat the eggs lightly with chopsticks, leaving some streaks of white.",
      ["Bring the dashi, soy sauce, mirin and sugar to a simmer in a medium pan. Add the onion and cook until soft.", 3],
      ["Add the chicken in one layer. Simmer, turning once, until cooked through with no pink left.", 6],
      ["Pour in about two thirds of the egg in a circle. Cover and cook on medium-low until nearly set.", 1],
      ["Add the rest of the egg. Cover and cook until it is as set as you like.", 1],
      "Slide the chicken, egg and sauce over the rice. Top with green onion."
    ],
    tip: "It is traditionally served with the egg still soft. For fully set egg, leave the lid on for another minute or two."
  },
  {
    id: "gyudon",
    title: "Gyudon",
    summary: "Thin beef and onions in a gingery sweet soy broth, piled on rice.",
    minutes: 25,
    serves: 2,
    tags: ["Japanese", "Rice"],
    color: "plum",
    art: "gyudon",
    ingredients: [
      [12, "oz", "thinly sliced beef", "ribeye or chuck, hot pot cut"],
      [1, "", "onion|onions", "thinly sliced"],
      [0.75, "cup", "dashi", "or water"],
      [3, "tbsp", "soy sauce"],
      [2, "tbsp", "mirin"],
      [2, "tbsp", "sake", "or more dashi"],
      [1, "tbsp", "sugar"],
      [1, "tsp", "grated ginger"],
      [3, "cup", "hot cooked rice"],
      [1, "", "green onion|green onions", "sliced"],
      [null, "", "pickled red ginger, to serve"]
    ],
    steps: [
      "Cut the beef into bite-size lengths and separate the slices.",
      ["Simmer the dashi, soy sauce, mirin, sake, sugar and onion in a wide pan until the onion is soft.", 6],
      ["Add the ginger and beef, loosening the slices with chopsticks. Simmer until no pink is left, skimming off any foam.", 4],
      ["Let it bubble a little longer so the beef soaks up the sauce.", 2],
      "Spoon the beef and onions over the rice with some of the sauce. Top with green onion and pickled ginger."
    ],
    tip: "To slice your own beef, freeze it for about 45 minutes first. A firm piece is much easier to cut thin."
  },
  {
    id: "chicken-teriyaki",
    title: "Chicken teriyaki",
    summary: "Crisp-skinned chicken thighs in a shiny four-ingredient glaze.",
    minutes: 25,
    serves: 4,
    tags: ["Japanese"],
    color: "chili",
    art: "teriyaki",
    ingredients: [
      [1.5, "lb", "boneless chicken thighs", "skin on if you can find them"],
      [0.25, "tsp", "salt"],
      [1, "tbsp", "neutral oil"],
      [0.25, "cup", "soy sauce"],
      [0.25, "cup", "mirin"],
      [2, "tbsp", "sake", "or water"],
      [1.5, "tbsp", "sugar"],
      [1, "tsp", "toasted sesame seeds"],
      [null, "", "steamed rice and a green vegetable, to serve"]
    ],
    steps: [
      "Pat the chicken dry and season with the salt. Stir the soy sauce, mirin, sake and sugar together until the sugar dissolves.",
      ["Heat the oil in a large pan over medium. Lay the chicken in skin side down and cook without moving it until deep golden.", 7],
      ["Flip and cook until the thickest part reaches 165°F.", 5],
      "Move the chicken to a plate and pour off the fat from the pan.",
      ["Pour in the sauce and let it bubble until it looks syrupy.", 2],
      ["Return the chicken and turn it in the glaze until shiny.", 1],
      "Slice, spoon over the rest of the glaze, and sprinkle with sesame seeds. Serve with rice and vegetables."
    ],
    tip: "The glaze thickens as it cools. Take it off the heat while it still runs, and loosen it with a spoonful of water if it gets sticky."
  },
  {
    id: "tonkatsu",
    title: "Tonkatsu",
    summary: "Pork cutlets in shattering panko, with a pile of cabbage and tangy sauce.",
    minutes: 35,
    serves: 4,
    tags: ["Japanese"],
    color: "jade",
    art: "tonkatsu",
    ingredients: [
      [4, "", "boneless pork loin chop|boneless pork loin chops", "about ¾ inch thick"],
      [0.5, "cup", "all-purpose flour"],
      [2, "", "egg|eggs", "beaten, for the egg wash"],
      [2, "cup", "panko breadcrumbs"],
      [3, "cup", "neutral oil", "for frying"],
      [4, "cup", "green cabbage", "very finely shredded"],
      [0.5, "cup", "tonkatsu sauce"],
      [null, "", "salt and black pepper"],
      [null, "", "lemon wedges and steamed rice, to serve"]
    ],
    steps: [
      "Tenderize the pork on both sides with a meat hammer until it is an even thickness. Snip the fat along the edge so the chops stay flat.",
      "Season both sides with salt and pepper.",
      "Set up three shallow dishes: flour, egg wash and panko.",
      "Press the meat into the flour and shake off the extra. Dip it in the egg wash and let it drip. Then lay it in the panko and press gently so the crumbs stick.",
      "Heat the oil in a deep, heavy pan to 340°F. It should come no more than halfway up the sides. Meanwhile, soak the cabbage in ice water so it turns crisp.",
      ["Fry one or two chops at a time, turning halfway, until deep golden and 145°F in the middle.", 6],
      ["Drain the chops standing on a rack, so the bottoms stay crisp, and rest them before cutting.", 3],
      "Drain the cabbage well. Slice the pork into strips and serve with the cabbage, sauce, lemon and rice."
    ],
    tip: "No tonkatsu sauce? Mix 4 parts ketchup with 2 parts Worcestershire, 1 part soy sauce and 1 part sugar.",
    source: { title: "The Best Tonkatsu You’ll Ever Make (Restaurant-Quality)", by: "Chef Taka Sakaeda, Epicurious 101", url: "https://www.youtube.com/watch?v=AtgqMOi2Ze4" },
    pairs: ["sesame-cabbage"]
  },
  {
    id: "pork-adobo",
    title: "Pork adobo",
    summary: "Pork belly braised in soy, vinegar and lots of garlic until the sauce turns sticky.",
    minutes: 80,
    serves: 4,
    tags: ["Filipino"],
    color: "yolk",
    art: "porkAdobo",
    ingredients: [
      [2, "lb", "pork belly or shoulder", "in 1.5-inch cubes"],
      [1, "tbsp", "neutral oil"],
      [8, "clove", "garlic", "smashed"],
      [0.5, "cup", "soy sauce"],
      [0.33, "cup", "cane or white vinegar"],
      [1.5, "cup", "water"],
      [3, "", "bay leaf|bay leaves"],
      [1, "tsp", "whole black peppercorns"],
      [1, "tbsp", "brown sugar", "optional"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      ["Heat the oil in a wide, heavy pot over medium-high. Brown the pork on all sides, in batches if it is crowded.", 8],
      ["Lower the heat to medium. Add the garlic and stir until fragrant.", 1],
      "Add the soy sauce, water, bay leaves and peppercorns and bring to a boil. Pour in the vinegar without stirring.",
      ["Let it bubble uncovered so the sharp vinegar smell cooks off.", 3],
      ["Cover and simmer on low until the pork is fork-tender. Add a splash of water if it gets dry.", 50],
      ["Stir in the sugar. Simmer uncovered, turning the pork, until the sauce is dark and glossy.", 10],
      "Taste before adding any salt. Serve over rice with plenty of sauce."
    ],
    tip: "Adobo is even better the next day. Chill it, lift off the hard fat, and reheat gently."
  },
  {
    id: "chicken-adobo",
    title: "Chicken adobo",
    summary: "Bone-in chicken simmered in garlicky soy and vinegar. Quicker than pork, just as good on rice.",
    minutes: 60,
    serves: 4,
    tags: ["Filipino"],
    color: "sea",
    art: "chickenAdobo",
    ingredients: [
      [2.5, "lb", "bone-in chicken thighs and drumsticks"],
      [1, "tbsp", "neutral oil"],
      [8, "clove", "garlic", "smashed"],
      [1, "", "onion|onions", "sliced, optional"],
      [0.5, "cup", "soy sauce"],
      [0.33, "cup", "cane or white vinegar"],
      [0.75, "cup", "water"],
      [3, "", "bay leaf|bay leaves"],
      [1, "tsp", "whole black peppercorns"],
      [2, "tsp", "brown sugar", "optional"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      ["Pat the chicken dry. Heat the oil in a wide pot over medium-high and brown the chicken, skin side down first.", 8],
      ["Move the chicken to a plate and pour off most of the fat. Cook the onion and garlic until soft.", 3],
      "Return the chicken. Add the soy sauce, water, bay leaves and peppercorns and bring to a boil. Pour in the vinegar without stirring.",
      ["Let it bubble uncovered so the sharp vinegar smell cooks off.", 3],
      ["Cover and simmer on low, turning the chicken once, until tender and at least 165°F at the bone.", 30],
      ["Lift out the chicken. Stir in the sugar and boil the sauce until it coats a spoon.", 5],
      "Turn the chicken in the sauce and serve over rice."
    ],
    tip: "For crisp skin, put the cooked chicken under the broiler for a few minutes while the sauce reduces."
  },
  {
    id: "bola-bola",
    title: "Bola-bola",
    summary: "Juicy Filipino pork meatballs with carrot and green onion, fried until golden.",
    minutes: 40,
    serves: 4,
    tags: ["Filipino"],
    color: "lime",
    art: "bolaBola",
    ingredients: [
      [1, "lb", "ground pork", "not too lean"],
      [1, "", "carrot|carrots", "small, finely grated"],
      [1, "", "onion|onions", "small, very finely chopped"],
      [3, "clove", "garlic", "minced"],
      [2, "", "green onion|green onions", "thinly sliced"],
      [1, "", "egg|eggs", "beaten"],
      [0.5, "cup", "breadcrumbs"],
      [1, "tbsp", "soy sauce"],
      [0.5, "tsp", "salt"],
      [0.5, "tsp", "black pepper"],
      [0.25, "cup", "all-purpose flour", "or cornstarch, for rolling"],
      [2, "cup", "neutral oil", "for frying"],
      [null, "", "sweet chili sauce or banana ketchup, to serve"]
    ],
    steps: [
      "Squeeze the grated carrot dry. Mix it with the pork, onion, garlic, green onions, egg, breadcrumbs, soy sauce, salt and pepper until just combined.",
      "Fry a small spoonful until cooked through, taste it, and adjust the seasoning of the rest.",
      "With damp hands, roll into balls a little smaller than a golf ball.",
      ["Chill the meatballs so they hold their shape.", 10],
      "Roll the meatballs lightly in flour. Heat about an inch of oil in a deep pan to 340°F.",
      ["Fry in batches, turning often, until deep golden and 160°F in the middle.", 7],
      "Drain on a rack and serve hot with rice and sweet chili sauce."
    ],
    tip: "Freeze extra raw meatballs on a tray, then bag them. Thaw them in the fridge before frying."
  },
  {
    id: "bistek-tagalog",
    title: "Bistek Tagalog",
    summary: "Thin beef in soy and calamansi, buried under soft rings of onion.",
    minutes: 50,
    serves: 4,
    tags: ["Filipino"],
    color: "plum",
    art: "bistek",
    ingredients: [
      [1.5, "lb", "beef sirloin", "thinly sliced across the grain"],
      [0.33, "cup", "soy sauce"],
      [0.25, "cup", "calamansi juice", "or lemon juice"],
      [4, "clove", "garlic", "minced"],
      [0.5, "tsp", "black pepper"],
      [3, "tbsp", "neutral oil"],
      [2, "", "large onion|large onions", "sliced into rings"],
      [0.75, "cup", "water"],
      [1, "tsp", "sugar", "optional"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      ["Mix the beef with the soy sauce, calamansi juice, garlic and pepper. Leave it to marinate in the fridge.", 20],
      ["Heat a third of the oil in a wide pan over medium-high. Cook the onion rings until just soft but still holding their shape, then set them aside.", 3],
      "Lift the beef out of the marinade and let it drip. Keep the marinade.",
      ["Add the rest of the oil and turn the heat to high. Sear the beef in batches until browned, then move it to a plate.", 6],
      ["Pour the marinade and water into the pan and bring to a full boil, scraping up the browned bits.", 3],
      ["Return the beef and simmer gently until tender and the sauce has thickened a little.", 8],
      "Taste, and add the sugar if it is too sharp. Top with the onions and serve with rice."
    ],
    tip: "Using a tougher cut like chuck or round? Simmer it covered for 45 minutes or more, adding water as needed."
  },
  {
    id: "tinola",
    title: "Tinola",
    summary: "Gingery chicken soup with green papaya and leafy greens. The one for rainy days and colds.",
    minutes: 50,
    serves: 4,
    tags: ["Filipino", "Soup"],
    color: "jade",
    art: "tinola",
    ingredients: [
      [2.5, "lb", "bone-in chicken pieces"],
      [1, "tbsp", "neutral oil"],
      [1, "", "onion|onions", "sliced"],
      [4, "clove", "garlic", "minced"],
      [3, "tbsp", "fresh ginger", "in thin matchsticks"],
      [2, "tbsp", "fish sauce", "plus more to taste"],
      [6, "cup", "water"],
      [1, "", "green papaya|green papayas", "small, peeled, seeded and cut in wedges, or use 2 chayote"],
      [2, "cup", "malunggay (moringa) leaves", "or spinach"],
      [null, "", "black pepper"],
      [null, "", "steamed rice, to serve"]
    ],
    steps: [
      ["Heat the oil in a large pot over medium. Cook the ginger, onion and garlic until soft and fragrant.", 4],
      ["Add the chicken and fish sauce. Turn the pieces until they are no longer pink on the outside.", 5],
      "Pour in the water and bring to a boil. Skim off any foam.",
      ["Cover and simmer gently until the chicken is tender.", 25],
      ["Add the papaya and simmer until a fork goes in easily. The chicken should be at least 165°F at the bone.", 8],
      ["Turn off the heat, stir in the leaves and let them wilt.", 1],
      "Season with pepper and more fish sauce. Serve hot with rice."
    ],
    tip: "Do not hold back on the ginger, since it carries the whole soup. Boiling hard makes the broth cloudy, so keep it at a gentle simmer."
  },
  {
    id: "sauteed-mushrooms",
    title: "Sautéed mushrooms",
    summary: "Golden, garlicky and buttery. A quick appetizer to share while dinner cooks.",
    minutes: 15,
    serves: 4,
    tags: ["Appetizer", "Meatless"],
    color: "chili",
    art: "mushrooms",
    ingredients: [
      [1, "lb", "cremini or button mushrooms", "halved, or quartered if large"],
      [1, "tbsp", "olive oil"],
      [2, "tbsp", "butter"],
      [3, "clove", "garlic", "minced"],
      [2, "tsp", "soy sauce"],
      [1, "tsp", "lemon juice"],
      [1, "tbsp", "chopped parsley"],
      [null, "", "salt and black pepper"],
      [null, "", "toasted bread, to serve"]
    ],
    steps: [
      "Wipe the mushrooms clean with a damp towel and cut them to about the same size.",
      ["Heat the oil in your widest pan over medium-high. Add the mushrooms cut side down in one layer and leave them alone until deep golden.", 4],
      ["Stir and keep cooking until the pan is dry and the mushrooms are browned all over.", 4],
      ["Lower the heat to medium. Add the butter and garlic and stir until the garlic smells sweet.", 1],
      "Add the soy sauce and toss until it coats the mushrooms. Take the pan off the heat and stir in the lemon juice and parsley.",
      "Taste, then season with pepper and a little salt if needed. Serve hot with toasted bread."
    ],
    tip: "Give the mushrooms room. In a crowded pan they steam instead of browning, so cook a big batch in two rounds."
  },
  {
    id: "sesame-cabbage",
    title: "Shredded cabbage with sesame dressing",
    summary: "Cold, crisp cabbage with a nutty Japanese sesame dressing. Made to go with tonkatsu.",
    minutes: 15,
    serves: 4,
    tags: ["Japanese", "Side", "Meatless"],
    color: "sea",
    art: "sesameCabbage",
    ingredients: [
      [6, "cup", "green cabbage", "very finely shredded"],
      [3, "tbsp", "toasted white sesame seeds", "plus extra to finish"],
      [3, "tbsp", "Japanese mayonnaise", "such as Kewpie"],
      [1, "tbsp", "soy sauce"],
      [1, "tbsp", "rice vinegar"],
      [1, "tbsp", "sugar"],
      [1, "tsp", "toasted sesame oil"],
      [1, "tbsp", "water", "to thin, as needed"]
    ],
    steps: [
      "Shred the cabbage as thinly as you can, with a sharp knife, mandoline or wide vegetable peeler.",
      ["Soak the cabbage in ice water until crisp.", 10],
      "Meanwhile, grind the sesame seeds in a mortar or spice grinder until mostly fine and fragrant. Stop before they turn to paste.",
      "Whisk the ground sesame with the mayonnaise, soy sauce, vinegar, sugar and sesame oil. Thin with water until it pours easily.",
      "Drain the cabbage and spin or pat it very dry, so the dressing clings.",
      "Pile the cabbage high, spoon over the dressing and finish with whole sesame seeds."
    ],
    tip: "The dressing keeps for about 3 days in the fridge. Dress the cabbage just before eating so it stays crisp.",
    pairs: ["tonkatsu"]
  },
  {
    id: "garlic-green-beans",
    title: "Din Tai Fung-style garlic green beans",
    summary: "Blistered green beans with two kinds of garlic and savory bits of preserved mustard stem.",
    minutes: 45,
    serves: 2,
    tags: ["Chinese", "Side", "Meatless", "Want to try"],
    color: "yolk",
    art: "greenBeans",
    ingredients: [
      [12, "oz", "green beans", "trimmed, cut in 3-inch pieces and dried very well"],
      [1.5, "cup", "neutral oil", "for the garlic oil; you will have extra"],
      [8, "clove", "garlic", "finely minced, for the garlic oil"],
      [3, "cup", "neutral oil", "for frying"],
      [0.25, "tsp", "fresh garlic", "finely minced, for the stir-fry"],
      [1, "tsp", "zha cai", "preserved mustard stem, finely minced"],
      [1, "tbsp", "michiu (Taiwanese rice wine)", "or Shaoxing wine or dry sherry"],
      [1, "tsp", "mushroom bouillon powder", "such as Totole"],
      [0.25, "tsp", "table salt"]
    ],
    steps: [
      ["Make the garlic oil. Put the oil and minced garlic in a cold pot over medium-low heat. Cook gently, stirring now and then, until the garlic is pale gold.", 12],
      "Strain the oil right away, just before the garlic looks done, because it keeps cooking in the hot oil. Save the crispy garlic for rice or noodles.",
      "Heat the frying oil to 375°F in a deep pot or wok, filled no more than halfway. Check that the beans are completely dry, since water makes hot oil spit.",
      "Fry the beans in small batches for 45 to 60 seconds, until blistered and wrinkled. Drain them on a wire rack, not paper towels.",
      "Heat a clean wok over medium until it lightly smokes. Swirl in a tablespoon or two of the garlic oil.",
      "Add the fresh garlic and zha cai and stir for 10 to 15 seconds, until fragrant. Add the michiu and let it sizzle away.",
      "Add the beans, mushroom bouillon and salt. Turn the heat to high and toss for 20 to 30 seconds, until every bean is coated. Serve right away."
    ],
    tip: "Keep leftover garlic oil in the fridge and use it within 4 days, or freeze it. Never store it at room temperature, because garlic in oil can cause botulism.",
    source: { title: "Din Tai Fung Green Beans with Only 6 Ingredients", by: "Jason Farmer", url: "https://www.youtube.com/watch?v=PvOUNDgbACk", recipe: ["Printable recipe", "https://jasonfarmer.com/go/green-beans"] }
  }
];

if (typeof module !== "undefined") module.exports = RECIPES;
