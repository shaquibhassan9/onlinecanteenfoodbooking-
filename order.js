// Menu grouped by categories with relevant food images
const menuCategories = {
  "Chinese": {
    img: "https://images.unsplash.com/photo-1617196035154-f8db79a28215", // Chowmein style
    items: [
      {name:"Veg Chowmein", price:50},
      {name:"Egg Chowmein", price:60},
      {name:"Chilli Potato", price:60},
      {name:"Chilli Paneer", price:100}
    ]
  },
  "Snacks": {
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", // Indian snacks
    items: [
      {name:"Smiles", price:50},
      {name:"French Fry", price:50},
      {name:"Veg Nuggets", price:50}
    ]
  },
  "Burger": {
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349", // Burger image
    items: [
      {name:"Veg Burger", price:40},
      {name:"Cheese Burger", price:50},
      {name:"Paneer Cheese Tikki Burger", price:65}
    ]
  },
  "Pizza": {
    img: "https://images.unsplash.com/photo-1601924928585-6ec2ef64b989", // Pizza image
    items: [
      {name:"Cheese Pizza", price:130},
      {name:"Onion Pizza", price:130},
      {name:"Mix Pizza", price:150}
    ]
  },
  "South Indian Dosa": {
    img: "https://images.unsplash.com/photo-1622205887288-1a3d95d5a60e", // Dosa
    items: [
      {name:"Masala Dosa", price:70},
      {name:"Paneer Masala Dosa", price:100},
      {name:"Mysore Butter Masala Dosa", price:95}
    ]
  }
};

let cart = {};

function addToCart(name, price) {
  if (!cart[name]) cart[name] = { qty: 0, price };
  if (cart[name].qty < 10) cart[name].qty++;
  else alert("Maximum 10 items allowed for " + name);
  renderCart();
}

function removeFromCart(name) {
  if (cart[name]) {
    cart[name].qty--;
    if (cart[name].qty <= 0) delete cart[name];
    renderCart();
  }
}

function renderMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  Object.keys(menuCategories).forEach(category => {
    const cat = menuCategories[category];
    const categoryDiv = document.createElement("div");
    categoryDiv.className = "category";

    categoryDiv.innerHTML = `
      <div class="category-header">
        <img src="${cat.img}" alt="${category}">
        <h3>${category}</h3>
        <span>▶</span>
      </div>
      <div class="items"></div>
    `;

    const itemsDiv = categoryDiv.querySelector(".items");
    cat.items.forEach(item => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "item";
      itemDiv.innerHTML = `
        <span>${item.name} - Rs ${item.price}</span>
        <button onclick="addToCart('${item.name}', ${item.price})">Add</button>
      `;
      itemsDiv.appendChild(itemDiv);
    });

    categoryDiv.querySelector(".category-header").addEventListener("click", function() {
      const open = itemsDiv.style.display === "block";
      document.querySelectorAll(".items").forEach(i => i.style.display = "none");
      document.querySelectorAll(".category-header").forEach(h => h.classList.remove("active"));
      if (!open) {
        itemsDiv.style.display = "block";
        this.classList.add("active");
      }
    });

    menuDiv.appendChild(categoryDiv);
  });
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total = 0;
  Object.keys(cart).forEach(name => {
    const c = cart[name];
    const li = document.createElement("li");
    li.innerHTML = `
      ${name} x ${c.qty} = Rs ${c.qty * c.price}
      <button class="remove" onclick="removeFromCart('${name}')">Remove</button>
    `;
    cartItems.appendChild(li);
    total += c.qty * c.price;
  });
  document.getElementById("total").innerText = total;
}

function checkout() {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let message = "Order Summary:\n";
  Object.keys(cart).forEach(name => {
    const c = cart[name];
    message += `${name} x ${c.qty} = Rs ${c.qty * c.price}\n`;
  });
  const totalText = document.getElementById("total").innerText;
  message += `Total = Rs ${totalText}`;
  const whatsAppURL = "https://wa.me/919999999999?text=" + encodeURIComponent(message);
  window.location.href = whatsAppURL;
}

renderMenu();
