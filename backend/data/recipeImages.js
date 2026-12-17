// Curated high-resolution food photography URLs (Unsplash) mapped by dish & category
const CATEGORY_DEFAULT_IMAGES = {
  Eggs: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
  Vegetables: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  Soup: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
  "Dal & Lentils": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  "Paneer & Dairy": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
  "Chicken & Meat": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  "Rice & Roti": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
  "Salads & Raita": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  Italian: "https://images.unsplash.com/photo-1621996346565-e3d5d6644462?auto=format&fit=crop&w=800&q=80",
  Worldwide: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  Other: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
};

const DISH_IMAGES = {
  "Anda Bhurji (Indian Spiced Scrambled Eggs)": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
  "Dhaba Style Egg Curry (Anda Masala)": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  "Palak Egg Curry": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
  "Masala Egg Omelette with Veggies": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
  "Bhindi Masala (Dry Okra Stir-Fry)": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
  "Aloo Gobi (Spiced Cauliflower & Potato)": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
  "Gajar Matar Sabzi (Winter Carrots & Green Peas)": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
  "Sarson ka Saag with Makki Roti": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  "Baingan Bharta (Smoky Roasted Eggplant)": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  "Methi Malai Matar (Fenugreek & Peas in Cream)": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
  "Lauki Chana Dal (Bottle Gourd & Bengal Gram)": "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?auto=format&fit=crop&w=800&q=80",
  "Sweet Corn & Vegetable Soup (Indo-Chinese)": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
  "Tomato Dhaniya Shorba (Indian Spiced Tomato Soup)": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
  "Palak Lasooni Soup (Spinach & Garlic Indian Soup)": "https://images.unsplash.com/photo-1616501268209-edfff098fdd2?auto=format&fit=crop&w=800&q=80",
  "Moong Dal & Ginger Soup": "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=800&q=80",
  "South Indian Pepper Rasam": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
  "Dal Tadka (Yellow Lentil Tempered)": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  "Dal Makhani (Creamy Black Lentils)": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  "Punjabi Chana Masala (Chickpea Curry)": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  "Sprouted Moong & Matki Usal": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  "Palak Paneer (Spinach & Cottage Cheese)": "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?auto=format&fit=crop&w=800&q=80",
  "Paneer Bhurji (Spiced Scrambled Paneer)": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
  "Tandoori Paneer Tikka Bowl": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
  "Homestyle Indian Chicken Curry": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  "Tandoori Chicken (High-Protein Grill)": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
  "Keema Matar (Minced Chicken & Peas)": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  "Goan Masala Fish Curry": "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
  "Moong Dal Khichdi with Ghee": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
  "Jeera Rice & Ghee Phulka Combo": "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=800&q=80",
  "Methi Thepla (Spiced Fenugreek Flatbread)": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  "High-Protein Sprouted Moong & Paneer Salad": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  "Cucumber Mint Raita & Roasted Flax": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
  "High-Protein Basil Pesto Chicken Pasta": "https://images.unsplash.com/photo-1621996346565-e3d5d6644462?auto=format&fit=crop&w=800&q=80",
  "Spinach & Ricotta Whole-Wheat Pasta": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
  "Italian Minestrone Seasonal Veg Soup": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
  "Arrabbiata Chickpea & Garlic Penne": "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
  "Mediterranean Grilled Chicken & Quinoa Bowl": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  "Mexican High-Protein Bean & Egg Burrito Bowl": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80",
  "Thai Green Curry with Seasonal Veggies": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80",
  "Japanese Teriyaki Tofu & Sesame Bowl": "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?auto=format&fit=crop&w=800&q=80",
};

function getRecipeImage(name, category) {
  return DISH_IMAGES[name] || CATEGORY_DEFAULT_IMAGES[category] || CATEGORY_DEFAULT_IMAGES.Other;
}

module.exports = { CATEGORY_DEFAULT_IMAGES, DISH_IMAGES, getRecipeImage };
