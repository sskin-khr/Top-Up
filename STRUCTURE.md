# 📊 Sebelum vs Sesudah - Struktur Aplikasi

## ❌ SEBELUM (Single Page Architecture)

```
limit-game-store/
├── assets/
│   └── css/
│       ├── auth.css
│       ├── base.css
│       ├── component.css
│       ├── home.css
│       ├── navbar.css
│       ├── payment.css
│       └── profile.css
├── js/
│   └── data.js
└── pages/
    └── index.html  (Semua halaman dalam 1 file)
        ├── Door Animation
        ├── Auth Page (Login + Register)
        ├── Home Page
        ├── Top-up Page
        ├── Payment Page
        ├── Profile Page
        ├── Promo Popup
        ├── Cart Sidebar
        ├── DANA Modal
        └── Expired Overlay
```

### ❌ Kekurangan Struktur Lama:
- ✗ Semua halaman dalam 1 file HTML (~400+ baris)
- ✗ Sulit untuk memelihara dan debug
- ✗ Navigasi menggunakan JavaScript show/hide element
- ✗ Sulit untuk SEO dan caching
- ✗ Performa halaman lebih berat
- ✗ Tidak bisa diakses halaman spesifik via URL langsung
- ✗ Kompleks untuk team development

---

## ✅ SESUDAH (Multi-Page Architecture)

```
limit-game-store/
├── assets/
│   ├── css/
│   │   ├── auth.css
│   │   ├── base.css
│   │   ├── component.css
│   │   ├── home.css
│   │   ├── navbar.css
│   │   ├── payment.css
│   │   └── profile.css
│   └── js/
│       ├── auth.js          ← NEW
│       ├── cart.js          ← NEW
│       ├── data.js
│       ├── home.js          ← NEW
│       ├── state.js         ← NEW
│       ├── ui.js            ← NEW
│       └── main.js (optional)
├── pages/
│   ├── index.html           (Intro - Door Animation)
│   ├── home.html            (Halaman Utama)
│   ├── auth/                ← NEW FOLDER
│   │   ├── login.html       ← NEW
│   │   └── register.html    ← NEW
│   ├── game/                ← NEW FOLDER
│   │   └── game-detail.html ← NEW
│   ├── topup/               ← NEW FOLDER
│   │   └── topup.html       ← NEW
│   ├── payment/             ← NEW FOLDER
│   │   └── payment.html     ← NEW
│   ├── profile/             ← NEW FOLDER
│   │   └── profile.html     ← NEW
│   └── components/          ← NEW FOLDER (untuk shared components)
├── README.md                ← NEW
├── ROUTING.md               ← NEW
└── STRUCTURE.md             ← NEW (file ini)
```

### ✅ Keuntungan Struktur Baru:
- ✓ Setiap halaman adalah file terpisah (~50-150 baris)
- ✓ Mudah untuk memelihara dan debug
- ✓ Navigasi menggunakan URL yang sesungguhnya
- ✓ Lebih baik untuk SEO
- ✓ Performa lebih ringan (lazy loading)
- ✓ Bisa diakses halaman spesifik via URL: `/pages/game/game-detail.html?id=mlbb`
- ✓ Lebih mudah untuk team development
- ✓ Mudah untuk scale/expand fitur baru

---

## 📂 Penjelasan Folder Structure

### `/pages/`
Berisi semua halaman HTML aplikasi yang diorganisir per fitur/flow.

### `/pages/auth/`
Halaman-halaman authentication:
- `login.html` - Form login
- `register.html` - Form registrasi

### `/pages/game/`
Halaman detail game:
- `game-detail.html` - Detail game + diamond selection (dengan query param `?id=gameId`)

### `/pages/topup/`
Halaman checkout:
- `topup.html` - Review cart + payment method selection

### `/pages/payment/`
Halaman pembayaran:
- `payment.html` - Payment confirmation + timer + WhatsApp integration

### `/pages/profile/`
Halaman profil user:
- `profile.html` - Edit profil + link DANA + vouchers

### `/pages/components/`
(Optional) Folder untuk shared components/templates:
- Navbar component
- Cart sidebar component
- Toast component
- Modal components

### `/assets/css/`
File-file CSS tetap terorganisir per halaman/fitur

### `/assets/js/`
File-file JavaScript terorganisir per fitur/fungsi:
- `data.js` - Game data & constants
- `auth.js` - Authentication functions
- `home.js` - Home page functions (filter, search, render)
- `cart.js` - Cart functions (add, remove, checkout)
- `ui.js` - Utility functions (toast, formatting, etc)
- `state.js` - State management & initialization
- `main.js` (optional) - Main entry point

---

## 🔄 Alur Perubahan

### Sebelum (index.html)
```html
<div id="door-page"> ... </div>
<div id="auth-page" class="page active"> ... </div>
<div id="home-page" class="page"> ... </div>
<div id="topup-page" class="page"> ... </div>
<div id="payment-page" class="page"> ... </div>
<div id="profile-page" class="page"> ... </div>

<script>
  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
  }
</script>
```

### Sesudah (Multiple Files)
```
index.html
  ↓ (3 detik)
auth/login.html
  ↓
home.html
  ↓ (click game)
game/game-detail.html?id=mlbb
  ↓ (add to cart)
topup/topup.html
  ↓ (proceed payment)
payment/payment.html
```

---

## 📝 Migration Guide untuk Existing Code

### 1. CSS Files
```bash
assets/css/auth.css        # Tetap sama
assets/css/base.css        # Tetap sama
assets/css/home.css        # Tetap sama
assets/css/navbar.css      # Tetap sama
assets/css/payment.css     # Tetap sama
assets/css/profile.css     # Tetap sama
assets/css/component.css   # Tetap sama
```

### 2. JavaScript Files

#### data.js (Tetap sama)
```javascript
// Tetap berisi GAMES data array
```

#### auth.js (Extract dari old index.html)
```javascript
function doLogin() { ... }
function doRegister() { ... }
```

#### home.js (Extract & refactor)
```javascript
function setFilter(filter) { ... }
function filterGames() { ... }
function renderGames(games) { ... }
function selectGame(gameId) { ... }
```

#### cart.js (Extract & refactor)
```javascript
function toggleCart() { ... }
function loadCartItems() { ... }
function checkoutCart() { ... }
```

#### ui.js (Utility functions)
```javascript
function showToast(message, type) { ... }
function formatCurrency(amount) { ... }
function getURLParameter(name) { ... }
```

#### state.js (New - State initialization)
```javascript
function initializeState() { ... }
function loadUserInfo(user) { ... }
```

---

## 🎯 File Path Examples

### Dari Home Page ke Game Detail
```
/pages/home.html
    ↓
/pages/game/game-detail.html?id=mlbb
```

### Dari Game Detail ke Topup
```
/pages/game/game-detail.html?id=mlbb
    ↓
/pages/topup/topup.html
```

### Dari Topup ke Payment
```
/pages/topup/topup.html
    ↓
/pages/payment/payment.html
```

---

## 📈 Performance Impact

### Sebelum
- Bundle size: 1 file (~400-500KB dengan semua CSS & JS)
- Waktu load: Semua resource dimuat untuk 1 file
- Performa: Lambat pada load awal

### Sesudah
- Bundle size: Setiap halaman ~30-50KB
- Waktu load: Hanya CSS & JS yang diperlukan per halaman
- Performa: Lebih cepat, especially untuk slow connection

---

## 🚀 Cara Update Existing JavaScript

### Old Function dalam index.html
```javascript
function switchTab(tabName) { ... }
function showPage(pageId) { ... }
function toggleCart() { ... }
```

### New Structure
- Hapus `switchTab()` - gunakan tab di masing-masing halaman auth
- Hapus `showPage()` - gunakan `window.location.href`
- Pindahkan `toggleCart()` ke `cart.js`

---

## 💡 Best Practices Moving Forward

1. **Satu Halaman = Satu File HTML** untuk clarity
2. **Organized Imports** - Setiap halaman import hanya JS/CSS yang dibutuhkan
3. **Shared Functions** - Letakkan di `ui.js` atau `state.js`
4. **Relative Paths** - Gunakan `../` sesuai depth folder
5. **Query Parameters** - Gunakan untuk data yang perlu dipass antar halaman
6. **localStorage** - Untuk session & cart data
7. **Naming Convention** - `file-name.html` (kebab-case), `functionName` (camelCase)

---

## 🔧 Next Steps (Recommended)

1. ✅ Separate pages (DONE)
2. ⏳ Add backend API integration
3. ⏳ Add proper routing (consider using a router like Navigo or Page.js)
4. ⏳ Add error handling & validation
5. ⏳ Add loading states
6. ⏳ Implement proper caching strategy
7. ⏳ Add analytics/tracking
8. ⏳ Deploy to production

---

**Created:** April 28, 2026
**Updated:** April 28, 2026
