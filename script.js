const foods = [
    { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 199, icon: '🍕' },
    { id: 2, name: 'Veg Burger', category: 'Burger', price: 89, icon: '🍔' },
    { id: 3, name: 'Chicken Biryani', category: 'Biryani', price: 180, icon: '🍛' },
    { id: 4, name: 'Cold Coffee', category: 'Drinks', price: 99, icon: '🥤' },
    { id: 5, name: 'Cheese Pizza', category: 'Pizza', price: 249, icon: '🍕' },
    { id: 6, name: 'Chicken Burger', category: 'Burger', price: 149, icon: '🍔' },
    { id: 7, name: 'Veg Biryani', category: 'Biryani', price: 130, icon: '🍚' },
    { id: 8, name: 'Fresh Lime Soda', category: 'Drinks', price: 60, icon: '🍋' }
];
let cart = {};
const $ = id => document.getElementById(id);
function showMenu() {
    const search = $('search').value.toLowerCase();
    const category = $('category').value;
    const filtered = foods.filter(f => f.name.toLowerCase().includes(search) && (category === 'All' || f.category === category));
    $('foods').innerHTML = filtered.map(f => `<article class="food"><div class="food-icon">${f.icon}</div><h3>${f.name}</h3><p>${f.category}</p><p class="price">₹${f.price}</p><button onclick="changeQty(${f.id},1)">Add to Cart</button></article>`).join('') || '<p>No food found.</p>';
}
function changeQty(id, amount) {
    cart[id] = (cart[id] || 0) + amount;
    if (cart[id] <= 0) delete cart[id];
    $('message').textContent = '';
    showCart();
}
function showCart() {
    let total = 0, count = 0;
    $('cart-items').innerHTML = foods.filter(f => cart[f.id]).map(f => {
        const qty = cart[f.id]; total += f.price * qty; count += qty;
        return `<div class="cart-row"><strong>${f.name}</strong><div class="quantity"><button aria-label="Decrease ${f.name}" onclick="changeQty(${f.id},-1)">−</button>${qty}<button aria-label="Increase ${f.name}" onclick="changeQty(${f.id},1)">+</button></div><span>₹${f.price * qty}</span></div>`;
    }).join('') || '<p>Your cart is empty.</p>';
    $('total').textContent = total; $('count').textContent = count;
    $('checkout').disabled = count === 0;
    if (!count) $('order').hidden = true;
}
$('search').addEventListener('input', showMenu);
$('category').addEventListener('change', showMenu);
$('checkout').addEventListener('click', () => { $('order').hidden = false; $('order').scrollIntoView(); });
$('order-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!Object.keys(cart).length) return;
    const name = new FormData(e.target).get('name');
    $('message').textContent = `Thank you, ${name}! Your demo order has been placed successfully.`;
    cart = {}; showCart(); e.target.reset(); $('message').scrollIntoView();
});
showMenu(); showCart();
