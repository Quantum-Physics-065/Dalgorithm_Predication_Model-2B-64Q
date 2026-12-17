import React, { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { apiFetch } from '../api';

const CATEGORIES = [
  'Eggs',
  'Vegetables',
  'Soup',
  'Dal & Lentils',
  'Paneer & Dairy',
  'Chicken & Meat',
  'Rice & Roti',
  'Salads & Raita',
  'Italian',
  'Worldwide',
  'Other',
];

const SEASONS = ['All-Season', 'Winter', 'Summer', 'Monsoon'];

const emptyForm = {
  name: '',
  category: 'Vegetables',
  cuisine: 'Indian',
  seasons: ['All-Season'],
  localMarketNote: 'Available in local markets',
  imageUrl: '',
  estimatedPrice: 90,
  mealType: 'Both',
  dietType: 'Veg',
  calories: 250,
  protein: 12,
  carbs: 24,
  fat: 10,
  fiber: 4,
  prepTime: 25,
  spiceLevel: 'Medium',
  cravingTags: 'homestyle, comfort',
  ingredients: '',
  recipeSteps: '',
};

export default function MenuFormModal({ isOpen, onClose, editingDish, onSaved }) {
  const [form, setForm] = useState(emptyForm);
  const [mlPreview, setMlPreview] = useState('balanced');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingDish) {
      setForm({
        name: editingDish.name || '',
        category: editingDish.category || 'Vegetables',
        cuisine: editingDish.cuisine || 'Indian',
        seasons: editingDish.seasons && editingDish.seasons.length > 0 ? editingDish.seasons : ['All-Season'],
        localMarketNote: editingDish.localMarketNote || 'Available in local markets',
        imageUrl: editingDish.imageUrl || '',
        estimatedPrice: editingDish.estimatedPrice ?? 90,
        mealType: editingDish.mealType || 'Both',
        dietType: editingDish.dietType || 'Veg',
        calories: editingDish.calories ?? 250,
        protein: editingDish.protein ?? 12,
        carbs: editingDish.carbs ?? 24,
        fat: editingDish.fat ?? 10,
        fiber: editingDish.fiber ?? 4,
        prepTime: editingDish.prepTime ?? 25,
        spiceLevel: editingDish.spiceLevel || 'Medium',
        cravingTags: (editingDish.cravingTags || []).join(', '),
        ingredients: (editingDish.ingredients || []).join('\n'),
        recipeSteps: (editingDish.recipeSteps || []).join('\n'),
      });
    } else {
      setForm(emptyForm);
    }
    setError('');
  }, [editingDish, isOpen]);

  // Live ML classification preview when user adjusts calories/protein/carbs/fat/fiber
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      apiFetch('/ml/classify-preview', {
        method: 'POST',
        body: JSON.stringify({
          calories: Number(form.calories),
          protein: Number(form.protein),
          carbs: Number(form.carbs),
          fat: Number(form.fat),
          fiber: Number(form.fiber),
        }),
      })
        .then((res) => setMlPreview(res.predictedClass))
        .catch(() => {});
    }, 200);
    return () => clearTimeout(timer);
  }, [form.calories, form.protein, form.carbs, form.fat, form.fiber, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        ...form,
        calories: Number(form.calories),
        protein: Number(form.protein),
        carbs: Number(form.carbs),
        fat: Number(form.fat),
        fiber: Number(form.fiber),
        prepTime: Number(form.prepTime),
        estimatedPrice: Number(form.estimatedPrice) || 90,
      };

      const res = editingDish
        ? await apiFetch(`/menu/${editingDish._id}`, { method: 'PUT', body: JSON.stringify(payload) })
        : await apiFetch('/menu', { method: 'POST', body: JSON.stringify(payload) });

      onSaved(res);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.35rem' }}>
            {editingDish ? 'Edit Indian Menu Item' : 'Add Dish to Regular Menu'}
          </h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="alert alert-info" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} />
          <span>
            Live ML Prediction: This macro profile classifies as <strong>{mlPreview}</strong> and will retrain the model on save.
          </span>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Dish Name</label>
            <input
              className="form-control"
              required
              placeholder="e.g. Egg Bhurji with Spinach"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Category</label>
              <select
                className="form-control"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Meal Time</label>
              <select
                className="form-control"
                value={form.mealType}
                onChange={(e) => setForm({ ...form, mealType: e.target.value })}
              >
                <option value="Both">Lunch & Dinner</option>
                <option value="Lunch">Lunch Only</option>
                <option value="Dinner">Dinner Only</option>
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Cuisine</label>
              <select
                className="form-control"
                value={form.cuisine}
                onChange={(e) => setForm({ ...form, cuisine: e.target.value })}
              >
                <option value="Indian">Indian</option>
                <option value="Italian">Italian</option>
                <option value="Worldwide">Worldwide</option>
              </select>
            </div>
            <div className="form-group">
              <label>Best Season (Market Availability)</label>
              <select
                className="form-control"
                value={form.seasons[0] || 'All-Season'}
                onChange={(e) => setForm({ ...form, seasons: [e.target.value] })}
              >
                {SEASONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Local Market Note</label>
            <input
              className="form-control"
              placeholder="e.g. Fresh winter spinach & green peas in local market"
              value={form.localMarketNote}
              onChange={(e) => setForm({ ...form, localMarketNote: e.target.value })}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Dish Image URL (optional)</label>
              <input
                className="form-control"
                placeholder="https://... (auto-selected if blank)"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Estimated Price (₹ INR)</label>
              <input
                type="number"
                className="form-control"
                min={0}
                value={form.estimatedPrice}
                onChange={(e) => setForm({ ...form, estimatedPrice: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Diet Type</label>
              <select
                className="form-control"
                value={form.dietType}
                onChange={(e) => setForm({ ...form, dietType: e.target.value })}
              >
                <option value="Veg">Veg</option>
                <option value="Eggetarian">Eggetarian</option>
                <option value="Non-Veg">Non-Veg</option>
              </select>
            </div>
            <div className="form-group">
              <label>Spice Level</label>
              <select
                className="form-control"
                value={form.spiceLevel}
                onChange={(e) => setForm({ ...form, spiceLevel: e.target.value })}
              >
                <option value="Mild">Mild</option>
                <option value="Medium">Medium</option>
                <option value="Spicy">Spicy</option>
              </select>
            </div>
          </div>

          <div className="form-row-4">
            <div className="form-group">
              <label>Calories</label>
              <input
                type="number"
                className="form-control"
                required
                min={0}
                value={form.calories}
                onChange={(e) => setForm({ ...form, calories: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Protein (g)</label>
              <input
                type="number"
                className="form-control"
                required
                min={0}
                value={form.protein}
                onChange={(e) => setForm({ ...form, protein: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Carbs (g)</label>
              <input
                type="number"
                className="form-control"
                required
                min={0}
                value={form.carbs}
                onChange={(e) => setForm({ ...form, carbs: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Fat (g)</label>
              <input
                type="number"
                className="form-control"
                required
                min={0}
                value={form.fat}
                onChange={(e) => setForm({ ...form, fat: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Fiber (g)</label>
              <input
                type="number"
                className="form-control"
                min={0}
                value={form.fiber}
                onChange={(e) => setForm({ ...form, fiber: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Prep Time (mins)</label>
              <input
                type="number"
                className="form-control"
                min={1}
                value={form.prepTime}
                onChange={(e) => setForm({ ...form, prepTime: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Craving / Mood Tags (comma separated)</label>
            <input
              className="form-control"
              placeholder="e.g. protein-rich, quick, spicy, light"
              value={form.cravingTags}
              onChange={(e) => setForm({ ...form, cravingTags: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Ingredients (one per line)</label>
            <textarea
              rows={3}
              className="form-control"
              placeholder="3 eggs&#10;1 onion chopped&#10;1/2 tsp turmeric"
              value={form.ingredients}
              onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Indian-Style Recipe Steps (one per line)</label>
            <textarea
              rows={3}
              className="form-control"
              placeholder="Heat oil and splutter cumin...&#10;Sauté onions and spices..."
              value={form.recipeSteps}
              onChange={(e) => setForm({ ...form, recipeSteps: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving & Retraining ML...' : editingDish ? 'Save Changes' : 'Add Dish & Retrain ML'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
