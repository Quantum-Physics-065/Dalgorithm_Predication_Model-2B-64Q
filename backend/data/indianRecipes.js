const indianRecipes = [
  // ==================== EGGS ====================
  {
    name: "Anda Bhurji (Indian Spiced Scrambled Eggs)",
    category: "Eggs",
    mealType: "Both",
    dietType: "Eggetarian",
    calories: 280,
    protein: 19,
    carbs: 6,
    fat: 20,
    fiber: 2,
    prepTime: 15,
    spiceLevel: "Medium",
    cravingTags: ["quick", "protein-rich", "homestyle", "spicy"],
    ingredients: [
      "3 large eggs",
      "1 medium onion, finely chopped",
      "1 tomato, finely chopped",
      "2 green chilies, chopped",
      "1/2 tsp turmeric, 1/2 tsp cumin seeds",
      "1 tbsp oil or butter",
      "Fresh coriander leaves"
    ],
    recipeSteps: [
      "Heat oil in a pan and splutter cumin seeds.",
      "Sauté onions and green chilies until translucent, then add tomatoes and cook until soft.",
      "Add turmeric, red chili powder, and salt.",
      "Whisk eggs and pour in; scramble on medium heat until fluffy and cooked.",
      "Garnish with fresh coriander and serve hot with phulka or toast."
    ]
  },
  {
    name: "Dhaba Style Egg Curry (Anda Masala)",
    category: "Eggs",
    mealType: "Both",
    dietType: "Eggetarian",
    calories: 360,
    protein: 21,
    carbs: 12,
    fat: 25,
    fiber: 3,
    prepTime: 30,
    spiceLevel: "Spicy",
    cravingTags: ["protein-rich", "spicy", "comfort", "homestyle"],
    ingredients: [
      "4 boiled eggs, slit lightly",
      "2 onions, finely chopped",
      "2 tomatoes, pureed",
      "1 tbsp ginger-garlic paste",
      "1 tsp garam masala, 1 tsp coriander powder",
      "2 tbsp mustard or vegetable oil"
    ],
    recipeSteps: [
      "Pan-fry boiled eggs with a pinch of turmeric and chili powder until golden.",
      "In the same pan, sauté onions until deep golden brown.",
      "Add ginger-garlic paste, tomato puree, and spices; cook until oil separates.",
      "Add 1 cup warm water, simmer 8 minutes, and drop in the boiled eggs.",
      "Finish with kasuri methi and coriander."
    ]
  },
  {
    name: "Palak Egg Curry",
    category: "Eggs",
    mealType: "Dinner",
    dietType: "Eggetarian",
    calories: 295,
    protein: 20,
    carbs: 9,
    fat: 19,
    fiber: 4,
    prepTime: 25,
    spiceLevel: "Medium",
    cravingTags: ["protein-rich", "healthy", "light", "iron-rich"],
    ingredients: [
      "3 boiled eggs",
      "200g fresh spinach (palak), blanched & pureed",
      "1 onion, 4 cloves garlic",
      "1/2 tsp cumin, 1/2 tsp garam masala",
      "1 tbsp ghee"
    ],
    recipeSteps: [
      "Blanch spinach for 2 minutes, cool, and blend into a smooth puree.",
      "Sauté garlic and onions in ghee until soft.",
      "Add spinach puree, salt, and garam masala; simmer for 5 minutes.",
      "Halve the boiled eggs and gently fold into the green gravy."
    ]
  },
  {
    name: "Masala Egg Omelette with Veggies",
    category: "Eggs",
    mealType: "Dinner",
    dietType: "Eggetarian",
    calories: 245,
    protein: 18,
    carbs: 5,
    fat: 17,
    fiber: 2,
    prepTime: 10,
    spiceLevel: "Medium",
    cravingTags: ["quick", "light", "protein-rich", "low-carb"],
    ingredients: [
      "3 eggs",
      "1/4 cup chopped bell peppers & spinach",
      "1 small onion, 1 green chili",
      "1/4 tsp black pepper, turmeric, salt",
      "1 tsp olive oil or ghee"
    ],
    recipeSteps: [
      "Beat eggs thoroughly with salt, pepper, turmeric, and chopped veggies.",
      "Heat oil in a non-stick skillet and pour the mixture.",
      "Cook on low-medium heat until set, fold, and serve hot."
    ]
  },

  // ==================== VEGETABLES (SABZI) ====================
  {
    name: "Bhindi Masala (Dry Okra Stir-Fry)",
    category: "Vegetables",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 185,
    protein: 4,
    carbs: 16,
    fat: 11,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Medium",
    cravingTags: ["homestyle", "light", "high-fiber", "comfort"],
    ingredients: [
      "300g fresh bhindi (okra), washed, dried & chopped",
      "1 onion, sliced",
      "1 tsp amchur (dry mango powder)",
      "1/2 tsp cumin, turmeric, coriander powder",
      "1.5 tbsp oil"
    ],
    recipeSteps: [
      "Ensure bhindi is completely dry before chopping to avoid stickiness.",
      "Sauté cumin and onions in oil, then add chopped bhindi.",
      "Cook uncovered on medium heat for 10-12 minutes, stirring gently.",
      "Add turmeric, coriander, salt, and amchur; cook 3 more minutes."
    ]
  },
  {
    name: "Aloo Gobi (Spiced Cauliflower & Potato)",
    category: "Vegetables",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 230,
    protein: 5,
    carbs: 31,
    fat: 9,
    fiber: 5,
    prepTime: 30,
    spiceLevel: "Medium",
    cravingTags: ["comfort", "homestyle", "classic"],
    ingredients: [
      "1 medium cauliflower, cut into florets",
      "2 potatoes, cubed",
      "1 tomato, 1 tsp ginger",
      "1/2 tsp cumin, turmeric, garam masala",
      "1.5 tbsp oil"
    ],
    recipeSteps: [
      "Heat oil, temper cumin seeds and grated ginger.",
      "Add potatoes and cauliflower florets with turmeric and salt.",
      "Cover and cook on low heat until tender, stirring occasionally.",
      "Add tomatoes and garam masala, roast uncovered for 5 minutes."
    ]
  },
  {
    name: "Baingan Bharta (Smoky Roasted Eggplant)",
    category: "Vegetables",
    mealType: "Both",
    dietType: "Veg",
    calories: 175,
    protein: 4,
    carbs: 18,
    fat: 10,
    fiber: 6,
    prepTime: 30,
    spiceLevel: "Medium",
    cravingTags: ["smoky", "homestyle", "high-fiber", "light"],
    ingredients: [
      "1 large bhartha baingan (eggplant)",
      "1 onion, 2 tomatoes, 3 garlic cloves",
      "1/4 cup green peas",
      "1 tbsp mustard oil",
      "Coriander & green chilies"
    ],
    recipeSteps: [
      "Roast the eggplant directly over flame until charred and soft; peel and mash.",
      "Sauté garlic, onions, and green chilies in mustard oil.",
      "Add tomatoes and peas; cook until soft, then mix in mashed eggplant.",
      "Simmer 5 minutes and garnish with coriander."
    ]
  },
  {
    name: "Methi Malai Matar (Fenugreek & Peas in Cream)",
    category: "Vegetables",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 340,
    protein: 8,
    carbs: 20,
    fat: 26,
    fiber: 5,
    prepTime: 30,
    spiceLevel: "Mild",
    cravingTags: ["creamy", "rich", "healthy-fat", "comfort"],
    ingredients: [
      "1 cup fresh methi (fenugreek) leaves, chopped",
      "1 cup green peas",
      "1/3 cup fresh cream or cashew paste",
      "1 onion, 1 tsp ginger-garlic paste",
      "1 tbsp ghee, whole spices"
    ],
    recipeSteps: [
      "Sauté chopped methi in a little ghee to remove bitterness.",
      "Blend sautéed onion and cashews/cream into a smooth base.",
      "Cook peas with methi and creamy gravy for 8 minutes on low heat.",
      "Finish with a pinch of sugar and garam masala."
    ]
  },
  {
    name: "Lauki Chana Dal (Bottle Gourd & Bengal Gram)",
    category: "Vegetables",
    mealType: "Both",
    dietType: "Veg",
    calories: 210,
    protein: 10,
    carbs: 28,
    fat: 6,
    fiber: 7,
    prepTime: 25,
    spiceLevel: "Mild",
    cravingTags: ["light", "homestyle", "high-fiber", "healthy"],
    ingredients: [
      "300g lauki (bottle gourd), peeled & cubed",
      "1/2 cup chana dal, soaked 30 mins",
      "1 tomato, 1/2 tsp cumin, turmeric",
      "1 tsp ghee"
    ],
    recipeSteps: [
      "Pressure cook soaked chana dal and lauki with turmeric and salt for 2 whistles.",
      "Prepare tadka of ghee, cumin, hing, and chopped tomato.",
      "Mix tadka into the cooked lauki dal and simmer 3 minutes."
    ]
  },

  // ==================== SOUP & RASAM ====================
  {
    name: "Tomato Dhaniya Shorba (Indian Spiced Tomato Soup)",
    category: "Soup",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 115,
    protein: 3,
    carbs: 15,
    fat: 4,
    fiber: 3,
    prepTime: 20,
    spiceLevel: "Mild",
    cravingTags: ["light", "warm", "comfort", "low-carb"],
    ingredients: [
      "4 ripe tomatoes, chopped",
      "1/2 cup fresh coriander stems & leaves",
      "1 tsp cumin, 4 peppercorns, 1 bay leaf",
      "1 tsp ghee, black salt"
    ],
    recipeSteps: [
      "Temper bay leaf, cumin, and peppercorns in ghee.",
      "Add tomatoes, coriander stems, and 2 cups water; simmer 12 minutes.",
      "Blend smooth, strain, season with black salt and serve hot."
    ]
  },
  {
    name: "Palak Lasooni Soup (Spinach & Garlic Indian Soup)",
    category: "Soup",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 130,
    protein: 6,
    carbs: 11,
    fat: 7,
    fiber: 4,
    prepTime: 20,
    spiceLevel: "Mild",
    cravingTags: ["light", "healthy", "low-carb", "warm"],
    ingredients: [
      "250g spinach leaves",
      "6 cloves garlic, chopped",
      "1 tbsp butter or olive oil",
      "1/2 tsp roasted cumin, black pepper",
      "2 tbsp milk or coconut milk"
    ],
    recipeSteps: [
      "Sauté garlic in butter until aromatic, add spinach and wilt.",
      "Add 1.5 cups water, simmer 5 minutes, and blend smooth.",
      "Stir in milk, pepper, and roasted cumin; serve warm."
    ]
  },
  {
    name: "Moong Dal & Ginger Soup",
    category: "Soup",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 165,
    protein: 11,
    carbs: 22,
    fat: 3,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Mild",
    cravingTags: ["protein-rich", "light", "warm", "comfort"],
    ingredients: [
      "1/2 cup yellow moong dal",
      "1 inch ginger, grated",
      "1/2 tsp turmeric, cumin, lemon juice",
      "1 tsp ghee"
    ],
    recipeSteps: [
      "Pressure cook moong dal with ginger, turmeric, and 3 cups water.",
      "Whisk until creamy, temper with cumin in ghee.",
      "Finish with lemon juice and fresh pepper."
    ]
  },
  {
    name: "South Indian Pepper Rasam",
    category: "Soup",
    mealType: "Both",
    dietType: "Veg",
    calories: 95,
    protein: 3,
    carbs: 14,
    fat: 3,
    fiber: 2,
    prepTime: 20,
    spiceLevel: "Spicy",
    cravingTags: ["warm", "light", "spicy", "digestive"],
    ingredients: [
      "2 tomatoes, small lemon-sized tamarind",
      "1 tsp black pepper, 1 tsp cumin (crushed)",
      "4 garlic cloves, curry leaves, mustard seeds",
      "1 tsp ghee"
    ],
    recipeSteps: [
      "Extract tamarind water and boil with crushed tomatoes, turmeric, and salt.",
      "Add crushed pepper-cumin-garlic mix and simmer until frothy.",
      "Temper mustard seeds, curry leaves, and hing in ghee; pour over rasam."
    ]
  },

  // ==================== DAL & LENTILS ====================
  {
    name: "Dal Tadka (Yellow Lentil Tempered)",
    category: "Dal & Lentils",
    mealType: "Both",
    dietType: "Veg",
    calories: 240,
    protein: 13,
    carbs: 32,
    fat: 7,
    fiber: 8,
    prepTime: 25,
    spiceLevel: "Medium",
    cravingTags: ["comfort", "homestyle", "protein-rich", "classic"],
    ingredients: [
      "1 cup toor & moong dal mix",
      "1 onion, 1 tomato, 4 garlic cloves",
      "1 tbsp ghee, cumin, dried red chili, hing",
      "Turmeric & coriander"
    ],
    recipeSteps: [
      "Pressure cook washed dal with turmeric and salt for 3 whistles.",
      "Heat ghee in a tadka pan; splutter cumin, garlic, dried red chili, and hing.",
      "Add onions and tomatoes if making double tadka, pour over dal."
    ]
  },
  {
    name: "Dal Makhani (Creamy Black Lentils)",
    category: "Dal & Lentils",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 385,
    protein: 14,
    carbs: 36,
    fat: 21,
    fiber: 9,
    prepTime: 45,
    spiceLevel: "Mild",
    cravingTags: ["creamy", "rich", "healthy-fat", "comfort"],
    ingredients: [
      "3/4 cup whole black urad dal, 2 tbsp rajma",
      "2 tbsp butter, 3 tbsp fresh cream",
      "1 cup tomato puree, ginger-garlic paste",
      "Kasuri methi & garam masala"
    ],
    recipeSteps: [
      "Soak urad dal and rajma overnight; pressure cook until very soft.",
      "Cook tomato puree with butter and ginger-garlic paste.",
      "Simmer cooked dal with gravy on low heat for 25 minutes.",
      "Swirl in fresh cream and crushed kasuri methi."
    ]
  },
  {
    name: "Punjabi Chana Masala (Chickpea Curry)",
    category: "Dal & Lentils",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 290,
    protein: 14,
    carbs: 42,
    fat: 8,
    fiber: 10,
    prepTime: 35,
    spiceLevel: "Spicy",
    cravingTags: ["protein-rich", "high-fiber", "spicy", "comfort"],
    ingredients: [
      "1 cup kabuli chana (chickpeas), soaked overnight",
      "2 onions, 2 tomatoes, 1 tbsp chana masala",
      "1 tsp amchur, ginger juliennes",
      "1.5 tbsp oil"
    ],
    recipeSteps: [
      "Boil soaked chickpeas with a tea bag (for color) and salt until tender.",
      "Sauté onions, ginger-garlic, and tomatoes with chana masala.",
      "Add boiled chickpeas and simmer 12 minutes; mash a few for thick gravy."
    ]
  },
  {
    name: "Sprouted Moong & Matki Usal",
    category: "Dal & Lentils",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 220,
    protein: 16,
    carbs: 30,
    fat: 4,
    fiber: 9,
    prepTime: 20,
    spiceLevel: "Medium",
    cravingTags: ["protein-rich", "high-fiber", "healthy", "light"],
    ingredients: [
      "2 cups mixed sprouted moong & matki",
      "1 onion, 1 tomato, curry leaves",
      "1 tsp goda masala or garam masala",
      "1 tsp oil, lemon juice"
    ],
    recipeSteps: [
      "Sauté mustard seeds, curry leaves, and onions in 1 tsp oil.",
      "Add tomatoes, turmeric, goda masala, and sprouts.",
      "Add 1/2 cup water, cover and steam 8 minutes; finish with lemon."
    ]
  },

  // ==================== PANEER & DAIRY ====================
  {
    name: "Palak Paneer (Spinach & Cottage Cheese)",
    category: "Paneer & Dairy",
    mealType: "Both",
    dietType: "Veg",
    calories: 320,
    protein: 18,
    carbs: 11,
    fat: 23,
    fiber: 4,
    prepTime: 30,
    spiceLevel: "Mild",
    cravingTags: ["protein-rich", "healthy-fat", "creamy", "classic"],
    ingredients: [
      "200g fresh paneer, cubed",
      "250g spinach leaves, blanched",
      "1 onion, 4 garlic cloves, 1 green chili",
      "1 tbsp ghee, 2 tbsp cream"
    ],
    recipeSteps: [
      "Blanch spinach and blend with green chili into smooth puree.",
      "Sauté garlic and onions in ghee; add puree and simmer 5 minutes.",
      "Add paneer cubes, garam masala, and a swirl of cream."
    ]
  },
  {
    name: "Paneer Bhurji (Spiced Scrambled Paneer)",
    category: "Paneer & Dairy",
    mealType: "Both",
    dietType: "Veg",
    calories: 350,
    protein: 21,
    carbs: 9,
    fat: 26,
    fiber: 2,
    prepTime: 15,
    spiceLevel: "Medium",
    cravingTags: ["quick", "protein-rich", "healthy-fat", "low-carb"],
    ingredients: [
      "200g fresh paneer, crumbled",
      "1 onion, 1 tomato, 1/2 capsicum",
      "1/2 tsp cumin, turmeric, pav bhaji or garam masala",
      "1 tbsp ghee or butter"
    ],
    recipeSteps: [
      "Heat ghee, splutter cumin, sauté onions and capsicum.",
      "Add tomatoes and spices, cook 3 minutes.",
      "Toss in crumbled paneer and cook 3 minutes on low heat."
    ]
  },
  {
    name: "Tandoori Paneer Tikka Bowl",
    category: "Paneer & Dairy",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 335,
    protein: 22,
    carbs: 10,
    fat: 23,
    fiber: 3,
    prepTime: 25,
    spiceLevel: "Medium",
    cravingTags: ["protein-rich", "smoky", "low-carb", "healthy-fat"],
    ingredients: [
      "200g paneer, cubed",
      "1/2 cup hung curd (thick yogurt)",
      "1 tsp tandoori masala, ginger-garlic paste, kasuri methi",
      "Bell peppers & onion cubes, 1 tbsp oil"
    ],
    recipeSteps: [
      "Marinate paneer and veggies in hung curd, tandoori masala, and lemon for 15 mins.",
      "Grill on a hot tawa or air-fryer until charred at edges.",
      "Serve with mint chutney."
    ]
  },

  // ==================== CHICKEN & MEAT ====================
  {
    name: "Homestyle Indian Chicken Curry",
    category: "Chicken & Meat",
    mealType: "Both",
    dietType: "Non-Veg",
    calories: 370,
    protein: 34,
    carbs: 10,
    fat: 21,
    fiber: 2,
    prepTime: 40,
    spiceLevel: "Spicy",
    cravingTags: ["protein-rich", "homestyle", "spicy", "comfort"],
    ingredients: [
      "300g skinless chicken, bone-in or boneless",
      "2 onions, 2 tomatoes, 1 tbsp ginger-garlic paste",
      "1 tsp chicken masala, turmeric, whole spices",
      "1.5 tbsp oil"
    ],
    recipeSteps: [
      "Sauté whole spices and onions until deep golden.",
      "Add ginger-garlic paste and tomatoes; cook until masala thickens.",
      "Add chicken pieces, sear 5 minutes, add 1 cup water and simmer 20 minutes."
    ]
  },
  {
    name: "Tandoori Chicken (High-Protein Grill)",
    category: "Chicken & Meat",
    mealType: "Dinner",
    dietType: "Non-Veg",
    calories: 310,
    protein: 38,
    carbs: 5,
    fat: 15,
    fiber: 1,
    prepTime: 35,
    spiceLevel: "Spicy",
    cravingTags: ["protein-rich", "low-carb", "smoky", "quick"],
    ingredients: [
      "300g chicken breast/thighs",
      "1/2 cup thick yogurt",
      "1 tbsp tandoori masala, Kashmiri chili, lemon juice",
      "1 tsp oil"
    ],
    recipeSteps: [
      "Score chicken and coat in spiced yogurt marinade for 30 minutes.",
      "Roast in oven, air-fryer, or cast-iron pan until juicy and charred.",
      "Serve with onion rings and mint chutney."
    ]
  },
  {
    name: "Keema Matar (Minced Chicken & Peas)",
    category: "Chicken & Meat",
    mealType: "Both",
    dietType: "Non-Veg",
    calories: 345,
    protein: 32,
    carbs: 11,
    fat: 19,
    fiber: 3,
    prepTime: 30,
    spiceLevel: "Medium",
    cravingTags: ["protein-rich", "comfort", "homestyle"],
    ingredients: [
      "250g minced chicken (keema)",
      "1/2 cup green peas",
      "1 onion, 1 tomato, ginger-garlic paste",
      "Garam masala, coriander, 1 tbsp oil"
    ],
    recipeSteps: [
      "Sauté onions and ginger-garlic paste in oil.",
      "Add minced chicken and cook on high heat until browned.",
      "Add tomatoes, peas, and spices; cover and simmer 12 minutes."
    ]
  },

  // ==================== RICE & ROTI ====================
  {
    name: "Moong Dal Khichdi with Ghee",
    category: "Rice & Roti",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 310,
    protein: 11,
    carbs: 48,
    fat: 8,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Mild",
    cravingTags: ["comfort", "light", "homestyle", "warm"],
    ingredients: [
      "1/2 cup rice, 1/2 cup yellow moong dal",
      "1/2 tsp cumin, turmeric, hing",
      "1 tbsp pure desi ghee",
      "Mixed veggies (optional)"
    ],
    recipeSteps: [
      "Wash rice and dal together; pressure cook with turmeric and 3.5 cups water.",
      "Temper cumin and hing in desi ghee and pour on top.",
      "Serve warm with curd or pickle."
    ]
  },
  {
    name: "Jeera Rice & Ghee Phulka Combo",
    category: "Rice & Roti",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 330,
    protein: 8,
    carbs: 58,
    fat: 7,
    fiber: 4,
    prepTime: 20,
    spiceLevel: "Mild",
    cravingTags: ["classic", "homestyle", "comfort"],
    ingredients: [
      "1 cup basmati rice (cooked) or 2 whole wheat phulkas",
      "1 tsp cumin seeds, 1 tsp ghee",
      "Fresh coriander"
    ],
    recipeSteps: [
      "Temper cumin in ghee and toss cooked basmati rice gently.",
      "Pair with 2 soft whole wheat phulkas brushed with ghee."
    ]
  },
  {
    name: "Methi Thepla (Spiced Fenugreek Flatbread)",
    category: "Rice & Roti",
    mealType: "Both",
    dietType: "Veg",
    calories: 255,
    protein: 7,
    carbs: 36,
    fat: 9,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Medium",
    cravingTags: ["homestyle", "quick", "high-fiber"],
    ingredients: [
      "1 cup whole wheat flour",
      "1/2 cup fresh chopped methi",
      "2 tbsp curd, turmeric, sesame seeds, chili",
      "1 tbsp oil"
    ],
    recipeSteps: [
      "Knead wheat flour with methi, curd, spices, and water into soft dough.",
      "Roll thin discs and roast on hot tawa with light oil until golden spots appear."
    ]
  },

  // ==================== SALADS & RAITA ====================
  {
    name: "High-Protein Sprouted Moong & Paneer Salad",
    category: "Salads & Raita",
    mealType: "Both",
    dietType: "Veg",
    calories: 235,
    protein: 19,
    carbs: 21,
    fat: 8,
    fiber: 7,
    prepTime: 10,
    spiceLevel: "Mild",
    cravingTags: ["quick", "protein-rich", "light", "high-fiber"],
    ingredients: [
      "1 cup steamed moong sprouts",
      "80g lightly grilled paneer cubes",
      "Cucumber, tomato, onion, pomegranate",
      "Chaat masala, roasted cumin, lemon juice"
    ],
    recipeSteps: [
      "Toss steamed sprouts, veggies, and paneer cubes in a bowl.",
      "Season with chaat masala, roasted cumin, black salt, and fresh lemon juice."
    ]
  },
  {
    name: "Cucumber Mint Raita & Roasted Flax",
    category: "Salads & Raita",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 145,
    protein: 8,
    carbs: 9,
    fat: 9,
    fiber: 3,
    prepTime: 10,
    spiceLevel: "Mild",
    cravingTags: ["light", "healthy-fat", "cooling", "quick"],
    ingredients: [
      "1 cup fresh thick curd (yogurt)",
      "1/2 cup grated cucumber",
      "1 tbsp roasted flaxseed/walnut powder",
      "Mint, roasted cumin, black salt"
    ],
    recipeSteps: [
      "Whisk curd until smooth; fold in grated cucumber and mint.",
      "Top with roasted flaxseed powder, cumin, and black salt."
    ]
  }
];

module.exports = indianRecipes;
