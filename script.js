// Menu items with real food images
const foods = [
    { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 199, image: 'images/margherita-pizza.jpg' },
    { id: 2, name: 'Veg Burger', category: 'Burger', price: 89, image: 'images/veg-burger.jpg' },
    { id: 3, name: 'Chicken Biryani', category: 'Biryani', price: 180, image: 'images/chicken-biryani.jpg' },
    { id: 4, name: 'Cold Coffee', category: 'Drinks', price: 99, image: 'images/cold-coffee.jpg' },
    { id: 5, name: 'Cheese Pizza', category: 'Pizza', price: 249, image: 'images/cheese-pizza.jpg' },
    { id: 6, name: 'Chicken Burger', category: 'Burger', price: 149, image: 'images/chicken-burger.jpg' },
    { id: 7, name: 'Veg Biryani', category: 'Biryani', price: 130, image: 'images/veg-biryani.jpg' },
    { id: 8, name: 'French Fries', category: 'Snacks', price: 79, image: 'images/french-fries.jpg' }
];

let cart = {};

// Helper to get element by ID
const $ = id => document.getElementById(id);

// Display menu items based on search and category
function showMenu() {
    const search = $('search').value.toLowerCase();
    const category = $('category').value;

    const filtered = foods.filter(f =>
        f.name.toLowerCase().includes(search) &&
        (category === 'All' || f.category === category)
    );

    $('foods').innerHTML = filtered.map(f => `
        <article class="food">
            <img src="${f.image}" alt="${f.name}">
            <div class="food-body">
                <h3>${f.name}</h3>
                <p class="category">${f.category}</p>
                <p class="price">₹${f.price}</p>
                <button onclick="changeQty(${f.id}, 1)">Add to Cart</button>
            </div>
        </article>
    `).join('') || '<p>No food items found.</p>';
}

// Add or remove item quantity in cart
function changeQty(id, amount) {
    cart[id] = (cart[id] || 0) + amount;
    if (cart[id] <= 0) {
        delete cart[id];
    }
    $('message').textContent = '';
    showCart();
}

// Update cart display and total price
function showCart() {
    let total = 0;
    let count = 0;

    $('cart-items').innerHTML = foods
        .filter(f => cart[f.id])
        .map(f => {
            const qty = cart[f.id];
            total += f.price * qty;
            count += qty;
            return `
                <div class="cart-row">
                    <strong>${f.name}</strong>
                    <div class="quantity">
                        <button aria-label="Decrease ${f.name}" onclick="changeQty(${f.id}, -1)">-</button>
                        <span>${qty}</span>
                        <button aria-label="Increase ${f.name}" onclick="changeQty(${f.id}, 1)">+</button>
                    </div>
                    <span>₹${f.price * qty}</span>
                </div>
            `;
        }).join('') || '<p>Your cart is empty.</p>';

    $('total').textContent = total;
    $('count').textContent = count;
    $('checkout').disabled = count === 0;

    if (!count) {
        $('order').hidden = true;
    }
}

// Event listeners
$('search').addEventListener('input', showMenu);
$('category').addEventListener('change', showMenu);

$('checkout').addEventListener('click', () => {
    $('order').hidden = false;
    $('order').scrollIntoView();
});

$('order-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!Object.keys(cart).length) return;

    const name = new FormData(e.target).get('name');
    $('message').textContent = `Thank you, ${name}! Your order has been placed successfully.`;
    cart = {};
    showCart();
    e.target.reset();
    $('message').scrollIntoView();
});

// Initial render
showMenu();
showCart();
