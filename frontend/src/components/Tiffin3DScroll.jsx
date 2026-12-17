import React, { useEffect, useState } from 'react';
import { Sparkles, Leaf, Flame, Utensils } from 'lucide-react';

/**
 * 3D Scroll-Driven Indian Tiffin / Lunchbox Animation.
 * As the user scrolls (or interacts with the slider/hover), the 3D steel-and-glass
 * tiffin box tilts, its lid lifts open in 3D space, and stacked meal tiers emerge.
 */
export default function Tiffin3DScroll({ currentSeason, onQuickCategory }) {
  const [scrollProgress, setScrollProgress] = useState(0.18);
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Smoothly map scroll 0..320px to 0.12..1.0
      const p = Math.min(1, Math.max(0.12, 0.12 + y / 300));
      setScrollProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openFactor = manualOpen ? 1 : scrollProgress;

  // 3D transforms driven by scroll progress
  const lidLiftY = -18 - openFactor * 52;
  const lidRotateX = 12 + openFactor * 42;
  const tier1Y = -openFactor * 26;
  const tier2Y = -openFactor * 10;
  const tier3Y = openFactor * 6;
  const boxRotateY = -14 + openFactor * 24;
  const boxRotateX = 16 - openFactor * 8;

  return (
    <div
      className="tiffin-3d-stage glass-prism"
      onMouseEnter={() => setManualOpen(true)}
      onMouseLeave={() => setManualOpen(false)}
      onClick={() => setManualOpen((v) => !v)}
      title="Scroll or tap to open the 3D Dalgorithm Tiffin Box"
    >
      <div className="tiffin-3d-info">
        <span className="badge badge-veg" style={{ marginBottom: '0.5rem' }}>
          <Leaf size={12} /> {currentSeason} Market Fresh
        </span>
        <h2>Scroll to Open Your 3D Daily Tiffin</h2>
        <p>
          Dalgorithm curates seasonal Indian, Italian & Worldwide lunch and dinner menus—powered by ML macro
          predictions and local market availability.
        </p>
        <div className="tiffin-quick-tags">
          <button
            type="button"
            className="pill pill-glass"
            onClick={(e) => { e.stopPropagation(); onQuickCategory('Eggs'); }}
          >
            Eggs
          </button>
          <button
            type="button"
            className="pill pill-glass"
            onClick={(e) => { e.stopPropagation(); onQuickCategory('Vegetables'); }}
          >
            Seasonal Sabzi
          </button>
          <button
            type="button"
            className="pill pill-glass"
            onClick={(e) => { e.stopPropagation(); onQuickCategory('Soup'); }}
          >
            Soups
          </button>
          <button
            type="button"
            className="pill pill-glass"
            onClick={(e) => { e.stopPropagation(); onQuickCategory('Italian'); }}
          >
            Italian
          </button>
          <button
            type="button"
            className="pill pill-glass"
            onClick={(e) => { e.stopPropagation(); onQuickCategory('Worldwide'); }}
          >
            Worldwide
          </button>
        </div>
      </div>

      <div className="tiffin-perspective">
        <div
          className="tiffin-rig"
          style={{
            transform: `rotateX(${boxRotateX}deg) rotateY(${boxRotateY}deg)`,
          }}
        >
          {/* Floating Steam Particles */}
          <div className="tiffin-steam" style={{ opacity: openFactor }}>
            <span />
            <span />
            <span />
          </div>

          {/* 3D Lid */}
          <div
            className="tiffin-lid"
            style={{
              transform: `translate3d(0, ${lidLiftY}px, 28px) rotateX(${lidRotateX}deg)`,
            }}
          >
            <div className="tiffin-handle" />
            <span className="tiffin-lid-brand">DALGORITHM</span>
          </div>

          {/* Tier 1: Top Compartment (Protein / Eggs / Paneer / Chicken) */}
          <div
            className="tiffin-tier tier-top"
            style={{
              transform: `translate3d(0, ${tier1Y}px, 16px)`,
            }}
          >
            <div className="tier-food">
              <Flame size={15} />
              <span>Protein Tier · Eggs / Paneer / Grill</span>
            </div>
          </div>

          {/* Tier 2: Middle Compartment (Seasonal Sabzi & Dal) */}
          <div
            className="tiffin-tier tier-mid"
            style={{
              transform: `translate3d(0, ${tier2Y}px, 8px)`,
            }}
          >
            <div className="tier-food">
              <Leaf size={15} />
              <span>{currentSeason} Sabzi & Dal</span>
            </div>
          </div>

          {/* Tier 3: Base Compartment (Soup / Rice / Italian / Global) */}
          <div
            className="tiffin-tier tier-base"
            style={{
              transform: `translate3d(0, ${tier3Y}px, 0px)`,
            }}
          >
            <div className="tier-food">
              <Utensils size={15} />
              <span>Soup · Roti · Global Bowls</span>
            </div>
          </div>

          {/* Shadow */}
          <div
            className="tiffin-shadow"
            style={{
              transform: `scale(${1 - openFactor * 0.12})`,
              opacity: 0.35 - openFactor * 0.1,
            }}
          />
        </div>
        <div className="tiffin-hint">
          <Sparkles size={12} /> {Math.round(openFactor * 100)}% opened
        </div>
      </div>
    </div>
  );
}
