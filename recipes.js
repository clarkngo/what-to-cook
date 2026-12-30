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
    summary: "Day-old rice, soft egg and whatever is in the fridge, done in one hot pan.",
    minutes: 20,
    serves: 2,
    tags: ["Rice"],
    color: "jade",
    art: "friedRice",
    ingredients: [
      [3, "cup", "cooked jasmine rice", "cold, ideally from yesterday"],
      [2, "", "egg|eggs", "beaten"],
      [0.5, "cup", "diced ham, char siu or lap cheong"],
      [0.5, "cup", "frozen peas and carrots"],
      [3, "", "green onion|green onions", "sliced, whites and greens apart"],
      [2, "clove", "garlic", "minced"],
      [2, "tbsp", "neutral oil"],
      [1.5, "tbsp", "light soy sauce"],
      [1, "tsp", "toasted sesame oil"],
      [0.25, "tsp", "white pepper"],
      [null, "", "salt"]
    ],
    steps: [
      "Break up the cold rice with damp hands until there are no clumps left. Have everything chopped and next to the stove, because the cooking goes fast.",
      "Heat a wok or your largest pan over high heat. Add half the oil, then the eggs. Scramble until just set but still soft, and scoop them out.",
      "Add the rest of the oil. Fry the green onion whites, garlic and ham until fragrant and lightly browned.",
      ["Add the peas and carrots and toss until hot through.", 1],
      ["Add the rice. Press it against the pan, leave it a few seconds, then toss. Repeat until the grains are steaming hot and starting to jump.", 4],
      "Pour the soy sauce around the edge of the pan so it sizzles, then toss until the rice is evenly colored.",
      "Return the egg. Add the sesame oil, white pepper and green onion tops. Toss, taste for salt, and serve."
    ],
    tip: "No day-old rice? Spread fresh rice on a tray and chill it uncovered for 30 minutes so it dries out."
  },
  {
    id: "egg-flower-soup",
    title: "Egg flower soup",
    summary: "Silky ribbons of egg in a gingery broth. The answer when you barely want to cook.",
    minutes: 15,
    serves: 2,
    tags: ["Soup"],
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
    tags: ["Pasta", "Meatless"],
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
    tags: ["Hot pot"],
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
  }
];

if (typeof module !== "undefined") module.exports = RECIPES;
