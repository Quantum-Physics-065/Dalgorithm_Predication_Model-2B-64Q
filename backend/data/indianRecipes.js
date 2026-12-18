const { getRecipeImage } = require('./recipeImages');

const rawRecipes = [
  // ==================== EGGS (INDIAN) ====================
  {
    name: "Anda Bhurji (Indian Spiced Scrambled Eggs)",
    category: "Eggs",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Eggs, onions & tomatoes available year-round",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Pantry spices & eggs available all year",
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
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Fresh leafy palak (spinach) peaks in local winter markets",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Quick everyday kitchen staples",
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
      "1/4 cup chopped bell peppers & onion",
      "1 green chili, coriander",
      "1/4 tsp black pepper, turmeric, salt",
      "1 tsp olive oil or ghee"
    ],
    recipeSteps: [
      "Beat eggs thoroughly with salt, pepper, turmeric, and chopped veggies.",
      "Heat oil in a non-stick skillet and pour the mixture.",
      "Cook on low-medium heat until set, fold, and serve hot."
    ]
  },

  // ==================== VEGETABLES (INDIAN SABZI) ====================
  {
    name: "Bhindi Masala (Dry Okra Stir-Fry)",
    category: "Vegetables",
    cuisine: "Indian",
    seasons: ["Summer", "Monsoon"],
    localMarketNote: "Fresh tender bhindi (okra) is best in Summer & Monsoon",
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
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Sweet, crisp winter cauliflower (phool gobi) in local markets",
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
    name: "Gajar Matar Sabzi (Winter Carrots & Green Peas)",
    category: "Vegetables",
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Red winter carrots & fresh green matar peak in Winter",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 195,
    protein: 6,
    carbs: 26,
    fat: 7,
    fiber: 6,
    prepTime: 20,
    spiceLevel: "Mild",
    cravingTags: ["homestyle", "high-fiber", "light", "quick"],
    ingredients: [
      "300g red winter carrots, cubed",
      "1 cup fresh green peas (matar)",
      "1/2 tsp cumin, turmeric, coriander powder",
      "1 tbsp ghee, fresh coriander"
    ],
    recipeSteps: [
      "Temper cumin seeds in ghee, add carrots and peas.",
      "Add turmeric, coriander, and salt; cover and steam on low heat 12 minutes.",
      "Garnish with fresh coriander and a squeeze of lemon."
    ]
  },
  {
    name: "Sarson ka Saag with Makki Roti",
    category: "Vegetables",
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Classic Winter harvest mustard greens & bathua",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 360,
    protein: 10,
    carbs: 44,
    fat: 16,
    fiber: 8,
    prepTime: 40,
    spiceLevel: "Medium",
    cravingTags: ["comfort", "homestyle", "high-fiber", "warm"],
    ingredients: [
      "300g mustard greens (sarson), 150g spinach",
      "2 tbsp makki atta (cornmeal) for thickening + 2 makki rotis",
      "Ginger, garlic, green chilies, 1 tbsp white butter or ghee"
    ],
    recipeSteps: [
      "Boil mustard greens and spinach with ginger, garlic, and chilies; blend coarsely.",
      "Stir in makki atta and simmer 15 minutes until velvety.",
      "Serve with hot makki roti and a dollop of ghee."
    ]
  },
  {
    name: "Baingan Bharta (Smoky Roasted Eggplant)",
    category: "Vegetables",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Large bhartha eggplants are sweetest in Winter",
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
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Fresh methi leaves & sweet peas are winter market staples",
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
    cuisine: "Indian",
    seasons: ["Summer", "Monsoon"],
    localMarketNote: "Cooling bottle gourd (lauki) thrives in Summer & Monsoon",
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
    name: "Sweet Corn & Vegetable Soup (Indo-Chinese)",
    category: "Soup",
    cuisine: "Indian",
    seasons: ["Monsoon", "Summer"],
    localMarketNote: "Fresh sweet corn (bhutta) is seasonal in Monsoon & Summer — not fresh in Winter",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 145,
    protein: 4,
    carbs: 24,
    fat: 4,
    fiber: 3,
    prepTime: 20,
    spiceLevel: "Mild",
    cravingTags: ["light", "warm", "comfort"],
    ingredients: [
      "1 cup fresh sweet corn kernels",
      "1/2 cup finely diced carrots & beans",
      "1 tsp crushed black pepper, 1 tsp soy sauce",
      "1 tsp cornstarch slurry, spring onions"
    ],
    recipeSteps: [
      "Simmer half the corn blended with water and the remaining whole kernels with veggies.",
      "Season with salt, white/black pepper, and soy sauce.",
      "Thicken lightly with cornstarch slurry and garnish with spring onions."
    ]
  },
  {
    name: "Tomato Dhaniya Shorba (Indian Spiced Tomato Soup)",
    category: "Soup",
    cuisine: "Indian",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Ripe winter tomatoes & fresh coriander are abundant",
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
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Peak winter spinach & green garlic",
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
    cuisine: "Indian",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Year-round pantry dal with warming ginger for winter",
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
    cuisine: "Indian",
    seasons: ["All-Season", "Monsoon", "Winter"],
    localMarketNote: "Immunity-boosting pepper & tamarind available all year",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Everyday Indian pantry staple",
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
      "Pour sizzling tadka over dal and garnish with coriander."
    ]
  },
  {
    name: "Dal Makhani (Creamy Black Lentils)",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Rich slow-simmered lentils great for cool evenings",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Dried chickpeas available year-round",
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
      "Boil soaked chickpeas until tender.",
      "Sauté onions, ginger-garlic, and tomatoes with chana masala.",
      "Add boiled chickpeas and simmer 12 minutes; mash a few for thick gravy."
    ]
  },
  {
    name: "Sprouted Moong & Matki Usal",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Fresh sprouts available in all seasons",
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
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Fresh winter palak makes this naturally sweet & vibrant",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Fresh paneer available daily at local dairies",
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
      "1/2 tsp cumin, turmeric, garam masala",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Year-round dairy & bell peppers",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Available year-round",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Available year-round",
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
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Best in Winter with fresh green matar",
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
  {
    name: "Goan Masala Fish Curry",
    category: "Chicken & Meat",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Fresh catch & coconut available in local markets",
    mealType: "Lunch",
    dietType: "Non-Veg",
    calories: 330,
    protein: 31,
    carbs: 8,
    fat: 19,
    fiber: 2,
    prepTime: 30,
    spiceLevel: "Spicy",
    cravingTags: ["protein-rich", "spicy", "healthy-fat"],
    ingredients: [
      "250g firm fish fillets (rohu, surmai, or pomfret)",
      "1/2 cup grated coconut, 4 Kashmiri chilies, tamarind",
      "Turmeric, garlic, coriander seeds, 1 tbsp coconut oil"
    ],
    recipeSteps: [
      "Grind coconut, chilies, tamarind, garlic, and spices into a smooth paste.",
      "Simmer paste with 1 cup water and salt.",
      "Gently slide in fish pieces and poach 7 minutes."
    ]
  },

  // ==================== RICE & ROTI ====================
  {
    name: "Moong Dal Khichdi with Ghee",
    category: "Rice & Roti",
    cuisine: "Indian",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Warm comfort staple for all seasons",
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
      "1 tbsp pure desi ghee"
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Everyday Indian grain staples",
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
    cuisine: "Indian",
    seasons: ["Winter"],
    localMarketNote: "Fresh green methi leaves peak in Winter",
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
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Fresh sprouts & paneer available year-round",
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
    cuisine: "Indian",
    seasons: ["Summer"],
    localMarketNote: "Cooling cucumber & mint are ideal for Summer",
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
  },

  // ==================== ITALIAN ====================
  {
    name: "High-Protein Basil Pesto Chicken Pasta",
    category: "Italian",
    cuisine: "Italian",
    seasons: ["All-Season"],
    localMarketNote: "Whole-wheat penne, basil, chicken & olive oil available all year",
    mealType: "Both",
    dietType: "Non-Veg",
    calories: 430,
    protein: 34,
    carbs: 38,
    fat: 16,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Mild",
    cravingTags: ["protein-rich", "creamy", "quick"],
    ingredients: [
      "80g whole-wheat penne pasta",
      "180g grilled chicken breast strips",
      "2 tbsp fresh basil pesto, 1 tbsp parmesan",
      "Cherry tomatoes, garlic"
    ],
    recipeSteps: [
      "Boil whole-wheat penne al dente and reserve 1/4 cup pasta water.",
      "Sear garlic-seasoned chicken strips in a skillet.",
      "Toss pasta, chicken, cherry tomatoes, and basil pesto with a splash of pasta water."
    ]
  },
  {
    name: "Spinach & Ricotta Whole-Wheat Pasta",
    category: "Italian",
    cuisine: "Italian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Fresh winter spinach pairs well with creamy ricotta/paneer",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 380,
    protein: 18,
    carbs: 42,
    fat: 15,
    fiber: 6,
    prepTime: 25,
    spiceLevel: "Mild",
    cravingTags: ["creamy", "comfort", "healthy-fat"],
    ingredients: [
      "80g whole-wheat fusilli",
      "150g fresh spinach, 1/3 cup ricotta or crumbled paneer",
      "3 cloves garlic, 1 tbsp olive oil, black pepper, nutmeg"
    ],
    recipeSteps: [
      "Sauté garlic and spinach in olive oil until wilted.",
      "Toss with boiled pasta, ricotta, pasta water, and freshly cracked black pepper."
    ]
  },
  {
    name: "Italian Minestrone Seasonal Veg Soup",
    category: "Italian",
    cuisine: "Italian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Loaded with winter carrots, beans, tomatoes & kidney beans",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 195,
    protein: 9,
    carbs: 28,
    fat: 5,
    fiber: 7,
    prepTime: 30,
    spiceLevel: "Mild",
    cravingTags: ["warm", "light", "high-fiber", "comfort"],
    ingredients: [
      "1/2 cup boiled kidney beans (rajma)",
      "Diced carrots, zucchini/cabbage, celery, tomatoes",
      "2 tbsp small pasta, Italian herbs, 1 tsp olive oil"
    ],
    recipeSteps: [
      "Sauté garlic, carrots, and celery in olive oil.",
      "Add crushed tomatoes, vegetable broth, herbs, and kidney beans; simmer 15 minutes.",
      "Add pasta for the final 8 minutes and serve warm."
    ]
  },
  {
    name: "Arrabbiata Chickpea & Garlic Penne",
    category: "Italian",
    cuisine: "Italian",
    seasons: ["All-Season"],
    localMarketNote: "Pantry pasta, chickpeas & tomatoes",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 365,
    protein: 15,
    carbs: 54,
    fat: 9,
    fiber: 9,
    prepTime: 25,
    spiceLevel: "Spicy",
    cravingTags: ["spicy", "high-fiber", "comfort"],
    ingredients: [
      "80g penne pasta, 1/2 cup boiled chickpeas",
      "1 cup crushed tomatoes, 4 cloves garlic, chili flakes",
      "1 tbsp olive oil, fresh basil"
    ],
    recipeSteps: [
      "Simmer garlic and chili flakes in olive oil, add crushed tomatoes for spicy arrabbiata sauce.",
      "Fold in boiled chickpeas and al dente penne; garnish with basil."
    ]
  },

  // ==================== WORLDWIDE ====================
  {
    name: "Mediterranean Grilled Chicken & Quinoa Bowl",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season"],
    localMarketNote: "Quinoa, chicken, cucumber & olive oil available year-round",
    mealType: "Lunch",
    dietType: "Non-Veg",
    calories: 410,
    protein: 36,
    carbs: 34,
    fat: 14,
    fiber: 6,
    prepTime: 25,
    spiceLevel: "Mild",
    cravingTags: ["protein-rich", "healthy", "light"],
    ingredients: [
      "180g herb-grilled chicken breast",
      "1/2 cup cooked quinoa",
      "Cucumber, cherry tomatoes, olives, 1 tbsp olive oil & lemon"
    ],
    recipeSteps: [
      "Grill oregano-lemon marinated chicken breast and slice.",
      "Assemble bowl with fluffy quinoa, diced veggies, olives, and lemon-olive oil dressing."
    ]
  },
  {
    name: "Mexican High-Protein Bean & Egg Burrito Bowl",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season"],
    localMarketNote: "Rajma/black beans, eggs & salsa ingredients available all year",
    mealType: "Both",
    dietType: "Eggetarian",
    calories: 375,
    protein: 23,
    carbs: 36,
    fat: 15,
    fiber: 9,
    prepTime: 20,
    spiceLevel: "Medium",
    cravingTags: ["protein-rich", "high-fiber", "quick", "spicy"],
    ingredients: [
      "2 boiled or fried eggs",
      "1/2 cup spiced black beans or rajma",
      "1/2 cup brown rice or cauliflower rice, tomato-onion salsa, 1/4 avocado or curd"
    ],
    recipeSteps: [
      "Warm beans with cumin and chili powder.",
      "Layer rice, spiced beans, fresh tomato salsa, and top with eggs."
    ]
  },
  {
    name: "Thai Green Curry with Seasonal Veggies",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Use winter broccoli/peas or summer zucchini/beans",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 340,
    protein: 11,
    carbs: 22,
    fat: 24,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Spicy",
    cravingTags: ["creamy", "healthy-fat", "spicy", "warm"],
    ingredients: [
      "1 cup coconut milk",
      "2 tbsp Thai green curry paste",
      "100g tofu or paneer, broccoli, carrots, bell peppers"
    ],
    recipeSteps: [
      "Sauté Thai green curry paste in 1 tsp oil until fragrant.",
      "Pour in coconut milk, simmer veggies and tofu/paneer for 10 minutes."
    ]
  },
  {
    name: "Japanese Teriyaki Tofu & Sesame Bowl",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season"],
    localMarketNote: "Tofu, soy sauce & sesame available year-round",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 330,
    protein: 20,
    carbs: 36,
    fat: 11,
    fiber: 4,
    prepTime: 20,
    spiceLevel: "Mild",
    estimatedPrice: 150,
    cravingTags: ["protein-rich", "quick", "light"],
    ingredients: [
      "180g firm tofu, cubed",
      "2 tbsp soy sauce, 1 tsp honey, grated ginger & garlic",
      "1/2 cup steamed rice, sesame seeds, steamed broccoli"
    ],
    recipeSteps: [
      "Pan-sear tofu cubes until golden crisp.",
      "Glaze with soy-ginger-honey teriyaki sauce and serve over rice with broccoli."
    ]
  },

  // ==================== MORE INDIAN & WORLDWIDE ====================
  {
    name: "Shahi Veg Pulao & Boondi Raita",
    category: "Rice & Roti",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Winter carrots, green peas & aromatic basmati rice",
    mealType: "Both",
    dietType: "Veg",
    calories: 345,
    protein: 10,
    carbs: 52,
    fat: 11,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Mild",
    estimatedPrice: 95,
    cravingTags: ["comfort", "homestyle", "warm"],
    ingredients: [
      "1 cup basmati rice, 1/2 cup green peas & carrots",
      "Whole spices (bay leaf, cloves, cardamom), 1 tbsp ghee",
      "1/2 cup boondi raita"
    ],
    recipeSteps: [
      "Temper whole spices in ghee, sauté peas and carrots.",
      "Add soaked basmati rice and 2 cups water; cook fluffy and serve with boondi raita."
    ]
  },
  {
    name: "Homestyle Chicken Biryani",
    category: "Chicken & Meat",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Basmati rice, chicken, mint & whole spices",
    mealType: "Both",
    dietType: "Non-Veg",
    calories: 460,
    protein: 32,
    carbs: 48,
    fat: 15,
    fiber: 3,
    prepTime: 45,
    spiceLevel: "Spicy",
    estimatedPrice: 185,
    cravingTags: ["protein-rich", "spicy", "comfort"],
    ingredients: [
      "250g chicken, 1 cup aged basmati rice",
      "1/2 cup curd, fried onions, mint, saffron, biryani masala"
    ],
    recipeSteps: [
      "Marinate chicken in spiced curd and cook 70% done.",
      "Layer with par-boiled basmati rice, mint, and fried onions; dum cook 15 minutes."
    ]
  },
  {
    name: "Rajma Chawal (Red Kidney Beans & Rice)",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Classic North Indian comfort meal",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 375,
    protein: 15,
    carbs: 62,
    fat: 7,
    fiber: 11,
    prepTime: 40,
    spiceLevel: "Medium",
    estimatedPrice: 85,
    cravingTags: ["comfort", "high-fiber", "homestyle"],
    ingredients: [
      "3/4 cup red kidney beans (rajma), 1 cup steamed rice",
      "2 tomatoes, 1 onion, ginger-garlic, garam masala"
    ],
    recipeSteps: [
      "Soak and pressure cook rajma until creamy soft.",
      "Simmer in onion-tomato masala for 15 minutes and serve hot over steamed rice."
    ]
  },
  {
    name: "Kadai Paneer & Butter Naan",
    category: "Paneer & Dairy",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Fresh paneer, capsicum & tomatoes",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 420,
    protein: 20,
    carbs: 36,
    fat: 22,
    fiber: 4,
    prepTime: 30,
    spiceLevel: "Spicy",
    estimatedPrice: 160,
    cravingTags: ["rich", "spicy", "healthy-fat", "comfort"],
    ingredients: [
      "180g paneer cubes, 1 capsicum, 1 onion",
      "Freshly roasted kadai masala (coriander + dried red chili)",
      "1 whole-wheat naan/roti"
    ],
    recipeSteps: [
      "Toss paneer and diced capsicum in freshly pounded kadai masala and tomato gravy.",
      "Serve hot with soft whole-wheat naan."
    ]
  },
  {
    name: "Aloo Paratha with Fresh Curd",
    category: "Rice & Roti",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "New winter potatoes, fresh coriander & homemade curd",
    mealType: "Both",
    dietType: "Veg",
    calories: 360,
    protein: 10,
    carbs: 52,
    fat: 12,
    fiber: 5,
    prepTime: 25,
    spiceLevel: "Medium",
    estimatedPrice: 70,
    cravingTags: ["comfort", "homestyle", "warm"],
    ingredients: [
      "2 whole wheat parathas stuffed with spiced mashed potato",
      "1 tbsp desi ghee, 1/2 cup fresh curd"
    ],
    recipeSteps: [
      "Stuff spiced potato-coriander filling into wheat dough balls and roll out.",
      "Roast on tawa with ghee until crisp golden; serve with cool curd."
    ]
  },
  {
    name: "Middle Eastern Shakshuka (Spiced Baked Eggs)",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season"],
    localMarketNote: "Eggs, ripe tomatoes, bell peppers & cumin",
    mealType: "Dinner",
    dietType: "Eggetarian",
    calories: 290,
    protein: 19,
    carbs: 14,
    fat: 18,
    fiber: 3,
    prepTime: 20,
    spiceLevel: "Medium",
    estimatedPrice: 120,
    cravingTags: ["protein-rich", "warm", "quick", "low-carb"],
    ingredients: [
      "3 eggs, 2 ripe tomatoes, 1/2 red bell pepper",
      "Garlic, cumin, paprika, 1 tbsp olive oil"
    ],
    recipeSteps: [
      "Simmer diced peppers, garlic, and tomatoes with cumin and paprika.",
      "Crack eggs into wells in the sauce, cover and poach 6 minutes."
    ]
  },
  {
    name: "Korean Bibimbap Veg & Egg Bowl",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Spinach, carrots, mushrooms, rice & egg",
    mealType: "Lunch",
    dietType: "Eggetarian",
    calories: 390,
    protein: 18,
    carbs: 48,
    fat: 14,
    fiber: 6,
    prepTime: 25,
    spiceLevel: "Spicy",
    estimatedPrice: 175,
    cravingTags: ["protein-rich", "high-fiber", "spicy"],
    ingredients: [
      "1/2 cup steamed rice, 1 fried egg",
      "Sautéed spinach, carrots, mushrooms, 1 tbsp gochujang sauce, sesame oil"
    ],
    recipeSteps: [
      "Sauté each vegetable lightly with sesame oil and garlic.",
      "Arrange over warm rice, top with fried egg and spicy gochujang."
    ]
  },
  {
    name: "Lebanese Falafel & Hummus Protein Plate",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season"],
    localMarketNote: "Chickpeas, tahini/sesame, cucumber & herbs",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 365,
    protein: 16,
    carbs: 40,
    fat: 16,
    fiber: 10,
    prepTime: 30,
    spiceLevel: "Mild",
    estimatedPrice: 160,
    cravingTags: ["high-fiber", "protein-rich", "healthy-fat"],
    ingredients: [
      "4 baked/air-fried chickpea falafels",
      "1/3 cup creamy hummus, cucumber-tomato salad"
    ],
    recipeSteps: [
      "Bake herb-spiced chickpea falafel patties until crisp.",
      "Plate with creamy hummus, olive oil drizzle, and fresh salad."
    ]
  },
  {
    name: "Vietnamese Chicken Pho Noodle Bowl",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Warm spiced broth, rice noodles, chicken & herbs",
    mealType: "Dinner",
    dietType: "Non-Veg",
    calories: 350,
    protein: 29,
    carbs: 38,
    fat: 8,
    fiber: 3,
    prepTime: 30,
    spiceLevel: "Mild",
    estimatedPrice: 195,
    cravingTags: ["warm", "light", "protein-rich"],
    ingredients: [
      "160g shredded chicken breast, 70g rice noodles",
      "Star anise, cinnamon, ginger broth, bean sprouts, lime"
    ],
    recipeSteps: [
      "Simmer aromatic ginger-star anise broth for 20 minutes.",
      "Pour over cooked rice noodles and chicken; garnish with herbs and lime."
    ]
  },

  // ==================== LOW-FAT & EXTRA ML TRAINING DISHES ====================
  {
    name: "Steamed Idli & Vegetable Sambar (Low-Fat)",
    category: "Rice & Roti",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Fermented rice-urad batter & drumstick-carrot sambar",
    mealType: "Both",
    dietType: "Veg",
    calories: 240,
    protein: 9,
    carbs: 44,
    fat: 2,
    fiber: 5,
    prepTime: 20,
    spiceLevel: "Mild",
    estimatedPrice: 65,
    cravingTags: ["light", "low-fat", "homestyle", "quick"],
    ingredients: [
      "3 steamed idlis",
      "1 cup drumstick & carrot sambar",
      "1 tsp mustard seeds, curry leaves"
    ],
    recipeSteps: [
      "Steam fermented idli batter for 10 minutes until fluffy.",
      "Serve hot with vegetable sambar."
    ]
  },
  {
    name: "Khaman Dhokla (Steamed Chickpea Flour)",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Besan, mustard seeds & fresh coriander",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 190,
    protein: 9,
    carbs: 30,
    fat: 3,
    fiber: 4,
    prepTime: 20,
    spiceLevel: "Mild",
    estimatedPrice: 55,
    cravingTags: ["light", "low-fat", "quick"],
    ingredients: [
      "1 cup besan (gram flour), 1 tbsp lemon juice",
      "Mustard seeds, green chili, curry leaves, coriander"
    ],
    recipeSteps: [
      "Whisk besan with water, turmeric, and lemon; steam 15 minutes.",
      "Pour light mustard-chili water tadka on top."
    ]
  },
  {
    name: "Oats & Moong Dal Chilla (High-Protein Low-Fat)",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season", "Winter"],
    localMarketNote: "Rolled oats, yellow moong dal & spinach",
    mealType: "Both",
    dietType: "Veg",
    calories: 235,
    protein: 15,
    carbs: 32,
    fat: 4,
    fiber: 6,
    prepTime: 20,
    spiceLevel: "Medium",
    estimatedPrice: 70,
    cravingTags: ["protein-rich", "low-fat", "quick", "high-fiber"],
    ingredients: [
      "1/2 cup soaked moong dal, 1/3 cup oats",
      "Chopped spinach, onion, ginger, green chili, 1 tsp oil"
    ],
    recipeSteps: [
      "Blend soaked moong dal and oats into smooth batter.",
      "Cook thin savory pancakes on non-stick tawa with minimal oil."
    ]
  },
  {
    name: "Kanda Poha with Peas & Lemon",
    category: "Rice & Roti",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Flattened rice, fresh winter peas & onions",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 245,
    protein: 6,
    carbs: 44,
    fat: 4,
    fiber: 4,
    prepTime: 15,
    spiceLevel: "Mild",
    estimatedPrice: 50,
    cravingTags: ["quick", "light", "low-fat", "homestyle"],
    ingredients: [
      "1.5 cups thick poha, 1/3 cup green peas",
      "1 onion, mustard seeds, curry leaves, turmeric, lemon"
    ],
    recipeSteps: [
      "Rinse poha and drain. Temper mustard seeds, curry leaves, onions, and peas.",
      "Toss poha with turmeric and salt; finish with lemon juice."
    ]
  },
  {
    name: "Masoor Dal Tadka (Light Red Lentils)",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Split red lentils, garlic & cumin",
    mealType: "Both",
    dietType: "Veg",
    calories: 210,
    protein: 14,
    carbs: 31,
    fat: 3,
    fiber: 7,
    prepTime: 20,
    spiceLevel: "Medium",
    estimatedPrice: 65,
    cravingTags: ["light", "low-fat", "protein-rich", "high-fiber"],
    ingredients: [
      "3/4 cup red masoor dal",
      "4 garlic cloves, 1 tomato, 1 tsp ghee, cumin"
    ],
    recipeSteps: [
      "Boil masoor dal with turmeric and tomato until soft.",
      "Finish with a light 1-tsp ghee garlic-cumin tadka."
    ]
  },
  {
    name: "Quinoa & Mixed Veg Khichdi",
    category: "Rice & Roti",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Quinoa, moong dal, carrots & winter peas",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 265,
    protein: 13,
    carbs: 40,
    fat: 4,
    fiber: 7,
    prepTime: 25,
    spiceLevel: "Mild",
    estimatedPrice: 115,
    cravingTags: ["light", "low-fat", "high-fiber", "warm"],
    ingredients: [
      "1/2 cup quinoa, 1/3 cup yellow moong dal",
      "Carrots, peas, beans, 1 tsp ghee, cumin"
    ],
    recipeSteps: [
      "Pressure cook quinoa, moong dal, and diced veggies with turmeric.",
      "Temper cumin in 1 tsp ghee and mix."
    ]
  },
  {
    name: "Tandoori Fish Tikka (Low-Fat Grill)",
    category: "Chicken & Meat",
    cuisine: "Indian",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Fresh fish fillets, yogurt & tandoori spices",
    mealType: "Dinner",
    dietType: "Non-Veg",
    calories: 230,
    protein: 32,
    carbs: 5,
    fat: 7,
    fiber: 1,
    prepTime: 25,
    spiceLevel: "Spicy",
    estimatedPrice: 190,
    cravingTags: ["protein-rich", "low-fat", "low-carb", "smoky"],
    ingredients: [
      "220g boneless fish cubes",
      "3 tbsp low-fat curd, tandoori masala, ajwain, lemon"
    ],
    recipeSteps: [
      "Marinate fish in spiced curd for 15 minutes.",
      "Grill on non-stick tawa or air-fryer until flaky and charred."
    ]
  },
  {
    name: "Veg Clear Ginger & Garlic Soup",
    category: "Soup",
    cuisine: "Worldwide",
    seasons: ["Winter", "All-Season"],
    localMarketNote: "Winter carrots, cabbage, ginger & garlic",
    mealType: "Dinner",
    dietType: "Veg",
    calories: 75,
    protein: 3,
    carbs: 13,
    fat: 1,
    fiber: 3,
    prepTime: 15,
    spiceLevel: "Mild",
    estimatedPrice: 60,
    cravingTags: ["light", "low-fat", "low-carb", "warm", "quick"],
    ingredients: [
      "Finely chopped carrots, cabbage, French beans, spring onions",
      "1 tbsp minced ginger & garlic, black pepper"
    ],
    recipeSteps: [
      "Simmer ginger and garlic in vegetable stock for 5 minutes.",
      "Add crisp veggies and black pepper; cook 4 minutes and serve steaming hot."
    ]
  },
  {
    name: "Grilled Chicken & Mint Quinoa Salad",
    category: "Worldwide",
    cuisine: "Worldwide",
    seasons: ["All-Season"],
    localMarketNote: "Lean chicken breast, cucumber, mint & lemon",
    mealType: "Lunch",
    dietType: "Non-Veg",
    calories: 295,
    protein: 34,
    carbs: 24,
    fat: 5,
    fiber: 5,
    prepTime: 20,
    spiceLevel: "Mild",
    estimatedPrice: 165,
    cravingTags: ["protein-rich", "low-fat", "light", "quick"],
    ingredients: [
      "170g grilled chicken breast, 1/3 cup cooked quinoa",
      "Cucumber, tomato, mint leaves, lemon juice"
    ],
    recipeSteps: [
      "Grill seasoned chicken breast and slice.",
      "Toss with quinoa, chopped veggies, mint, and lemon dressing."
    ]
  },
  {
    name: "Tawa Roti & Chana Dal (Homestyle Low-Fat)",
    category: "Dal & Lentils",
    cuisine: "Indian",
    seasons: ["All-Season"],
    localMarketNote: "Whole wheat phulka & protein-rich chana dal",
    mealType: "Lunch",
    dietType: "Veg",
    calories: 280,
    protein: 14,
    carbs: 46,
    fat: 4,
    fiber: 9,
    prepTime: 30,
    spiceLevel: "Medium",
    estimatedPrice: 70,
    cravingTags: ["homestyle", "low-fat", "high-fiber", "comfort"],
    ingredients: [
      "2 dry whole-wheat tawa rotis",
      "1 cup spiced chana dal with tomato & cumin"
    ],
    recipeSteps: [
      "Pressure cook chana dal with turmeric and tomato; temper lightly with cumin.",
      "Serve with 2 hot whole-wheat tawa rotis."
    ]
  }
];

const DEFAULT_PRICE_BY_CAT = {
  Eggs: 65,
  Vegetables: 75,
  Soup: 70,
  "Dal & Lentils": 80,
  "Paneer & Dairy": 145,
  "Chicken & Meat": 175,
  "Rice & Roti": 75,
  "Salads & Raita": 65,
  Italian: 165,
  Worldwide: 160,
  Other: 90,
};

const indianRecipes = rawRecipes.map((item) => ({
  ...item,
  estimatedPrice: item.estimatedPrice || DEFAULT_PRICE_BY_CAT[item.category] || 90,
  imageUrl: item.imageUrl || getRecipeImage(item.name, item.category),
}));

module.exports = indianRecipes;
