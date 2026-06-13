import React, { useState, useRef } from 'react'

// ─── Generation Logic ─────────────────────────────────────────────────────────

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
    snack: ['Fafda with chutney', 'Khakhra', 'Chivda'],
    dinner: ['Kadhi chawal', 'Dal dhokli', 'Rotla + shaak'],
  },
  'Punjabi': {
    breakfast: ['Aloo paratha with white butter', 'Methi paratha with curd', 'Paneer paratha'],
    lunch: ['Chole with rice', 'Rajma chawal', 'Sarson da saag with makki roti'],
    snack: ['Lassi', 'Pakoda with chai', 'Mathri'],
    dinner: ['Dal makhani + roti', 'Paneer butter masala + naan', 'Aloo gobi + roti'],
  },
  'South Indian': {
    breakfast: ['Idli with sambhar and chutney', 'Dosa with chutney', 'Upma with coconut chutney'],
    lunch: ['Rice + sambhar + rasam + papad', 'Curd rice with pickle', 'Lemon rice with papad'],
    snack: ['Medu vada', 'Murukku with chai', 'Banana chips'],
    dinner: ['Bisi bele bath', 'Ven pongal', 'Dosa with sambhar'],
  },
  'Maharashtrian': {
    breakfast: ['Poha with lemon and peanuts', 'Upma', 'Sabudana khichdi'],
    lunch: ['Varan bhat with ghee', 'Bhakri + pitla', 'Misal pav'],
    snack: ['Chivda', 'Kanda bhaji', 'Shev'],
    dinner: ['Amti + rice', 'Pithla bhakri', 'Puran poli with dal'],
  },
  'Street-food style': {
    breakfast: ['Vada pav', 'Misal pav', 'Poha'],
    lunch: ['Pav bhaji', 'Chole bhature', 'Bhel puri'],
    snack: ['Sev puri', 'Dahi puri', 'Ragda pattice'],
    dinner: ['Pav bhaji', 'Dabeli', 'Dahi puri'],
  },
  'Student / bachelor style': {
    breakfast: ['Bread butter + chai', 'Instant poha', 'Banana + milk'],
    lunch: ['Maggi + boiled egg (or paneer)', 'Dal rice', 'Curd rice'],
    snack: ['Biscuits + chai', 'Roasted chana', 'Banana'],
    dinner: ['Dal tadka + rice', 'Khichdi', 'Roti + pickle + curd'],
  },
}

const LEFTOVER_IDEAS = {
  rice: [
    'Turn leftover rice into lemon rice with curry leaves and peanuts',
    'Mix leftover rice with curd and salt for quick curd rice',
    'Make masala rice by adding tadka and vegetables to leftover rice',
    'Fry leftover rice with soy sauce and veggies for quick fried rice',
  ],
  dal: [
    'Use leftover dal to make soft dal parathas',
    'Thin it with water and make a warming dal soup',
    'Add a fresh tadka to leftover dal and serve as dal tadka',
    'Mix leftover dal with besan to make dal dhokla',
  ],
  roti: [
    'Tear rotis and make roti upma with onion, chilli and spices',
    'Roll leftover sabzi inside roti for a quick roll',
    'Crumble roti, add bhel-style toppings for roti chivda',
    'Cut roti into triangles, top with cheese and veggies for roti pizza',
  ],
  sabzi: [
    'Stuff leftover sabzi into paratha for a quick stuffed paratha',
    'Mix leftover sabzi with rice for an easy one-pot meal',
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

function detectLeftovers(leftoverText) {
  const lower = leftoverText.toLowerCase()
  const found = []
  if (lower.includes('rice')) found.push('rice')
  if (lower.includes('dal')) found.push('dal')
  if (lower.includes('roti')) found.push('roti')
  if (lower.includes('sabzi')) found.push('sabzi')
  return found
}

function buildMealPlan(formData, seed) {
  const { dayType, cookingTime, meals, regionalStyle } = formData
  const isQuick = ['Busy day', 'Travel day', 'College day'].includes(dayType)
    || ['10 minutes', '20 minutes'].includes(cookingTime)

  const regional = REGIONAL[regionalStyle]
  const base = isQuick ? QUICK_MEALS : FULL_MEALS
  const pool = regional || base

  const plan = []
  const mealsArr = Array.isArray(meals) ? meals : [meals]

  if (mealsArr.includes('Breakfast')) {
    const opts = pool.breakfast || base.breakfast
    plan.push({ meal: 'Breakfast', dish: opts[seed % opts.length] })
  }
  if (mealsArr.includes('Lunch / Tiffin')) {
    const opts = pool.lunch || base.lunch
    plan.push({ meal: 'Lunch / Tiffin', dish: opts[(seed + 1) % opts.length] })
  }
  if (mealsArr.includes('Evening Snack')) {
    const opts = pool.snack || base.snack
    plan.push({ meal: 'Evening Snack', dish: opts[(seed + 2) % opts.length] })
  }
  if (mealsArr.includes('Dinner')) {
    const opts = pool.dinner || base.dinner
    plan.push({ meal: 'Dinner', dish: opts[(seed + 3) % opts.length] })
  }

  const backups = isQuick
    ? ['Khichdi with curd if you feel tired', 'Curd rice as a quick backup', 'Bread sabzi as emergency backup']
    : ['Dal rice as a reliable backup', 'Khichdi if energy is low', 'Roti with curd and pickle as quick fallback']
  plan.push({ meal: 'Backup Option', dish: backups[seed % backups.length] })

  return plan
}

function buildTodoList(formData) {
  const { meals, ingredients, energyLevel } = formData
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
    ideas.push('No specific leftovers — plan to use tonight\'s dal for tomorrow\'s paratha')
    ideas.push('Cook extra rice today for quick curd rice tomorrow')
  }
  return ideas
}

function buildGroceryList(formData, seed) {
  const { ingredients, foodPreference } = formData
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

  const extras = GROCERY_POOL.filter(g => !needed.includes(g))
  let i = seed % extras.length
  while (needed.length < 5) {
    needed.push(extras[i % extras.length])
    i++
  }
  return needed.slice(0, 7)
}

function generatePlan(formData, seed = 0) {
  return {
    mealPlan: buildMealPlan(formData, seed),
    todoList: buildTodoList(formData),
    timeline: buildTimeline(formData),
    prepReminders: [
      PREP_REMINDERS_POOL[seed % PREP_REMINDERS_POOL.length],
      PREP_REMINDERS_POOL[(seed + 2) % PREP_REMINDERS_POOL.length],
      PREP_REMINDERS_POOL[(seed + 4) % PREP_REMINDERS_POOL.length],
    ],
    leftoverIdeas: buildLeftoverIdeas(formData.leftovers),
    groceryList: buildGroceryList(formData, seed),
    quickTip: TIPS_POOL[seed % TIPS_POOL.length],
  }
}

// ─── Constants ────────────────────────────────────────────────────────────────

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

const INGREDIENT_CHIPS = ['rice', 'dal', 'roti', 'paneer', 'potato', 'onion', 'tomato', 'curd', 'poha', 'besan', 'wheat flour']
const LEFTOVER_CHIPS = ['leftover rice', 'leftover dal', 'leftover roti', 'leftover sabzi']

// ─── Component ────────────────────────────────────────────────────────────────

export default function App() {
  const [formData, setFormData] = useState(DEFAULT_FORM)
  const [output, setOutput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [regenerateCount, setRegenerateCount] = useState(0)
  const [checkedTodos, setCheckedTodos] = useState([])
  const outputRef = useRef(null)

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
      return { ...prev, [field]: current ? `${current}, ${value}` : value }
    })
  }

  async function handleGenerate() {
    setLoading(true)
    setCheckedTodos([])
    await new Promise(r => setTimeout(r, 1000))
    setOutput(generatePlan(formData, regenerateCount))
    setLoading(false)
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  async function handleRegenerate() {
    setLoading(true)
    setCheckedTodos([])
    const nextSeed = regenerateCount + 1
    setRegenerateCount(nextSeed)
    await new Promise(r => setTimeout(r, 800))
    setOutput(generatePlan(formData, nextSeed))
    setLoading(false)
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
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
      'Generated by TadkaTask AI',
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

  const selectClass = 'w-full border border-amber-200 rounded-xl px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-saffron'

  return (
    <div className="min-h-screen bg-cream font-body">

      {/* MVP Badge */}
      <div className="fixed top-3 right-3 z-50 bg-tomato text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
        MVP Demo
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron via-turmeric to-amber-200 py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="text-6xl mb-4">🍳</div>
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-white drop-shadow-md mb-3">
            TadkaTask AI
          </h1>
          <p className="text-white/95 text-xl font-semibold mb-2">
            Tell us your day. Get your Indian kitchen to-do list.
          </p>
          <p className="text-white/80 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
            Tell us your schedule, ingredients, and cooking time. We'll suggest what to cook,
            what to prep, what to reuse, and what to buy.
          </p>
          <button
            onClick={() => document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-saffron font-bold px-8 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 text-base"
          >
            Start Planning →
          </button>
        </div>
        {/* Decorative */}
        <div className="absolute top-6 left-8 text-4xl opacity-20 rotate-12 select-none">🌶️</div>
        <div className="absolute bottom-8 right-10 text-4xl opacity-20 -rotate-12 select-none">🌿</div>
        <div className="absolute top-14 right-24 text-3xl opacity-15 rotate-6 select-none">✨</div>
        <div className="absolute bottom-12 left-16 text-3xl opacity-15 -rotate-6 select-none">🥘</div>
      </section>

      {/* ── Form ─────────────────────────────────────────────────────────── */}
      <section id="form-section" className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold text-brownspice mb-1 text-center">Plan Your Kitchen Day</h2>
        <p className="text-center text-brownspice/60 text-sm mb-8">Fill in your details and we'll handle the rest.</p>

        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 space-y-6">

          {/* Day Type + Cooking Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Day Type</label>
              <select value={formData.dayType} onChange={e => handleField('dayType', e.target.value)} className={selectClass}>
                {['Busy day', 'Normal day', 'Lazy day', 'Work from home', 'College day', 'Travel day', 'Weekend'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Cooking Time Available</label>
              <select value={formData.cookingTime} onChange={e => handleField('cookingTime', e.target.value)} className={selectClass}>
                {['10 minutes', '20 minutes', '30 minutes', '45 minutes', '1 hour'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Meals Needed */}
          <div>
            <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-2">Meals Needed</label>
            <div className="flex flex-wrap gap-2">
              {['Breakfast', 'Lunch / Tiffin', 'Evening Snack', 'Dinner'].map(meal => (
                <button key={meal} type="button" onClick={() => toggleMeal(meal)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-150 ${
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
              rows={2} className={`${selectClass} resize-none`} />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {INGREDIENT_CHIPS.map(chip => (
                <button key={chip} type="button" onClick={() => addChip('ingredients', chip)}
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
              rows={2} className={`${selectClass} resize-none`} />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {LEFTOVER_CHIPS.map(chip => (
                <button key={chip} type="button" onClick={() => addChip('leftovers', chip)}
                  className="text-xs px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full text-brownspice hover:bg-spicegreen hover:text-white hover:border-spicegreen transition-colors">
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* People Count + Food Preference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">People Count</label>
              <select value={formData.peopleCount} onChange={e => handleField('peopleCount', e.target.value)} className={selectClass}>
                {['1 person', '2 people', 'Family of 3', 'Family of 4', 'Family of 5+'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Food Preference</label>
              <select value={formData.foodPreference} onChange={e => handleField('foodPreference', e.target.value)} className={selectClass}>
                {['Vegetarian', 'Jain / No onion no garlic', 'High protein', 'Light food', 'Budget friendly', 'Kids friendly', 'Gym friendly', 'No preference'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Regional Style + Energy Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Regional Style</label>
              <select value={formData.regionalStyle} onChange={e => handleField('regionalStyle', e.target.value)} className={selectClass}>
                {['Simple Indian home-style', 'Gujarati', 'Punjabi', 'South Indian', 'Maharashtrian', 'Street-food style', 'Student / bachelor style'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brownspice/70 uppercase tracking-wide mb-1">Energy Level</label>
              <select value={formData.energyLevel} onChange={e => handleField('energyLevel', e.target.value)} className={selectClass}>
                {['Low energy', 'Medium energy', 'Full energy'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Generate Button */}
          <button onClick={handleGenerate} disabled={loading || formData.meals.length === 0}
            className="w-full bg-gradient-to-r from-saffron to-turmeric text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-200 text-base disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? '⏳ Thinking like an Indian mom…' : '✨ Generate My Cooking Plan'}
          </button>
        </div>
      </section>

      {/* ── Loading ───────────────────────────────────────────────────────── */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="text-6xl animate-bounce">🍳</div>
          <p className="text-brownspice font-semibold text-lg animate-pulse">Thinking like an Indian mom…</p>
        </div>
      )}

      {/* ── Output ───────────────────────────────────────────────────────── */}
      {output && !loading && (
        <section ref={outputRef} className="max-w-3xl mx-auto px-4 pb-16">
          <h2 className="font-display text-2xl font-bold text-brownspice mb-6 text-center">Your Cooking Plan 🎉</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Meal Plan */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5 sm:col-span-2">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3 text-base">🍽️ Today's Meal Plan</h3>
              <div className="space-y-2">
                {output.mealPlan.map((item, i) => (
                  <div key={i} className={`flex gap-3 items-start p-2.5 rounded-xl ${item.meal === 'Backup Option' ? 'bg-amber-50 border border-amber-100' : 'bg-cream'}`}>
                    <span className="text-xs font-semibold text-saffron bg-saffron/10 px-2.5 py-0.5 rounded-full whitespace-nowrap mt-0.5 shrink-0">{item.meal}</span>
                    <span className="text-sm text-gray-700">{item.dish}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* To-Do List */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3 text-base">✅ Cooking To-Do List</h3>
              <ul className="space-y-2.5">
                {output.todoList.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 cursor-pointer group" onClick={() => toggleTodo(i)}>
                    <span className={`w-4 h-4 mt-0.5 shrink-0 rounded border-2 flex items-center justify-center text-xs transition-all ${
                      checkedTodos.includes(i) ? 'bg-spicegreen border-spicegreen text-white' : 'border-amber-300 group-hover:border-saffron'
                    }`}>
                      {checkedTodos.includes(i) ? '✓' : ''}
                    </span>
                    <span className={`text-sm transition-all leading-snug ${checkedTodos.includes(i) ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3 text-base">⏱️ Smart Timeline</h3>
              <div className="space-y-2.5">
                {output.timeline.map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="text-xs font-bold text-turmeric bg-turmeric/10 px-2.5 py-0.5 rounded-full whitespace-nowrap mt-0.5 shrink-0">{step.time}</span>
                    <span className="text-sm text-gray-700 leading-snug">{step.task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prep Reminders */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3 text-base">🔔 Prep Reminders</h3>
              <ul className="space-y-2">
                {output.prepReminders.map((r, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2 leading-snug">
                    <span className="text-saffron shrink-0 mt-0.5">•</span>{r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Leftover Ideas */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3 text-base">♻️ Leftover Ideas</h3>
              <ul className="space-y-2">
                {output.leftoverIdeas.map((idea, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2 leading-snug">
                    <span className="text-spicegreen shrink-0 mt-0.5">•</span>{idea}
                  </li>
                ))}
              </ul>
            </div>

            {/* Grocery List */}
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-3 text-base">🛒 Grocery List</h3>
              <ul className="space-y-2">
                {output.groceryList.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2">
                    <span className="text-tomato shrink-0">•</span>{item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Tip */}
            <div className="bg-gradient-to-br from-amber-50 to-saffron/10 rounded-2xl shadow-sm border border-saffron/20 p-5 sm:col-span-2">
              <h3 className="font-semibold text-brownspice flex items-center gap-2 mb-2 text-base">💡 Quick Kitchen Tip</h3>
              <p className="text-sm text-gray-700 italic leading-relaxed">"{output.quickTip}"</p>
            </div>

          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <button onClick={handleCopy}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm shadow hover:shadow-md hover:scale-[1.02] transition-all ${
                copied ? 'bg-spicegreen text-white' : 'bg-spicegreen text-white'
              }`}>
              {copied ? '✓ Copied to clipboard!' : '📋 Copy Plan'}
            </button>
            <button onClick={handleRegenerate} disabled={loading}
              className="flex items-center gap-2 px-6 py-2.5 bg-saffron text-white rounded-xl font-medium text-sm shadow hover:shadow-md hover:scale-[1.02] transition-all disabled:opacity-50">
              🔄 Regenerate
            </button>
            <button onClick={handleClear}
              className="flex items-center gap-2 px-6 py-2.5 bg-white text-brownspice border border-amber-200 rounded-xl font-medium text-sm shadow hover:shadow-md hover:scale-[1.02] transition-all">
              🗑️ Clear Form
            </button>
          </div>
        </section>
      )}

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="text-center py-8 text-brownspice/50 text-sm border-t border-amber-100 mt-4">
        Built for Indian kitchens, busy days, and last-minute dinner confusion. 🍽️
      </footer>

    </div>
  )
}
