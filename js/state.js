// ===== STATE MANAGEMENT =====

// Initialize state when page loads
function initializeState() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');
    
    if (!isLoggedIn || !currentUser) {
        // User not logged in, will be handled by checkLogin() if needed
    }
    
    // Update cart count
    updateCartCount();
    
    // Load user info if available
    if (currentUser) {
        loadUserInfo(JSON.parse(currentUser));
    }
}

function loadUserInfo(user) {
    const navAvatar = document.getElementById('nav-avatar');
    const profileName = document.getElementById('profile-name-display');
    
    if (navAvatar) navAvatar.textContent = user.username.charAt(0).toUpperCase();
    if (profileName) profileName.textContent = user.username;
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeState);
} else {
    initializeState();
}
