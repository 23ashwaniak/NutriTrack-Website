// Meals Management
function getTodayDate() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

function getCurrentTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

async function saveMeal(userId, mealData) {
  await db.collection('meals').add({
    userId: userId,
    date: getTodayDate(),
    time: getCurrentTime(),
    name: mealData.name,
    calories: Number(mealData.calories) || 0,
    protein: Number(mealData.protein) || 0,
    carbs: Number(mealData.carbs) || 0,
    fats: Number(mealData.fats) || 0,
    createdAt: new Date()
  });
}

async function getTodayMeals(userId) {
  const snapshot = await db.collection('meals')
    .where('userId', '==', userId)
    .where('date', '==', getTodayDate())
    .orderBy('createdAt', 'desc')
    .get();
  
  const meals = [];
  snapshot.forEach(doc => meals.push({ id: doc.id, ...doc.data() }));
  return meals;
}

async function deleteMeal(mealId) {
  await db.collection('meals').doc(mealId).delete();
}

function calculateTotals(meals) {
  return meals.reduce((totals, meal) => ({
    calories: totals.calories + (Number(meal.calories) || 0),
    protein: totals.protein + (Number(meal.protein) || 0),
    carbs: totals.carbs + (Number(meal.carbs) || 0),
    fats: totals.fats + (Number(meal.fats) || 0)
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });
}

async function searchFoods(query) {
  if (!query || query.trim().length < 2) return [];
  
  const url = `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(query)}&pageSize=20&api_key=${USDA_API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.foods || [];
}

function getNutrition(food) {
  const nutrients = food.foodNutrients || [];
  const find = (id) => {
    const n = nutrients.find(n => n.nutrientId === id);
    return n ? Number(n.value) : 0;
  };
  
  return {
    calories: find(1008),
    protein: find(1003),
    carbs: find(1005),
    fats: find(1004)
  };
}

function formatNutrition(nutrition) {
  return {
    calories: Math.round(nutrition.calories),
    protein: Math.round(nutrition.protein),
    carbs: Math.round(nutrition.carbs),
    fats: Math.round(nutrition.fats)
  };
}

function calculateProgress(current, goal) {
  if (!goal || goal === 0) return 0;
  return Math.min((current / goal) * 100, 100);
}
