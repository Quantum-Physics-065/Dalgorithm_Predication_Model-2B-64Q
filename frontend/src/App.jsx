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
  Sun,
  Moon,
  FileDown,
  Leaf,
  ShoppingBag,
  AlertTriangle,
  Ban,
  CheckSquare,
  Clock,
  ShoppingCart,
  Copy,
  Printer,
  Unlock,
  Dices,
  Refrigerator,
} from 'lucide-react';
import { apiFetch } from './api';
import { useAuth } from './context/AuthContext';
import AuthModal from './components/AuthModal';
import DishModal from './components/DishModal';
import MenuFormModal from './components/MenuFormModal';
import BuyIngredientsModal from './components/BuyIngredientsModal';
import MealWheelModal from './components/MealWheelModal';
import Tiffin3DScroll from './components/Tiffin3DScroll';
import HeroFoodShowcase from './components/HeroFoodShowcase';
import CursorLightTrail from './components/CursorLightTrail';
import { downloadWeeklyPlanPdf, downloadMonthlyGroceryPdf, downloadTickedGroceryPdf } from './utils/pdfExport';
import { getDishImageUrl, handleDishImageError } from './utils/foodImages';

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
  'Italian',
  'Worldwide',
];

const CUISINES = ['All', 'Indian', 'Italian', 'Worldwide'];
const SEASONS = ['Winter', 'Summer', 'Monsoon', 'All'];

function detectCurrentSeason() {
  const m = new Date().getMonth() + 1;
  if (m >= 3 && m <= 6) return 'Summer';
  if (m >= 7 && m <= 10) return 'Monsoon';
  return 'Winter';
}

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
  { id: 'low-fat', title: 'Less Fat / Low Fat', desc: 'Idli, Dhokla, Chilla, Clear Soup' },
  { id: 'high-fat', title: 'More Healthy Fat', desc: 'Ghee, Cream, Paneer, Olive Oil' },
  { id: 'low-carb', title: 'Low Carb / Light', desc: 'Soups, Omelettes, Sabzi' },
  { id: 'high-fiber', title: 'High Fiber', desc: 'Veggies, Sprouts, Lentils' },
  { id: 'weight-loss', title: 'Weight Loss', desc: 'Low kcal + High Protein/Fiber' },
  { id: 'muscle-gain', title: 'Muscle Gain', desc: 'High Protein + Energy Carbs' },
  { id: 'balanced', title: 'Balanced Meal', desc: 'Everyday Lunch & Dinner' },
  { id: 'custom', title: 'Custom Macros', desc: 'Set exact Carbs/Protein/Fat' },
];

const DEFAULT_VEG_GROCERY = [
  'Fresh Spinach (Palak)',
  'Cauliflower (Phool Gobi)',
  'Red Carrots & Green Peas (Matar)',
  'Fresh Methi (Fenugreek) Leaves',
  'Onions & Ripe Tomatoes',
  'Paneer (200g–400g)',
  'Toor, Moong & Masoor Dal',
  'Basmati Rice & Whole-Wheat Atta',
  'Desi Ghee, Olive Oil & Spices',
  'Fresh Curd (Yogurt) & Milk',
];

const DEFAULT_NONVEG_GROCERY = [
  'Farm Eggs (12–24 pack)',
  'Skinless Chicken Breast / Thighs',
  'Minced Chicken (Keema)',
  'Fresh Fish Fillets (Surmai / Pomfret / Rohu)',
  'Tandoori & Chicken Masala Spices',
];

function getSundayResetInfo() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const daysUntilSunday = day === 0 ? 0 : 7 - day;
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntilSunday);
  nextSunday.setHours(23, 59, 59, 999);

  const diffMs = Math.max(0, nextSunday.getTime() - now.getTime());
  const d = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const h = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diffMs / (1000 * 60)) % 60);
  const cycleKey = nextSunday.toISOString().slice(0, 10);

  return {
    label: `${d}d ${h}h ${m}m`,
    cycleKey,
  };
}

function dietBadgeClass(dietType) {
  if (dietType === 'Veg') return 'badge badge-veg';
  if (dietType === 'Eggetarian') return 'badge badge-egg';
  return 'badge badge-nonveg';
}

export default function App() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('explore');

  // Dark / Light Theme
  const [theme, setTheme] = useState(() => localStorage.getItem('dalgorithm_theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dalgorithm_theme', theme);
  }, [theme]);

  // "Don't suggest next time" excluded dish IDs
  const [excludedIds, setExcludedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('dalgorithm_excluded_dishes') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('dalgorithm_excluded_dishes', JSON.stringify(excludedIds));
  }, [excludedIds]);

  const toggleExcludeDish = (dish) => {
    const id = String(dish._id);
    setExcludedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Menu state
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);
  const [category, setCategory] = useState('All');
  const [cuisine, setCuisine] = useState('All');
  const [season, setSeason] = useState(() => detectCurrentSeason());
  const [mealType, setMealType] = useState('All');
  const [dietType, setDietType] = useState('All');
  const [craving, setCraving] = useState('');
  const [search, setSearch] = useState('');

  // ML Predictor state
  const [mlStatus, setMlStatus] = useState(null);
  const [macroPriority, setMacroPriority] = useState('high-protein');
  const [mlMealType, setMlMealType] = useState('All');
  const [mlDietType, setMlDietType] = useState('All');
  const [mlCuisine, setMlCuisine] = useState('All');
  const [mlSeason, setMlSeason] = useState(() => detectCurrentSeason());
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
  const [weekCuisine, setWeekCuisine] = useState('All');
  const [weekSeason, setWeekSeason] = useState(() => detectCurrentSeason());
  const [savedPlans, setSavedPlans] = useState([]);
  const [planNotice, setPlanNotice] = useState('');

  // Modals & notifications
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [selectedDishOrigin, setSelectedDishOrigin] = useState(null);
  const [buyDish, setBuyDish] = useState(null);
  const [wheelOpen, setWheelOpen] = useState(false);
  const [fridgeInput, setFridgeInput] = useState('');
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [toast, setToast] = useState('');
  const [maxPrepTime, setMaxPrepTime] = useState('All');
  const [checkedGroceries, setCheckedGroceries] = useState({});
  const [sundayTimer, setSundayTimer] = useState(() => getSundayResetInfo());

  // Dedicated Veg & Non-Veg Grocery Checklist (Tick + Lock/Unlock + Print)
  const [pantryVegItems, setPantryVegItems] = useState(DEFAULT_VEG_GROCERY);
  const [pantryNonVegItems, setPantryNonVegItems] = useState(DEFAULT_NONVEG_GROCERY);
  const [pantryTicked, setPantryTicked] = useState({});
  const [pantryLocked, setPantryLocked] = useState({});
  const [newPantryItem, setNewPantryItem] = useState('');
  const [newPantryType, setNewPantryType] = useState('veg');
  const [grocerySubTab, setGrocerySubTab] = useState('checklist');

  const openDishWithAnim = (dish, event) => {
    if (event?.currentTarget) {
      setSelectedDishOrigin(event.currentTarget.getBoundingClientRect());
    } else {
      setSelectedDishOrigin(null);
    }
    setSelectedDish(dish);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  const fetchMenu = useCallback(async () => {
    setLoadingMenu(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (cuisine !== 'All') params.set('cuisine', cuisine);
      if (season !== 'All') params.set('season', season);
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
  }, [category, cuisine, season, mealType, dietType, craving, search]);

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
        cuisine: mlCuisine,
        season: mlSeason,
        strictSeason: true,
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
    mlCuisine,
    mlSeason,
    mlCategory,
    mlCraving,
    targetProtein,
    targetCarbs,
    targetFat,
    targetCalories,
    excludedIds,
  ]);

  const generateWeek = useCallback(async () => {
    try {
      const res = await apiFetch('/ml/weekly-plan', {
        method: 'POST',
        body: JSON.stringify({
          macroPriority: weekGoal,
          dietType: weekDiet,
          cuisine: weekCuisine,
          season: weekSeason,
          excludedIds,
        }),
      });
      setWeekPlan(res);
    } catch (err) {
      showToast(err.message);
    }
  }, [weekGoal, weekDiet, weekCuisine, weekSeason, excludedIds]);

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

  // Sunday-to-Sunday Week Countdown Timer & Auto-Renew
  useEffect(() => {
    const tick = () => {
      const info = getSundayResetInfo();
      setSundayTimer(info);
      const savedCycle = localStorage.getItem('dalgorithm_week_cycle');
      if (savedCycle && savedCycle !== info.cycleKey) {
        localStorage.setItem('dalgorithm_week_cycle', info.cycleKey);
        generateWeek();
        showToast('New Sunday-to-Sunday week started — weekly schedule renewed!');
      } else if (!savedCycle) {
        localStorage.setItem('dalgorithm_week_cycle', info.cycleKey);
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [generateWeek]);

  // Smooth upward scroll reveal observer for cards
  useEffect(() => {
    const els = document.querySelectorAll('.scroll-reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [menuItems, predictions, weekPlan, activeTab]);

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
    if (!window.confirm(`Remove "${dish.name}" from Dalgorithm menu?`)) return;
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
      showToast(`Dalgorithm ML retrained on ${res.sampleCount} dishes (${res.accuracy}% LOO-CV accuracy).`);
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
          title: `Dalgorithm ${weekGoal.toUpperCase()} (${weekSeason} · ${new Date().toLocaleDateString()})`,
          macroPriority: weekGoal,
          dietType: weekDiet,
          days: weekPlan.days,
        }),
      });
      setPlanNotice('Weekly plan saved! You can also download the Day-by-Day PDF schedule.');
      setTimeout(() => setPlanNotice(''), 4000);
      fetchSavedPlans();
    } catch (err) {
      showToast(err.message);
    }
  };

  // Regenerate a single day box or single meal slot in the 7-day weekly plan, marking it Modified
  const regenerateDaySlot = async (dayIndex, slot = 'both', extraExcludeId = null) => {
    if (!weekPlan?.days) return;
    const nextExcluded = extraExcludeId
      ? Array.from(new Set([...excludedIds, String(extraExcludeId)]))
      : excludedIds;
    if (extraExcludeId) {
      setExcludedIds(nextExcluded);
    }

    try {
      const res = await apiFetch('/ml/predict', {
        method: 'POST',
        body: JSON.stringify({
          macroPriority: weekGoal,
          dietType: weekDiet,
          cuisine: weekCuisine,
          season: weekSeason,
          strictSeason: true,
          excludedIds: nextExcluded,
        }),
      });
      const pool = res.allRanked || [];
      if (pool.length === 0) {
        showToast('No alternative dishes available with current filters.');
        return;
      }

      const currentDay = weekPlan.days[dayIndex];
      const pickAlt = (mealKey, currentName) => {
        const filtered = pool.filter(
          (d) =>
            d.name !== currentName &&
            (d.mealType === 'Both' || d.mealType === mealKey)
        );
        const candidates = filtered.length > 0 ? filtered : pool;
        return candidates[Math.floor(Math.random() * Math.min(5, candidates.length))];
      };

      const newLunch =
        slot === 'both' || slot === 'lunch'
          ? pickAlt('Lunch', currentDay.lunch?.name)
          : currentDay.lunch;
      const newDinner =
        slot === 'both' || slot === 'dinner'
          ? pickAlt('Dinner', currentDay.dinner?.name)
          : currentDay.dinner;

      const updatedDays = weekPlan.days.map((d, idx) => {
        if (idx !== dayIndex) return d;
        return {
          ...d,
          modified: true,
          lunch: newLunch,
          dinner: newDinner,
          dailyTotals: {
            calories: (newLunch.calories || 0) + (newDinner.calories || 0),
            protein: (newLunch.protein || 0) + (newDinner.protein || 0),
            carbs: (newLunch.carbs || 0) + (newDinner.carbs || 0),
            fat: (newLunch.fat || 0) + (newDinner.fat || 0),
            fiber: (newLunch.fiber || 0) + (newDinner.fiber || 0),
            estimatedPrice: (newLunch.estimatedPrice || 85) + (newDinner.estimatedPrice || 90),
          },
        };
      });

      setWeekPlan({ ...weekPlan, days: updatedDays });
      showToast(`${currentDay.day} updated! Marked as changed in Week Plan.`);
    } catch (err) {
      showToast(err.message);
    }
  };

  // Filtered menu items by quick cook time + optional "What's in Your Fridge?" matcher
  const fridgeTerms = fridgeInput
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const visibleExploreItems = (
    maxPrepTime === '20'
      ? menuItems.filter((d) => (d.prepTime || 25) <= 20)
      : menuItems
  )
    .map((d) => {
      if (fridgeTerms.length === 0) return { ...d, fridgeMatches: 0 };
      const haystack = `${d.name} ${(d.ingredients || []).join(' ')}`.toLowerCase();
      const hits = fridgeTerms.filter((t) => haystack.includes(t)).length;
      return { ...d, fridgeMatches: hits };
    })
    .filter((d) => (fridgeTerms.length > 0 ? d.fridgeMatches > 0 : true))
    .sort((a, b) => {
      const aSkip = excludedIds.includes(String(a._id)) ? 1 : 0;
      const bSkip = excludedIds.includes(String(b._id)) ? 1 : 0;
      if (aSkip !== bSkip) return aSkip - bSkip;
      return b.fridgeMatches - a.fridgeMatches;
    });

  // Sort ML predictions so "Don't suggest" items move to the end in red strikethrough instead of disappearing
  const sortedPredictions = React.useMemo(() => {
    return [...predictions].sort((a, b) => {
      const aSkip = excludedIds.includes(String(a._id)) ? 1 : 0;
      const bSkip = excludedIds.includes(String(b._id)) ? 1 : 0;
      return aSkip - bSkip;
    });
  }, [predictions, excludedIds]);

  // Compute weekly grocery list from current 7-day plan
  const weeklyGroceries = React.useMemo(() => {
    if (!weekPlan?.days) return [];
    const map = new Map();
    const allDishesByName = new Map(menuItems.map((m) => [m.name, m]));
    weekPlan.days.forEach((d) => {
      [d.lunch, d.dinner].forEach((slot) => {
        if (!slot?.name) return;
        const baseName = slot.name.split(' + ')[0];
        const full = allDishesByName.get(baseName);
        (full?.ingredients || []).forEach((ing) => {
          const clean = ing.trim();
          if (clean && !map.has(clean)) map.set(clean, clean);
        });
      });
    });
    return Array.from(map.values()).slice(0, 24);
  }, [weekPlan, menuItems]);

  // Compute Monthly (4-Week) Categorized Grocery List
  const monthlyGroupedGroceries = React.useMemo(() => {
    const groups = {
      'Fresh Produce & Veggies': [],
      'Dairy, Eggs & Proteins': [],
      'Grains, Dal & Legumes': [],
      'Spices, Oils & Pantry': [],
    };
    if (!weekPlan?.days) return groups;

    const counts = new Map();
    const allDishesByName = new Map(menuItems.map((m) => [m.name, m]));

    weekPlan.days.forEach((d) => {
      [d.lunch, d.dinner].forEach((slot) => {
        if (!slot?.name) return;
        slot.name.split(' + ').forEach((part) => {
          const full = allDishesByName.get(part.trim());
          (full?.ingredients || []).forEach((ing) => {
            const clean = ing.trim();
            if (!clean) return;
            counts.set(clean, (counts.get(clean) || 0) + 1);
          });
        });
      });
    });

    counts.forEach((weeklyFreq, name) => {
      const lower = name.toLowerCase();
      const entry = { name, weeksNeeded: 4, monthlyFreq: weeklyFreq * 4 };
      if (/egg|chicken|fish|paneer|tofu|curd|milk|yogurt|cream|ricotta|parmesan|butter/.test(lower)) {
        groups['Dairy, Eggs & Proteins'].push(entry);
      } else if (/dal|rice|quinoa|oats|poha|flour|atta|pasta|penne|fusilli|noodle|rajma|chana|chickpea|bean|sprout|bread|roti|idli/.test(lower)) {
        groups['Grains, Dal & Legumes'].push(entry);
      } else if (/onion|tomato|spinach|palak|carrot|pea|matar|gobi|cauliflower|bhindi|okra|lauki|eggplant|baingan|methi|ginger|garlic|chili|coriander|cucumber|pepper|capsicum|broccoli|mushroom|lemon|mint/.test(lower)) {
        groups['Fresh Produce & Veggies'].push(entry);
      } else {
        groups['Spices, Oils & Pantry'].push(entry);
      }
    });

    return groups;
  }, [weekPlan, menuItems]);

  const totalMonthlyItems = Object.values(monthlyGroupedGroceries).reduce((s, arr) => s + arr.length, 0);

  return (
    <div className="app-shell">
      <CursorLightTrail />
      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <div className="brand-icon">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <div className="brand-title">Dalgorithm</div>
              <div className="brand-sub">Seasonal Menu & Macro ML Predictor</div>
            </div>
          </div>

          <nav className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'explore' ? 'active' : ''}`}
              onClick={() => setActiveTab('explore')}
            >
              <Search size={15} /> Explore
            </button>
            <button
              className={`nav-tab ${activeTab === 'predict' ? 'active' : ''}`}
              onClick={() => setActiveTab('predict')}
            >
              <Brain size={15} /> ML Predictor
            </button>
            <button
              className={`nav-tab ${activeTab === 'weekly' ? 'active' : ''}`}
              onClick={() => setActiveTab('weekly')}
            >
              <CalendarDays size={15} /> Weekly Plan
            </button>
            <button
              className={`nav-tab ${activeTab === 'grocery' ? 'active' : ''}`}
              onClick={() => setActiveTab('grocery')}
            >
              <ShoppingCart size={15} /> Grocery
            </button>
            <button
              className={`nav-tab ${activeTab === 'manage' ? 'active' : ''}`}
              onClick={() => setActiveTab('manage')}
            >
              <Edit3 size={15} /> Manage Menu
            </button>
          </nav>

          <div className="nav-actions">
            <span
              className="badge badge-season"
              style={{ padding: '0.32rem 0.55rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
              onClick={() => setActiveTab('weekly')}
              title="Sunday-to-Sunday weekly schedule countdown (auto-renews after Sunday)"
            >
              <Clock size={12} /> {sundayTimer.label}
            </span>
            <span
              className="badge badge-cat"
              style={{ padding: '0.32rem 0.55rem', whiteSpace: 'nowrap' }}
              title="Total dishes currently available in Dalgorithm"
            >
              {mlStatus?.sampleCount || menuItems.length} Dishes
            </span>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleOpenAddDish} style={{ whiteSpace: 'nowrap' }}>
              <PlusCircle size={14} /> Add Dish
            </button>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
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

        {/* ==================== TAB 1: EXPLORE & 3D TIFFIN ==================== */}
        {activeTab === 'explore' && (
          <>
            <HeroFoodShowcase
              currentSeason={season === 'All' ? detectCurrentSeason() : season}
              totalDishes={mlStatus?.sampleCount || menuItems.length || 40}
              onPredictClick={() => setActiveTab('predict')}
              onExploreClick={() => {
                document.getElementById('explore-menu-anchor')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            <Tiffin3DScroll
              currentSeason={season === 'All' ? detectCurrentSeason() : season}
              onQuickCategory={(cat) => setCategory(cat)}
            />

            <section id="explore-menu-anchor" className="hero-card scroll-reveal">
              <div className="hero-top">
                <div>
                  <h1>What kind of food do you want to eat today?</h1>
                  <p>
                    Showing <strong>{season === 'All' ? 'All-Season' : `${season} Local Market`}</strong> dishes across
                    Indian, Italian & Worldwide cuisines. Off-season veggies (like Sweet Corn in Winter) are automatically
                    filtered out!
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-secondary" onClick={() => setWheelOpen(true)}>
                    <Dices size={16} /> Spin Meal Wheel
                  </button>
                  <button className="btn btn-primary" onClick={() => setActiveTab('predict')}>
                    <Sparkles size={16} /> Ask Dalgorithm ML
                  </button>
                </div>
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
                  placeholder="Search dish name, ingredient, or mood..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select className="select-input" value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                {CUISINES.map((c) => (
                  <option key={c} value={c}>{c === 'All' ? 'All Cuisines' : c}</option>
                ))}
              </select>
              <select className="select-input" value={season} onChange={(e) => setSeason(e.target.value)}>
                {SEASONS.map((s) => (
                  <option key={s} value={s}>{s === 'All' ? 'All Seasons' : `${s} Market`}</option>
                ))}
              </select>
              <select className="select-input" value={mealType} onChange={(e) => setMealType(e.target.value)}>
                <option value="All">Lunch & Dinner</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
              <select className="select-input" value={dietType} onChange={(e) => setDietType(e.target.value)}>
                <option value="All">All Diets</option>
                <option value="Veg">Veg Only</option>
                <option value="Eggetarian">Veg + Eggs</option>
                <option value="Non-Veg">Non-Veg Only</option>
              </select>
              <select className="select-input" value={maxPrepTime} onChange={(e) => setMaxPrepTime(e.target.value)}>
                <option value="All">Any Cook Time</option>
                <option value="20">Quick (&le; 20 mins)</option>
              </select>
            </div>

            {/* What's in Your Fridge? Quick Matcher */}
            <div className="filter-bar" style={{ marginTop: '-0.5rem' }}>
              <Refrigerator size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <div className="search-input-wrap" style={{ flex: 1 }}>
                <input
                  style={{ paddingLeft: '0.85rem' }}
                  placeholder="What's in your fridge? (e.g. eggs, spinach, paneer, tomato, oats)"
                  value={fridgeInput}
                  onChange={(e) => setFridgeInput(e.target.value)}
                />
              </div>
              {['eggs', 'spinach', 'paneer', 'chicken', 'dal'].map((ing) => (
                <button
                  key={ing}
                  type="button"
                  className={`pill ${fridgeInput.toLowerCase().includes(ing) ? 'active' : ''}`}
                  onClick={() =>
                    setFridgeInput((prev) =>
                      prev.toLowerCase().includes(ing)
                        ? prev
                            .split(',')
                            .map((s) => s.trim())
                            .filter((s) => s && s.toLowerCase() !== ing)
                            .join(', ')
                        : prev.trim()
                        ? `${prev.trim()}, ${ing}`
                        : ing
                    )
                  }
                >
                  + {ing}
                </button>
              ))}
              {fridgeInput && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFridgeInput('')}>
                  Clear
                </button>
              )}
            </div>

            {loadingMenu ? (
              <p style={{ color: 'var(--muted)' }}>Loading Dalgorithm seasonal menu...</p>
            ) : visibleExploreItems.length === 0 ? (
              <div className="panel-card" style={{ textAlign: 'center', padding: '2rem' }}>
                <p>No dishes match those filters for {season}. Try switching Season or clearing filters.</p>
              </div>
            ) : (
              <div className="menu-grid">
                {visibleExploreItems.map((dish, idx) => {
                  const isSkipped = excludedIds.includes(String(dish._id));
                  return (
                  <article
                    key={dish._id}
                    className={`dish-card scroll-reveal ${isSkipped ? 'dish-card-skipped' : ''}`}
                    style={{
                      transitionDelay: `${Math.min(idx * 45, 280)}ms`,
                    }}
                  >
                    <label
                      className="skip-checkbox-corner"
                      title="Check to exclude from ML & Weekly Planner (shows in red)"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={isSkipped}
                        onChange={() => toggleExcludeDish(dish)}
                      />
                      <span style={{ color: isSkipped ? '#fca5a5' : '#ffffff' }}>
                        {isSkipped ? 'Not in ML' : "Don't suggest"}
                      </span>
                    </label>

                    <div
                      className="dish-thumb-wrap"
                      onClick={(e) => openDishWithAnim(dish, e)}
                      style={{ cursor: 'pointer' }}
                    >
                      <img
                        src={getDishImageUrl(dish)}
                        alt={dish.name}
                        className="dish-thumb"
                        loading="lazy"
                        onError={(e) => handleDishImageError(e, dish)}
                      />
                      <div className="dish-thumb-overlay">
                        <span className={dietBadgeClass(dish.dietType)}>{dish.dietType}</span>
                        <span className="badge badge-price">Est. ₹{dish.estimatedPrice || 90}</span>
                      </div>
                    </div>

                    <div className="dish-header">
                      <h3 className={`dish-title ${isSkipped ? 'dish-skipped-title' : ''}`}>
                        {dish.name}
                      </h3>
                    </div>

                    <div className="badge-row">
                      {dish.fridgeMatches > 0 && (
                        <span className="badge badge-veg">
                          Cook Now ({dish.fridgeMatches} fridge match{dish.fridgeMatches > 1 ? 'es' : ''})
                        </span>
                      )}
                      <span className="badge badge-cat">{dish.cuisine || 'Indian'}</span>
                      <span className="badge badge-cat">{dish.category}</span>
                      <span className="badge badge-season">
                        <Leaf size={11} /> {(dish.seasons || ['All-Season'])[0]}
                      </span>
                      <span className="badge badge-ml">{dish.predictedClass}</span>
                    </div>

                    {dish.localMarketNote && (
                      <p style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>{dish.localMarketNote}</p>
                    )}

                    <div className="macro-grid">
                      <div className="macro-cell"><strong>{dish.calories}</strong><span>kcal</span></div>
                      <div className="macro-cell"><strong>{dish.protein}g</strong><span>Protein</span></div>
                      <div className="macro-cell"><strong>{dish.carbs}g</strong><span>Carbs</span></div>
                      <div className="macro-cell"><strong>{dish.fat}g</strong><span>Fat</span></div>
                    </div>

                    <div className="dish-footer">
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <button className="btn btn-secondary btn-sm" onClick={(e) => openDishWithAnim(dish, e)}>
                          View Recipe
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => setBuyDish(dish)}
                          title="Buy missing ingredients on Blinkit / Zepto"
                        >
                          <ShoppingBag size={13} /> Buy
                        </button>
                      </div>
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
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ==================== TAB 2: ML MACRO PREDICTOR ==================== */}
        {activeTab === 'predict' && (
          <div className="ml-layout">
            <aside className="panel-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Dalgorithm ML Session</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                Predict according to <strong>Veg / Non-Veg</strong>, <strong>Season</strong>, <strong>Cuisine</strong>,
                and whether you want <strong>more protein</strong> or <strong>more fat</strong>.
              </p>

              {/* Quick Veg / Non-Veg Prediction Toggle */}
              <div className="form-group">
                <label>Diet Preference (Veg / Non-Veg)</label>
                <div className="pill-row" style={{ marginTop: 0 }}>
                  {[
                    { label: 'All', val: 'All' },
                    { label: 'Veg', val: 'Veg' },
                    { label: 'Veg + Eggs', val: 'Eggetarian' },
                    { label: 'Non-Veg', val: 'Non-Veg' },
                  ].map((d) => (
                    <button
                      key={d.val}
                      type="button"
                      className={`pill ${mlDietType === d.val ? 'active' : ''}`}
                      onClick={() => setMlDietType(d.val)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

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
                    <input type="number" className="form-control" value={targetProtein} onChange={(e) => setTargetProtein(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Target Carbs (g)</label>
                    <input type="number" className="form-control" value={targetCarbs} onChange={(e) => setTargetCarbs(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Target Fat (g)</label>
                    <input type="number" className="form-control" value={targetFat} onChange={(e) => setTargetFat(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Target Calories</label>
                    <input type="number" className="form-control" value={targetCalories} onChange={(e) => setTargetCalories(e.target.value)} />
                  </div>
                </div>
              )}

              <div className="form-row-2">
                <div className="form-group">
                  <label>Season (Local Market)</label>
                  <select className="form-control" value={mlSeason} onChange={(e) => setMlSeason(e.target.value)}>
                    {SEASONS.map((s) => (
                      <option key={s} value={s}>{s === 'All' ? 'All Seasons' : s}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Cuisine</label>
                  <select className="form-control" value={mlCuisine} onChange={(e) => setMlCuisine(e.target.value)}>
                    {CUISINES.map((c) => (
                      <option key={c} value={c}>{c === 'All' ? 'All Cuisines' : c}</option>
                    ))}
                  </select>
                </div>
              </div>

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
                  <label>Category</label>
                  <select className="form-control" value={mlCategory} onChange={(e) => setMlCategory(e.target.value)}>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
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
                <Brain size={16} /> {predicting ? 'Predicting...' : 'Predict Best Dishes'}
              </button>

              {mlStatus && (
                <div style={{ marginTop: '1.15rem', paddingTop: '0.9rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <strong style={{ fontSize: '0.84rem' }}>Dalgorithm ML Engine</strong>
                    <button className="btn btn-secondary btn-sm" onClick={handleRetrainModel}>
                      <RefreshCw size={13} /> Retrain
                    </button>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                    <div>Samples: {mlStatus.sampleCount} seasonal dishes</div>
                    <div>LOO-CV Accuracy: {mlStatus.accuracy}%</div>
                    <div>Active Season: {mlSeason}</div>
                  </div>
                </div>
              )}
            </aside>

            <section>
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.45rem' }}>Dalgorithm ML Recommendations</h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                    {mlDietType !== 'All' ? `${mlDietType} · ` : ''}
                    {mlSeason !== 'All' ? `${mlSeason} Market Available · ` : ''}
                    Ranked by macro-distance & category fit ({sortedPredictions.length} matches)
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => setWheelOpen(true)}>
                    <Dices size={14} /> Spin Wheel
                  </button>
                  {excludedIds.length > 0 && (
                    <button className="btn btn-secondary btn-sm" onClick={() => setExcludedIds([])}>
                      Restore {excludedIds.length} Skipped Dish{excludedIds.length > 1 ? 'es' : ''}
                    </button>
                  )}
                </div>
              </div>

              <div className="menu-grid">
                {sortedPredictions.map((dish, idx) => {
                  const isSkipped = excludedIds.includes(String(dish._id));
                  return (
                  <article
                    key={dish._id}
                    className={`dish-card scroll-reveal ${isSkipped ? 'dish-card-skipped' : ''}`}
                    style={{ transitionDelay: `${Math.min(idx * 45, 280)}ms` }}
                  >
                    <label
                      className="skip-checkbox-corner"
                      title="Check to mark red & move to end (excluded from Weekly Plan)"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={isSkipped}
                        onChange={() => toggleExcludeDish(dish)}
                      />
                      <span style={{ color: isSkipped ? '#fca5a5' : '#ffffff' }}>
                        {isSkipped ? 'Skipped' : "Don't suggest"}
                      </span>
                    </label>

                    <div className="dish-thumb-wrap" onClick={(e) => openDishWithAnim(dish, e)} style={{ cursor: 'pointer' }}>
                      <img
                        src={getDishImageUrl(dish)}
                        alt={dish.name}
                        className="dish-thumb"
                        loading="lazy"
                        onError={(e) => handleDishImageError(e, dish)}
                      />
                      <div className="dish-thumb-overlay">
                        <span className={dietBadgeClass(dish.dietType)}>{dish.dietType}</span>
                        <span className="badge badge-score">{dish.mlScore}% match</span>
                      </div>
                    </div>

                    <div className="dish-header">
                      <h3 className={`dish-title ${isSkipped ? 'dish-skipped-title' : ''}`}>{dish.name}</h3>
                      <span className="badge badge-price">₹{dish.estimatedPrice || 90}</span>
                    </div>

                    <div className="badge-row">
                      {dish.fridgeMatches > 0 && (
                        <span className="badge badge-veg">
                          Cook Now ({dish.fridgeMatches} fridge match{dish.fridgeMatches > 1 ? 'es' : ''})
                        </span>
                      )}
                      <span className="badge badge-cat">{dish.cuisine || 'Indian'}</span>
                      <span className="badge badge-season">{(dish.seasons || ['All-Season'])[0]}</span>
                      <span className="badge badge-ml">{dish.predictedClass}</span>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{dish.matchReason}</p>

                    <div className="macro-grid">
                      <div className="macro-cell"><strong>{dish.calories}</strong><span>kcal</span></div>
                      <div className="macro-cell"><strong>{dish.protein}g</strong><span>Protein</span></div>
                      <div className="macro-cell"><strong>{dish.carbs}g</strong><span>Carbs</span></div>
                      <div className="macro-cell"><strong>{dish.fat}g</strong><span>Fat</span></div>
                    </div>

                    <div className="dish-footer">
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <button className="btn btn-secondary btn-sm" onClick={(e) => openDishWithAnim(dish, e)}>
                          View Recipe
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => setBuyDish(dish)}
                          title="Buy missing ingredients"
                        >
                          <ShoppingBag size={13} /> Buy
                        </button>
                      </div>
                      <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>Fiber: {dish.fiber || 0}g</span>
                    </div>
                  </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== TAB 3: 7-DAY WEEKLY MENU + PDF ==================== */}
        {activeTab === 'weekly' && (
          <>
            <section className="hero-card">
              <div className="hero-top">
                <div>
                  <h1>Your 7-Day Seasonal Lunch & Dinner Plan</h1>
                  <p>
                    Generated by Dalgorithm ML using fresh <strong>{weekSeason}</strong> market ingredients across
                    Indian, Italian & Worldwide cuisines. Save to your account or export a Day-by-Day PDF schedule.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <select className="select-input" value={weekGoal} onChange={(e) => setWeekGoal(e.target.value)}>
                    <option value="balanced">Balanced Week</option>
                    <option value="high-protein">High-Protein Week</option>
                    <option value="low-fat">Less Fat / Low-Fat Week</option>
                    <option value="high-fat">Healthy-Fat Week</option>
                    <option value="low-carb">Low-Carb / Light Week</option>
                    <option value="high-fiber">High-Fiber Week</option>
                    <option value="weight-loss">Weight Loss Week</option>
                    <option value="muscle-gain">Muscle Gain Week</option>
                  </select>
                  <select className="select-input" value={weekDiet} onChange={(e) => setWeekDiet(e.target.value)}>
                    <option value="All">All Diets</option>
                    <option value="Veg">Veg Only</option>
                    <option value="Eggetarian">Veg + Eggs</option>
                    <option value="Non-Veg">Non-Veg Only</option>
                  </select>
                  <select className="select-input" value={weekCuisine} onChange={(e) => setWeekCuisine(e.target.value)}>
                    {CUISINES.map((c) => (
                      <option key={c} value={c}>{c === 'All' ? 'All Cuisines' : c}</option>
                    ))}
                  </select>
                  <select className="select-input" value={weekSeason} onChange={(e) => setWeekSeason(e.target.value)}>
                    {SEASONS.map((s) => (
                      <option key={s} value={s}>{s === 'All' ? 'All Seasons' : `${s} Market`}</option>
                    ))}
                  </select>
                  <button className="btn btn-primary" onClick={generateWeek}>
                    <RefreshCw size={15} /> Regenerate
                  </button>
                  <button className="btn btn-secondary" onClick={handleSaveWeeklyPlan}>
                    <BookmarkCheck size={15} /> Save Plan
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      downloadWeeklyPlanPdf(weekPlan, {
                        macroPriority: weekGoal,
                        dietType: weekDiet,
                        season: weekSeason,
                      })
                    }
                  >
                    <FileDown size={15} /> Download PDF
                  </button>
                </div>
              </div>

              {weekPlan?.weeklyAverages && (
                <div className="pill-row">
                  <span className="badge badge-cat">Daily Avg: {weekPlan.weeklyAverages.calories} kcal</span>
                  <span className="badge badge-veg">Protein: {weekPlan.weeklyAverages.protein}g / day</span>
                  <span className="badge badge-egg">Carbs: {weekPlan.weeklyAverages.carbs}g / day</span>
                  <span className="badge badge-ml">Fat: {weekPlan.weeklyAverages.fat}g / day</span>
                  <span className="badge badge-season">Fiber: {weekPlan.weeklyAverages.fiber}g / day</span>
                  <span className="badge badge-price">
                    Est. Week Cost: ₹{weekPlan.weeklyTotalPrice || weekPlan.weeklyAverages.estimatedPrice * 7 || 1200}
                  </span>
                </div>
              )}
            </section>

            {planNotice && <div className="alert alert-success">{planNotice}</div>}

            {weekPlan?.days && (
              <div className="week-grid">
                {weekPlan.days.map((d, dayIdx) => (
                  <div key={d.day} className="day-card">
                    <div className="day-header">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '1.15rem' }}>{d.day}</h3>
                        {d.modified && (
                          <span className="badge badge-modified" title="This day was manually changed in your week plan">
                            <AlertTriangle size={11} /> Changed
                          </span>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <span className="badge badge-cat">{d.dailyTotals.calories} kcal</span>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => regenerateDaySlot(dayIdx, 'both')}
                          title={`Regenerate ${d.day}`}
                        >
                          <RefreshCw size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="meal-slot">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                        <div className="meal-slot-label">Lunch • {d.lunch.category}</div>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{ padding: '0.15rem 0.45rem', fontSize: '0.68rem' }}
                          onClick={() => regenerateDaySlot(dayIdx, 'lunch', d.lunch._id)}
                          title="Not Include: skip this dish and pick another"
                        >
                          <Ban size={11} /> Not Include
                        </button>
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>{d.lunch.name}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                        P: {d.lunch.protein}g · C: {d.lunch.carbs}g · F: {d.lunch.fat}g · {d.lunch.calories} kcal · ₹{d.lunch.estimatedPrice || 85}
                      </div>
                    </div>

                    <div className="meal-slot" style={{ marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                        <div className="meal-slot-label">Dinner • {d.dinner.category}</div>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{ padding: '0.15rem 0.45rem', fontSize: '0.68rem' }}
                          onClick={() => regenerateDaySlot(dayIdx, 'dinner', d.dinner._id)}
                          title="Not Include: skip this dish and pick another"
                        >
                          <Ban size={11} /> Not Include
                        </button>
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>{d.dinner.name}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                        P: {d.dinner.protein}g · C: {d.dinner.carbs}g · F: {d.dinner.fat}g · {d.dinner.calories} kcal · ₹{d.dinner.estimatedPrice || 90}
                      </div>
                    </div>

                    <div style={{ fontSize: '0.76rem', color: 'var(--muted)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Est. ₹{d.dailyTotals.estimatedPrice || 175}</span>
                      <span>
                        Total: <strong>{d.dailyTotals.protein}g</strong> P · <strong>{d.dailyTotals.carbs}g</strong> C ·{' '}
                        <strong>{d.dailyTotals.fat}g</strong> F
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Smart Weekly Grocery List */}
            {weeklyGroceries.length > 0 && (
              <section className="panel-card" style={{ marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <CheckSquare size={18} style={{ color: 'var(--primary)' }} /> Smart Weekly Grocery Checklist
                    </h2>
                    <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                      Auto-compiled from your 7-day plan. Check off items you already have at home!
                    </p>
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const remaining = weeklyGroceries.filter((g) => !checkedGroceries[g]);
                      setBuyDish({ name: 'Weekly Dalgorithm Groceries', ingredients: remaining });
                    }}
                  >
                    <ShoppingBag size={14} /> Buy Missing on Blinkit / Zepto
                  </button>
                </div>
                <div className="grocery-grid">
                  {weeklyGroceries.map((item) => {
                    const done = Boolean(checkedGroceries[item]);
                    return (
                      <label
                        key={item}
                        className={`grocery-item ${done ? 'checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() =>
                            setCheckedGroceries((prev) => ({ ...prev, [item]: !prev[item] }))
                          }
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </section>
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
                      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setWeekPlan({ days: sp.days, macroPriority: sp.macroPriority })}
                        >
                          Load Into Planner
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => downloadWeeklyPlanPdf(sp)}
                        >
                          <FileDown size={13} /> PDF Schedule
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* ==================== TAB 4: UNIFIED GROCERY (CHECKLIST + MONTHLY) ==================== */}
        {activeTab === 'grocery' && (
          <section>
            <div className="pill-row" style={{ marginBottom: '1rem', marginTop: 0 }}>
              <button
                className={`pill ${grocerySubTab === 'checklist' ? 'active' : ''}`}
                onClick={() => setGrocerySubTab('checklist')}
              >
                Veg &amp; Non-Veg Checklist (Tick / Lock / Print)
              </button>
              <button
                className={`pill ${grocerySubTab === 'monthly' ? 'active' : ''}`}
                onClick={() => setGrocerySubTab('monthly')}
              >
                Monthly (4-Week) Grocery List
              </button>
            </div>

            {grocerySubTab === 'monthly' && (
              <>
            <div className="hero-card">
              <div className="hero-top">
                <div>
                  <h1>Monthly (4-Week) Grocery List</h1>
                  <p>
                    Compiled from your current <strong>{weekGoal.toUpperCase()}</strong> ({weekSeason} Market) schedule.
                    Stock up once a month or check off what&apos;s already in your kitchen.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      const lines = Object.entries(monthlyGroupedGroceries)
                        .filter(([, arr]) => arr.length > 0)
                        .map(([g, arr]) => `${g}:\n` + arr.map((i) => `- ${i.name} (x4 weeks)`).join('\n'))
                        .join('\n\n');
                      navigator.clipboard?.writeText(lines).catch(() => {});
                      showToast('Copied full Monthly Grocery List to clipboard!');
                    }}
                  >
                    <Copy size={15} /> Copy Monthly List
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      downloadMonthlyGroceryPdf(monthlyGroupedGroceries, {
                        season: weekSeason,
                        macroPriority: weekGoal,
                        monthlyCost: (weekPlan?.weeklyTotalPrice || 1400) * 4,
                      })
                    }
                  >
                    <FileDown size={15} /> Download Monthly PDF
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      const allItems = Object.values(monthlyGroupedGroceries)
                        .flat()
                        .map((i) => i.name)
                        .filter((name) => !checkedGroceries[name]);
                      setBuyDish({ name: 'Monthly Dalgorithm Groceries', ingredients: allItems });
                    }}
                  >
                    <ShoppingBag size={15} /> Buy Missing
                  </button>
                </div>
              </div>

              <div className="pill-row">
                <span className="badge badge-cat">{totalMonthlyItems} Unique Ingredients</span>
                <span className="badge badge-season">{weekSeason} Market Ready</span>
                <span className="badge badge-price">
                  Est. Monthly Food Budget: ₹{(weekPlan?.weeklyTotalPrice || 1400) * 4}
                </span>
              </div>
            </div>

            <div className="week-grid">
              {Object.entries(monthlyGroupedGroceries).map(([groupName, items]) => (
                <div key={groupName} className="panel-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>{groupName}</h3>
                    <span className="badge badge-cat">{items.length} items</span>
                  </div>
                  {items.length === 0 ? (
                    <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>No items in this category.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
                      {items.map((item) => {
                        const done = Boolean(checkedGroceries[item.name]);
                        return (
                          <label key={item.name} className={`grocery-item ${done ? 'checked' : ''}`}>
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() =>
                                setCheckedGroceries((prev) => ({ ...prev, [item.name]: !prev[item.name] }))
                              }
                            />
                            <span style={{ flex: 1 }}>{item.name}</span>
                            <span className="badge badge-cat" style={{ fontSize: '0.68rem' }}>
                              x{item.weeksNeeded}w
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
              </>
            )}

            {grocerySubTab === 'checklist' && (() => {
          const vegTicked = pantryVegItems.filter((i) => pantryTicked[i]);
          const nonVegTicked = pantryNonVegItems.filter((i) => pantryTicked[i]);
          const totalTicked = vegTicked.length + nonVegTicked.length;

          const toggleTick = (name) => {
            if (pantryLocked[name]) {
              showToast(`"${name}" is locked! Unlock it first to change.`);
              return;
            }
            setPantryTicked((prev) => ({ ...prev, [name]: !prev[name] }));
          };

          const toggleLock = (name) => {
            setPantryLocked((prev) => ({ ...prev, [name]: !prev[name] }));
          };

          const handlePrintTicked = () => {
            if (totalTicked === 0) {
              showToast('Please tick at least one Veg or Non-Veg item to print.');
              return;
            }
            const printWin = window.open('', '_blank', 'width=720,height=800');
            if (!printWin) return;
            printWin.document.write(`
              <html><head><title>Dalgorithm Grocery List</title>
              <style>
                body { font-family: Inter, Arial, sans-serif; padding: 28px; color: #1f2937; }
                h1 { color: #c2410c; margin-bottom: 4px; }
                h2 { margin-top: 20px; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; }
                ul { list-style: none; padding: 0; }
                li { padding: 6px 0; font-size: 15px; }
              </style></head><body>
              <h1>Dalgorithm — Selected Grocery List</h1>
              <p>Printed on ${new Date().toLocaleString()} · ${totalTicked} items selected</p>
              ${vegTicked.length > 0 ? `<h2>Veg Items (${vegTicked.length})</h2><ul>${vegTicked.map((i) => `<li>&#9745; ${i}</li>`).join('')}</ul>` : ''}
              ${nonVegTicked.length > 0 ? `<h2>Non-Veg Items (${nonVegTicked.length})</h2><ul>${nonVegTicked.map((i) => `<li>&#9745; ${i}</li>`).join('')}</ul>` : ''}
              <script>window.onload = () => { window.print(); }</script>
              </body></html>
            `);
            printWin.document.close();
          };

          return (
            <div>
              <div className="hero-card">
                <div className="hero-top">
                  <div>
                    <h1>Veg &amp; Non-Veg Grocery Checklist</h1>
                    <p>
                      Tick the items you want to buy, <strong>Lock</strong> important items so they stay pinned, and print
                      only the ticked list when you&apos;re ready!
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button className="btn btn-secondary" onClick={handlePrintTicked}>
                      <Printer size={15} /> Print Ticked List ({totalTicked})
                    </button>
                    <button
                      className="btn btn-primary"
                      disabled={totalTicked === 0}
                      onClick={() => downloadTickedGroceryPdf(vegTicked, nonVegTicked)}
                    >
                      <FileDown size={15} /> Download Ticked PDF
                    </button>
                    <button
                      className="btn btn-primary"
                      disabled={totalTicked === 0}
                      onClick={() =>
                        setBuyDish({
                          name: 'Selected Veg & Non-Veg Groceries',
                          ingredients: [...vegTicked, ...nonVegTicked],
                        })
                      }
                    >
                      <ShoppingBag size={15} /> Buy Selected
                    </button>
                  </div>
                </div>

                {/* Add custom item */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const trimmed = newPantryItem.trim();
                    if (!trimmed) return;
                    if (newPantryType === 'veg') {
                      if (!pantryVegItems.includes(trimmed)) setPantryVegItems((p) => [trimmed, ...p]);
                    } else {
                      if (!pantryNonVegItems.includes(trimmed)) setPantryNonVegItems((p) => [trimmed, ...p]);
                    }
                    setPantryTicked((prev) => ({ ...prev, [trimmed]: true }));
                    setNewPantryItem('');
                  }}
                  style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}
                >
                  <input
                    className="form-control"
                    style={{ flex: 1, minWidth: 200 }}
                    placeholder="Add custom grocery item..."
                    value={newPantryItem}
                    onChange={(e) => setNewPantryItem(e.target.value)}
                  />
                  <select
                    className="select-input"
                    value={newPantryType}
                    onChange={(e) => setNewPantryType(e.target.value)}
                  >
                    <option value="veg">Veg List</option>
                    <option value="nonveg">Non-Veg List</option>
                  </select>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <PlusCircle size={14} /> Add Item
                  </button>
                </form>
              </div>

              <div className="form-row-2" style={{ alignItems: 'start' }}>
                {/* Veg List */}
                <div className="panel-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <h2 style={{ fontSize: '1.25rem', color: 'var(--green)' }}>Veg Grocery List</h2>
                    <span className="badge badge-veg">{vegTicked.length} / {pantryVegItems.length} ticked</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {pantryVegItems.map((item) => {
                      const ticked = Boolean(pantryTicked[item]);
                      const locked = Boolean(pantryLocked[item]);
                      return (
                        <div
                          key={item}
                          className="grocery-item"
                          style={{ justifyContent: 'space-between', border: ticked ? '1px solid var(--green)' : '1px solid transparent' }}
                        >
                          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1 }}>
                            <input type="checkbox" checked={ticked} onChange={() => toggleTick(item)} />
                            <span style={{ fontWeight: ticked ? 600 : 400 }}>{item}</span>
                          </label>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '0.2rem 0.45rem' }}
                            onClick={() => toggleLock(item)}
                            title={locked ? 'Unlock item' : 'Lock item'}
                          >
                            {locked ? <Lock size={13} style={{ color: 'var(--primary)' }} /> : <Unlock size={13} />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Non-Veg List */}
                <div className="panel-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <h2 style={{ fontSize: '1.25rem', color: 'var(--danger)' }}>Non-Veg Grocery List</h2>
                    <span className="badge badge-nonveg">{nonVegTicked.length} / {pantryNonVegItems.length} ticked</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {pantryNonVegItems.map((item) => {
                      const ticked = Boolean(pantryTicked[item]);
                      const locked = Boolean(pantryLocked[item]);
                      return (
                        <div
                          key={item}
                          className="grocery-item"
                          style={{ justifyContent: 'space-between', border: ticked ? '1px solid var(--danger)' : '1px solid transparent' }}
                        >
                          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1 }}>
                            <input type="checkbox" checked={ticked} onChange={() => toggleTick(item)} />
                            <span style={{ fontWeight: ticked ? 600 : 400 }}>{item}</span>
                          </label>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '0.2rem 0.45rem' }}
                            onClick={() => toggleLock(item)}
                            title={locked ? 'Unlock item' : 'Lock item'}
                          >
                            {locked ? <Lock size={13} style={{ color: 'var(--primary)' }} /> : <Unlock size={13} />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
          </section>
        )}

        {/* ==================== TAB 6: MANAGE MENU (AUTH PROTECTED) ==================== */}
        {activeTab === 'manage' && (
          <section>
            {!user ? (
              <div className="panel-card" style={{ maxWidth: 520, margin: '2rem auto', textAlign: 'center', padding: '2.25rem' }}>
                <Lock size={38} style={{ color: 'var(--primary)', marginBottom: '0.75rem' }} />
                <h2 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>Account Required to Edit Menu</h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Anyone can browse recipes, run Dalgorithm ML predictions, and view weekly plans — but only signed-in
                  users with an account can add new dishes or modify the menu list.
                </p>
                <button className="btn btn-primary" onClick={() => setAuthModalOpen(true)}>
                  <LogIn size={16} /> Sign In or Create Account
                </button>
              </div>
            ) : (
              <>
                <div className="hero-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h1>Manage Dalgorithm Menu</h1>
                    <p>
                      Add new Indian, Italian, or Worldwide dishes with Carbs, Protein, Fat, Calories, Season & Local Market
                      notes — every save automatically retrains the ML model.
                    </p>
                  </div>
                  <button className="btn btn-primary" onClick={handleOpenAddDish}>
                    <PlusCircle size={16} /> Add New Dish
                  </button>
                </div>

                <div className="menu-grid">
                  {menuItems.map((dish, idx) => (
                    <article
                      key={dish._id}
                      className="dish-card scroll-reveal"
                      style={{ transitionDelay: `${Math.min(idx * 45, 280)}ms` }}
                    >
                      <div className="dish-thumb-wrap" onClick={(e) => openDishWithAnim(dish, e)} style={{ cursor: 'pointer' }}>
                        <img
                          src={getDishImageUrl(dish)}
                          alt={dish.name}
                          className="dish-thumb"
                          loading="lazy"
                          onError={(e) => handleDishImageError(e, dish)}
                        />
                        <div className="dish-thumb-overlay">
                          <span className={dietBadgeClass(dish.dietType)}>{dish.dietType}</span>
                          <span className="badge badge-ml">{dish.predictedClass}</span>
                        </div>
                      </div>

                      <div className="dish-header">
                        <h3 className={`dish-title ${excludedIds.includes(String(dish._id)) ? 'dish-skipped-title' : ''}`}>
                          {dish.name}
                        </h3>
                      </div>
                      <div className="badge-row">
                        <span className="badge badge-cat">{dish.cuisine || 'Indian'}</span>
                        <span className="badge badge-season">{(dish.seasons || ['All-Season'])[0]}</span>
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

      {/* Comprehensive Footer */}
      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="brand" style={{ marginBottom: '0.65rem' }}>
                <div className="brand-icon">
                  <UtensilsCrossed size={18} />
                </div>
                <div>
                  <div className="brand-title">Dalgorithm</div>
                  <div className="brand-sub">Seasonal Menu & Macro ML Predictor</div>
                </div>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', maxWidth: 320 }}>
                Smart daily lunch & dinner planning across Indian, Italian & Worldwide recipes — powered by seasonal
                local-market awareness, cost estimates, and ML macro optimization.
              </p>
            </div>

            <div className="footer-col">
              <h4>Navigation</h4>
              <ul className="footer-links">
                <li><button onClick={() => { setActiveTab('explore'); window.scrollTo(0, 0); }}>Explore & 3D Tiffin</button></li>
                <li><button onClick={() => { setActiveTab('predict'); window.scrollTo(0, 0); }}>ML Macro Predictor</button></li>
                <li><button onClick={() => { setActiveTab('weekly'); window.scrollTo(0, 0); }}>7-Day Weekly Menu</button></li>
                <li><button onClick={() => { setActiveTab('grocery'); window.scrollTo(0, 0); }}>Monthly Grocery List</button></li>
                <li><button onClick={() => { setActiveTab('manage'); window.scrollTo(0, 0); }}>Manage Menu (Account)</button></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Quick Macro Goals</h4>
              <ul className="footer-links">
                <li><button onClick={() => { setMacroPriority('high-protein'); setActiveTab('predict'); window.scrollTo(0, 0); }}>More Protein Dishes</button></li>
                <li><button onClick={() => { setMacroPriority('high-fat'); setActiveTab('predict'); window.scrollTo(0, 0); }}>More Healthy Fat</button></li>
                <li><button onClick={() => { setMacroPriority('low-carb'); setActiveTab('predict'); window.scrollTo(0, 0); }}>Low Carb / Light</button></li>
                <li><button onClick={() => { setMacroPriority('high-fiber'); setActiveTab('predict'); window.scrollTo(0, 0); }}>High Fiber</button></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Season & Tools</h4>
              <ul className="footer-links">
                <li><button onClick={() => { setSeason('Winter'); setActiveTab('explore'); window.scrollTo(0, 0); }}>Winter Market Menu</button></li>
                <li><button onClick={() => { setSeason('Summer'); setActiveTab('explore'); window.scrollTo(0, 0); }}>Summer Market Menu</button></li>
                <li><button onClick={() => downloadWeeklyPlanPdf(weekPlan, { macroPriority: weekGoal, dietType: weekDiet, season: weekSeason })}>Download Weekly PDF</button></li>
                <li><button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode</button></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Dalgorithm — Built with MERN + Machine Learning</span>
            <span>{mlStatus ? `ML Engine v${mlStatus.version} · ${mlStatus.sampleCount} Recipes · ${mlStatus.accuracy}% Accuracy` : 'Dalgorithm ML Ready'}</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />

      <DishModal
        dish={selectedDish}
        originRect={selectedDishOrigin}
        onClose={() => setSelectedDish(null)}
        canEdit={Boolean(user)}
        onEdit={handleOpenEditDish}
        onBuyIngredients={(d) => setBuyDish(d)}
      />

      <BuyIngredientsModal
        dish={buyDish}
        isOpen={Boolean(buyDish)}
        onClose={() => setBuyDish(null)}
      />

      <MealWheelModal
        isOpen={wheelOpen}
        onClose={() => setWheelOpen(false)}
        dishes={visibleExploreItems.length > 0 ? visibleExploreItems : menuItems}
        onSelectDish={(d) => openDishWithAnim(d, null)}
      />

      <MenuFormModal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        editingDish={editingDish}
        onSaved={(res) => {
          showToast(
            editingDish
              ? `Updated "${res.item.name}" & retrained Dalgorithm ML (${res.modelStats?.accuracy}% accuracy).`
              : `Added "${res.item.name}" & retrained Dalgorithm ML (${res.modelStats?.accuracy}% accuracy).`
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
