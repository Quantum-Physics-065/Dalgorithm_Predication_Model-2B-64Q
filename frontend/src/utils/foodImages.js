const FALLBACK_BY_CATEGORY = {
  Eggs: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
  Vegetables: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  Soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  'Dal & Lentils': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
  'Paneer & Dairy': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  'Chicken & Meat': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
  'Rice & Roti': 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
  'Salads & Raita': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  Italian: 'https://images.unsplash.com/photo-1621996346565-e3d5d6644462?auto=format&fit=crop&w=800&q=80',
  Worldwide: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  Other: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
};

export function getDishImageUrl(dish) {
  if (dish && dish.imageUrl) return dish.imageUrl;
  return FALLBACK_BY_CATEGORY[dish?.category] || FALLBACK_BY_CATEGORY.Other;
}

export function getCategoryFallback(category) {
  return FALLBACK_BY_CATEGORY[category] || FALLBACK_BY_CATEGORY.Other;
}
