import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowDown, Leaf, Brain } from 'lucide-react';

const HERO_FOOD_IMAGE =
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=85';

/**
 * Big Tasty Food Showcase Container on the Home Screen with smooth scroll parallax
 * and upward glide reveal into the 3D Tiffin & Recipe Grid below.
 */
export default function HeroFoodShowcase({ currentSeason, totalDishes, onExploreClick, onPredictClick }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const progress = Math.min(1, scrollY / 360);
  const imgScale = 1.04 + progress * 0.1;
  const imgTranslateY = scrollY * 0.18;
  const contentTranslateY = -scrollY * 0.08;

  return (
    <section className="hero-food-container">
      <img
        src={HERO_FOOD_IMAGE}
        alt="Delicious Indian & Global Thali Feast"
        className="hero-food-img"
        style={{
          transform: `translate3d(0, ${imgTranslateY}px, 0) scale(${imgScale})`,
        }}
      />
      <div className="hero-food-scrim" />

      <div
        className="hero-food-content"
        style={{
          transform: `translate3d(0, ${contentTranslateY}px, 0)`,
        }}
      >
        <div className="hero-food-badges">
          <span className="badge badge-veg">
            <Leaf size={12} /> {currentSeason} Fresh Local Market
          </span>
          <span className="badge badge-score">
            <Sparkles size={12} /> {totalDishes} Indian, Italian & Global Recipes
          </span>
        </div>

        <h1>Freshly Predicted Meals. Zero Daily Overthinking.</h1>
        <p>
          Scroll down to open your 3D Dalgorithm Tiffin, explore rich seasonal dishes with full nutrition, or let our
          trained ML engine plan your high-protein, healthy-fat, or balanced week.
        </p>

        <div className="hero-food-actions">
          <button className="btn btn-primary" onClick={onPredictClick}>
            <Brain size={16} /> Predict My Meal (ML)
          </button>
          <button className="btn btn-glass-light" onClick={onExploreClick}>
            <ArrowDown size={16} /> Scroll to Menu
          </button>
        </div>
      </div>
    </section>
  );
}
