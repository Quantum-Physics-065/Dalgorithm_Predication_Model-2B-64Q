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

/**
 * Guaranteed inline SVG fallback so no recipe card ever shows a broken image icon.
 */
export function buildFoodSvgFallback(title = 'Dalgorithm Dish', category = 'Indian') {
  const safeTitle = String(title).slice(0, 28).replace(/[<>&"]/g, '');
  const safeCat = String(category).replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ea580c"/>
        <stop offset="55%" stop-color="#c2410c"/>
        <stop offset="100%" stop-color="#7e22ce"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#g)"/>
    <circle cx="400" cy="195" r="88" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" stroke-width="4"/>
    <circle cx="400" cy="195" r="62" fill="rgba(255,255,255,0.22)"/>
    <text x="400" y="330" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="26" font-weight="700">${safeTitle}</text>
    <text x="400" y="365" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Inter, sans-serif" font-size="16">${safeCat}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function handleDishImageError(e, dish) {
  const img = e.currentTarget;
  if (!img.dataset.triedCategory) {
    img.dataset.triedCategory = '1';
    const catUrl = getCategoryFallback(dish?.category);
    if (img.src !== catUrl) {
      img.src = catUrl;
      return;
    }
  }
  if (!img.dataset.triedSvg) {
    img.dataset.triedSvg = '1';
    img.src = buildFoodSvgFallback(dish?.name, dish?.category);
  }
}
