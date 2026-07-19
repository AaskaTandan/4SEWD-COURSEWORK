// Search Recipes
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    const recipeCards = document.querySelectorAll('.recipe-card');

    searchInput.addEventListener('input', function() {
        const searchText = searchInput.value.toLowerCase();

        recipeCards.forEach(function(card) {
            const recipeName = card.getAttribute('data-name');

            if (recipeName.includes(searchText)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Form Validation for Add Recipe
const addRecipeForm = document.getElementById('addRecipeForm');

if (addRecipeForm) {
    addRecipeForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const recipeName = document.getElementById('recipeName').value;
        const recipeDescription = document.getElementById('recipeDescription').value;
        const recipeError = document.getElementById('recipeError');

        if (recipeName === '' || recipeDescription === '') {
            recipeError.textContent = 'Please fill in all required fields!';
        } else {
            recipeError.textContent = '';
            alert('Recipe saved successfully!');
        }
    });
}
// Login Validation
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const loginError = document.getElementById('loginError');

        if (username === '' || password === '') {
            loginError.textContent = 'Please enter username and password!';
        } else if (username === 'admin' && password === 'admin123') {
            alert('Login successful!');
            window.location.href = 'recipes.html';
        } else {
            loginError.textContent = 'Wrong username or password!';
        }
    });
}
// Form Validation for Add Ingredient
const addIngredientForm = document.getElementById('addIngredientForm');

if (addIngredientForm) {
    addIngredientForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const ingredientName = document.getElementById('ingredientName').value;
        const ingredientError = document.getElementById('ingredientError');

        if (ingredientName === '') {
            ingredientError.textContent = 'Please enter ingredient name!';
        } else {
            ingredientError.textContent = '';
            alert('Ingredient saved successfully!');
        }
    });
}