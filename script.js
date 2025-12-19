const foods = [
  { id: 1, name: "Pepperoni Pizza", price: 250, category: "Pizza" },
  { id: 2, name: "Veg Burger", price: 150, category: "Burger" },
  { id: 3, name: "Chicken Biryani", price: 220, category: "Biryani" },
  { id: 4, name: "Chocolate Cake", price: 180, category: "Dessert" },
  { id: 5, name: "Cheese Pizza", price: 230, category: "Pizza" },
  { id: 6, name: "Lemonade", price: 150, category: "Drink" },
];

let cartCount = 0;
let total = 0;
let currentFoods = foods;

function displayFoods(list) {
  const container = document.getElementById("foodList");
  container.innerHTML = "";

  list.forEach(food => {
    container.innerHTML += `
      <div class="card">
        <h3>${food.name}</h3>
        <p>Category: ${food.category}</p>
        <p>₹${food.price}</p>
        <button class="add" onclick="addToCart(${food.price})">Add</button>
        <button class="remove" onclick="removeFromCart(${food.price})">Remove</button>
      </div>
    `;
  });
}

function addToCart(price) {
  cartCount++;
  total += price;
  updateCart();
}

function removeFromCart(price) {
  if (cartCount > 0) {
    cartCount--;
    total -= price;
    updateCart();
  }
}

function updateCart() {
  document.getElementById("cartCount").innerText = cartCount;
  document.getElementById("total").innerText = total;
}

function searchFood(text) {
  const filtered = currentFoods.filter(food =>
    food.name.toLowerCase().includes(text.toLowerCase())
  );
  displayFoods(filtered);
}

function filterCategory(category) {
  if (category === "all") {
    currentFoods = foods;
  } else {
    currentFoods = foods.filter(food => food.category === category);
  }
  displayFoods(currentFoods);
}

displayFoods(foods);
