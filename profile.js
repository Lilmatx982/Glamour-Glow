// Retrieve purchase history from localStorage
const purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];

// Populate the purchase history table
const purchaseTable = document.getElementById('purchase-history');

purchaseHistory.forEach(purchase => {
    const row = document.createElement('tr');

    const productCell = document.createElement('td');
    productCell.textContent = purchase.product;

    const priceCell = document.createElement('td');
    priceCell.textContent = `₱${purchase.price}`;

    const dateCell = document.createElement('td');
    dateCell.textContent = purchase.date;

    row.appendChild(productCell);
    row.appendChild(priceCell);
    row.appendChild(dateCell);

    purchaseTable.appendChild(row);
});

// Retrieve account details from localStorage
const accountDetails = JSON.parse(localStorage.getItem('accountDetails')) || {};

// Populate account details on the profile page
document.querySelector('.account-details').innerHTML = `
    <h2>Account Details</h2>
    <p><strong>Name:</strong> ${accountDetails.name || 'N/A'}</p>
    <p><strong>Email:</strong> ${accountDetails.email || 'N/A'}</p>
    <p><strong>Phone:</strong> <span id="phone-number">${accountDetails.phone || 'N/A'}</span></p>
`;