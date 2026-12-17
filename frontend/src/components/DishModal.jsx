import React from 'react';
import { X, Clock, Flame, Edit3 } from 'lucide-react';
import { getDishImageUrl, getCategoryFallback } from '../utils/foodImages';

export default function DishModal({ dish, onClose, canEdit, onEdit }) {
  if (!dish) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <img
          src={getDishImageUrl(dish)}
          alt={dish.name}
          className="modal-hero-img"
          onError={(e) => {
            e.currentTarget.src = getCategoryFallback(dish.category);
          }}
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
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="macro-grid" style={{ marginBottom: '1rem' }}>
          <div className="macro-cell">
            <strong>{dish.calories}</strong>
            <span>Calories</span>
          </div>
          <div className="macro-cell">
            <strong>{dish.protein}g</strong>
            <span>Protein</span>
          </div>
          <div className="macro-cell">
            <strong>{dish.carbs}g</strong>
            <span>Carbs</span>
          </div>
          <div className="macro-cell">
            <strong>{dish.fat}g</strong>
            <span>Fat</span>
          </div>
        </div>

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
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Indian-Style Ingredients</h3>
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
          {canEdit && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                onClose();
                onEdit(dish);
              }}
            >
              <Edit3 size={14} /> Edit Dish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
