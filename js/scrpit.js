var recipes = {
            scampi: {
                name: "Caesar Salad",
                image: "imge/photo-1546069901-ba9599a7e63c.jpg",
                description: "Classic salad with crispy romaine and creamy dressing",
                difficulty: "Easy",
                category: "Salad",
                prepTime: 10,
                cookTime: 15,
                servings: 2,
                rating: 4.8,
                reviews: 356,
                ingredients: [
                    "1 large romaine lettuce",
                    "1/2 cup Caesar dressing",
                    "1/2 cup parmesan cheese, shaved",
                    "1 cup croutons",
                    "2 anchovy fillets (optional)",
                    "Lemon wedges",
                    "Black pepper",
                ],
                instructions: [
                    "Cook linguine according to package directions. Reserve 1 cup pasta water.",
                    "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
                    "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
                    "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
                    "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
                    "Garnish with parsley, lemon zest, and serve immediately."
                ],
                nutrition: {
                    calories: 520,
                    protein: 36,
                    carbs: 54,
                    fat: 18,
                    fiber: 3,
                    sodium: 620
                },
                tips: [
                    "Don't overcook shrimp - they cook very quickly",
                    "Use good quality white wine for best flavor",
                    "Toss pasta in sauce for maximum flavor absorption",
                    "Add extra lemon for bright, fresh taste"
                ]
            },
            seafood: {
                name: "Crap",
                image: "imge/photo-1633504581786-316c8002b1b9.jpg",
                description: "Classic salad with crispy romaine and creamy dressing",
                difficulty: "Easy",
                category: "Seafood",
                prepTime: 10,
                cookTime: 15,
                servings: 2,
                rating: 4.8,
                reviews: 356,
                ingredients: [
                    "1 large romaine lettuce",
                    "1/2 cup Caesar dressing",
                    "1/2 cup parmesan cheese, shaved",
                    "1 cup croutons",
                    "2 anchovy fillets (optional)",
                    "Lemon wedges",
                    "Black pepper",
                ],
                instructions: [
                    "Cook linguine according to package directions. Reserve 1 cup pasta water.",
                    "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
                    "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
                    "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
                    "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
                    "Garnish with parsley, lemon zest, and serve immediately."
                ],
                nutrition: {
                    calories: 520,
                    protein: 36,
                    carbs: 54,
                    fat: 18,
                    fiber: 3,
                    sodium: 620
                },
                tips: [
                    "Don't overcook shrimp - they cook very quickly",
                    "Use good quality white wine for best flavor",
                    "Toss pasta in sauce for maximum flavor absorption",
                    "Add extra lemon for bright, fresh taste"
                ]
            },
            quinoa: {
                name: "Mediterranean Quinoa Bowl",
                image: "imge/download.jpg",
                description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
                difficulty: "Easy",
                category: "Mediterranean",
                prepTime: 20,
                cookTime: 35,
                servings: 2,
                rating: 4.5,
                reviews: 156,
                ingredients: [
                    "1 cup quinoa",
                    "Cherry tomatoes, halved",
                    "Cucumber, diced",
                    "Red onion, sliced",
                    "Kalamata olives",
                    "Feta cheese, crumbled",
                    "Fresh parsley",
                    "Tahini dressing"
                ],
                instructions: [
                    "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
                    "While quinoa cooks, prepare all vegetables and set aside.",
                    "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
                    "Fluff cooked quinoa with a fork and let cool slightly.",
                    "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
                    "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
                ],
                nutrition: {
                    calories: 480,
                    protein: 18,
                    carbs: 58,
                    fat: 20,
                    fiber: 10,
                    sodium: 540
                },
                tips: [
                    "Rinse quinoa well to remove bitter coating",
                    "Let quinoa cool before adding fresh ingredients",
                    "Make extra tahini dressing - it keeps well in the fridge",
                    "Add grilled chicken or chickpeas for extra protein"
                ]
            },
            pasta: {
                name: "Creamy Garlic Pasta",
                image: "imge/download (1).jpg",
                description: "Rich and creamy pasta with roasted garlic",
                difficulty: "Medium",
                category: "Italian",
                prepTime: 15,
                cookTime: 25,
                servings: 4,
                rating: 4.8,
                reviews: 203,
                ingredients: [
                    "1 lb pasta",
                    "1 cup heavy cream",
                    "6 cloves garlic, minced",
                    "1/2 cup parmesan cheese",
                    "Fresh basil",
                    "Olive oil",
                    "Salt and pepper"
                ],
                instructions: [
                    "Boil pasta according to package directions until al dente.",
                    "In a large pan, heat olive oil and sauté garlic until fragrant.",
                    "Add heavy cream and bring to a gentle simmer.",
                    "Stir in parmesan cheese until melted and smooth.",
                    "Drain pasta and add to the sauce, tossing to coat.",
                    "Garnish with fresh basil and additional parmesan."
                ],
                nutrition: {
                    calories: 620,
                    protein: 22,
                    carbs: 72,
                    fat: 28,
                    fiber: 4,
                    sodium: 380
                },
                tips: [
                    "Reserve pasta water to adjust sauce consistency",
                    "Don't let garlic brown or it will taste bitter",
                    "Use freshly grated parmesan for best results",
                    "Add peas or spinach for extra nutrition"
                ]
            },
            curry: {
                name: "Teriyaki Chicken Bowl",
                image: "imge/download (2).jpg",
                description: "Sweet and savory chicken over rice with vegetables",
                difficulty: "Medium",
                category: "Asian",
                prepTime: 30,
                cookTime: 25,
                servings: 4,
                rating: 4.6,
                reviews: 142,
                ingredients: [
                    "2 tbsp green curry paste",
                    "1 can coconut milk",
                    "Mixed vegetables",
                    "Chicken or tofu",
                    "Thai basil",
                    "Fish sauce",
                    "Jasmine rice"
                ],
                instructions: [
                    "Cook jasmine rice according to package directions.",
                    "Heat a wok and fry curry paste until fragrant.",
                    "Add coconut milk and bring to a simmer.",
                    "Add protein and vegetables, cooking until tender.",
                    "Season with fish sauce and sugar to taste.",
                    "Garnish with Thai basil and serve over rice."
                ],
                nutrition: {
                    calories: 520,
                    protein: 28,
                    carbs: 54,
                    fat: 22,
                    fiber: 8,
                    sodium: 620
                },
                tips: [
                    "Use full-fat coconut milk for richer flavor",
                    "Add vegetables in stages based on cooking time",
                    "Fresh Thai basil makes a huge difference",
                    "Adjust spice level by varying curry paste amount"
                ]
            }
        };

        var currentRecipe = recipes.seafood; 
        function loadRandomRecipe() {
            var recipeKeys = Object.keys(recipes);
            var randomIndex = Math.floor(Math.random() * recipeKeys.length);
            var randomKey = recipeKeys[randomIndex];
            currentRecipe = recipes[randomKey];
            displayRecipe();
        }
        function displayRecipe() {
            var r = currentRecipe;
            document.getElementById('recipeImage').src = r.image;
            document.getElementById('recipeName').textContent = r.name;
            document.getElementById('description').textContent = r.description;
            document.getElementById('difficulty').textContent = r.difficulty;
            document.getElementById('category').textContent = r.category;
            document.getElementById('prepTime').textContent = r.prepTime + ' min';
            document.getElementById('cookTime').textContent = r.cookTime + ' min';
            document.getElementById('servings').textContent = r.servings;
            document.getElementById('rating').textContent = r.rating;
            document.getElementById('reviews').textContent = `(${r.reviews})`;
            var  totalTime = r.prepTime + r.cookTime;
            var warning = document.getElementById('timeWarning');
            warning.classList.toggle('d-none', totalTime <= 45);
            renderIngredients();
            renderInstructions();
            renderNutrition();
            renderTips();
        }
        function renderIngredients() {
            var container = document.getElementById('ingredientsList');
            container.innerHTML = currentRecipe.ingredients.map((ing, i) => `
                <div class="ingredient-item d-flex align-items-center">
                    <div class="ingredient-number me-3">${i + 1}</div>
                    <span class="text-gray-700">${ing}</span>
                </div>
            `).join('');
        }
        function renderInstructions() {
            var container = document.getElementById('instructionsList');
            container.innerHTML = currentRecipe.instructions.map((step, i) => `
                <div class="d-flex mb-3">
                    <div class="step-number me-3">${i + 1}</div>
                    <p class="pt-2 mb-0">${step}</p>
                </div>
            `).join('');
        }
        function renderNutrition() {
            var n = currentRecipe.nutrition;
            var container = document.getElementById('nutritionContent');
            container.innerHTML = `
                <div class="row g-3">
                    <div class="col-6 col-md-4">
                        <div class="nutrition-card">
                            <i class="fas fa-fire text-warning fs-4"></i>
                            <p class="small text-muted mb-1 mt-2">Calories</p>
                            <p class="fw-bold mb-0">${n.calories} kcal</p>
                        </div>
                    </div>
                    <div class="col-6 col-md-4">
                        <div class="nutrition-card">
                            <i class="fas fa-dumbbell text-primary fs-4"></i>
                            <p class="small text-muted mb-1 mt-2">Protein</p>
                            <p class="fw-bold mb-0">${n.protein}g</p>
                        </div>
                    </div>
                    <div class="col-6 col-md-4">
                        <div class="nutrition-card">
                            <i class="fas fa-wheat-awn text-warning fs-4"></i>
                            <p class="small text-muted mb-1 mt-2">Carbs</p>
                            <p class="fw-bold mb-0">${n.carbs}g</p>
                        </div>
                    </div>
                    <div class="col-6 col-md-4">
                        <div class="nutrition-card">
                            <i class="fas fa-droplet text-danger fs-4"></i>
                            <p class="small text-muted mb-1 mt-2">Fat</p>
                            <p class="fw-bold mb-0">${n.fat}g</p>
                        </div>
                    </div>
                    <div class="col-6 col-md-4">
                        <div class="nutrition-card">
                            <i class="fas fa-seedling text-success fs-4"></i>
                            <p class="small text-muted mb-1 mt-2">Fiber</p>
                            <p class="fw-bold mb-0">${n.fiber}g</p>
                        </div>
                    </div>
                    <div class="col-6 col-md-4">
                        <div class="nutrition-card">
                            <i class="fas fa-cube text-info fs-4"></i>
                            <p class="small text-muted mb-1 mt-2">Sodium</p>
                            <p class="fw-bold mb-0">${n.sodium}mg</p>
                        </div>
                    </div>
                </div>
            `;
        }
        function renderTips() {
            var container = document.getElementById('tipsList');
            container.innerHTML = currentRecipe.tips.map(tip => `
                <div class="tip-card d-flex">
                    <i class="fas fa-circle-check text-warning fs-5 me-3 mt-1"></i>
                    <p class="mb-0">${tip}</p>
                </div>
            `).join('');
        }
        displayRecipe();