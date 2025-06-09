
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const recipesContainer = document.getElementById('recipesContainer');
const message = document.getElementById('message');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');

// Fetch meals on page load
window.addEventListener("DOMContentLoaded", () => {
  fetchMeals("");
});

// Search handler
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchMeals(query);
  }
});

// Fetch Meals Function
async function fetchMeals(query) {
  recipesContainer.innerHTML = "";
  message.classList.remove("hidden");
  message.textContent = "Loading...";

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    if (!data.meals) {
      message.textContent = " No data Found.";
      return;
    }

    message.classList.add("hidden");
    renderMeals(data.meals);
  } catch (error) {
    console.error("Error fetching data:", error);
    message.textContent = " Something went wrong.";
  }
}

// Render Meals Function
function renderMeals(meals) {
  recipesContainer.innerHTML = meals.map(meal => `
    <div class="bg-white shadow-md rounded overflow-hidden">
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-full h-48 object-cover">
      <div class="p-4">
        <h3 class="font-bold text-lg">${meal.strMeal}</h3>
        <p class="text-sm text-gray-600">${meal.strInstructions.slice(0, 100)}...</p>
        <button data-name="${meal.strMeal}" class="mt-3 bg-yellow-400 text-sm px-4 py-2 rounded view-btn">View Details</button>
      </div>
    </div>
  `).join("");

  // Add event listeners to each "View Details" button
  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      const mealName = e.target.getAttribute("data-name");
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
        const data = await res.json();
        if (data.meals && data.meals.length > 0) {
          showModal(data.meals[0]);
        }
      } catch (err) {
        console.error("Failed to fetch meal details:", err);
      }
    });
  });
}

// Show Modal
function showModal(meal) {
    modalContent.innerHTML = `
      <h2 class="text-xl font-bold mb-2">${meal.strMeal}</h2>
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-full h-48 object-cover rounded mb-4" />
      <p><strong>Category:</strong> ${meal.strCategory}</p>
      <p><strong>Area:</strong> ${meal.strArea}</p>
      <p class="mt-2"><strong>Instructions:</strong><br>${meal.strInstructions.slice(0, 300)}...</p>
    `;
    modal.classList.remove("hidden");
  }
  

// Close Modal
closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
  });
   // Show/hide button on scroll
   window.addEventListener("scroll", () => {
    const scrollBtn = document.getElementById("scrollTopBtn");
    if (window.scrollY > 300) {
      scrollBtn.classList.remove("hidden");
    } else {
      scrollBtn.classList.add("hidden");
    }
  });

  // Scroll to top when clicked
  document.getElementById("scrollTopBtn").addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
  
