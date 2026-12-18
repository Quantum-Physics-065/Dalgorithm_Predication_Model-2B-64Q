import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, ExternalLink, Copy, Check } from 'lucide-react';

const STORES = [
  {
    id: 'blinkit',
    name: 'Blinkit (10-min)',
    buildUrl: (q) => `https://blinkit.com/s/?q=${encodeURIComponent(q)}`,
  },
  {
    id: 'zepto',
    name: 'Zepto',
    buildUrl: (q) => `https://www.zeptonow.com/search?query=${encodeURIComponent(q)}`,
  },
  {
    id: 'instamart',
    name: 'Swiggy Instamart',
    buildUrl: (q) => `https://www.swiggy.com/instamart/search?custom_back=true&query=${encodeURIComponent(q)}`,
  },
  {
    id: 'bigbasket',
    name: 'BigBasket',
    buildUrl: (q) => `https://www.bigbasket.com/ps/?q=${encodeURIComponent(q)}`,
  },
];

export default function BuyIngredientsModal({ dish, isOpen, onClose }) {
  const [storeId, setStoreId] = useState('blinkit');
  const [preference, setPreference] = useState('best-value');
  const [selected, setSelected] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (dish && dish.ingredients) {
      setSelected(dish.ingredients.map((_, idx) => idx));
    } else {
      setSelected([]);
    }
    setCopied(false);
  }, [dish, isOpen]);

  if (!isOpen || !dish) return null;

  const ingredients = dish.ingredients && dish.ingredients.length > 0 ? dish.ingredients : [dish.name];
  const activeStore = STORES.find((s) => s.id === storeId) || STORES[0];

  const toggleItem = (idx) => {
    setSelected((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const missingItems = ingredients.filter((_, idx) => selected.includes(idx));
  const primaryQuery = (missingItems[0] || dish.name)
    .replace(/\d+g|\d+\s*cup|\d+\s*tbsp|\d+\s*tsp/gi, '')
    .split(',')[0]
    .trim();

  const handleCopyAndOpen = (itemQuery = primaryQuery) => {
    const text = `Dalgorithm Shopping List (${dish.name}) - ${preference}:\n` + missingItems.join('\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    window.open(activeStore.buildUrl(itemQuery), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <ShoppingBag size={20} style={{ color: 'var(--primary)' }} /> Buy Missing Ingredients
          </h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '0.9rem' }}>
          Select what you don&apos;t have at home for <strong>{dish.name}</strong>. We&apos;ll copy your list and open{' '}
          <strong>{activeStore.name}</strong> so you can add &amp; pay with your preferred option.
        </p>

        <div className="form-row-2" style={{ marginBottom: '0.9rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Fast Delivery Store</label>
            <select className="form-control" value={storeId} onChange={(e) => setStoreId(e.target.value)}>
              {STORES.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Pick Priority</label>
            <select className="form-control" value={preference} onChange={(e) => setPreference(e.target.value)}>
              <option value="best-value">Highest Rated + Cheapest</option>
              <option value="cheapest">Cheapest Price First</option>
              <option value="top-rated">Highest Rated Brand</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.45rem' }}>
            Missing Ingredients ({missingItems.length} selected)
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: 220, overflowY: 'auto' }}>
            {ingredients.map((ing, idx) => {
              const cleanQ = ing.replace(/\d+g|\d+\s*cup|\d+\s*tbsp|\d+\s*tsp/gi, '').split(',')[0].trim();
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    padding: '0.45rem 0.65rem',
                    borderRadius: 10,
                    background: 'var(--surface-alt)',
                    fontSize: '0.84rem',
                  }}
                >
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1 }}>
                    <input
                      type="checkbox"
                      checked={selected.includes(idx)}
                      onChange={() => toggleItem(idx)}
                    />
                    <span>{ing}</span>
                  </label>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.72rem', padding: '0.22rem 0.5rem' }}
                    onClick={() => window.open(activeStore.buildUrl(cleanQ), '_blank', 'noopener,noreferrer')}
                    title={`Search "${cleanQ}" on ${activeStore.name}`}
                  >
                    <ExternalLink size={12} /> Find
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              navigator.clipboard?.writeText(missingItems.join('\n')).catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied!' : 'Copy List'}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={missingItems.length === 0}
            onClick={() => handleCopyAndOpen()}
          >
            <ExternalLink size={15} /> Open {activeStore.name}
          </button>
        </div>
      </div>
    </div>
  );
}
