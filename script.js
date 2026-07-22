/* ============================================
   Healthy Food Portal – JavaScript
   Vanilla ES6 | No Dependencies
   ============================================ */

// ---- Data ----
const foods = [
  { id: 1, name: 'Apple', emoji: '🍎', calories: 52, protein: '0.3g', carbs: '14g', fat: '0.2g', benefits: 'Rich in fiber and antioxidants. Supports heart health and aids digestion.' },
  { id: 2, name: 'Banana', emoji: '🍌', calories: 89, protein: '1.1g', carbs: '23g', fat: '0.3g', benefits: 'High in potassium. Boosts energy and supports muscle function.' },
  { id: 3, name: 'Orange', emoji: '🍊', calories: 47, protein: '0.9g', carbs: '12g', fat: '0.1g', benefits: 'Excellent source of Vitamin C. Strengthens immune system.' },
  { id: 4, name: 'Avocado', emoji: '🥑', calories: 160, protein: '2g', carbs: '9g', fat: '15g', benefits: 'Healthy fats for brain health. Reduces bad cholesterol levels.' },
  { id: 5, name: 'Spinach', emoji: '🥬', calories: 23, protein: '2.9g', carbs: '3.6g', fat: '0.4g', benefits: 'Iron-rich leafy green. Improves blood health and bone strength.' },
  { id: 6, name: 'Broccoli', emoji: '🥦', calories: 34, protein: '2.8g', carbs: '7g', fat: '0.4g', benefits: 'Packed with vitamins K and C. Supports detoxification.' },
  { id: 7, name: 'Carrot', emoji: '🥕', calories: 41, protein: '0.9g', carbs: '10g', fat: '0.2g', benefits: 'High in beta-carotene. Promotes eye health and skin glow.' },
  { id: 8, name: 'Tomato', emoji: '🍅', calories: 18, protein: '0.9g', carbs: '3.9g', fat: '0.2g', benefits: 'Contains lycopene. Protects against heart disease and cancer.' },
  { id: 9, name: 'Oats', emoji: '🌾', calories: 389, protein: '17g', carbs: '66g', fat: '7g', benefits: 'Soluble fiber lowers cholesterol. Sustained energy release.' },
  { id: 10, name: 'Brown Rice', emoji: '🍚', calories: 112, protein: '2.6g', carbs: '24g', fat: '0.9g', benefits: 'Whole grain with B vitamins. Supports digestive health.' },
  { id: 11, name: 'Almonds', emoji: '🌰', calories: 579, protein: '21g', carbs: '22g', fat: '50g', benefits: 'Vitamin E and healthy fats. Great for skin and brain.' },
  { id: 12, name: 'Walnuts', emoji: '🥜', calories: 654, protein: '15g', carbs: '14g', fat: '65g', benefits: 'Omega-3 fatty acids. Improves cognitive function.' },
  { id: 13, name: 'Eggs', emoji: '🥚', calories: 155, protein: '13g', carbs: '1.1g', fat: '11g', benefits: 'Complete protein source. Supports muscle repair and growth.' },
  { id: 14, name: 'Fish', emoji: '🐟', calories: 206, protein: '22g', carbs: '0g', fat: '12g', benefits: 'Omega-3 rich. Reduces inflammation and heart disease risk.' },
  { id: 15, name: 'Chicken Breast', emoji: '🍗', calories: 165, protein: '31g', carbs: '0g', fat: '3.6g', benefits: 'Lean protein powerhouse. Ideal for muscle building.' },
  { id: 16, name: 'Yogurt', emoji: '🥛', calories: 59, protein: '10g', carbs: '3.6g', fat: '0.4g', benefits: 'Probiotics for gut health. Calcium for strong bones.' },
  { id: 17, name: 'Milk', emoji: '🥛', calories: 42, protein: '3.4g', carbs: '5g', fat: '1g', benefits: 'Calcium and Vitamin D. Essential for bone development.' },
  { id: 18, name: 'Green Tea', emoji: '🍵', calories: 1, protein: '0g', carbs: '0g', fat: '0g', benefits: 'Antioxidants boost metabolism. Supports weight management.' },
  { id: 19, name: 'Lentils', emoji: '🫘', calories: 116, protein: '9g', carbs: '20g', fat: '0.4g', benefits: 'Plant-based protein and iron. Stabilizes blood sugar.' },
  { id: 20, name: 'Quinoa', emoji: '🌾', calories: 120, protein: '4.4g', carbs: '21g', fat: '1.9g', benefits: 'Complete plant protein. Gluten-free superfood grain.' }
];

const dietPlans = [
  {
    id: 1, name: 'Weight Loss Diet', emoji: '🥗', calories: '1200-1500 kcal/day',
    meals: 'Breakfast: Oatmeal with berries | Lunch: Grilled chicken salad | Snack: Apple | Dinner: Steamed fish with vegetables',
    tips: 'Eat in a calorie deficit. Focus on lean proteins, fiber-rich veggies, and whole grains. Stay hydrated.',
    foods: 'Chicken breast, spinach, broccoli, oats, green tea, lentils'
  },
  {
    id: 2, name: 'Muscle Gain Diet', emoji: '💪', calories: '2500-3000 kcal/day',
    meals: 'Breakfast: Eggs & whole grain toast | Lunch: Brown rice with chicken | Snack: Greek yogurt & almonds | Dinner: Quinoa bowl with fish',
    tips: 'Increase protein intake to 1.6-2.2g per kg body weight. Eat every 3-4 hours. Include complex carbs.',
    foods: 'Eggs, chicken breast, fish, quinoa, brown rice, almonds, milk'
  },
  {
    id: 3, name: 'Heart Healthy Diet', emoji: '❤️', calories: '1800-2200 kcal/day',
    meals: 'Breakfast: Oatmeal with walnuts | Lunch: Lentil soup with vegetables | Snack: Orange | Dinner: Grilled fish with quinoa',
    tips: 'Limit saturated fats and sodium. Increase omega-3s, fiber, and antioxidants. Avoid processed foods.',
    foods: 'Fish, walnuts, oats, lentils, spinach, avocado, green tea'
  },
  {
    id: 4, name: 'Diabetic Diet', emoji: '🩺', calories: '1500-1800 kcal/day',
    meals: 'Breakfast: Greek yogurt with berries | Lunch: Brown rice with lentils | Snack: Carrot sticks | Dinner: Grilled chicken with broccoli',
    tips: 'Monitor carb intake. Choose low-GI foods. Eat regular meals. Include plenty of non-starchy vegetables.',
    foods: 'Lentils, quinoa, broccoli, spinach, chicken breast, yogurt, almonds'
  }
];

const recipes = [
  { id: 1, name: 'Green Smoothie Bowl', emoji: '🥣', ingredients: 'Spinach, banana, almond milk, chia seeds, honey', time: '10 min', calories: 220, difficulty: 'Easy', tips: 'Use frozen banana for a thicker texture. Add protein powder for extra nutrition.' },
  { id: 2, name: 'Grilled Salmon & Quinoa', emoji: '🐟', ingredients: 'Salmon fillet, quinoa, lemon, garlic, olive oil, herbs', time: '25 min', calories: 450, difficulty: 'Medium', tips: 'Don\'t overcook salmon. Let it rest 3 minutes after grilling.' },
  { id: 3, name: 'Avocado Toast Deluxe', emoji: '🥑', ingredients: 'Whole grain bread, avocado, eggs, cherry tomatoes, seeds', time: '15 min', calories: 380, difficulty: 'Easy', tips: 'Add a poached egg on top for extra protein and richness.' },
  { id: 4, name: 'Lentil Vegetable Soup', emoji: '🍲', ingredients: 'Red lentils, carrots, celery, onion, turmeric, vegetable broth', time: '35 min', calories: 280, difficulty: 'Easy', tips: 'Batch cook and freeze portions for quick healthy meals.' },
  { id: 5, name: 'Chicken & Broccoli Stir-Fry', emoji: '🍗', ingredients: 'Chicken breast, broccoli, bell peppers, soy sauce, ginger, garlic', time: '20 min', calories: 350, difficulty: 'Medium', tips: 'Use low-sodium soy sauce. Serve over brown rice for a complete meal.' },
  { id: 6, name: 'Overnight Oats', emoji: '🌾', ingredients: 'Rolled oats, milk, yogurt, berries, honey, cinnamon', time: '5 min prep', calories: 310, difficulty: 'Easy', tips: 'Prepare the night before for a zero-effort healthy breakfast.' },
  { id: 7, name: 'Mediterranean Salad', emoji: '🥗', ingredients: 'Mixed greens, tomatoes, cucumber, olives, feta, olive oil', time: '12 min', calories: 250, difficulty: 'Easy', tips: 'Use extra virgin olive oil for maximum health benefits.' },
  { id: 8, name: 'Baked Sweet Potato & Eggs', emoji: '🍠', ingredients: 'Sweet potato, eggs, spinach, avocado, paprika', time: '30 min', calories: 340, difficulty: 'Medium', tips: 'Sweet potatoes are rich in beta-carotene and complex carbs.' }
];

const allHealthTips = [
  'Drink at least 8 glasses of water daily to stay hydrated and boost metabolism.',
  'Include a rainbow of colorful vegetables in every meal for diverse nutrients.',
  'Avoid processed foods — choose whole, natural ingredients whenever possible.',
  'Eat mindfully: chew slowly and savor each bite to improve digestion.',
  'Plan your meals ahead to avoid unhealthy last-minute food choices.',
  'Get 7-9 hours of quality sleep — it\'s essential for weight management.',
  'Replace sugary drinks with green tea or infused water.',
  'Include healthy fats like avocado, nuts, and olive oil in your diet.',
  'Exercise at least 30 minutes daily — even a brisk walk makes a difference.',
  'Read nutrition labels carefully and watch out for hidden sugars and sodium.',
  'Start your day with a protein-rich breakfast to reduce cravings.',
  'Snack on fruits and nuts instead of chips and cookies.',
  'Cook at home more often to control ingredients and portion sizes.',
  'Reduce salt intake to maintain healthy blood pressure levels.',
  'Eat fermented foods like yogurt for better gut health.',
  'Limit alcohol consumption — it adds empty calories and affects sleep.',
  'Practice portion control using smaller plates and bowls.',
  'Include omega-3 rich foods like fish and walnuts twice a week.',
  'Never skip breakfast — it kickstarts your metabolism for the day.',
  'Stay consistent with your healthy habits — small changes add up over time.'
];

const typingPhrases = [
  'Fuel your body with nature\'s best...',
  'Your health is your greatest wealth...',
  'Every meal is a chance to nourish yourself...',
  'Small changes lead to big transformations...'
];

// ---- Favorites (Local Storage) ----
let favorites = JSON.parse(localStorage.getItem('hfp_favorites') || '[]');

function saveFavorites() {
  localStorage.setItem('hfp_favorites', JSON.stringify(favorites));
}

function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx > -1) favorites.splice(idx, 1);
  else favorites.push(id);
  saveFavorites();
  renderFoods();
}

function isFavorite(id) {
  return favorites.includes(id);
}

// ---- DOM Elements ----
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const foodsGrid = document.getElementById('foodsGrid');
const dietGrid = document.getElementById('dietGrid');
const recipesGrid = document.getElementById('recipesGrid');
const tipsGrid = document.getElementById('tipsGrid');
const refreshTipsBtn = document.getElementById('refreshTips');
const calcForm = document.getElementById('calcForm');
const calcResult = document.getElementById('calcResult');
const contactForm = document.getElementById('contactForm');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const typingText = document.getElementById('typingText');

// ---- Loading Screen ----
window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hidden'), 2200);
});

// ---- Theme Toggle ----
const savedTheme = localStorage.getItem('hfp_theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('hfp_theme', next);
});

// ---- Mobile Navigation ----
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ---- Navbar Scroll Effect ----
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Ripple Effect ----
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple-effect');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ---- Fade-in on Scroll ----
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => fadeObserver.observe(el));

// ---- Typing Animation ----
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
  const current = typingPhrases[phraseIndex];
  if (!isDeleting) {
    typingText.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeText, 2000);
      return;
    }
  } else {
    typingText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    }
  }
  setTimeout(typeText, isDeleting ? 40 : 80);
}

typeText();

// ---- Animated Counters ----
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = +counter.dataset.target;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });
}

const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCounters();
    statsObserver.unobserve(statsSection);
  }
}, { threshold: 0.3 });

statsObserver.observe(statsSection);

// ---- Render Foods ----
function renderFoods(filter = '') {
  const query = filter.toLowerCase();
  const filtered = foods.filter(f => f.name.toLowerCase().includes(query));

  foodsGrid.innerHTML = filtered.map(food => `
    <div class="food-card" data-id="${food.id}">
      <div class="card-image">${food.emoji}</div>
      <div class="card-body">
        <h3>
          ${food.name}
          <button class="fav-btn ${isFavorite(food.id) ? 'active' : ''}" onclick="toggleFavorite(${food.id})" aria-label="Favorite">
            ${isFavorite(food.id) ? '❤️' : '🤍'}
          </button>
        </h3>
        <div class="nutrition-grid">
          <span>🔥 ${food.calories} kcal</span>
          <span>💪 ${food.protein}</span>
          <span>🍞 ${food.carbs}</span>
          <span>🧈 ${food.fat}</span>
        </div>
        <p class="card-benefits">${food.benefits}</p>
        <button class="card-btn" onclick="showFoodDetail(${food.id})">Learn More</button>
      </div>
    </div>
  `).join('');
}

window.toggleFavorite = toggleFavorite;

window.showFoodDetail = function (id) {
  const food = foods.find(f => f.id === id);
  if (!food) return;
  openModal(`
    <h3>${food.emoji} ${food.name}</h3>
    <p><strong>Calories:</strong> ${food.calories} kcal per 100g</p>
    <p><strong>Protein:</strong> ${food.protein} | <strong>Carbs:</strong> ${food.carbs} | <strong>Fat:</strong> ${food.fat}</p>
    <p><strong>Health Benefits:</strong> ${food.benefits}</p>
    <p><strong>Tip:</strong> Include ${food.name.toLowerCase()} in your daily diet for optimal nutrition.</p>
  `);
};

// ---- Render Diet Plans ----
function renderDietPlans() {
  dietGrid.innerHTML = dietPlans.map(plan => `
    <div class="diet-card">
      <div class="card-body">
        <div class="diet-icon">${plan.emoji}</div>
        <h3>${plan.name}</h3>
        <p class="meta-tag">📊 ${plan.calories}</p>
        <p class="meal-plan"><strong>Daily Meals:</strong> ${plan.meals}</p>
        <p class="card-tips"><strong>Tips:</strong> ${plan.tips}</p>
        <p class="recommended-foods"><strong>Recommended:</strong> ${plan.foods}</p>
        <button class="card-btn" onclick="showDietDetail(${plan.id})">View Details</button>
      </div>
    </div>
  `).join('');
}

window.showDietDetail = function (id) {
  const plan = dietPlans.find(p => p.id === id);
  if (!plan) return;
  openModal(`
    <h3>${plan.emoji} ${plan.name}</h3>
    <p><strong>Calorie Target:</strong> ${plan.calories}</p>
    <p><strong>Daily Meal Plan:</strong> ${plan.meals}</p>
    <p><strong>Nutrition Tips:</strong> ${plan.tips}</p>
    <p><strong>Recommended Foods:</strong> ${plan.foods}</p>
  `);
};

// ---- Render Recipes ----
function renderRecipes() {
  recipesGrid.innerHTML = recipes.map(recipe => `
    <div class="recipe-card">
      <div class="card-image">${recipe.emoji}</div>
      <div class="card-body">
        <h3>${recipe.name}</h3>
        <div class="card-meta">
          <span class="meta-tag">⏱️ ${recipe.time}</span>
          <span class="meta-tag">🔥 ${recipe.calories} kcal</span>
          <span class="meta-tag">📊 ${recipe.difficulty}</span>
        </div>
        <p class="card-ingredients"><strong>Ingredients:</strong> ${recipe.ingredients}</p>
        <p class="card-tips"><strong>Tip:</strong> ${recipe.tips}</p>
        <button class="card-btn" onclick="showRecipeDetail(${recipe.id})">Read More</button>
      </div>
    </div>
  `).join('');
}

window.showRecipeDetail = function (id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;
  openModal(`
    <h3>${recipe.emoji} ${recipe.name}</h3>
    <p><strong>Cooking Time:</strong> ${recipe.time}</p>
    <p><strong>Calories:</strong> ${recipe.calories} kcal per serving</p>
    <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
    <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
    <p><strong>Healthy Tip:</strong> ${recipe.tips}</p>
  `);
};

// ---- Modal ----
function openModal(content) {
  modalBody.innerHTML = content;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ---- Live Search ----
function getSearchData() {
  const data = [];
  foods.forEach(f => data.push({ type: 'Food', name: f.name, id: f.id, action: () => showFoodDetail(f.id) }));
  recipes.forEach(r => data.push({ type: 'Recipe', name: r.name, id: r.id, action: () => showRecipeDetail(r.id) }));
  dietPlans.forEach(d => data.push({ type: 'Diet Plan', name: d.name, id: d.id, action: () => showDietDetail(d.id) }));
  return data;
}

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    searchResults.innerHTML = '';
    renderFoods();
    return;
  }

  const matches = getSearchData().filter(item => item.name.toLowerCase().includes(query));

  if (matches.length === 0) {
    searchResults.innerHTML = '<p class="no-results">No results found. Try a different search term.</p>';
  } else {
    searchResults.innerHTML = matches.map(item => `
      <div class="search-result-item" data-type="${item.type}" data-id="${item.id}">
        ${item.name} <span>(${item.type})</span>
      </div>
    `).join('');

    searchResults.querySelectorAll('.search-result-item').forEach((el, i) => {
      el.addEventListener('click', () => matches[i].action());
    });
  }

  renderFoods(query);
});

// ---- Health Tips ----
function renderTips() {
  const shuffled = [...allHealthTips].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 10);

  tipsGrid.innerHTML = selected.map((tip, i) => `
    <div class="tip-card">
      <span class="tip-number">${i + 1}</span>
      <p>${tip}</p>
    </div>
  `).join('');
}

refreshTipsBtn.addEventListener('click', () => {
  tipsGrid.style.opacity = '0';
  setTimeout(() => {
    renderTips();
    tipsGrid.style.opacity = '1';
  }, 300);
});

// ---- Nutrition Calculator ----
calcForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const age = parseFloat(document.getElementById('age').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const gender = document.getElementById('gender').value;
  const activity = parseFloat(document.getElementById('activity').value);

  const heightM = height / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);

  let status;
  if (bmi < 18.5) status = 'Underweight';
  else if (bmi < 25) status = 'Normal weight';
  else if (bmi < 30) status = 'Overweight';
  else status = 'Obese';

  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const dailyCalories = Math.round(bmr * activity);

  document.getElementById('resultBmi').textContent = bmi;
  document.getElementById('resultStatus').textContent = status;
  document.getElementById('resultCalories').textContent = dailyCalories + ' kcal/day';

  calcResult.classList.remove('hidden');
});

// ---- Contact Form Validation ----
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const subject = document.getElementById('contactSubject');
  const message = document.getElementById('contactMessage');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');
  const formSuccess = document.getElementById('formSuccess');

  let valid = true;

  nameError.textContent = '';
  emailError.textContent = '';
  subjectError.textContent = '';
  messageError.textContent = '';
  formSuccess.classList.add('hidden');

  if (name.value.trim().length < 2) {
    nameError.textContent = 'Name must be at least 2 characters.';
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (subject.value.trim().length < 3) {
    subjectError.textContent = 'Subject must be at least 3 characters.';
    valid = false;
  }

  if (message.value.trim().length < 10) {
    messageError.textContent = 'Message must be at least 10 characters.';
    valid = false;
  }

  if (valid) {
    formSuccess.classList.remove('hidden');
    contactForm.reset();
  }
});

// ---- Initialize ----
renderFoods();
renderDietPlans();
renderRecipes();
renderTips();
