// ===== UI UTILITY FUNCTIONS =====

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function showPromo() {
    const promo = document.getElementById('promo-popup');
    if (promo) {
        promo.classList.remove('hidden');
    }
}

function closePromo() {
    const promo = document.getElementById('promo-popup');
    if (promo) {
        promo.classList.add('hidden');
    }
}

// Format currency to Indonesian Rupiah
function formatCurrency(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

// Format number
function formatNumber(num) {
    return num.toLocaleString('id-ID');
}

// Redirect function
function redirectTo(url) {
    window.location.href = url;
}

// Close all modals
function closeAllModals() {
    document.querySelectorAll('.modal, [id$="-modal"]').forEach(modal => {
        modal.classList.add('hidden');
    });
}

// Show loading spinner
function showLoading(show = true) {
    const loader = document.getElementById('loader') || document.createElement('div');
    if (show) {
        loader.classList.remove('hidden');
    } else {
        loader.classList.add('hidden');
    }
}

// Get URL parameter
function getURLParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

// Get the root /pages/ path from current location
function getPagesRoot() {
    const path = window.location.pathname.replace(/\\/g, '/');
    const parts = path.split('/pages/');
    if (parts.length > 1) {
        return parts[0] + '/pages/';
    }
    return 'pages/';
}

// Deep copy object
function deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
}
