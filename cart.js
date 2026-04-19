// Retrieve cart items from localStorage
const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Populate the cart table
const cartTable = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
let total = 0;

cartItems.forEach(item => {
    const row = document.createElement('tr');

    const nameCell = document.createElement('td');
    nameCell.textContent = item.name;

    const priceCell = document.createElement('td');
    priceCell.textContent = `₱${item.price}`;

    const quantityCell = document.createElement('td');
    quantityCell.textContent = item.quantity;

    const totalCell = document.createElement('td');
    const itemTotal = item.price * item.quantity;
    totalCell.textContent = `₱${itemTotal}`;

    total += itemTotal;

    row.appendChild(nameCell);
    row.appendChild(priceCell);
    row.appendChild(quantityCell);
    row.appendChild(totalCell);

    cartTable.appendChild(row);
});

cartTotal.textContent = total;

function checkout() {
    alert('Thank you for your purchase!');
    localStorage.removeItem('cartItems');
    window.location.href = 'mainPage.html';
}