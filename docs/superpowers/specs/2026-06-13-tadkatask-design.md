# TadkaTask AI — Design Spec
**Date:** 2026-06-13  
**Stack:** Vite + React + Tailwind CSS  
**Scope:** Single-page MVP, no backend, no auth, no database

---

## Context

TadkaTask AI helps users generate a personalized Indian kitchen cooking to-do list based on their day, time, ingredients, leftovers, and preferences. The goal is a polished, demo-ready MVP that feels like a friendly home kitchen assistant.

---

## Architecture

Single Vite+React project. All logic and UI in one file.

```
TadkaTask/
  src/
    App.jsx          ← all state, generation logic, UI
    main.jsx         ← React root mount
    index.css        ← Tailwind directives + Google Fonts import
  index.html
  tailwind.config.js
  vite.config.js
  package.json
```

### State

```js
formData: {
  dayType, cookingTime, meals (array), ingredients, leftovers,
  peopleCount, foodPreference, regionalStyle, energyLevel
}
output: null | GeneratedPlan
loading: boolean
copied: boolean
regenerateCount: number   // 0 = first run, increments on regenerate → varies output
```

---

## Generation Logic

Pure function `generatePlan(formData, seed)` — no API calls.

**Decision tree (priority order):**

1. **Time + day type** → filter meal complexity
   - Busy / 10–20 min → quick meals: poha, upma, khichdi, curd rice, besan chilla, roti roll, dal rice
   - Normal/WFH/Weekend + 45min–1hr → full meals: paratha, sabzi, chole, rajma

2. **Leftovers** → leftover ideas
   - rice → lemon rice, curd rice, masala rice, fried rice
   - dal → dal paratha, dal soup, dal tadka
   - roti → roti upma, roti roll, roti pizza

3. **Available ingredients** → dish suggestions
   - paneer → paneer bhurji, paneer roll, paneer sabzi
   - potato/aloo → aloo sabzi, aloo paratha, jeera aloo
   - rice + dal → khichdi or dal rice

4. **Regional style** override
   - Gujarati → thepla, kadhi, dal, shaak, khichdi
   - Punjabi → paratha, chole, rajma, paneer sabzi
   - South Indian → dosa, idli, upma, curd rice, lemon rice, sambhar
   - Maharashtrian → poha, misal, bhakri, varan bhat
   - Student/bachelor → easy, low-cleanup meals

5. **Food preference** filter
   - Jain → remove all onion/garlic dishes
   - High protein → boost paneer, dal, sprouts, besan chilla, chole, rajma
   - Light food → khichdi, curd rice, dalia, soup, moong dal
   - Kids friendly → simple, mild dishes
   - Gym friendly → high protein + light oil

6. **People count** → scale grocery quantities in text

7. **Energy level** → affects checklist language complexity
   - Low energy → fewer steps, simpler tasks
   - Full energy → more elaborate prep reminders

**Output shape:**
```js
{
  mealPlan: [{ meal: "Lunch", dish: "Aloo sabzi roll", note: "Pack with curd" }],
  todoList: ["Knead dough for 6–8 rotis", "Start cooker for dal", ...],
  timeline: [{ time: "0–5 min", task: "Wash dal/rice, gather ingredients" }, ...],
  prepReminders: ["Soak chana tonight for chole tomorrow", ...],
  leftoverIdeas: ["Turn leftover rice into lemon rice", ...],
  groceryList: ["Coriander", "Green chilli", "Lemon", ...],
  quickTip: "Make dry sabzi for tiffin..."
}
```

The `seed` parameter picks from alternate suggestion arrays so regenerate produces a visibly different plan.

---

## UI Sections

### 1. Hero
- Full-width warm gradient: saffron → cream
- App name "TadkaTask AI" (large, bold)
- Tagline + short description
- "Start Planning" CTA scrolls to form
- "MVP Demo" badge (small, top-right)

### 2. Input Form
- 2-column grid on desktop, single column on mobile
- 9 fields: Day Type, Cooking Time, Meals Needed (checkboxes), Ingredients (textarea), Leftovers (textarea), People Count, Food Preference, Regional Style, Energy Level
- **Ingredient chips** below ingredients textarea: rice, dal, roti, paneer, potato, onion, tomato, curd, poha, besan, wheat flour — clicking appends to textarea
- **Leftover chips** below leftovers textarea: leftover rice, leftover dal, leftover roti, leftover sabzi
- "Generate My Cooking Plan" button — saffron/turmeric gradient, full-width on mobile

### 3. Loading State
- 1-second delay with spinner
- Text: "Thinking like an Indian mom…"

### 4. Output — 7 cards in responsive grid
| Card | Icon | Content |
|------|------|---------|
| Today's Meal Plan | 🍽️ | Meals per selected meal slot |
| Cooking To-Do List | ✅ | Interactive checkboxes |
| Smart Timeline | ⏱️ | Time-based steps |
| Prep Reminders | 🔔 | Tonight/tomorrow reminders |
| Leftover Ideas | ♻️ | Reuse suggestions |
| Grocery List | 🛒 | Items to buy |
| Quick Tip | 💡 | Single kitchen tip |

- Action bar: **Copy Plan** / **Regenerate** / **Clear Form**
- Copy Plan copies plain-text summary to clipboard, shows "Copied to clipboard!" toast

### 5. Footer
"Built for Indian kitchens, busy days, and last-minute dinner confusion."

---

## Color Palette

| Token | Hex | Use |
|-------|-----|-----|
| Saffron | `#FF9933` | Primary CTA, accents |
| Turmeric | `#E8A000` | Gradients, hover states |
| Tomato Red | `#E53935` | Highlights, badges |
| Cream | `#FFF8F0` | Page background |
| Soft Green | `#4CAF50` | Success states, checkboxes |
| Warm Brown | `#795548` | Card borders, text accents |

---

## Default Form Values

```js
dayType: "Busy day"
cookingTime: "30 minutes"
meals: ["Lunch / Tiffin", "Dinner"]
ingredients: "rice, dal, potato, onion, tomato, curd, wheat flour"
leftovers: "leftover rice"
peopleCount: "2 people"
foodPreference: "Vegetarian"
regionalStyle: "Simple Indian home-style"
energyLevel: "Medium energy"
```

---

## Verification

1. `npm run dev` → app opens on localhost
2. Default values pre-filled → click Generate → 1s loading → output appears
3. Regenerate → output visibly differs
4. Copy Plan → clipboard toast appears
5. Clear Form → output hides, form resets to defaults
6. Mobile resize → form and output cards stack cleanly
7. Jain preference → no onion/garlic dishes in output
8. Leftover rice selected → lemon rice / curd rice in leftover ideas
9. South Indian regional style → idli/dosa/curd rice appear in meal plan
