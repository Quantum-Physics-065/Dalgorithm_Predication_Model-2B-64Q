import React, { useState, useEffect, useCallback } from 'react';
import {
  UtensilsCrossed,
  Brain,
  CalendarDays,
  PlusCircle,
  Search,
  LogIn,
  LogOut,
  User as UserIcon,
  Edit3,
  Trash2,
  Sparkles,
  RefreshCw,
  BookmarkCheck,
  Lock,
} from 'lucide-react';
import { apiFetch } from './api';
import { useAuth } from './context/AuthContext';
import AuthModal from './components/AuthModal';
import DishModal from './components/DishModal';
import MenuFormModal from './components/MenuFormModal';

const CATEGORIES = [
  'All',
  'Eggs',
  'Vegetables',
  'Soup',
  'Dal & Lentils',
  'Paneer & Dairy',
  'Chicken & Meat',
  'Rice & Roti',
  'Salads & Raita',
];

const CRAVINGS = [
  { label: 'Anything Homestyle', value: '' },
  { label: 'High Protein', value: 'protein-rich' },
  { label: 'Light & Warm (Soup/Veggies)', value: 'light' },
  { label: 'Spicy & Bold', value: 'spicy' },
  { label: 'Quick (< 20m)', value: 'quick' },
  { label: 'Creamy & Rich', value: 'creamy' },
  { label: 'Healthy Fats', value: 'healthy-fat' },
  { label: 'Comfort Food', value: 'comfort' },
];

const MACRO_GOALS = [
  { id: 'high-protein', title: 'More Protein', desc: 'Eggs, Chicken, Paneer, Dal' },
  { id: 'high-fat', title: 'More Healthy Fat', desc: 'Ghee, Cream, Paneer, Nuts' },
  { id: 'low-carb', title: 'Low Carb / Light', desc: 'Soups, Omelettes, Sabzi' },
  { id: 'high-fiber', title: 'High Fiber', desc: 'Veggies, Sprouts, Lentils' },
  { id: 'balanced', title: 'Balanced Indian', desc: 'Everyday Lunch & Dinner' },
  { id: 'custom', title: 'Custom Macros', desc: 'Set exact Carbs/Protein/Fat' },
];

function dietBadgeClass(dietType) {
  if (dietType === 'Veg') return 'badge badge-veg';
  if (dietType === 'Eggetarian') return 'badge badge-egg';
  return 'badge badge-nonveg';
}

export default function App() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('explore');

  // Menu state
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);
  const [category, setCategory] = useState('All');
  const [mealType, setMealType] = useState('All');
  const [dietType, setDietType] = useState('All');
  const [craving, setCraving] = useState('');
  const [search, setSearch] = useState('');

  // ML Predictor state
  const [mlStatus, setMlStatus] = useState(null);
  const [macroPriority, setMacroPriority] = useState('high-protein');
  const [mlMealType, setMlMealType] = useState('All');
  const [mlDietType, setMlDietType] = useState('All');
  const [mlCategory, setMlCategory] = useState('All');
  const [mlCraving, setMlCraving] = useState('');
  const [targetProtein, setTargetProtein] = useState(25);
  const [targetCarbs, setTargetCarbs] = useState(20);
  const [targetFat, setTargetFat] = useState(14);
  const [targetCalories, setTargetCalories] = useState(320);
  const [predictions, setPredictions] = useState([]);
  const [predicting, setPredicting] = useState(false);

  // Weekly Planner state
  const [weekPlan, setWeekPlan] = useState(null);
  const [weekGoal, setWeekGoal] = useState('balanced');
  const [weekDiet, setWeekDiet] = useState('All');
  const [savedPlans, setSavedPlans] = useState([]);
  const [planNotice, setPlanNotice] = useState('');

  // Modals & notifications
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  const fetchMenu = useCallback(async () => {
    setLoadingMenu(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (mealType !== 'All') params.set('mealType', mealType);
      if (dietType !== 'All') params.set('dietType', dietType);
      if (craving) params.set('craving', craving);
      if (search.trim()) params.set('search', search.trim());
      const res = await apiFetch(`/menu?${params.toString()}`);
      setMenuItems(res.items || []);
    } catch (err) {
      showToast(err.message);
    } finally {
      setLoadingMenu(false);
    }
  }, [category, mealType, dietType, craving, search]);

  const fetchMlStatus = useCallback(async () => {
    try {
      const res = await apiFetch('/ml/status');
      setMlStatus(res);
    } catch {
      // ignore
    }
  }, []);

  const runPrediction = useCallback(async () => {
    setPredicting(true);
    try {
      const body = {
        macroPriority,
        mealType: mlMealType,
        dietType: mlDietType,
        category: mlCategory,
        craving: mlCraving,
      };
      if (macroPriority === 'custom') {
        body.targetProtein = Number(targetProtein);
        body.targetCarbs = Number(targetCarbs);
        body.targetFat = Number(targetFat);
        body.targetCalories = Number(targetCalories);
      }
      const res = await apiFetch('/ml/predict', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setPredictions(res.allRanked || []);
    } catch (err) {
      showToast(err.message);
    } finally {
      setPredicting(false);
    }
  }, [
    macroPriority,
    mlMealType,
    mlDietType,
    mlCategory,
    mlCraving,
    targetProtein,
    targetCarbs,
    targetFat,
    targetCalories,
  ]);

  const generateWeek = useCallback(async () => {
    try {
      const res = await apiFetch('/ml/weekly-plan', {
        method: 'POST',
        body: JSON.stringify({ macroPriority: weekGoal, dietType: weekDiet }),
      });
      setWeekPlan(res);
    } catch (err) {
      showToast(err.message);
    }
  }, [weekGoal, weekDiet]);

  const fetchSavedPlans = useCallback(async () => {
    if (!user) {
      setSavedPlans([]);
      return;
    }
    try {
      const res = await apiFetch('/plans');
      setSavedPlans(res.plans || []);
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  useEffect(() => {
    fetchMlStatus();
    runPrediction();
    generateWeek();
  }, [fetchMlStatus, runPrediction, generateWeek]);

  useEffect(() => {
    fetchSavedPlans();
  }, [fetchSavedPlans]);

  const handleOpenAddDish = () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setEditingDish(null);
    setFormModalOpen(true);
  };

  const handleOpenEditDish = (dish) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setEditingDish(dish);
    setFormModalOpen(true);
  };

  const handleDeleteDish = async (dish) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (!window.confirm(`Remove "${dish.name}" from the menu?`)) return;
    try {
      await apiFetch(`/menu/${dish._id}`, { method: 'DELETE' });
      showToast(`Deleted "${dish.name}" and updated ML model.`);
      fetchMenu();
      fetchMlStatus();
      runPrediction();
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleRetrainModel = async () => {
    try {
      const res = await apiFetch('/ml/train', { method: 'POST' });
      setMlStatus(res);
      showToast(`ML Model retrained on ${res.sampleCount} dishes (${res.accuracy}% LOO-CV accuracy).`);
      runPrediction();
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleSaveWeeklyPlan = async () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (!weekPlan) return;
    try {
      await apiFetch('/plans', {
        method: 'POST',
        body: JSON.stringify({
          title: `${weekGoal.toUpperCase()} Indian Week (${new Date().toLocaleDateString()})`,
          macroPriority: weekGoal,
          dietType: weekDiet,
          days: weekPlan.days,
        }),
      });
      setPlanNotice('Weekly plan saved to your account!');
      setTimeout(() => setPlanNotice(''), 3500);
      fetchSavedPlans();
    } catch (err) {
      showToast(err.message);
    }
  };

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <div className="brand-icon">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <div className="brand-title">RasoiML</div>
              <div className="brand-sub">Indian Lunch & Dinner Menu Predictor</div>
            </div>
          </div>

          <nav className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'explore' ? 'active' : ''}`}
              onClick={() => setActiveTab('explore')}
            >
              <Search size={16} /> Explore & Cravings
            </button>
            <button
              className={`nav-tab ${activeTab === 'predict' ? 'active' : ''}`}
              onClick={() => setActiveTab('predict')}
            >
              <Brain size={16} /> ML Macro Predictor
            </button>
            <button
              className={`nav-tab ${activeTab === 'weekly' ? 'active' : ''}`}
              onClick={() => setActiveTab('weekly')}
            >
              <CalendarDays size={16} /> 7-Day Weekly Menu
            </button>
            <button
              className={`nav-tab ${activeTab === 'manage' ? 'active' : ''}`}
              onClick={() => setActiveTab('manage')}
            >
              <Edit3 size={16} /> Manage Menu
            </button>
          </nav>

          <div className="nav-actions">
            <button className="btn btn-primary btn-sm" onClick={handleOpenAddDish}>
              <PlusCircle size={15} /> Add Dish
            </button>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="badge badge-veg" style={{ padding: '0.35rem 0.65rem' }}>
                  <UserIcon size={13} /> {user.name}
                </span>
                <button className="btn btn-secondary btn-sm" onClick={logout} title="Sign Out">
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <button className="btn btn-secondary btn-sm" onClick={() => setAuthModalOpen(true)}>
                <LogIn size={14} /> Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        {toast && <div className="alert alert-success">{toast}</div>}

        {/* ==================== TAB 1: EXPLORE & CRAVINGS ==================== */}
        {activeTab === 'explore' && (
          <>
            <section className="hero-card">
              <div className="hero-top">
                <div>
                  <h1>What kind of Indian food do you want to eat today?</h1>
                  <p>
                    Stop overthinking lunch and dinner. Pick a craving, category (Eggs, Vegetables, Soup, Dal, Paneer, Chicken),
                    or meal time below to browse your regular Indian menu with full nutrition & recipes.
                  </p>
                </div>
                <button className="btn btn-primary" onClick={() => setActiveTab('predict')}>
                  <Sparkles size={16} /> Ask ML Predictor
                </button>
              </div>

              <div className="pill-row">
                {CRAVINGS.map((c) => (
                  <button
                    key={c.label}
                    className={`pill ${craving === c.value ? 'active' : ''}`}
                    onClick={() => setCraving(c.value)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Category Quick Pills */}
            <div className="pill-row" style={{ marginBottom: '1rem', marginTop: 0 }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`pill ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Filter Bar */}
            <div className="filter-bar">
              <div className="search-input-wrap">
                <Search size={16} />
                <input
                  placeholder="Search dish name, ingredient, or mood (e.g. anda, palak, soup)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select className="select-input" value={mealType} onChange={(e) => setMealType(e.target.value)}>
                <option value="All">Lunch & Dinner</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
              <select className="select-input" value={dietType} onChange={(e) => setDietType(e.target.value)}>
                <option value="All">All Diets</option>
                <option value="Veg">Veg Only</option>
                <option value="Eggetarian">Veg + Eggs</option>
                <option value="Non-Veg">Include Non-Veg</option>
              </select>
            </div>

            {loadingMenu ? (
              <p style={{ color: 'var(--muted)' }}>Loading Indian menu...</p>
            ) : menuItems.length === 0 ? (
              <div className="panel-card" style={{ textAlign: 'center', padding: '2rem' }}>
                <p>No dishes match those filters. Try clearing your craving or search filter.</p>
              </div>
            ) : (
              <div className="menu-grid">
                {menuItems.map((dish) => (
                  <article key={dish._id} className="dish-card">
                    <div className="dish-header">
                      <h3 className="dish-title">{dish.name}</h3>
                    </div>

                    <div className="badge-row">
                      <span className={dietBadgeClass(dish.dietType)}>{dish.dietType}</span>
                      <span className="badge badge-cat">{dish.category}</span>
                      <span className="badge badge-cat">{dish.mealType}</span>
                      <span className="badge badge-ml">{dish.predictedClass}</span>
                    </div>

                    <div className="macro-grid">
                      <div className="macro-cell">
                        <strong>{dish.calories}</strong>
                        <span>kcal</span>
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

                    <div className="dish-footer">
                      <button className="btn btn-secondary btn-sm" onClick={() => setSelectedDish(dish)}>
                        View Recipe
                      </button>
                      {user && (
                        <div style={{ display: 'flex', gap: '0.35rem' }}>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenEditDish(dish)}
                            title="Edit dish"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteDish(dish)}
                            title="Delete dish"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {/* ==================== TAB 2: ML MACRO PREDICTOR ==================== */}
        {activeTab === 'predict' && (
          <div className="ml-layout">
            {/* Left Input Session */}
            <aside className="panel-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>ML Macro Input Session</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                Tell the trained ML model whether you want <strong>more protein</strong>, <strong>more fat</strong>,
                low carbs, or custom macro targets.
              </p>

              <div className="form-group">
                <label>Nutritional Goal Category</label>
                <div className="macro-goal-grid">
                  {MACRO_GOALS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      className={`goal-btn ${macroPriority === g.id ? 'active' : ''}`}
                      onClick={() => setMacroPriority(g.id)}
                    >
                      {g.title}
                      <small>{g.desc}</small>
                    </button>
                  ))}
                </div>
              </div>

              {macroPriority === 'custom' && (
                <div className="form-row-2" style={{ marginBottom: '0.75rem' }}>
                  <div className="form-group">
                    <label>Target Protein (g)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={targetProtein}
                      onChange={(e) => setTargetProtein(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Target Carbs (g)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={targetCarbs}
                      onChange={(e) => setTargetCarbs(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Target Fat (g)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={targetFat}
                      onChange={(e) => setTargetFat(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Target Calories</label>
                    <input
                      type="number"
                      className="form-control"
                      value={targetCalories}
                      onChange={(e) => setTargetCalories(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="form-row-2">
                <div className="form-group">
                  <label>Meal Time</label>
                  <select className="form-control" value={mlMealType} onChange={(e) => setMlMealType(e.target.value)}>
                    <option value="All">Lunch & Dinner</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Diet</label>
                  <select className="form-control" value={mlDietType} onChange={(e) => setMlDietType(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Veg">Veg</option>
                    <option value="Eggetarian">Veg + Eggs</option>
                    <option value="Non-Veg">Non-Veg</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Category Filter</label>
                <select className="form-control" value={mlCategory} onChange={(e) => setMlCategory(e.target.value)}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Mood / Craving Keyword (optional)</label>
                <input
                  className="form-control"
                  placeholder="e.g. spicy, light, quick, creamy"
                  value={mlCraving}
                  onChange={(e) => setMlCraving(e.target.value)}
                />
              </div>

              <button className="btn btn-primary" style={{ width: '100%' }} onClick={runPrediction} disabled={predicting}>
                <Brain size={16} /> {predicting ? 'Predicting...' : 'Predict Best Indian Dishes'}
              </button>

              {mlStatus && (
                <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <strong style={{ fontSize: '0.85rem' }}>Trained ML Model</strong>
                    <button className="btn btn-secondary btn-sm" onClick={handleRetrainModel}>
                      <RefreshCw size={13} /> Retrain
                    </button>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                    <div>Samples: {mlStatus.sampleCount} Indian dishes</div>
                    <div>LOO-CV Accuracy: {mlStatus.accuracy}%</div>
                    <div>Features: {mlStatus.features?.length || 9} macro & prep dimensions</div>
                  </div>
                </div>
              )}
            </aside>

            {/* Right Prediction Results */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.45rem' }}>ML Recommended Indian Menu</h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                    Ranked by standardized macro-distance & category fit ({predictions.length} matches)
                  </p>
                </div>
              </div>

              <div className="menu-grid">
                {predictions.map((dish) => (
                  <article key={dish._id} className="dish-card">
                    <div className="dish-header">
                      <h3 className="dish-title">{dish.name}</h3>
                      <span className="badge badge-score">{dish.mlScore}% match</span>
                    </div>

                    <div className="badge-row">
                      <span className={dietBadgeClass(dish.dietType)}>{dish.dietType}</span>
                      <span className="badge badge-cat">{dish.category}</span>
                      <span className="badge badge-ml">{dish.predictedClass}</span>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{dish.matchReason}</p>

                    <div className="macro-grid">
                      <div className="macro-cell">
                        <strong>{dish.calories}</strong>
                        <span>kcal</span>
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

                    <div className="dish-footer">
                      <button className="btn btn-secondary btn-sm" onClick={() => setSelectedDish(dish)}>
                        Indian Recipe
                      </button>
                      <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>Fiber: {dish.fiber || 0}g</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== TAB 3: 7-DAY WEEKLY MENU ==================== */}
        {activeTab === 'weekly' && (
          <>
            <section className="hero-card">
              <div className="hero-top">
                <div>
                  <h1>Your 7-Day Indian Lunch & Dinner Plan</h1>
                  <p>
                    Generated by the trained ML model across Eggs, Vegetables, Soup, Dal, Paneer, Chicken & Rice/Roti
                    to avoid repetition and match your weekly nutrition goal.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <select className="select-input" value={weekGoal} onChange={(e) => setWeekGoal(e.target.value)}>
                    <option value="balanced">Balanced Indian Week</option>
                    <option value="high-protein">High-Protein Week</option>
                    <option value="high-fat">Healthy-Fat Week</option>
                    <option value="low-carb">Low-Carb / Light Week</option>
                    <option value="high-fiber">High-Fiber Week</option>
                  </select>
                  <select className="select-input" value={weekDiet} onChange={(e) => setWeekDiet(e.target.value)}>
                    <option value="All">All Diets</option>
                    <option value="Veg">Veg Only</option>
                    <option value="Eggetarian">Veg + Eggs</option>
                    <option value="Non-Veg">Include Non-Veg</option>
                  </select>
                  <button className="btn btn-primary" onClick={generateWeek}>
                    <RefreshCw size={15} /> Regenerate Week
                  </button>
                  <button className="btn btn-secondary" onClick={handleSaveWeeklyPlan}>
                    <BookmarkCheck size={15} /> Save Plan
                  </button>
                </div>
              </div>

              {weekPlan?.weeklyAverages && (
                <div className="pill-row">
                  <span className="badge badge-cat">Daily Avg: {weekPlan.weeklyAverages.calories} kcal</span>
                  <span className="badge badge-veg">Protein: {weekPlan.weeklyAverages.protein}g / day</span>
                  <span className="badge badge-egg">Carbs: {weekPlan.weeklyAverages.carbs}g / day</span>
                  <span className="badge badge-ml">Fat: {weekPlan.weeklyAverages.fat}g / day</span>
                  <span className="badge badge-cat">Fiber: {weekPlan.weeklyAverages.fiber}g / day</span>
                </div>
              )}
            </section>

            {planNotice && <div className="alert alert-success">{planNotice}</div>}

            {weekPlan?.days && (
              <div className="week-grid">
                {weekPlan.days.map((d) => (
                  <div key={d.day} className="day-card">
                    <div className="day-header">
                      <h3 style={{ fontSize: '1.15rem' }}>{d.day}</h3>
                      <span className="badge badge-cat">{d.dailyTotals.calories} kcal</span>
                    </div>

                    <div className="meal-slot">
                      <div className="meal-slot-label">Lunch • {d.lunch.category}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>{d.lunch.name}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                        P: {d.lunch.protein}g · C: {d.lunch.carbs}g · F: {d.lunch.fat}g · {d.lunch.calories} kcal
                      </div>
                    </div>

                    <div className="meal-slot" style={{ marginBottom: '0.5rem' }}>
                      <div className="meal-slot-label">Dinner • {d.dinner.category}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>{d.dinner.name}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                        P: {d.dinner.protein}g · C: {d.dinner.carbs}g · F: {d.dinner.fat}g · {d.dinner.calories} kcal
                      </div>
                    </div>

                    <div style={{ fontSize: '0.76rem', color: 'var(--muted)', textAlign: 'right' }}>
                      Day Total: <strong>{d.dailyTotals.protein}g</strong> P · <strong>{d.dailyTotals.carbs}g</strong> C ·{' '}
                      <strong>{d.dailyTotals.fat}g</strong> F
                    </div>
                  </div>
                ))}
              </div>
            )}

            {user && savedPlans.length > 0 && (
              <section style={{ marginTop: '2rem' }}>
                <h2 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Your Saved Weekly Plans</h2>
                <div className="menu-grid">
                  {savedPlans.map((sp) => (
                    <div key={sp._id} className="panel-card">
                      <h3 style={{ fontSize: '1rem', fontFamily: 'Inter, sans-serif' }}>{sp.title}</h3>
                      <p style={{ fontSize: '0.8rem', color: 'var(--muted)', margin: '0.35rem 0 0.75rem' }}>
                        Goal: {sp.macroPriority} · Diet: {sp.dietType}
                      </p>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setWeekPlan({ days: sp.days, macroPriority: sp.macroPriority })}
                      >
                        Load Into Planner
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* ==================== TAB 4: MANAGE MENU (AUTH PROTECTED) ==================== */}
        {activeTab === 'manage' && (
          <section>
            {!user ? (
              <div className="panel-card" style={{ maxWidth: 520, margin: '2rem auto', textAlign: 'center', padding: '2.25rem' }}>
                <Lock size={38} style={{ color: 'var(--primary)', marginBottom: '0.75rem' }} />
                <h2 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>Account Required to Edit Menu</h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Anyone can browse recipes, run ML predictions, and view weekly plans — but only signed-in users with an
                  account can add new dishes (with carbs, protein, fat) or modify the menu list.
                </p>
                <button className="btn btn-primary" onClick={() => setAuthModalOpen(true)}>
                  <LogIn size={16} /> Sign In or Create Account
                </button>
              </div>
            ) : (
              <>
                <div className="hero-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h1>Manage Regular Indian Menu</h1>
                    <p>
                      Add new dishes with Carbs, Protein, Fat, Calories, Fiber & Indian recipes — every save automatically
                      retrains the ML prediction model.
                    </p>
                  </div>
                  <button className="btn btn-primary" onClick={handleOpenAddDish}>
                    <PlusCircle size={16} /> Add New Dish
                  </button>
                </div>

                <div className="menu-grid">
                  {menuItems.map((dish) => (
                    <article key={dish._id} className="dish-card">
                      <div className="dish-header">
                        <h3 className="dish-title">{dish.name}</h3>
                        <span className="badge badge-ml">{dish.predictedClass}</span>
                      </div>
                      <div className="badge-row">
                        <span className={dietBadgeClass(dish.dietType)}>{dish.dietType}</span>
                        <span className="badge badge-cat">{dish.category}</span>
                        <span className="badge badge-cat">{dish.mealType}</span>
                      </div>
                      <div className="macro-grid">
                        <div className="macro-cell"><strong>{dish.calories}</strong><span>kcal</span></div>
                        <div className="macro-cell"><strong>{dish.protein}g</strong><span>Protein</span></div>
                        <div className="macro-cell"><strong>{dish.carbs}g</strong><span>Carbs</span></div>
                        <div className="macro-cell"><strong>{dish.fat}g</strong><span>Fat</span></div>
                      </div>
                      <div className="dish-footer">
                        <button className="btn btn-secondary btn-sm" onClick={() => handleOpenEditDish(dish)}>
                          <Edit3 size={14} /> Edit
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteDish(dish)}>
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </main>

      {/* Modals */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        canEdit={Boolean(user)}
        onEdit={handleOpenEditDish}
      />

      <MenuFormModal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        editingDish={editingDish}
        onSaved={(res) => {
          showToast(
            editingDish
              ? `Updated "${res.item.name}" & retrained ML (${res.modelStats?.accuracy}% accuracy).`
              : `Added "${res.item.name}" & retrained ML (${res.modelStats?.accuracy}% accuracy).`
          );
          fetchMenu();
          fetchMlStatus();
          runPrediction();
          generateWeek();
        }}
      />
    </div>
  );
}
