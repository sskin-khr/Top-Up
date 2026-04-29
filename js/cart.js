// ===== CART FUNCTIONS =====

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
    
    if (sidebar.classList.contains('open')) {
        loadCartItems();
    }
}

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemsList = document.getElementById('cart-items-list');
    const totalDisplay = document.getElementById('cart-total-display');
    
    if (cart.length === 0) {
        itemsList.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
        totalDisplay.textContent = 'Rp 0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-game">${item.game}</div>
                    <div class="cart-item-detail">${item.diamond}</div>
                    <div class="cart-item-id">ID: ${item.userId}</div>
                </div>
                <div class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">×</button>
            </div>
        `;
        total += item.price;
    });
    
    itemsList.innerHTML = html;
    totalDisplay.textContent = 'Rp ' + total.toLocaleString('id-ID');
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

function isCartItemAlreadyAdded(cartItem) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.some(item =>
        item.gameId === cartItem.gameId &&
        item.diamond === cartItem.diamond &&
        item.userId === cartItem.userId &&
        item.price === cartItem.price
    );
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(badge => {
        badge.textContent = cart.length;
    });
}

function checkoutCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cart.length === 0) {
        showToast('Cart is empty', 'error');
        return;
    }
    
    // Calculate and save total
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    localStorage.setItem('cartTotal', total);
    
    // Navigate to cart page for the user to review before checkout
    window.location.href = getPagesRoot() + 'cart/cart.html';
}
