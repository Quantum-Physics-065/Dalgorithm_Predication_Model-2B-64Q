import React, { useState, useMemo } from 'react';
import { X, Dices, Sparkles, Utensils } from 'lucide-react';
import { getDishImageUrl, handleDishImageError } from '../utils/foodImages';

const SLICE_COLORS = [
  '#ea580c',
  '#15803d',
  '#7e22ce',
  '#0284c7',
  '#d97706',
  '#db2777',
  '#059669',
  '#4f46e5',
];

const WHEEL_CHOICES = [
  { id: 'All', label: 'All Dishes' },
  { id: 'Veg', label: 'Veg Only' },
  { id: 'Non-Veg', label: 'Non-Veg' },
  { id: 'Eggs', label: 'Eggs' },
  { id: 'Soup', label: 'Soup' },
  { id: 'high-protein', label: 'High Protein' },
  { id: 'low-fat', label: 'Low Fat' },
  { id: 'Italian', label: 'Italian' },
  { id: 'Worldwide', label: 'Worldwide' },
];

export default function MealWheelModal({ isOpen, onClose, dishes, onSelectDish }) {
  const [choice, setChoice] = useState('All');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const pool = useMemo(() => {
    const list = dishes || [];
    const filtered = list.filter((d) => {
      if (choice === 'All') return true;
      if (choice === 'Veg') return d.dietType === 'Veg';
      if (choice === 'Non-Veg') return d.dietType === 'Non-Veg' || d.dietType === 'Eggetarian';
      if (choice === 'high-protein') return d.predictedClass === 'high-protein' || d.protein >= 18;
      if (choice === 'low-fat') return d.fat <= 8;
      if (choice === 'Italian' || choice === 'Worldwide') return d.cuisine === choice;
      return d.category === choice;
    });
    return (filtered.length > 0 ? filtered : list).slice(0, 8);
  }, [dishes, choice]);

  if (!isOpen) return null;

  const sliceAngle = pool.length > 0 ? 360 / pool.length : 360;

  const handleSpin = () => {
    if (spinning || pool.length === 0) return;
    setSpinning(true);
    setWinner(null);

    const winIdx = Math.floor(Math.random() * pool.length);
    const targetOffset = 360 - (winIdx * sliceAngle + sliceAngle / 2);
    const extraSpins = 360 * 6;
    const nextRotation = rotation + extraSpins + ((targetOffset - (rotation % 360) + 360) % 360);

    setRotation(nextRotation);
    setTimeout(() => {
      setSpinning(false);
      setWinner(pool[winIdx]);
    }, 3400);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 560, textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Dices size={20} style={{ color: 'var(--primary)' }} /> Spin the Dalgorithm Wheel
          </h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '0.83rem', color: 'var(--muted)', marginBottom: '0.65rem' }}>
          Pick your food choice below, then spin the circle to land on a random meal!
        </p>

        {/* User Food Choice Selector */}
        <div className="pill-row" style={{ justifyContent: 'center', marginBottom: '1rem', marginTop: 0 }}>
          {WHEEL_CHOICES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`pill ${choice === c.id ? 'active' : ''}`}
              style={{ padding: '0.28rem 0.68rem', fontSize: '0.75rem' }}
              onClick={() => {
                if (!spinning) {
                  setChoice(c.id);
                  setWinner(null);
                }
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Wheel Container */}
        <div style={{ position: 'relative', width: 264, height: 264, margin: '0 auto 1.1rem' }}>
          <div
            style={{
              position: 'absolute',
              top: -10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '11px solid transparent',
              borderRight: '11px solid transparent',
              borderTop: '20px solid var(--primary)',
              zIndex: 5,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
            }}
          />

          <svg
            viewBox="0 0 200 200"
            style={{
              width: '100%',
              height: '100%',
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 3.3s cubic-bezier(0.12, 0.85, 0.22, 1)' : 'none',
              borderRadius: '50%',
              boxShadow: '0 12px 30px rgba(0,0,0,0.22)',
            }}
          >
            {pool.map((dish, i) => {
              const startAngle = (i * sliceAngle - 90) * (Math.PI / 180);
              const endAngle = ((i + 1) * sliceAngle - 90) * (Math.PI / 180);
              const x1 = 100 + 98 * Math.cos(startAngle);
              const y1 = 100 + 98 * Math.sin(startAngle);
              const x2 = 100 + 98 * Math.cos(endAngle);
              const y2 = 100 + 98 * Math.sin(endAngle);
              const largeArc = sliceAngle > 180 ? 1 : 0;
              const midAngle = ((i + 0.5) * sliceAngle - 90) * (Math.PI / 180);
              const tx = 100 + 58 * Math.cos(midAngle);
              const ty = 100 + 58 * Math.sin(midAngle);

              return (
                <g key={dish._id || i}>
                  <path
                    d={`M100,100 L${x1},${y1} A98,98 0 ${largeArc},1 ${x2},${y2} Z`}
                    fill={SLICE_COLORS[i % SLICE_COLORS.length]}
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={tx}
                    y={ty}
                    fill="#fff"
                    fontSize="7"
                    fontWeight="700"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${(i + 0.5) * sliceAngle}, ${tx}, ${ty})`}
                  >
                    {dish.name.split('(')[0].trim().slice(0, 14)}
                  </text>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="18" fill="#ffffff" stroke="var(--primary)" strokeWidth="3" />
          </svg>
        </div>

        <button className="btn btn-primary" onClick={handleSpin} disabled={spinning || pool.length === 0}>
          <Sparkles size={16} /> {spinning ? 'Spinning...' : winner ? 'Spin Again' : 'Spin Now!'}
        </button>

        {winner && (
          <div
            className="panel-card"
            style={{ marginTop: '1.15rem', textAlign: 'left', display: 'flex', gap: '0.85rem', alignItems: 'center' }}
          >
            <img
              src={getDishImageUrl(winner)}
              alt={winner.name}
              style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 12 }}
              onError={(e) => handleDishImageError(e, winner)}
            />
            <div style={{ flex: 1 }}>
              <div className="badge badge-score" style={{ marginBottom: '0.25rem' }}>Today&apos;s Pick!</div>
              <h3 style={{ fontSize: '1rem', fontFamily: 'Inter, sans-serif' }}>{winner.name}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                {winner.calories} kcal · {winner.protein}g P · Est. ₹{winner.estimatedPrice || 90}
              </p>
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                onClose();
                onSelectDish(winner);
              }}
            >
              <Utensils size={13} /> Recipe
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
