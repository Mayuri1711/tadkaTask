# TadkaTask AI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished single-page Indian kitchen cooking to-do list generator using rule-based AI logic, React, and Tailwind CSS.

**Architecture:** Single `App.jsx` file containing all state, generation logic, and UI. Tailwind handles all styling with a warm Indian kitchen color palette. No backend, no auth, no database — pure client-side.

**Tech Stack:** Vite, React 18, Tailwind CSS 3, no other dependencies.

---

## File Map

| File | Responsibility |
|------|---------------|
| `package.json` | Vite + React + Tailwind deps |
| `vite.config.js` | Vite config with React plugin |
| `tailwind.config.js` | Custom colors (saffron, turmeric, cream, etc.) |
| `index.html` | HTML shell, Google Fonts link |
| `src/main.jsx` | React root mount |
| `src/index.css` | Tailwind directives |
| `src/App.jsx` | All state, generation logic, UI sections |

---

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `tailwind.config.js`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/index.css`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "tadkatask",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "vite": "^5.0.0"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run in `M:\PromptWar\TadkaTask`:
```bash
npm install
```
Expected: `node_modules/` created, no errors.

- [ ] **Step 3: Create vite.config.js**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

- [ ] **Step 4: Create tailwind.config.js**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        saffron: '#FF9933',
        turmeric: '#E8A000',
        tomato: '#E53935',
        cream: '#FFF8F0',
        spicegreen: '#4CAF50',
        brownspice: '#795548',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 5: Create postcss.config.js**

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 6: Create index.html**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TadkaTask AI — Your Indian Kitchen To-Do List</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Create src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #FFF8F0;
  font-family: 'Inter', sans-serif;
}
```

- [ ] **Step 8: Create src/main.jsx**

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

- [ ] **Step 9: Create src/App.jsx with skeleton**

```jsx
export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <p className="text-center py-8 text-2xl">TadkaTask AI loading...</p>
    </div>
  )
}
```

- [ ] **Step 10: Verify dev server starts**

Run:
```bash
npm run dev
```
Expected: Vite starts at `http://localhost:5173`, browser shows "TadkaTask AI loading..."

- [ ] **Step 11: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Vite + React + Tailwind project"
```

---

## Task 2: Generation Logic

**Files:**
- Modify: `src/App.jsx` — add `generatePlan(formData, seed)` function above the component

- [ ] **Step 1: Add meal data constants and generatePlan function to App.jsx**

Replace the contents of `src/App.jsx` with:

```jsx
// ─── Generation Logic ────────────────────────────────────────────────────────

const QUICK_MEALS = {
  breakfast: ['Poha with chai', 'Besan chilla', 'Bread upma', 'Banana + milk', 'Overnight oats with nuts'],
  lunch: ['Curd rice', 'Dal rice', 'Roti roll with sabzi', 'Khichdi', 'Bread sabzi'],
  snack: ['Chai with biscuit', 'Roasted chana', 'Banana', 'Murmura', 'Peanut chikki'],
  dinner: ['Dal rice', 'Khichdi with curd', 'Roti with pickle + curd', 'Moong dal khichdi', 'Bread sabzi'],
}

const FULL_MEALS = {
  breakfast: ['Aloo paratha with curd', 'Poha with vegetables', 'Upma with chutney', 'Idli sambhar', 'Methi thepla'],
  lunch: ['Roti + aloo sabzi + dal + curd', 'Rice + rajma + salad', 'Paratha + chole', 'Rice + sambhar + papad', 'Thali with dal, sabzi, roti, rice'],
  snack: ['Chai with samosa', 'Poha', 'Dhokla', 'Bhel puri', 'Veg sandwich'],
  dinner: ['Dal tadka + jeera rice', 'Paneer sabzi + roti', 'Chole with rice or bhatura', 'Mix veg sabzi + dal + roti', 'Rajma chawal'],
}

const REGIONAL = {
  'Gujarati': {
    breakfast: ['Thepla with pickle', 'Poha', 'Khakhra with tea'],
    lunch: ['Gujarati dal + rice + shaak + roti', 'Khichdi + kadhi', 'Thepla + curd'],
    dinner: ['Kadhi chawal', 'Dal dhokli', 'Rotla + shaak'],
  },
  'Punjabi': {
    breakfast: ['Aloo paratha with white butter', 'Methi paratha with curd', 'Paneer paratha'],
    lunch: ['Chole with rice', 'Rajma chawal', 'Sarson da saag with makki roti'],
    dinner: ['Dal makhani + roti', 'Paneer butter masala + naan', 'Aloo gobi + roti'],
  },
  'South Indian': {
    breakfast: ['Idli with sambhar and chutney', 'Dosa with chutney', 'Upma with coconut chutney'],
    lunch: ['Rice + sambhar + rasam + papad', 'Curd rice with pickle', 'Lemon rice with papad'],
    dinner: ['Bisi bele bath', 'Ven pongal', 'Dosa with sambhar'],
  },
  'Maharashtrian': {
    breakfast: ['Poha with lemon and peanuts', 'Upma', 'Sabudana khichdi'],
    lunch: ['Varan bhat with ghee', 'Bhakri + pitla', 'Misal pav'],
    dinner: ['Amti + rice', 'Pithla bhakri', 'Puran poli with dal'],
  },
  'Street-food style': {
    breakfast: ['Vada pav', 'Misal pav', 'Poha'],
    lunch: ['Pav bhaji', 'Chole bhature', 'Bhel puri'],
    dinner: ['Pav bhaji', 'Dabeli', 'Dahi puri'],
  },
  'Student / bachelor style': {
    breakfast: ['Bread butter + chai', 'Instant poha', 'Banana + milk'],
    lunch: ['Maggi + boiled egg (or paneer)', 'Dal rice', 'Curd rice'],
    dinner: ['Dal tadka + rice', 'Khichdi', 'Roti + pickle + curd'],
  },
}

const PREFERENCE_FILTERS = {
  'Jain / No onion no garlic': ['chole', 'rajma', 'onion', 'garlic', 'sarson', 'makhani'],
  'High protein': ['paneer bhurji', 'besan chilla', 'chole', 'rajma', 'dal', 'sprouts chaat'],
  'Light food': ['khichdi', 'moong dal khichdi', 'curd rice', 'dalia', 'idli', 'upma'],
  'Kids friendly': ['aloo paratha', 'poha', 'dal rice', 'paneer sabzi', 'bread butter'],
  'Gym friendly': ['besan chilla', 'chole', 'dal', 'paneer bhurji', 'sprouts'],
  'Budget friendly': ['dal rice', 'khichdi', 'roti sabzi', 'poha', 'upma'],
}

const LEFTOVER_IDEAS = {
  rice: [
    'Turn leftover rice into lemon rice with curry leaves and peanuts',
    'Mix leftover rice with curd and salt for quick curd rice',
    'Make masala rice by adding tadka and vegetables to leftover rice',
    'Fry leftover rice with soy sauce and vegetables for Indo-Chinese fried rice',
  ],
  dal: [
    'Use leftover dal to make soft dal parathas',
    'Thin it down with water and make a simple dal soup',
    'Add a fresh tadka to leftover dal and serve as dal tadka',
    'Mix leftover dal with besan and make dal dhokla',
  ],
  roti: [
    'Tear rotis and make roti upma with onion, chilli and spices',
    'Roll leftover sabzi in roti for a quick roti roll',
    'Crumble roti, add bhel-style toppings for roti chivda',
    'Cut roti into pieces, top with cheese and veggies for roti pizza',
  ],
  sabzi: [
    'Stuff leftover sabzi into paratha for a quick stuffed paratha',
    'Mix leftover sabzi with rice for a one-pot meal',
    'Use leftover sabzi as sandwich filling with green chutney',
  ],
}

const PREP_REMINDERS_POOL = [
  'Soak chana tonight if you want chole tomorrow',
  'Knead dough in advance for morning paratha — keep in fridge',
  'Set curd tonight if milk is available',
  'Soak rajma overnight for tomorrow\'s dinner',
  'Keep dal soaking for 30 min before cooking to reduce cooker time',
  'Wash and chop vegetables tonight to speed up tomorrow\'s cooking',
  'Make extra roti today — use for tomorrow\'s roti roll',
  'Boil potatoes in advance, use for sabzi or paratha filling',
]

const GROCERY_POOL = [
  'Fresh coriander leaves',
  'Green chillies',
  'Lemon',
  'Cucumber',
  'Curd / dahi',
  'Onion',
  'Tomato',
  'Ginger',
  'Garlic',
  'Fresh curry leaves',
  'Mustard seeds',
  'Cumin / jeera',
  'Hing / asafoetida',
  'Turmeric powder',
  'Red chilli powder',
]

const TIPS_POOL = [
  'Cook dal and rice together in the pressure cooker to save time and gas.',
  'Make dry sabzi for tiffin and watery dal/rice for dinner — avoids lunchbox leakage.',
  'A small tadka of mustard seeds and curry leaves transforms any plain dish.',
  'Keep boiled potatoes in the fridge — they\'re the fastest way to make sabzi.',
  'Knead dough the night before and refrigerate. Fresh rotis in minutes next morning.',
  'Batch cook dal once for two meals — dal rice for lunch, dal paratha for dinner.',
  'Curd rice with a simple tadka is the fastest satisfying meal under 5 minutes.',
  'Adding a squeeze of lemon at the end brightens up any sabzi or rice dish.',
]

function pickAlternate(arr, seed, count = 1) {
  const offset = seed % Math.max(arr.length - count, 1)
  return arr.slice(offset, offset + count)
}

function detectLeftovers(leftoverText) {
  const lower = leftoverText.toLowerCase()
  const found = []
  if (lower.includes('rice')) found.push('rice')
  if (lower.includes('dal')) found.push('dal')
  if (lower.includes('roti')) found.push('roti')
  if (lower.includes('sabzi')) found.push('sabzi')
  return found
}

function getPreferenceSuggestions(preference, seed) {
  const meals = PREFERENCE_FILTERS[preference]
  if (!meals) return null
  return pickAlternate(meals, seed, 2)
}

function buildMealPlan(formData, seed) {
  const { dayType, cookingTime, meals, regionalStyle, foodPreference, leftovers } = formData
  const isQuick = dayType === 'Busy day' || dayType === 'Travel day' || dayType === 'College day'
    || cookingTime === '10 minutes' || cookingTime === '20 minutes'

  const regional = REGIONAL[regionalStyle]
  const base = isQuick ? QUICK_MEALS : FULL_MEALS
  const pool = regional || base

  const plan = []
  const mealsArr = Array.isArray(meals) ? meals : [meals]

  if (mealsArr.includes('Breakfast')) {
    const options = pool.breakfast || base.breakfast
    plan.push({ meal: 'Breakfast', dish: options[(seed) % options.length] })
  }
  if (mealsArr.includes('Lunch / Tiffin')) {
    const options = pool.lunch || base.lunch
    plan.push({ meal: 'Lunch / Tiffin', dish: options[(seed + 1) % options.length] })
  }
  if (mealsArr.includes('Evening Snack')) {
    const options = pool.snack || base.snack
    plan.push({ meal: 'Evening Snack', dish: options[(seed + 2) % options.length] })
  }
  if (mealsArr.includes('Dinner')) {
    const options = pool.dinner || base.dinner
    plan.push({ meal: 'Dinner', dish: options[(seed + 3) % options.length] })
  }

  // Backup option
  const backupPool = isQuick
    ? ['Khichdi with curd if you feel tired', 'Curd rice as a quick backup', 'Bread sabzi as emergency backup']
    : ['Dal rice as a reliable backup', 'Khichdi if energy is low', 'Roti with curd and pickle as quick fallback']
  plan.push({ meal: 'Backup Option', dish: backupPool[seed % backupPool.length] })

  return plan
}

function buildTodoList(formData, seed) {
  const { meals, ingredients, cookingTime, energyLevel } = formData
  const ingLower = ingredients.toLowerCase()
  const mealsArr = Array.isArray(meals) ? meals : [meals]
  const todos = []

  if (mealsArr.includes('Lunch / Tiffin') || mealsArr.includes('Breakfast')) {
    todos.push('Knead dough for 6–8 rotis')
  }
  if (ingLower.includes('dal') || ingLower.includes('rice')) {
    todos.push('Wash dal and rice thoroughly')
    todos.push('Start pressure cooker for dal (3–4 whistles)')
  }
  if (ingLower.includes('potato') || ingLower.includes('aloo')) {
    todos.push('Chop potato, onion, and tomato for sabzi')
    todos.push('Make dry aloo sabzi for tiffin')
  }
  if (ingLower.includes('paneer')) {
    todos.push('Crumble or chop paneer for bhurji or sabzi')
  }
  if (mealsArr.includes('Lunch / Tiffin')) {
    todos.push('Pack tiffin with sabzi + roti + curd')
  }
  if (mealsArr.includes('Dinner')) {
    todos.push('Set rice to cook for dinner')
    todos.push('Prepare fresh tadka for dal before serving')
  }
  if (energyLevel === 'Low energy') {
    todos.push('Set out all ingredients in one go to avoid multiple trips')
  }
  if (energyLevel === 'Full energy') {
    todos.push('Make extra sabzi — use for tomorrow\'s tiffin')
    todos.push('Prepare salad: cucumber, tomato, lemon, salt')
  }

  todos.push('Clean up counter as you cook to avoid end-of-meal mess')
  return todos
}

function buildTimeline(formData) {
  const { cookingTime, meals } = formData
  const mealsArr = Array.isArray(meals) ? meals : [meals]
  const time = parseInt(cookingTime) || 30

  if (time <= 10) {
    return [
      { time: '0–3 min', task: 'Boil water for chai or get ingredients out' },
      { time: '3–8 min', task: 'Make poha / curd rice / bread sabzi' },
      { time: '8–10 min', task: 'Plate, pack or serve' },
    ]
  }
  if (time <= 20) {
    return [
      { time: '0–5 min', task: 'Wash dal/rice or gather all ingredients' },
      { time: '5–12 min', task: 'Chop vegetables and start cooker or tadka pan' },
      { time: '12–18 min', task: 'Cook sabzi or finish dal' },
      { time: '18–20 min', task: 'Pack tiffin or serve in bowls' },
    ]
  }
  if (time <= 30) {
    return [
      { time: '0–5 min', task: 'Wash dal/rice and gather ingredients' },
      { time: '5–15 min', task: 'Chop potato, onion, tomato — start cooker' },
      { time: '15–25 min', task: 'Make sabzi on medium flame' },
      { time: '25–30 min', task: mealsArr.includes('Lunch / Tiffin') ? 'Pack tiffin, keep dinner ready to reheat' : 'Plate dinner, add fresh coriander' },
    ]
  }
  return [
    { time: '0–5 min', task: 'Wash dal/rice, soak if needed, gather all ingredients' },
    { time: '5–15 min', task: 'Chop all vegetables, knead dough if making roti' },
    { time: '15–30 min', task: 'Cook dal in cooker, start sabzi on side burner' },
    { time: '30–40 min', task: 'Make rotis on tawa, finish sabzi' },
    { time: '40–45 min', task: 'Plate, garnish with coriander, serve hot' },
  ]
}

function buildLeftoverIdeas(leftoverText) {
  const detected = detectLeftovers(leftoverText)
  const ideas = []
  detected.forEach(key => {
    if (LEFTOVER_IDEAS[key]) ideas.push(...LEFTOVER_IDEAS[key].slice(0, 2))
  })
  if (ideas.length === 0) {
    ideas.push('No specific leftovers mentioned — plan to use tonight\'s dal for tomorrow\'s paratha')
    ideas.push('Cook extra rice today for quick curd rice tomorrow')
  }
  return ideas
}

function buildGroceryList(formData, seed) {
  const { ingredients, meals, foodPreference } = formData
  const ingLower = ingredients.toLowerCase()
  const needed = []

  if (!ingLower.includes('coriander') && !ingLower.includes('dhaniya')) needed.push('Fresh coriander leaves')
  if (!ingLower.includes('lemon') && !ingLower.includes('nimbu')) needed.push('Lemon')
  if (!ingLower.includes('green chilli')) needed.push('Green chillies')
  if (!ingLower.includes('curd') && !ingLower.includes('dahi')) needed.push('Curd / dahi')
  if (!ingLower.includes('ginger')) needed.push('Ginger (adrak)')
  if (foodPreference !== 'Jain / No onion no garlic' && !ingLower.includes('garlic')) {
    needed.push('Garlic (lehsun)')
  }

  // Pad to at least 5 items with rotational grocery pool items
  const extras = GROCERY_POOL.filter(g => !needed.includes(g))
  let i = seed % extras.length
  while (needed.length < 5) {
    needed.push(extras[i % extras.length])
    i++
  }

  return needed.slice(0, 7)
}

function generatePlan(formData, seed = 0) {
  const prepReminders = [
    PREP_REMINDERS_POOL[(seed) % PREP_REMINDERS_POOL.length],
    PREP_REMINDERS_POOL[(seed + 2) % PREP_REMINDERS_POOL.length],
    PREP_REMINDERS_POOL[(seed + 4) % PREP_REMINDERS_POOL.length],
  ]

  return {
    mealPlan: buildMealPlan(formData, seed),
    todoList: buildTodoList(formData, seed),
    timeline: buildTimeline(formData),
    prepReminders,
    leftoverIdeas: buildLeftoverIdeas(formData.leftovers),
    groceryList: buildGroceryList(formData, seed),
    quickTip: TIPS_POOL[seed % TIPS_POOL.length],
  }
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <p className="text-center py-8 text-2xl">Logic loaded ✓</p>
    </div>
  )
}
```

- [ ] **Step 2: Verify app still loads**

Run `npm run dev`, open browser. Should show "Logic loaded ✓".

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add rule-based meal generation logic"
```

---

## Task 3: State and Form Defaults

**Files:**
- Modify: `src/App.jsx` — replace App component with state + form data

- [ ] **Step 1: Replace App component with state setup**

Replace the `export default function App()` section (keep all logic above it) with:

```jsx
const DEFAULT_FORM = {
  dayType: 'Busy day',
  cookingTime: '30 minutes',
  meals: ['Lunch / Tiffin', 'Dinner'],
  ingredients: 'rice, dal, potato, onion, tomato, curd, wheat flour',
  leftovers: 'leftover rice',
  peopleCount: '2 people',
  foodPreference: 'Vegetarian',
  regionalStyle: 'Simple Indian home-style',
  energyLevel: 'Medium energy',
}

export default function App() {
  const [formData, setFormData] = React.useState(DEFAULT_FORM)
  const [output, setOutput] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [regenerateCount, setRegenerateCount] = React.useState(0)
  const [checkedTodos, setCheckedTodos] = React.useState([])

  function handleField(field, value) {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  function toggleMeal(meal) {
    setFormData(prev => {
      const meals = prev.meals.includes(meal)
        ? prev.meals.filter(m => m !== meal)
        : [...prev.meals, meal]
      return { ...prev, meals }
    })
  }

  function addChip(field, value) {
    setFormData(prev => {
      const current = prev[field]
      if (current.toLowerCase().includes(value.toLowerCase())) return prev
      const updated = current ? `${current}, ${value}` : value
      return { ...prev, [field]: updated }
    })
  }

  async function handleGenerate() {
    setLoading(true)
    setCheckedTodos([])
    await new Promise(r => setTimeout(r, 1000))
    setOutput(generatePlan(formData, regenerateCount))
    setLoading(false)
  }

  async function handleRegenerate() {
    setLoading(true)
    setCheckedTodos([])
    const nextSeed = regenerateCount + 1
    setRegenerateCount(nextSeed)
    await new Promise(r => setTimeout(r, 800))
    setOutput(generatePlan(formData, nextSeed))
    setLoading(false)
  }

  function handleClear() {
    setFormData(DEFAULT_FORM)
    setOutput(null)
    setCheckedTodos([])
    setRegenerateCount(0)
  }

  function handleCopy() {
    if (!output) return
    const text = [
      '🍽️ TODAY\'S MEAL PLAN',
      ...output.mealPlan.map(m => `• ${m.meal}: ${m.dish}`),
      '',
      '✅ COOKING TO-DO LIST',
      ...output.todoList.map(t => `• ${t}`),
      '',
      '⏱️ SMART TIMELINE',
      ...output.timeline.map(t => `${t.time}: ${t.task}`),
      '',
      '🔔 PREP REMINDERS',
      ...output.prepReminders.map(r => `• ${r}`),
      '',
      '♻️ LEFTOVER IDEAS',
      ...output.leftoverIdeas.map(i => `• ${i}`),
      '',
      '🛒 GROCERY LIST',
      ...output.groceryList.map(g => `• ${g}`),
      '',
      `💡 QUICK TIP: ${output.quickTip}`,
      '',
      'Generated by TadkaTask AI — tadkatask.app',
    ].join('\n')

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  function toggleTodo(index) {
    setCheckedTodos(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    )
  }

  return (
    <div className="min-h-screen bg-cream font-body">
      <p className="text-center py-8 text-2xl text-brownspice">State ready ✓ meals: {formData.meals.join(', ')}</p>
    </div>
  )
}
```

- [ ] **Step 2: Add React import at top of file**

Add as very first line of `src/App.jsx`:
```jsx
import React, { useState } from 'react'
```

Then update all `React.useState` calls to just `useState`:

```jsx
const [formData, setFormData] = useState(DEFAULT_FORM)
const [output, setOutput] = useState(null)
const [loading, setLoading] = useState(false)
const [copied, setCopied] = useState(false)
const [regenerateCount, setRegenerateCount] = useState(0)
const [checkedTodos, setCheckedTodos] = useState([])
```

- [ ] **Step 3: Verify state displays correctly**

Open browser. Should show "State ready ✓ meals: Lunch / Tiffin, Dinner".

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add form state with defaults and handlers"
```

---

## Task 4: Hero Section

**Files:**
- Modify: `src/App.jsx` — replace placeholder return with Hero + outer layout

- [ ] **Step 1: Replace return statement with Hero section**

Replace the entire `return (...)` block with:

```jsx
  const outputRef = React.useRef(null)

  function scrollToForm() {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-cream font-body">
      {/* MVP Badge */}
      <div className="fixed top-3 right-3 z-50 bg-tomato text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
        MVP Demo
      </div>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron via-turmeric to-amber-100 py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-5xl mb-3">🍳</div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white drop-shadow mb-3">
            TadkaTask AI
          </h1>
          <p className="text-white/90 text-lg font-semibold mb-2">
            Your daily Indian kitchen to-do list, generated in seconds.
          </p>
          <p className="text-white/80 text-sm mb-8 max-w-md mx-auto">
            Tell us your schedule, ingredients, and cooking time. We'll suggest what to cook,
            what to prep, what to reuse, and what to buy.
          </p>
          <button
            onClick={scrollToForm}
            className="bg-white text-saffron font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 text-base"
          >
            Start Planning →
          </button>
        </div>
        {/* Decorative spice dots */}
        <div className="absolute top-6 left-8 text-3xl opacity-20 rotate-12">🌶️</div>
        <div className="absolute bottom-8 right-10 text-3xl opacity-20 -rotate-12">🌿</div>
        <div className="absolute top-12 right-20 text-2xl opacity-20 rotate-6">✨</div>
      </section>

      {/* ── Form Section (placeholder) ── */}
      <section id="form-section" className="max-w-3xl mx-auto px-4 py-12">
        <p className="text-brownspice text-center">Form coming next...</p>
      </section>

      {/* ── Footer ── */}
      <footer className="text-center py-8 text-brownspice/60 text-sm border-t border-amber-100 mt-8">
        Built for Indian kitchens, busy days, and last-minute dinner confusion. 🍽️
      </footer>
    </div>
  )
```

- [ ] **Step 2: Verify hero renders**

Browser should show saffron gradient hero with title, tagline, and "Start Planning →" button.

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add hero section with gradient and CTA"
```

---

## Task 5: Input Form

**Files:**
- Modify: `src/App.jsx` — replace form placeholder with full form

- [ ] **Step 1: Replace the form placeholder section**

Find `{/* ── Form Section (placeholder) ── */}` and replace with:

```jsx
      {/* ── Form Section ── */}
      <section id="form-section" className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold text-brownspice mb-1 text-center">Plan Your Kitchen Day</h2>
        <p className="text-center text-brownspice/60 text-sm mb-8">Fill in your details and we'll handle the rest.</p>

        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 space-y-6">

          {/* Row 1: Day Type + Cooking Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Day Type</label>
              <select value={formData.dayType} onChange={e => handleField('dayType', e.target.value)}
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron">
                {['Busy day','Normal day','Lazy day','Work from home','College day','Travel day','Weekend'].map(o =>
                  <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Cooking Time</label>
              <select value={formData.cookingTime} onChange={e => handleField('cookingTime', e.target.value)}
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron">
                {['10 minutes','20 minutes','30 minutes','45 minutes','1 hour'].map(o =>
                  <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Meals Needed */}
          <div>
            <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-2">Meals Needed</label>
            <div className="flex flex-wrap gap-2">
              {['Breakfast','Lunch / Tiffin','Evening Snack','Dinner'].map(meal => (
                <button key={meal} onClick={() => toggleMeal(meal)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    formData.meals.includes(meal)
                      ? 'bg-saffron text-white border-saffron shadow-sm'
                      : 'bg-cream text-brownspice border-amber-200 hover:border-saffron'
                  }`}>
                  {meal}
                </button>
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Ingredients Available</label>
            <textarea value={formData.ingredients} onChange={e => handleField('ingredients', e.target.value)}
              placeholder="Example: rice, dal, potato, onion, tomato, curd, paneer, wheat flour"
              rows={2}
              className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron resize-none" />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {['rice','dal','roti','paneer','potato','onion','tomato','curd','poha','besan','wheat flour'].map(chip => (
                <button key={chip} onClick={() => addChip('ingredients', chip)}
                  className="text-xs px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full text-brownspice hover:bg-saffron hover:text-white hover:border-saffron transition-colors">
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Leftovers */}
          <div>
            <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Leftovers</label>
            <textarea value={formData.leftovers} onChange={e => handleField('leftovers', e.target.value)}
              placeholder="Example: leftover rice, dal, roti, sabzi"
              rows={2}
              className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron resize-none" />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {['leftover rice','leftover dal','leftover roti','leftover sabzi'].map(chip => (
                <button key={chip} onClick={() => addChip('leftovers', chip)}
                  className="text-xs px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full text-brownspice hover:bg-spicegreen hover:text-white hover:border-spicegreen transition-colors">
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: People Count + Food Preference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">People Count</label>
              <select value={formData.peopleCount} onChange={e => handleField('peopleCount', e.target.value)}
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron">
                {['1 person','2 people','Family of 3','Family of 4','Family of 5+'].map(o =>
                  <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Food Preference</label>
              <select value={formData.foodPreference} onChange={e => handleField('foodPreference', e.target.value)}
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron">
                {['Vegetarian','Jain / No onion no garlic','High protein','Light food','Budget friendly','Kids friendly','Gym friendly','No preference'].map(o =>
                  <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Row 3: Regional Style + Energy Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Regional Style</label>
              <select value={formData.regionalStyle} onChange={e => handleField('regionalStyle', e.target.value)}
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron">
                {['Simple Indian home-style','Gujarati','Punjabi','South Indian','Maharashtrian','Street-food style','Student / bachelor style'].map(o =>
                  <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Energy Level</label>
              <select value={formData.energyLevel} onChange={e => handleField('energyLevel', e.target.value)}
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron">
                {['Low energy','Medium energy','Full energy'].map(o =>
                  <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Generate Button */}
          <button onClick={handleGenerate} disabled={loading || formData.meals.length === 0}
            className="w-full bg-gradient-to-r from-saffron to-turmeric text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-200 text-base disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? '⏳ Thinking like an Indian mom…' : '✨ Generate My Cooking Plan'}
          </button>
        </div>
      </section>
```

- [ ] **Step 2: Verify form renders with defaults pre-filled**

Browser should show form with all 9 fields, chips, and the generate button.

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add complete input form with chips and all fields"
```

---

## Task 6: Output Cards

**Files:**
- Modify: `src/App.jsx` — add output section after form section, before footer

- [ ] **Step 1: Add output section**

Find the `{/* ── Footer ── */}` comment and insert before it:

```jsx
      {/* ── Loading State ── */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="text-5xl animate-bounce">🍳</div>
          <p className="text-brownspice font-semibold text-lg animate-pulse">Thinking like an Indian mom…</p>
        </div>
      )}

      {/* ── Output Section ── */}
      {output && !loading && (
        <section ref={outputRef} className="max-w-3xl mx-auto px-4 pb-12">
          <h2 className="font-display text-2xl font-bold text-brownspice mb-6 text-center">Your Cooking Plan 🎉</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Meal Plan */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5 sm:col-span-2">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3">🍽️ Today's Meal Plan</h3>
              <div className="space-y-2">
                {output.mealPlan.map((item, i) => (
                  <div key={i} className={`flex gap-3 items-start p-2 rounded-lg ${item.meal === 'Backup Option' ? 'bg-amber-50' : 'bg-cream'}`}>
                    <span className="text-xs font-semibold text-saffron bg-saffron/10 px-2 py-0.5 rounded-full whitespace-nowrap mt-0.5">{item.meal}</span>
                    <span className="text-sm text-gray-700">{item.dish}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* To-Do List */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3">✅ Cooking To-Do List</h3>
              <ul className="space-y-2">
                {output.todoList.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 cursor-pointer" onClick={() => toggleTodo(i)}>
                    <span className={`w-4 h-4 mt-0.5 flex-shrink-0 rounded border-2 flex items-center justify-center text-xs transition-all ${
                      checkedTodos.includes(i) ? 'bg-spicegreen border-spicegreen text-white' : 'border-amber-300'
                    }`}>
                      {checkedTodos.includes(i) ? '✓' : ''}
                    </span>
                    <span className={`text-sm transition-all ${checkedTodos.includes(i) ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3">⏱️ Smart Timeline</h3>
              <div className="space-y-2">
                {output.timeline.map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="text-xs font-bold text-turmeric bg-turmeric/10 px-2 py-0.5 rounded-full whitespace-nowrap mt-0.5 min-w-fit">{step.time}</span>
                    <span className="text-sm text-gray-700">{step.task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prep Reminders */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3">🔔 Prep Reminders</h3>
              <ul className="space-y-1.5">
                {output.prepReminders.map((r, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2"><span className="text-saffron">•</span>{r}</li>
                ))}
              </ul>
            </div>

            {/* Leftover Ideas */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3">♻️ Leftover Ideas</h3>
              <ul className="space-y-1.5">
                {output.leftoverIdeas.map((idea, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2"><span className="text-spicegreen">•</span>{idea}</li>
                ))}
              </ul>
            </div>

            {/* Grocery List */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3">🛒 Grocery List</h3>
              <ul className="space-y-1.5">
                {output.groceryList.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2"><span className="text-tomato">•</span>{item}</li>
                ))}
              </ul>
            </div>

            {/* Quick Tip */}
            <div className="bg-gradient-to-r from-amber-50 to-saffron/10 rounded-2xl shadow-sm border border-saffron/20 p-5 sm:col-span-2">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-2">💡 Quick Kitchen Tip</h3>
              <p className="text-sm text-gray-700 italic">"{output.quickTip}"</p>
            </div>

          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <button onClick={handleCopy}
              className="flex items-center gap-2 px-5 py-2.5 bg-spicegreen text-white rounded-xl font-medium text-sm shadow hover:shadow-md hover:scale-[1.02] transition-all">
              {copied ? '✓ Copied!' : '📋 Copy Plan'}
            </button>
            <button onClick={handleRegenerate} disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 bg-saffron text-white rounded-xl font-medium text-sm shadow hover:shadow-md hover:scale-[1.02] transition-all disabled:opacity-50">
              🔄 Regenerate
            </button>
            <button onClick={handleClear}
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-brownspice border border-amber-200 rounded-xl font-medium text-sm shadow hover:shadow-md hover:scale-[1.02] transition-all">
              🗑️ Clear Form
            </button>
          </div>
        </section>
      )}
```

- [ ] **Step 2: Make the page scroll to output after generation**

After `setOutput(generatePlan(formData, regenerateCount))` in `handleGenerate`, add:
```jsx
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
```

Same for `handleRegenerate` after `setOutput(generatePlan(formData, nextSeed))`.

- [ ] **Step 3: Verify full flow**

1. Open browser, defaults are pre-filled
2. Click "Generate My Cooking Plan" → loading spinner shows → output cards appear
3. Click a to-do item → checkbox toggles with strikethrough
4. Click Regenerate → slightly different plan
5. Click Copy Plan → "Copied!" feedback
6. Click Clear Form → output disappears, form resets

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx
git commit -m "feat: add full output cards with todo checkboxes, copy, regenerate, clear"
```

---

## Task 7: Polish and Mobile Responsiveness

**Files:**
- Modify: `src/App.jsx` — minor spacing, animation, and mobile tweaks
- Modify: `src/index.css` — smooth scroll + selection highlight

- [ ] **Step 1: Add smooth scroll to index.css**

Add to `src/index.css` after the tailwind directives:
```css
html {
  scroll-behavior: smooth;
}

::selection {
  background-color: #FF993340;
}

/* Custom checkbox accent */
input[type="checkbox"] {
  accent-color: #4CAF50;
}
```

- [ ] **Step 2: Verify mobile layout**

In browser DevTools, switch to iPhone SE (375px wide). Verify:
- Form fields stack to single column
- Chip buttons wrap cleanly
- Generate button is full width
- Output cards stack to single column
- Action buttons wrap and remain usable

- [ ] **Step 3: Final build check**

```bash
npm run build
```
Expected: `dist/` folder created, no errors.

- [ ] **Step 4: Final commit**

```bash
git add src/index.css
git commit -m "feat: polish — smooth scroll, selection color, mobile verified"
```

---

## Verification Checklist

- [ ] `npm run dev` → app loads at localhost
- [ ] Default values pre-filled in form
- [ ] Click Generate → 1s loading → 7 output cards appear
- [ ] Meal plan reflects selected meals (Lunch + Dinner by default)
- [ ] To-do checkboxes toggle with strikethrough on click
- [ ] Regenerate → plan differs from first generation
- [ ] Copy Plan → "Copied!" toast → clipboard has formatted text
- [ ] Clear Form → output hidden, form back to defaults
- [ ] Change to South Indian → dosa/idli appear in meal plan
- [ ] Add leftover rice chip → lemon rice in leftover ideas
- [ ] Mobile (375px) → single column, usable
- [ ] `npm run build` → no errors
