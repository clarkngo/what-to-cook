/*
  Lessons for the "Learn to cook" page. To add one, copy a block and change it.
  README.md explains every field. Amounts work the same way as in recipes.js.
*/
const LESSONS = [
  {
    id: "velveting",
    title: "Velvet meat for stir-fries",
    summary: "How restaurants keep sliced beef soft and juicy over very high heat.",
    minutes: 60,
    color: "chili",
    art: "velveting",
    needTitle: "For 6 oz of beef",
    need: [
      [6, "oz", "flank steak"],
      [0.25, "tsp", "baking soda"],
      [1, "tbsp", "water"],
      [null, "", "soy sauce, oyster sauce, Shaoxing wine and white pepper", "amounts depend on the dish"],
      [null, "", "cornstarch", "goes in with the marinade"],
      [1, "tbsp", "neutral oil", "for the wok"]
    ],
    steps: [
      "Trim off the silver skin and extra fat. Silver skin never turns tender.",
      "Find the grain, which is the direction the fibers run. Cut the steak along the grain into strips 2½ to 3 inches wide.",
      "Freeze the strips for about 15 minutes, until firm but not frozen. Firm meat does not squish, so the slices come out even.",
      "Turn the knife across the grain and cut slices ¼ inch thick.",
      "Dissolve the baking soda in the water, then toss the beef in it. Separate any slices that stick together. Wait 5 minutes.",
      "Mix in the marinade and cornstarch. Leave it for 20 minutes at room temperature, or up to a couple of hours in the fridge. Prep the vegetables and sauce now.",
      "Heat the wok until it just starts to smoke. Add the oil and beef and stir constantly until the slices separate and are no longer pink. You are not trying to brown it.",
      "Scoop out the beef and wipe the wok. Stir-fry everything else, then return the beef at the end with the sauce."
    ],
    why: [
      ["Cutting across the grain", "Short fibers are easier to bite through. This helps even before you add anything."],
      ["Baking soda", "It is a base, and bases stop meat proteins from tightening so much as they cook. Egg white is the traditional choice and also works, but baking soda is simpler and more consistent."],
      ["Water first, marinade second", "Most cooking liquids are acidic. Mixed straight into the marinade, the baking soda would be neutralized before it could work."],
      ["Cornstarch", "It sets into a slippery coating that holds the marinade against the meat."],
      ["Cooking the beef first", "Raw meat releases water, which cools the wok and stops browning. Getting that water out early keeps the wok hot for the stir-fry."]
    ],
    choicesTitle: "Three ways to pre-cook the meat",
    choices: [
      ["A little oil in the wok", "Best at home. Full flavor, and only the wok to wipe."],
      ["Plenty of oil at 250 to 300°F", "The restaurant way. Works well, but leaves you with used oil."],
      ["Boiling water", "Easy, with no oil to deal with. Some of the marinade washes off, so it tastes milder."]
    ],
    tip: "Chicken breast, pork tenderloin and beef tenderloin are already tender, so you can skip the baking soda.",
    source: { title: "The Simple Technique for Tender, Juicy Meat Every Time", by: "Lan Lam, America’s Test Kitchen", url: "https://www.youtube.com/watch?v=RCqjne1B5Vc", recipe: ["Their beef ho fun recipe", "https://cooks.io/4D4ztIF"] }
  },
  {
    id: "garlic",
    title: "Get more out of garlic",
    summary: "Sweet, toasty or sharp: the same clove changes with how you cut and heat it. Practice on garlic noodles.",
    minutes: 40,
    color: "yolk",
    art: "garlicNoodles",
    needTitle: "For garlic noodles",
    need: [
      [1, "lb", "fresh lo mein noodles", "or 8 oz dried lo mein or spaghetti"],
      [5, "tsp", "minced garlic", "about 5 cloves"],
      [2, "tsp", "garlic powder", "not granulated, which clumps here"],
      [1, "tbsp", "water"],
      [1, "stick", "butter", "½ cup, cut in 4 pieces"],
      [0.5, "tsp", "salt"],
      [1, "tbsp", "Maggi seasoning", "or soy aminos"],
      [1, "pinch", "sugar"],
      [2, "", "scallion|scallions", "sliced"],
      [2, "tbsp", "parmesan", "grated on the large holes, then crumbled"],
      [null, "", "coarse black pepper"]
    ],
    steps: [
      "Melt the butter in the microwave and let it stand 3 to 5 minutes. The clear fat rises and the milky part sinks.",
      "Stir half the water into the garlic powder to make a paste, then stir in the rest. Set it aside to wake up.",
      "Put 3 tablespoons of the clear butterfat in a wide pan with the salt and all but a teaspoon of the garlic. Cook slowly over medium-low.",
      "When it foams and the garlic just starts to turn golden, stir in the last teaspoon of raw garlic and turn off the heat.",
      "Cook the noodles in barely simmering water, not a rolling boil, until just past al dente. Broken open, a noodle should show only a pinpoint of white.",
      "Drain the noodles and toss them in the garlic butter with the Maggi until it is absorbed.",
      "Add the rest of the butter, including the milky part, with the garlic powder paste, sugar and scallions. Toss until no clumps are left.",
      "Finish with black pepper and the crumbled parmesan."
    ],
    why: [
      ["Cutting", "Garlic’s smell and bite form when its cells break. Big pieces taste mild. A fine mince, a press or a smash with the knife tastes much stronger."],
      ["Resting", "Chopped garlic keeps changing as it sits, and mellows a little with time."],
      ["Slow heat", "Low heat makes garlic sweet and toasty. High heat gets you to brown faster, but it tastes different and can turn bitter."],
      ["Raw at the end", "A little raw garlic brings back the sharp kick that cooking takes away."],
      ["Garlic powder in water", "Drying leaves the flavor-making enzymes asleep. A spoonful of water wakes them up, so the powder tastes deeper."],
      ["Clear butterfat", "The milky part of butter browns before the garlic is ready. Cook in the clear fat, then add the milky part later for flavor."]
    ],
    choicesTitle: "Buying and prepping",
    choices: [
      ["At the store", "Pick firm heads with no mold. Whole garlic should not smell much. If it does, it is already damaged."],
      ["Peeling a lot", "Shake the cloves hard in a closed jar until the skins come loose."],
      ["Garlic hands", "Rub them on stainless steel under running water, such as a steel garlic press."]
    ],
    tip: "One clove is roughly one teaspoon minced.",
    practice: ["aglio-e-olio", "chicken-adobo"],
    source: { title: "How to Make Authentic Garlic Noodles, Straight from San Francisco", by: "Lan Lam and Nik Sharma, America’s Test Kitchen", url: "https://www.youtube.com/watch?v=GNzROLf736s", recipe: ["Their garlic noodles recipe", "https://cooks.io/3Us8xRc"] }
  }
];

if (typeof module !== "undefined") module.exports = LESSONS;
