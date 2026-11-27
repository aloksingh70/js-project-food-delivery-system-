/* ========================================================
   Food Express - College Web Development Project
   JavaScript: Dynamic Menu, Search & Filter, Cart State & Checkout
   ======================================================== */

// --- 1. Food Menu Data Collection (Student Favorites) ---
const foods = [
    { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 199, icon: '🍕', rating: '4.8', time: '20-25 min' },
    { id: 2, name: 'Crispy Veg Burger', category: 'Burger', price: 89, icon: '🍔', rating: '4.5', time: '15-20 min' },
    { id: 3, name: 'Chicken Dum Biryani', category: 'Biryani', price: 199, icon: '🍛', rating: '4.9', time: '25-30 min' },
    { id: 4, name: 'Peri Peri French Fries', category: 'Snacks', price: 79, icon: '🍟', rating: '4.6', time: '10-15 min' },
    { id: 5, name: 'Cold Coffee with Ice Cream', category: 'Drinks', price: 99, icon: '🥤', rating: '4.7', time: '10-12 min' },
    { id: 6, name: 'Double Cheese Burst Pizza', category: 'Pizza', price: 269, icon: '🍕', rating: '4.9', time: '25-30 min' },
    { id: 7, name: 'Grilled Chicken Burger', category: 'Burger', price: 149, icon: '🍔', rating: '4.6', time: '20-25 min' },
    { id: 8, name: 'Hyderabadi Veg Biryani', category: 'Biryani', price: 139, icon: '🍚', rating: '4.4', time: '20-25 min' },
    { id: 9, name: 'Paneer Tikka Roll', category: 'Snacks', price: 119, icon: '🌯', rating: '4.7', time: '15-20 min' },
    { id: 10, name: 'Fresh Mint Lime Soda', category: 'Drinks', price: 59, icon: '🍋', rating: '4.5', time: '5-10 min' },
    { id: 11, name: 'Spicy Chicken Wings', category: 'Snacks', price: 179, icon: '🍗', rating: '4.8', time: '20-25 min' },
    { id: 12, name: 'Thick Chocolate Milkshake', category: 'Drinks', price: 109, icon: '🍫', rating: '4.9', time: '10-12 min' }
];

// --- 2. Application State ---
let cart = {}; // Key: food.id, Value: quantity

// Utility Helper for selecting DOM elements
const $ = (id) => document.getElementById(id);

// --- 3. Render Food Menu with Search & Category Filter ---
function showMenu() {
    const searchVal = $('search').value.toLowerCase().trim();
    const activeCategory = $('category').value;

    // Filter items based on active search keyword and category
    const filteredFoods = foods.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchVal) || 
                              item.category.toLowerCase().includes(searchVal);
        const matchesCategory = (activeCategory === 'All' || item.category === activeCategory);
        return matchesSearch && matchesCategory;
    });

    const foodContainer = $('foods');

    if (filteredFoods.length === 0) {
        foodContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
                <div style="font-size: 48px; margin-bottom: 12px;">🔍</div>
                <h3>No yummy food found!</h3>
                <p>Try searching for "Pizza", "Burger", or pick another category above.</p>
            </div>
        `;
        return;
    }

    foodContainer.innerHTML = filteredFoods.map(food => `
        <article class="food">
            <div>
                <div class="food-icon-wrap">
                    <span class="food-icon">${food.icon}</span>
                </div>
                <div class="food-meta-top">
                    <span class="food-category-badge">${food.category}</span>
                    <span class="food-rating">⭐ ${food.rating}</span>
                </div>
                <h3>${food.name}</h3>
                <p class="food-delivery-time">⏱️ ${food.time}</p>
            </div>
            <div class="food-bottom">
                <span class="price">₹${food.price}</span>
                <button class="button btn-add" onclick="changeQty(${food.id}, 1)">
                    + Add to Cart
                </button>
            </div>
        </article>
    `).join('');
}

// --- 4. Cart Management Functions ---
function changeQty(id, amount) {
    cart[id] = (cart[id] || 0) + amount;
    
    // Remove item if quantity falls to 0 or below
    if (cart[id] <= 0) {
        delete cart[id];
    }

    // Refresh UI
    showCart();
}

function showCart() {
    let subtotal = 0;
    let totalItemsCount = 0;
    const cartContainer = $('cart-items');
    const cartEntries = Object.keys(cart);

    if (cartEntries.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-state">
                <span class="empty-icon">🛒</span>
                <h3>Your cart is empty!</h3>
                <p>Browse our menu and pick something delicious to eat.</p>
            </div>
        `;
    } else {
        cartContainer.innerHTML = cartEntries.map(id => {
            const food = foods.find(f => f.id === parseInt(id));
            if (!food) return '';
            
            const qty = cart[id];
            const itemTotal = food.price * qty;
            subtotal += itemTotal;
            totalItemsCount += qty;

            return `
                <div class="cart-row">
                    <div class="cart-row-info">
                        <span class="cart-row-title">${food.icon} ${food.name}</span>
                        <span class="cart-row-price">₹${food.price} each</span>
                    </div>
                    <div class="quantity">
                        <button aria-label="Decrease quantity" onclick="changeQty(${food.id}, -1)">−</button>
                        <span class="qty-number">${qty}</span>
                        <button aria-label="Increase quantity" onclick="changeQty(${food.id}, 1)">+</button>
                    </div>
                    <span class="cart-row-total">₹${itemTotal}</span>
                </div>
            `;
        }).join('');
    }

    // Update subtotal, grand total & header badge
    $('subtotal').textContent = subtotal;
    $('total').textContent = subtotal;
    $('count').textContent = totalItemsCount;

    // Enable / Disable checkout button
    const checkoutBtn = $('checkout');
    checkoutBtn.disabled = totalItemsCount === 0;

    // Hide order checkout form if cart becomes empty
    if (totalItemsCount === 0) {
        $('order').hidden = true;
    }
}

// --- 5. Category Pills Click Handler ---
function setupCategoryPills() {
    const pills = document.querySelectorAll('.category-pills .pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            pills.forEach(p => p.classList.remove('active'));
            // Set current pill active
            pill.classList.add('active');
            // Update hidden category input and filter menu
            $('category').value = pill.getAttribute('data-category');
            showMenu();
        });
    });
}

// --- 6. Checkout & Order Submission Handlers ---
$('checkout').addEventListener('click', () => {
    const orderSection = $('order');
    orderSection.hidden = false;
    orderSection.scrollIntoView({ behavior: 'smooth' });
});

$('order-form').addEventListener('submit', (e) => {
    e.preventDefault();

    if (Object.keys(cart).length === 0) {
        alert('Please add some items to your cart first!');
        return;
    }

    const formData = new FormData(e.target);
    const customerName = formData.get('name');
    const randomOrderId = '#FX-' + Math.floor(1000 + Math.random() * 9000);

    // Show Confirmation Card
    const messageContainer = $('message-container');
    $('message').innerHTML = `
        Thank you, <strong>${customerName}</strong>! Your order <strong>${randomOrderId}</strong> has been received.<br>
        Our delivery partner will reach your address shortly. Payment: <strong>Cash on Delivery</strong>.
    `;
    messageContainer.hidden = false;

    // Reset State
    cart = {};
    showCart();
    e.target.reset();
    $('order').hidden = true;

    // Smooth scroll to confirmation message
    messageContainer.scrollIntoView({ behavior: 'smooth' });
});

// Helper to reset view after placing order
function resetView() {
    $('message-container').hidden = true;
    $('home').scrollIntoView({ behavior: 'smooth' });
}

// --- 7. Event Listeners & Initialization ---
$('search').addEventListener('input', showMenu);

// Initialize Page
setupCategoryPills();
showMenu();
showCart();
