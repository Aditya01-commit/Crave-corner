/* =========================================================
   Crave Corner - menu and shopping cart
   This file is shared by the home page and all category pages.
   ========================================================= */

/* 1. Menu data
   Each dish is an object. The category value decides which page displays it. */
const dishes = [
  {
    id: 1,
    name: "Sunday Table Pasta",
    category: "Main course",
    price: 14.00,
    tag: "Made with love",
    description: "Silky tomato sauce, parmesan, fresh herbs.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Herb Roast Chicken",
    category: "Main course",
    price: 18.00,
    tag: "House favourite",
    description: "Slow-roasted chicken, garden herbs, buttery jus.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Corner Cheeseburger",
    category: "Junk food",
    price: 13.50,
    tag: "Guest favourite",
    description: "Juicy patty, cheddar, crisp lettuce, house sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Basil & Burrata Pizza",
    category: "Junk food",
    price: 16.50,
    tag: "Made for sharing",
    description: "Slow tomato, creamy burrata, garden basil.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Crispy Golden Fries",
    category: "Junk food",
    price: 6.00,
    tag: "A little treat",
    description: "Hand-cut potatoes, sea salt, herb dip.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Golden Garden Salad",
    category: "Healthy",
    price: 9.50,
    tag: "Fresh & bright",
    description: "Seasonal greens, citrus, toasted seeds.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    name: "Avocado Grain Bowl",
    category: "Healthy",
    price: 12.00,
    tag: "Feel-good food",
    description: "Avocado, warm grains, greens, lemon tahini.",
    image: "https://images.unsplash.com/photo-1719677775416-1dd6a93f1a73?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    name: "Honey Oat Latte",
    category: "Drinks",
    price: 5.50,
    tag: "Slow morning",
    description: "Espresso, steamed milk, a touch of honey.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 9,
    name: "Peach Iced Tea",
    category: "Drinks",
    price: 4.50,
    tag: "Cool & refreshing",
    description: "Brewed tea, ripe peach, a little lemon.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 10,
    name: "Berry Breakfast Shake",
    category: "Drinks",
    price: 6.50,
    tag: "Fruit & lovely",
    description: "Strawberry, banana, yoghurt, oat milk.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 11,
    name: "Velvet Chocolate Cake",
    category: "Sweets",
    price: 8.50,
    tag: "Save room",
    description: "Dark chocolate, soft crumb, vanilla cream.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 12,
    name: "Little Lemon Tart",
    category: "Sweets",
    price: 7.50,
    tag: "Sunny side up",
    description: "Bright lemon curd in a buttery shell.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 13,
    name: "Wild Mushroom Risotto",
    category: "Main course",
    price: 15.50,
    tag: "Rich & comforting",
    description: "Creamy Arborio rice, wild mushrooms, parmesan.",
    image: "https://images.unsplash.com/photo-1680420574628-225def8eea0a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 14,
    name: "Classic Cheesecake",
    category: "Sweets",
    price: 8.00,
    tag: "A sweet classic",
    description: "Smooth vanilla cheesecake with a buttery crumb.",
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 15,
    name: "Chickpea & Quinoa Bowl",
    category: "Healthy",
    price: 11.50,
    tag: "Plant-powered",
    description: "Quinoa, chickpeas, roasted vegetables, fresh greens.",
    image: "https://images.unsplash.com/photo-1631311695255-8dde6bf96cb5?auto=format&fit=crop&w=900&q=80"
  }
];

/* 2. Page elements and shared app state */
const menuGrid = document.querySelector("#menu-grid");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const cartDrawer = document.querySelector("#cart-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const storageKey = "craveCornerCart";

// Category pages set this value in their body tag. The home page has no category.
const currentCategory = document.body.dataset.category || "All";
let cart = loadCart();
let toastTimer;

/* 3. Menu functions */
function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function renderMenu() {
  // The home page links to categories, so it does not have a dish grid.
  if (!menuGrid) return;

  const searchText = (searchInput?.value || "").trim().toLowerCase();
  const visibleDishes = dishes.filter((dish) => {
    const belongsToPage = currentCategory === "All" || dish.category === currentCategory;
    const matchesSearch = `${dish.name} ${dish.description}`.toLowerCase().includes(searchText);
    return belongsToPage && matchesSearch;
  });

  menuGrid.innerHTML = visibleDishes.map((dish) => `
    <article class="dish-card">
      <div class="dish-photo">
        <img src="${dish.image}" alt="${dish.name}" loading="lazy">
        <span class="dish-tag">${dish.tag}</span>
      </div>
      <div class="dish-info">
        <div class="dish-title-row">
          <h2 class="dish-title">${dish.name}</h2>
          <span class="dish-price">${formatPrice(dish.price)}</span>
        </div>
        <p class="dish-description">${dish.description}</p>
        <button class="add-button" type="button" data-add="${dish.id}">
          Add to bag <span aria-hidden="true">+</span>
        </button>
      </div>
    </article>
  `).join("");

  if (emptyState) {
    emptyState.classList.toggle("hidden", visibleDishes.length > 0);
  }
}

/* 4. Cart storage and calculations */
function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    // If browser storage is unavailable or contains invalid data, start with an empty cart.
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch (error) {
    // The cart still works for this visit if browser storage is unavailable.
  }
  renderCart();
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const dish = dishes.find((menuItem) => menuItem.id === item.id);
    return total + (dish ? dish.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const count = getCartCount();
  const total = getCartTotal();
  const countBadge = document.querySelector("#cart-count");
  const drawerCount = document.querySelector("#drawer-count");
  const totalLabel = document.querySelector("#cart-total");
  const cartItems = document.querySelector("#cart-items");
  const emptyMessage = document.querySelector("#cart-empty");
  const cartFooter = document.querySelector("#cart-footer");

  if (countBadge) countBadge.textContent = count;
  if (drawerCount) drawerCount.textContent = `(${count})`;
  if (totalLabel) totalLabel.textContent = formatPrice(total);

  if (cartItems) {
    cartItems.innerHTML = cart.map((item) => {
      const dish = dishes.find((menuItem) => menuItem.id === item.id);
      if (!dish) return "";

      return `
        <div class="cart-row">
          <img src="${dish.image}" alt="">
          <div>
            <h3>${dish.name}</h3>
            <p>${formatPrice(dish.price)} each</p>
            <div class="quantity-control">
              <button type="button" data-quantity="-1" data-id="${dish.id}" aria-label="Remove one ${dish.name}">&#8722;</button>
              <span>${item.quantity}</span>
              <button type="button" data-quantity="1" data-id="${dish.id}" aria-label="Add one ${dish.name}">+</button>
            </div>
          </div>
          <span class="cart-row-price">${formatPrice(dish.price * item.quantity)}</span>
        </div>
      `;
    }).join("");
  }

  if (emptyMessage) emptyMessage.classList.toggle("visible", count === 0);
  if (cartFooter) cartFooter.classList.toggle("hidden", count === 0);
}

function addToCart(dishId) {
  const itemInCart = cart.find((item) => item.id === dishId);

  if (itemInCart) {
    itemInCart.quantity += 1;
  } else {
    cart.push({ id: dishId, quantity: 1 });
  }

  saveCart();
  const dish = dishes.find((menuItem) => menuItem.id === dishId);
  if (dish) showToast(`${dish.name} added to your bag`);
}

function changeQuantity(dishId, amount) {
  const itemInCart = cart.find((item) => item.id === dishId);
  if (!itemInCart) return;

  itemInCart.quantity += amount;
  cart = cart.filter((item) => item.quantity > 0);
  saveCart();
}

/* 5. Cart drawer and short status message */
function setDrawerOpen(isOpen) {
  if (!cartDrawer || !drawerBackdrop) return;

  cartDrawer.classList.toggle("open", isOpen);
  drawerBackdrop.classList.toggle("open", isOpen);
  document.body.classList.toggle("drawer-open", isOpen);
  cartDrawer.setAttribute("aria-hidden", String(!isOpen));

  if (isOpen) document.querySelector("#close-cart")?.focus();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

/* 6. Event listeners: connect buttons and inputs to the functions above */
searchInput?.addEventListener("input", renderMenu);

menuGrid?.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(Number(addButton.dataset.add));
});

document.querySelector("#cart-items")?.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  if (!quantityButton) return;

  changeQuantity(
    Number(quantityButton.dataset.id),
    Number(quantityButton.dataset.quantity)
  );
});

document.querySelector("#open-cart")?.addEventListener("click", () => setDrawerOpen(true));
document.querySelector("#close-cart")?.addEventListener("click", () => setDrawerOpen(false));
drawerBackdrop?.addEventListener("click", () => setDrawerOpen(false));

document.querySelector("#browse-menu")?.addEventListener("click", () => {
  setDrawerOpen(false);
  document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#checkout-button")?.addEventListener("click", () => {
  showToast("Thanks! Checkout is a demo for this project.");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setDrawerOpen(false);
});

/* 7. Draw the first version of the menu and cart when the page opens */
renderMenu();
renderCart();
