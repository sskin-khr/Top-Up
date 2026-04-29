// ===== AUTH FUNCTIONS =====

function doLogin() {
    const username = document.getElementById('login-user').value;
    const password = document.getElementById('login-pass').value;
    
    if (!username || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate login
    const user = {
        username: username,
        email: username.includes('@') ? username : username + '@limitstore.gg'
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
    
    showToast('Login successful!', 'success');
    setTimeout(() => {
        window.location.href = '../home.html';
    }, 1000);
}

function doRegister() {
    const username = document.getElementById('reg-user').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-pass').value;
    
    if (!username || !email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Validate email
    if (!email.includes('@')) {
        showToast('Please enter a valid email', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Simulate register
    const user = {
        username: username,
        email: email,
        joinedDate: new Date().getFullYear()
    };
    
    // Save to localStorage (in real app, send to backend)
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({...user, password: password});
    localStorage.setItem('users', JSON.stringify(users));
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
    
    showToast('Account created successfully!', 'success');
    setTimeout(() => {
        window.location.href = '../auth/login.html';
    }, 1000);
}

// Check if user is logged in
function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = '../auth/login.html';
    }
}
