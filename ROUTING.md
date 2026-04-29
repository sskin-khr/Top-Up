# 🎮 Limit Game Store - URL Routing & Navigation Guide

## 📋 URL Routes

### Authentication Pages
| Page | URL | Purpose |
|------|-----|---------|
| Intro/Door Animation | `/pages/index.html` | Landing page dengan animasi pembuka |
| Login | `/pages/auth/login.html` | Form login untuk user yang sudah punya akun |
| Register | `/pages/auth/register.html` | Form registrasi untuk user baru |

### Main Pages
| Page | URL | Purpose |
|------|-----|---------|
| Home/Game List | `/pages/home.html` | Halaman utama dengan daftar game dan filter |
| Game Detail | `/pages/game/game-detail.html?id={gameId}` | Detail game dan pemilihan diamond |
| Checkout/Cart Review | `/pages/topup/topup.html` | Review cart dan pilih payment method |
| Payment | `/pages/payment/payment.html` | Halaman pembayaran dan konfirmasi |
| Profile | `/pages/profile/profile.html` | Profile user dan pengaturan akun |

## 🔗 Navigation Flow

```
START
  ↓
index.html (Door Animation → 3 detik)
  ↓
auth/login.html (Login Page)
  ├─ [Tab Register] → auth/register.html
  │   ├─ [Create Account] → auth/login.html
  │   └─ [Back Tab] → auth/register.html
  │
  ├─ [Login] → home.html ✓
  └─ [Register] → auth/register.html
```

```
HOME FLOW
  home.html
  ├─ [Search/Filter] → Stay on home.html (updated list)
  ├─ [Click Game Card] → game/game-detail.html?id={gameId}
  ├─ [Profile Button] → profile/profile.html
  ├─ [Logout] → auth/login.html
  └─ [Cart Badge] → Show/Hide Cart Sidebar
```

```
TOPUP FLOW
  game/game-detail.html?id={gameId}
  ├─ [Back] → home.html
  ├─ [Add to Cart] → Stay on same page (item added)
  ├─ [View Cart & Checkout] → topup/topup.html
  └─ [Click Another Game] → game/game-detail.html?id={otherGameId}
```

```
CHECKOUT FLOW
  topup/topup.html
  ├─ [Back] → home.html (clear cart)
  ├─ [Remove Item] → Stay on same page (updated cart)
  ├─ [Select Payment Method] → Enable "Proceed" button
  ├─ [Proceed to Payment] → payment/payment.html
  └─ [Continue Shopping] → home.html (keep cart)
```

```
PAYMENT FLOW
  payment/payment.html
  ├─ [Timer reaches 0] → Show expired message
  ├─ [Confirm via WhatsApp] → Open WhatsApp
  │   └─ [Payment confirmed] → Show success status
  ├─ [Check Status] → Show order info
  └─ [Back to Home] → home.html (clear cart)
```

```
PROFILE FLOW
  profile/profile.html
  ├─ [Back] → home.html
  ├─ [Edit Profile] → Save changes to localStorage
  ├─ [Link DANA] → Open DANA modal
  │   ├─ [Link Account] → Save DANA info
  │   └─ [Cancel] → Close modal
  └─ [Vouchers] → Display available vouchers
```

## 📍 Query Parameters

### Game Detail Page
```
URL: /pages/game/game-detail.html?id={gameId}

Query Parameters:
- id: Game identifier (string)
  Examples: "mlbb", "freefire", "pubg", "valorant", etc.

Example URLs:
- /pages/game/game-detail.html?id=mlbb
- /pages/game/game-detail.html?id=freefire
- /pages/game/game-detail.html?id=pubg
```

## 💾 Data Passed Between Pages

### Via localStorage

#### User Session
```javascript
localStorage.setItem('currentUser', JSON.stringify({
    username: "player123",
    email: "player@limitstore.gg",
    joinedDate: 2025
}));

localStorage.setItem('isLoggedIn', 'true');
```

#### Shopping Cart
```javascript
// Cart items array
localStorage.setItem('cart', JSON.stringify([
    {
        id: "mlbb_randomId",
        game: "Mobile Legends",
        gameId: "mlbb",
        diamond: "56 Diamonds +5 Bonus",
        price: 14000,
        userId: "123456",
        nickname: "MyPlayer"
    }
]));

// Cart total for payment
localStorage.setItem('cartTotal', '14000');

// Selected payment method
localStorage.setItem('selectedPayment', 'DANA');
```

#### Payment Info
```javascript
localStorage.setItem('orderCode', 'LIM20250101001');
localStorage.setItem('paymentStatus', 'pending'); // pending, confirmed, expired
```

#### User Preferences
```javascript
localStorage.setItem('userAvatar', 'data:image/png;base64,...');
localStorage.setItem('danaAccount', JSON.stringify({
    phone: "+62 896 1223 5731",
    pin: "123456"
}));
```

## 🔐 Authentication Logic

### Login Flow
1. User input username/email dan password
2. Cek ke localStorage 'users' array
3. Jika valid → Set 'currentUser' & 'isLoggedIn' → Redirect ke home.html
4. Jika invalid → Show error toast

### Session Management
- Session data disimpan di localStorage
- Logout → Clear 'currentUser' & 'isLoggedIn' → Redirect ke login.html
- Page protection bisa diimplementasi dengan checkLogin() function

## 🎯 JavaScript Function Mapping

### Navigation Functions (home.js)
```javascript
selectGame(gameId)           // Navigate ke game-detail.html?id={gameId}
setFilter(filter, element)   // Filter games dan re-render
filterGames()                // Search games by name
renderGames(games)           // Render game grid
```

### Cart Functions (cart.js)
```javascript
toggleCart()                 // Show/hide cart sidebar
loadCartItems()              // Load dan display cart items
removeFromCart(index)        // Remove item dari cart
updateCartCount()            // Update badge counter
checkoutCart()               // Navigate ke topup.html dengan total
```

### Auth Functions (auth.js)
```javascript
doLogin()                    // Process login form
doRegister()                 // Process register form
checkLogin()                 // Verify user logged in (redirect jika belum)
```

### UI Functions (ui.js)
```javascript
showToast(message, type)     // Show notification toast
formatCurrency(amount)       // Format ke Rp format
getURLParameter(name)        // Get URL query parameter
redirectTo(url)              // Navigate ke URL
```

### State Functions (state.js)
```javascript
initializeState()            // Init on page load
loadUserInfo(user)           // Load user info to DOM
```

## 🚀 How to Navigate Programmatically

### From Home.html to Game Detail
```javascript
// Option 1: Direct assignment
window.location.href = `game/game-detail.html?id=mlbb`;

// Option 2: Using selectGame() function
selectGame('mlbb');

// Option 3: Using redirectTo() utility
redirectTo('game/game-detail.html?id=mlbb');
```

### From Game Detail to Checkout
```javascript
// Cart items sudah disimpan ke localStorage
checkoutCart(); // Di cart.js
```

### From Checkout to Payment
```javascript
// Dari topup/topup.html
window.location.href = '../payment/payment.html';
```

### Logout
```javascript
// Clear session
localStorage.removeItem('currentUser');
localStorage.removeItem('isLoggedIn');

// Redirect
window.location.href = 'auth/login.html';
```

## ⚠️ Important Notes

1. **Relative Paths**: Semua file HTML menggunakan relative paths (../) sesuai folder depth
2. **Query Parameters**: Game ID dipass via URL parameter, bukan localStorage
3. **Session Timeout**: Tidak ada auto logout, bisa ditambahkan if needed
4. **Error Handling**: Jika game ID tidak ditemukan di game-detail.html, redirect ke home
5. **Cart Persistence**: Cart tersimpan di localStorage sampai checkout selesai atau user clear

## 📞 Support

Untuk navigasi ke halaman tertentu:
- Pastikan path relative sudah benar
- Check browser console untuk errors
- Verify localStorage data untuk debugging
