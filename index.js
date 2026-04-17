const app = document.getElementById("app");

// add eventListeners to ensure whenever one clicks the showMenu button or showAbout the code runs.
document.getElementById("menuBtn").addEventListener("click", showMenu);
document.getElementById("aboutBtn").addEventListener("click", showAbout);

// Load the default page of menu 
showMenu();
// it diplays my main menu page,with the search button and enter budget button.
function showMenu() {
  // innerhtml enables addition of new content to the existing one.
  app.innerHTML = `
    <h2>Menu</h2>
    
    <form id="search-form">
      <input type="text" id="search-input" placeholder="Search meals " required>
      <button type="submit">Search</button>
    </form>

    <form id="budget-form">
      
      <input type="number" id="budget" placeholder="Enter your budget (ksh)" required>
      <button type="submit">Find Meal</button>
    </form>

   

    <div id="meals"></div>
  `;
// the eventListener listens when users click the submit button and the (e) it prevents the page from reloading.
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();

    // the http request GET it gets what the user has typed under the search input and later calls API with that query.
    const query = document.getElementById("search-input").value;
    fetchMeals(query);
  });
// under this one the eventListener listens to the budget  form submission while (e)prevents refresh of the page.
  document.getElementById("budget-form").addEventListener("submit", (e) => {
    e.preventDefault();

    // it gets the user amount of budget.
    const budget = document.getElementById("budget").value;


    // displays message to user after they are done typing before submission.
    document.getElementById("msg").textContent =
      `Searching "{food}" within {budget} budget...`;

    fetchMeals(food);
  });

  fetchMeals("fish");
}

// The function is to fetch info from  the API and the link sends request ,the first one converts response to JSON then it post the returned data.
function fetchMeals(query) {
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    .then(res => res.json())
    .then(data => {
      const mealsDiv = document.getElementById("meals");
      mealsDiv.innerHTML = "";

      
// it loops through the meals and create a div for each meal card.
      
      data.meals.forEach(meal => {
        const div = document.createElement("div");
        div.classList.add("meal-card");
// it adds the meal image and name to th card.
        div.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h4>${meal.strMeal}</h4>
        `;
// It adds card to page.
        mealsDiv.appendChild(div);
      });
    })
    .catch(() => {
      document.getElementById("meals").innerHTML =
        "<p>NO MEALS FOUND</p>";
    });
}

// About page include the frequently asked questions for the users and also talks about the Bugde-Your-Meal app.While the app.inner html replaces content.
function showAbout() {
  app.innerHTML = `
    <h2>About</h2>
    <ul>
    <li>
     <h3>Budgeting Your Meals</h3>
    <p>This app helps users discover meals using TheMealDB API.</p>
    </li>
    </ul>
    <h3> FAQ....</h3>
    <ul>
      <li>
   <h4>Can I search for desired meals? </h4>
   <p>Yes you probably can search the meal of your liking and you will be satisfied.</p>
      </li>
      <li>
        <h4>Does it use real API data? </h4>
        <p>Yeah it does use a public API called THEMEALDB which happens to be public.</p>
      </li>
      <li>
        <h4>Is payment real? </h4>
        <p>Not really but I wish it was cause we are yearning to have our own source of income.</p>
      </li>
    </ul>
  `;
}