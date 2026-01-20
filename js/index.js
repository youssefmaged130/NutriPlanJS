let data = [];

async function getMeals(MealName) {
  const url = `https://nutriplan-api.vercel.app/api/meals/filter?category=${MealName}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    data = [];
    data = result.results;
    RecipesChange();
  } catch (error) {
    console.error(error.message);
  }
}

function RecipesChange() {
  const grid = document.querySelector("#recipes-gridJs");
  grid.innerHTML = "";
  var Number = document.getElementById("MealsNo");
  Number.innerHTML = `Showing ${data.length} recipes`;

  data.forEach((meal) => {
    grid.innerHTML += `
        <div class="recipe-card">
            <div class="recipe-image-wrapper">
                <img src="${meal.thumbnail}" alt="${meal.name}">
                <div class="recipe-badges">
                    <span class="badge-tag chinese"><i class="fas fa-circle"></i> ${meal.category}</span>
                    <span class="badge-tag chicken"><i class="fas fa-circle"></i>${meal.area}</span>
                </div>
            </div>
            <div class="recipe-info">
                <a class="MealBtnS" href="./index4.html?name=${meal.name}" class="recipe-title">${meal.name}</a>
                <p class="recipe-description">Delicious recipe for ${meal.name}...</p>
                
                <div class="recipe-meta">
                    <span class="meta-item chicken-meta"><i class="fas fa-circle"></i> ${meal.category}</span>
                </div>
            </div>
        </div>`;
  });
}

getMeals("Chicken");

function getProductIdFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("name"); // Gets the value of the 'id' parameter
}
