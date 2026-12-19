import React, { useEffect, useState } from 'react';
import { X, Clock, Flame, Edit3, ShoppingBag } from 'lucide-react';
import { getDishImageUrl, handleDishImageError } from '../utils/foodImages';

export default function DishModal({ dish, originRect, onClose, canEdit, onEdit, onBuyIngredients }) {
  const [phase, setPhase] = useState('entering');

  useEffect(() => {
    if (!dish) return;
    setPhase('entering');
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase('open');
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [dish]);

  if (!dish) return null;

  // Compute offset from viewport center to the clicked card/button for Apple Dock pop-up & pop-back
  let dx = 0;
  let dy = 220;
  if (originRect && typeof window !== 'undefined') {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    dx = originRect.left + originRect.width / 2 - cx;
    dy = originRect.top + originRect.height / 2 - cy;
  }

  const handleClose = () => {
    setPhase('closing');
    setTimeout(() => {
      onClose();
    }, 260);
  };

  const modalTransform =
    phase === 'open'
      ? 'translate3d(0, 0, 0) scale(1)'
      : `translate3d(${dx}px, ${dy}px, 0) scale(0.28)`;

  const modalOpacity = phase === 'open' ? 1 : 0;

  return (
    <div
      className="modal-backdrop"
      style={{
        opacity: phase === 'open' ? 1 : 0,
        transition: 'opacity 0.26s ease',
      }}
      onClick={handleClose}
    >
      <div
        className="modal-box"
        style={{
          transform: modalTransform,
          opacity: modalOpacity,
          transition:
            'transform 0.32s cubic-bezier(0.22, 1.12, 0.36, 1), opacity 0.26s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={getDishImageUrl(dish)}
          alt={dish.name}
          className="modal-hero-img"
          onError={(e) => handleDishImageError(e, dish)}
        />
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>{dish.name}</h2>
            <div className="badge-row" style={{ marginTop: '0.35rem' }}>
              <span className="badge badge-cat">{dish.cuisine || 'Indian'}</span>
              <span className="badge badge-cat">{dish.category}</span>
              <span className="badge badge-cat">{dish.mealType}</span>
              <span className="badge badge-season">{(dish.seasons || ['All-Season']).join(', ')}</span>
              <span className="badge badge-price">Est. ₹{dish.estimatedPrice || 90}</span>
              <span className="badge badge-ml">ML: {dish.predictedClass}</span>
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={handleClose}>
            <X size={16} />
          </button>
        </div>

        <div className="macro-grid" style={{ marginBottom: '1rem' }}>
          <div className="macro-cell"><strong>{dish.calories}</strong><span>Calories</span></div>
          <div className="macro-cell"><strong>{dish.protein}g</strong><span>Protein</span></div>
          <div className="macro-cell"><strong>{dish.carbs}g</strong><span>Carbs</span></div>
          <div className="macro-cell"><strong>{dish.fat}g</strong><span>Fat</span></div>
        </div>

        {/* Visual Macro Split Ring */}
        {(() => {
          const pKcal = (dish.protein || 0) * 4;
          const cKcal = (dish.carbs || 0) * 4;
          const fKcal = (dish.fat || 0) * 9;
          const total = Math.max(1, pKcal + cKcal + fKcal);
          const pPct = Math.round((pKcal / total) * 100);
          const cPct = Math.round((cKcal / total) * 100);
          const fPct = Math.max(0, 100 - pPct - cPct);
          const ringBg = `conic-gradient(#15803d 0% ${pPct}%, #d97706 ${pPct}% ${pPct + cPct}%, #7e22ce ${pPct + cPct}% 100%)`;
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.65rem 0.9rem', borderRadius: 12, background: 'var(--surface-alt)', marginBottom: '1rem' }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: ringBg, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--surface-solid)' }} />
              </div>
              <div style={{ fontSize: '0.78rem', display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                <span><strong style={{ color: '#15803d' }}>● Protein {pPct}%</strong></span>
                <span><strong style={{ color: '#d97706' }}>● Carbs {cPct}%</strong></span>
                <span><strong style={{ color: '#7e22ce' }}>● Fat {fPct}%</strong></span>
              </div>
            </div>
          );
        })()}

        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '1rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Clock size={15} /> {dish.prepTime} mins
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Flame size={15} /> Spice: {dish.spiceLevel}
          </span>
          <span>Fiber: {dish.fiber || 0}g</span>
        </div>

        {dish.ingredients && dish.ingredients.length > 0 && (
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <h3 style={{ fontSize: '1.05rem' }}>Ingredients</h3>
              {onBuyIngredients && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    handleClose();
                    setTimeout(() => onBuyIngredients(dish), 270);
                  }}
                >
                  <ShoppingBag size={13} /> Buy Missing
                </button>
              )}
            </div>
            <ul style={{ paddingLeft: '1.25rem', fontSize: '0.88rem', color: 'var(--text)' }}>
              {dish.ingredients.map((ing, i) => (
                <li key={i} style={{ marginBottom: '0.2rem' }}>{ing}</li>
              ))}
            </ul>
          </div>
        )}

        {dish.recipeSteps && dish.recipeSteps.length > 0 && (
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Preparation Steps</h3>
            <ol style={{ paddingLeft: '1.25rem', fontSize: '0.88rem', color: 'var(--text)' }}>
              {dish.recipeSteps.map((step, i) => (
                <li key={i} style={{ marginBottom: '0.35rem' }}>{step}</li>
              ))}
            </ol>
          </div>
        )}

        {dish.localMarketNote && (
          <div className="alert alert-info" style={{ marginBottom: '1rem' }}>
            <strong>Local Market Availability:</strong> {dish.localMarketNote}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
            Added by: {dish.authorName || 'Dalgorithm Kitchen'}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {canEdit && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  handleClose();
                  setTimeout(() => onEdit(dish), 270);
                }}
              >
                <Edit3 size={14} /> Edit Dish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
