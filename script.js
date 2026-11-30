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
  },
  {
    id: 16,
    name: "Lemon Butter Salmon",
    category: "Main course",
    price: 19.50,
    tag: "Fresh from the kitchen",
    description: "Pan-seared salmon, lemon butter, greens and tender potatoes.",
    image: "https://images.unsplash.com/photo-1785695916465-5ad09b162408?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 17,
    name: "Roasted Tomato Gnocchi",
    category: "Main course",
    price: 15.00,
    tag: "Comfort in a bowl",
    description: "Pillowy potato gnocchi, roasted tomatoes, basil and parmesan.",
    image: "https://images.unsplash.com/photo-1630444098747-2afd213cb945?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 18,
    name: "Creamy Garlic Chicken",
    category: "Main course",
    price: 17.50,
    tag: "A house favourite",
    description: "Golden chicken, mellow garlic cream and herbed rice.",
    image: "https://images.unsplash.com/photo-1784902540709-082442918309?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 19,
    name: "Crispy Chicken Sliders",
    category: "Junk food",
    price: 12.00,
    tag: "Perfect for sharing",
    description: "Crunchy chicken, slaw and tangy sauce in soft little buns.",
    image: "https://images.unsplash.com/photo-1685381918549-6bbc1f2503de?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 20,
    name: "Loaded Corner Nachos",
    category: "Junk food",
    price: 10.50,
    tag: "A little indulgence",
    description: "Crisp tortilla chips, melted cheese, salsa and cool sour cream.",
    image: "https://images.unsplash.com/photo-1570466199120-80bba1eabad7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 21,
    name: "Smoky BBQ Melt",
    category: "Junk food",
    price: 13.00,
    tag: "Big comfort",
    description: "Toasted sourdough, gooey cheese, smoky barbecue onions.",
    image: "https://images.unsplash.com/photo-1703219342329-fce8488cf443?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 22,
    name: "Green Goddess Wrap",
    category: "Healthy",
    price: 10.00,
    tag: "Fresh & feel-good",
    description: "Avocado, crisp greens, cucumber and herby yoghurt in a wrap.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 23,
    name: "Roasted Veggie Hummus Plate",
    category: "Healthy",
    price: 11.00,
    tag: "Plant-powered",
    description: "Seasonal roasted vegetables, creamy hummus and warm flatbread.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 24,
    name: "Citrus Salmon Grain Bowl",
    category: "Healthy",
    price: 14.50,
    tag: "Bright & balanced",
    description: "Flaky salmon, brown rice, greens and a zesty citrus dressing.",
    image: "https://images.unsplash.com/photo-1775889184858-455bd3efc935?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 25,
    name: "Mango Mint Cooler",
    category: "Drinks",
    price: 5.00,
    tag: "Cool & sunny",
    description: "Juicy mango, fresh mint, lime and sparkling water.",
    image: "https://images.unsplash.com/photo-1562828070-98e5093fa303?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 26,
    name: "Vanilla Cold Brew",
    category: "Drinks",
    price: 5.50,
    tag: "A slow sip",
    description: "Smooth cold-brew coffee with a touch of vanilla and milk.",
    image: "https://images.unsplash.com/photo-1761670835862-1ece89ae3d38?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 27,
    name: "Strawberry Lemon Fizz",
    category: "Drinks",
    price: 4.75,
    tag: "Bright & bubbly",
    description: "Fresh strawberries, lemon and a little sparkle.",
    image: "https://images.unsplash.com/photo-1771962525063-bffd5f4b0b25?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 28,
    name: "Berry Crumble Tart",
    category: "Sweets",
    price: 7.75,
    tag: "Save room",
    description: "Buttery pastry, warm berries and a golden oat crumble.",
    image: "https://images.unsplash.com/photo-1775170172323-a0127038e935?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 29,
    name: "Salted Caramel Brownie",
    category: "Sweets",
    price: 6.50,
    tag: "A little treat",
    description: "Fudgy chocolate brownie with ribbons of salted caramel.",
    image: "https://images.unsplash.com/photo-1777647364657-2319b02095de?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 30,
    name: "Strawberry Shortcake Cup",
    category: "Sweets",
    price: 7.00,
    tag: "Made with love",
    description: "Soft vanilla sponge, ripe strawberries and whipped cream.",
    image: "https://images.unsplash.com/photo-1627308595171-d1b5d67129c4?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 101,
    name: "Burger Combo",
    category: "Combos",
    price: 21.00,
    tag: "Combo deal",
    includes: [3, 5, 9],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 102,
    name: "Pizza Share Combo",
    category: "Combos",
    price: 25.00,
    tag: "Combo deal",
    includes: [4, 5, 10],
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 103,
    name: "Sweet Treat Combo",
    category: "Combos",
    price: 12.00,
    tag: "Combo deal",
    includes: [11, 8],
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 104,
    name: "Pasta Night Combo",
    category: "Combos",
    price: 17.50,
    tag: "Combo deal",
    includes: [1, 27],
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 105,
    name: "Feel-Good Lunch Combo",
    category: "Combos",
    price: 16.00,
    tag: "Combo deal",
    includes: [15, 25],
    image: "https://images.unsplash.com/photo-1631311695255-8dde6bf96cb5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 106,
    name: "Sweet Little Break Combo",
    category: "Combos",
    price: 10.50,
    tag: "Combo deal",
    includes: [29, 26],
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80"
  }
];

/* Meal deal: a bag with a junk food item, a drink and one more item gets a discount.
   Change these two numbers to change the offer. */
const DEAL_DISCOUNT = 2.00;
const DEAL_MIN_ITEMS = 3;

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

// A combo lists the dishes it includes. These helpers read that list.
function getComboItems(dish) {
  return (dish.includes || []).map((id) => dishes.find((item) => item.id === id)).filter(Boolean);
}

function getComboSaving(dish) {
  const separatePrice = getComboItems(dish).reduce((total, item) => total + item.price, 0);
  return Math.max(0, separatePrice - dish.price);
}

function getDishDescription(dish) {
  return dish.includes ? getComboItems(dish).map((item) => item.name).join(" + ") : dish.description;
}

// One dish card. Used by the menu pages and by the craving picker on the home page.
function createDishCard(dish, index = 0) {
  const comboItems = getComboItems(dish);
  const dishPhoto = dish.includes
    ? `<div class="combo-photo combo-photo-${comboItems.length}" role="img" aria-label="${comboItems.map((item) => item.name).join(", ")}">${comboItems.map((item) => `<img src="${item.image}" alt="${item.name}" loading="lazy">`).join("")}</div>`
    : `<img src="${dish.image}" alt="${dish.name}" loading="lazy">`;
  return `
    <article class="dish-card" style="--i:${index}">
      <div class="dish-photo">
        ${dishPhoto}
        <span class="dish-tag">${dish.includes ? `Save ${formatPrice(getComboSaving(dish))}` : dish.tag}</span>
      </div>
      <div class="dish-info">
        <div class="dish-title-row">
          <h2 class="dish-title">${dish.name}</h2>
          <span class="dish-price">${dish.includes ? `<s class="old-price">${formatPrice(dish.price + getComboSaving(dish))}</s>` : ""}${formatPrice(dish.price)}</span>
        </div>
        <p class="dish-description">${getDishDescription(dish)}</p>
        <button class="add-button" type="button" data-add="${dish.id}">
          Add to bag <span aria-hidden="true">+</span>
        </button>
      </div>
    </article>
  `;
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

  menuGrid.innerHTML = visibleDishes.map((dish, index) => createDishCard(dish, index)).join("");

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

function getSubtotal() {
  return cart.reduce((total, item) => {
    const dish = dishes.find((menuItem) => menuItem.id === item.id);
    return total + (dish ? dish.price * item.quantity : 0);
  }, 0);
}

// Meal deal: counts single items only (combos are already discounted).
function getDealStatus() {
  let junk = 0;
  let drinks = 0;
  let items = 0;

  cart.forEach((item) => {
    const dish = dishes.find((menuItem) => menuItem.id === item.id);
    if (!dish || dish.includes) return;
    items += item.quantity;
    if (dish.category === "Junk food") junk += item.quantity;
    if (dish.category === "Drinks") drinks += item.quantity;
  });

  const hasBase = junk > 0 && drinks > 0;
  return { hasBase, unlocked: hasBase && items >= DEAL_MIN_ITEMS, itemsNeeded: Math.max(0, DEAL_MIN_ITEMS - items) };
}

function getDiscount() {
  return getDealStatus().unlocked ? DEAL_DISCOUNT : 0;
}

function getCartTotal() {
  return Math.max(0, getSubtotal() - getDiscount());
}

function renderCart() {
  const count = getCartCount();
  const total = getCartTotal();
  const countBadge = document.querySelector("#cart-count");
  const drawerCount = document.querySelector("#drawer-count");
  const totalLabel = document.querySelector("#cart-total");
  const subtotalLabel = document.querySelector("#cart-subtotal");
  const discountRow = document.querySelector("#discount-row");
  const discountLabel = document.querySelector("#cart-discount");
  const dealHint = document.querySelector("#deal-hint");
  const deal = getDealStatus();
  const cartItems = document.querySelector("#cart-items");
  const emptyMessage = document.querySelector("#cart-empty");
  const cartFooter = document.querySelector("#cart-footer");

  if (countBadge) countBadge.textContent = count;
  if (drawerCount) drawerCount.textContent = `(${count})`;
  if (totalLabel) totalLabel.textContent = formatPrice(total);
  if (subtotalLabel) subtotalLabel.textContent = formatPrice(getSubtotal());
  if (discountRow) discountRow.classList.toggle("hidden", !deal.unlocked);
  if (discountLabel) discountLabel.textContent = `-${formatPrice(DEAL_DISCOUNT)}`;
  if (dealHint) {
    dealHint.classList.toggle("hidden", !deal.hasBase);
    dealHint.classList.toggle("unlocked", deal.unlocked);
    dealHint.textContent = deal.unlocked
      ? `Meal deal unlocked: ${formatPrice(DEAL_DISCOUNT)} off your order`
      : `Add ${deal.itemsNeeded} more item to save ${formatPrice(DEAL_DISCOUNT)} on your meal`;
  }

  if (cartItems) {
    cartItems.innerHTML = cart.map((item) => {
      const dish = dishes.find((menuItem) => menuItem.id === item.id);
      if (!dish) return "";

      return `
        <div class="cart-row">
          <img src="${dish.image}" alt="">
          <div>
            <h3>${dish.name}</h3>
            <p>${formatPrice(dish.price)} each</p>${dish.includes ? `<p class="cart-includes">${getDishDescription(dish)}</p>` : ""}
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
  const dealBefore = getDealStatus();
  const itemInCart = cart.find((item) => item.id === dishId);

  if (itemInCart) {
    itemInCart.quantity += 1;
  } else {
    cart.push({ id: dishId, quantity: 1 });
  }

  saveCart();
  const dish = dishes.find((menuItem) => menuItem.id === dishId);
  const dealAfter = getDealStatus();

  if (dealAfter.unlocked && !dealBefore.unlocked) {
    showToast(`Meal deal unlocked: ${formatPrice(DEAL_DISCOUNT)} off!`);
  } else if (dish) {
    showToast(`${dish.name} added to your bag`);
  }

  // A junk food item and a drink are in the bag: suggest one more item.
  const justReachedAlmost = dealAfter.hasBase && !dealAfter.unlocked && !(dealBefore.hasBase && !dealBefore.unlocked);
  if (justReachedAlmost) showDealPrompt();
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


/* 5b. Meal deal pop-up
   Shown once per visit when the bag has a junk food item and a drink but not enough items yet. */
const promptKey = "craveCornerDealPrompt";
let dealPrompt = null;

function showDealPrompt() {
  try {
    if (sessionStorage.getItem(promptKey)) return;
    sessionStorage.setItem(promptKey, "shown");
  } catch (error) {
    // If session storage is unavailable, the pop-up may appear again. That is fine.
  }

  const suggestions = dishes
    .filter((dish) => !dish.includes && !cart.some((item) => item.id === dish.id))
    .sort((a, b) => a.price - b.price)
    .slice(0, 3);

  closeDealPrompt();
  dealPrompt = document.createElement("div");
  dealPrompt.className = "deal-modal";
  dealPrompt.innerHTML = `
    <div class="deal-backdrop" data-deal-close></div>
    <div class="deal-card" role="dialog" aria-modal="true" aria-labelledby="deal-title" tabindex="-1">
      <button class="close-button" type="button" data-deal-close aria-label="Close">&times;</button>
      <p class="eyebrow"><span class="eyebrow-line"></span> MEAL DEAL</p>
      <h2 id="deal-title">Add one more item,<br><em>save ${formatPrice(DEAL_DISCOUNT)}.</em></h2>
      <p class="deal-text">Your meal is almost complete. Add any one more item and we will take ${formatPrice(DEAL_DISCOUNT)} off your order.</p>
      <div class="deal-suggestions">
        ${suggestions.map((dish) => `
          <div class="deal-row">
            <img src="${dish.image}" alt="">
            <div><h3>${dish.name}</h3><p>${formatPrice(dish.price)}</p></div>
            <button type="button" data-deal-add="${dish.id}">Add +</button>
          </div>
        `).join("")}
      </div>
      <button class="text-link deal-skip" type="button" data-deal-close>No thanks, continue</button>
    </div>
  `;
  document.body.appendChild(dealPrompt);

  dealPrompt.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-deal-add]");
    if (addButton) {
      closeDealPrompt();
      addToCart(Number(addButton.dataset.dealAdd));
      return;
    }
    if (event.target.closest("[data-deal-close]")) closeDealPrompt();
  });

  window.requestAnimationFrame(() => {
    dealPrompt?.classList.add("open");
    dealPrompt?.querySelector(".deal-card").focus();
  });
}

function closeDealPrompt() {
  if (!dealPrompt) return;
  dealPrompt.remove();
  dealPrompt = null;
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
  if (event.key === "Escape") {
    closeDealPrompt();
    setDrawerOpen(false);
  }
});

/* 7. Draw the first version of the menu and cart when the page opens */
renderMenu();
renderCart();

/* 8. Home page: craving picker and scroll animations */
const moodData = {
  sweet: { title: "something sweet", ids: [11, 12, 14], link: "sweets.html", more: "See all sweets" },
  quick: { title: "a quick bite", ids: [3, 4, 5], link: "junk-food.html", more: "See all junk food" },
  light: { title: "something light", ids: [6, 7, 15], link: "healthy.html", more: "See all healthy dishes" },
  sip: { title: "something to sip", ids: [8, 9, 10], link: "drinks.html", more: "See all drinks" }
};

const moodButtons = document.querySelectorAll("[data-mood]");
const moodResults = document.querySelector("#mood-results");
const moodBody = document.querySelector("#mood-results-body");
let activeMood = "";

function showMood(key) {
  if (!moodResults || !moodBody) return;

  // Tapping the same mood again closes the suggestions.
  activeMood = key === activeMood ? "" : key;
  moodButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.mood === activeMood)));
  moodResults.classList.toggle("open", Boolean(activeMood));
  if (!activeMood) return;

  const mood = moodData[activeMood];
  const picks = mood.ids.map((id) => dishes.find((dish) => dish.id === id)).filter(Boolean);
  moodBody.innerHTML = `
    <div class="mood-results-head">
      <h3>Our picks for <em>${mood.title}</em></h3>
      <a class="text-link" href="${mood.link}">${mood.more} <span aria-hidden="true">&#8594;</span></a>
    </div>
    <div class="menu-grid mood-picks">${picks.map((dish, index) => createDishCard(dish, index)).join("")}</div>
  `;

  // Gently bring the suggestions into view (helpful on phones).
  window.setTimeout(() => moodResults.scrollIntoView({ behavior: "smooth", block: "nearest" }), 250);
}

moodButtons.forEach((button) => button.addEventListener("click", () => showMood(button.dataset.mood)));

moodResults?.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(Number(addButton.dataset.add));
});

// Sections fade in as they scroll into view.
const revealTargets = document.querySelectorAll(".reveal, .stagger");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("in"));
}
