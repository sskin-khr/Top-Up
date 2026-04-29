# Struktur Aplikasi Limit Game Store

Aplikasi telah dipisahkan menjadi halaman-halaman terpisah untuk kemudahan maintenance dan development.

## 📁 Struktur Folder

```
limit-game-store/
├── pages/
│   ├── index.html                 # Intro/Door Animation Page
│   ├── home.html                  # Halaman Utama (Daftar Game)
│   ├── auth/
│   │   ├── login.html             # Halaman Login
│   │   └── register.html          # Halaman Register
│   ├── game/
│   │   └── game-detail.html       # Detail Game & Top-up Diamonds
│   ├── topup/
│   │   └── topup.html             # Halaman Checkout (Review Cart)
│   ├── payment/
│   │   └── payment.html           # Halaman Pembayaran
│   └── profile/
│       └── profile.html           # Halaman Profil User
├── css/
│   ├── base.css
│   ├── auth.css
│   ├── navbar.css
│   ├── home.css
│   ├── payment.css
│   ├── profile.css
│   └── component.css
└── js/
    ├── data.js                    # Data Games
    ├── state.js                   # State Management
    ├── ui.js                      # Utility Functions
    ├── auth.js                    # Auth Functions
    ├── home.js                    # Home Page Logic
    ├── cart.js                    # Cart Logic
    ├── main.js                    # Main Script (jika masih diperlukan)
```

## 🔄 Alur Navigasi

```
index.html (Door Animation)
    ↓ (3 detik)
auth/login.html
    ├→ auth/register.html
    └→ home.html
         ├→ game/game-detail.html?id=mlbb
         │   ├→ topup/topup.html (checkout)
         │   │   └→ payment/payment.html
         │   └→ home.html
         ├→ profile/profile.html
         │   └→ home.html
         └→ auth/login.html (logout)
```

## 📄 Penjelasan Halaman

### 1. **index.html** (Intro)
- Menampilkan animasi pintu pembukaan (Door Animation)
- Otomatis redirect ke login.html setelah 3 detik

### 2. **auth/login.html** (Login)
- Form login dengan username/email dan password
- Tombol untuk pindah ke halaman register
- Menyimpan user data ke localStorage

### 3. **auth/register.html** (Register)
- Form registrasi dengan username, email, dan password
- Validasi input
- Otomatis redirect ke login setelah berhasil

### 4. **home.html** (Halaman Utama)
- Daftar semua game dengan filter (All, Popular, MOBA, FPS, RPG, Battle Royale)
- Search bar untuk mencari game
- Navbar dengan shopping cart dan profile
- Klik game card → `game-detail.html?id=[gameId]`

### 5. **game/game-detail.html** (Detail Game)
- Menampilkan detail game yang dipilih
- Pilih paket diamond
- Input User ID dan nickname
- Tombol "Add to Cart" → menyimpan ke cart (localStorage)
- Side cart untuk melihat item yang ditambahkan

### 6. **topup/topup.html** (Checkout)
- Review semua item di cart
- Pilih payment method
- Tampilkan total harga
- Tombol "Proceed to Payment" → redirect ke payment.html

### 7. **payment/payment.html** (Payment)
- Tampilkan detail order dan total pembayaran
- Generate order code
- Timer 15 menit untuk pembayaran
- Tombol konfirmasi pembayaran via WhatsApp
- Check order status

### 8. **profile/profile.html** (Profile)
- Edit username dan email
- Upload avatar
- Link DANA account
- Tampilkan voucher/discount code

## 💾 Data Storage (localStorage)

```javascript
// Current logged-in user
currentUser: {
    username: "player123",
    email: "player@example.com"
}

// Shopping cart items
cart: [
    {
        id: "mlbb_xxx",
        game: "Mobile Legends",
        gameId: "mlbb",
        diamond: "56 Diamonds +5 Bonus",
        price: 14000,
        userId: "123456",
        nickname: "MyPlayer"
    }
]

// Cart total
cartTotal: 14000

// Selected payment method
selectedPayment: "DANA"

// User avatar
userAvatar: "data:image/png;base64,..."

// DANA account
danaAccount: { phone: "+62 8xx", pin: "xxxx" }
```

## 🔗 Link Navigasi

### Dari Home
- Click game card → `game/game-detail.html?id=mlbb`
- Click profile button → `profile/profile.html`
- Click logout → redirect ke `auth/login.html`

### Dari Game Detail
- Back button → `home.html`
- Add to cart → tetap di halaman, item masuk ke cart
- Cart checkout → `topup/topup.html`

### Dari Checkout
- Back button → `home.html`
- Proceed → `payment/payment.html`

### Dari Payment
- Confirm payment → show success status
- Back to home → `home.html` (clear cart)

### Dari Profile
- Back button → `home.html`
- Logout button → redirect ke `auth/login.html`

## 🚀 Cara Menggunakan

1. Mulai dari `index.html`
2. Ikuti alur login/register
3. Pilih game dari halaman home
4. Pilih diamond amount dan input user ID
5. Add to cart (bisa repeat untuk game lain)
6. Checkout → review cart dan pilih payment method
7. Lanjut ke payment → confirm via WhatsApp

## 📝 Catatan Penting

- Semua data disimpan di **localStorage** (untuk demo lokal)
- Untuk production, perlu koneksi ke backend API
- Path yang diberikan dalam file HTML menggunakan relative paths
- Pastikan folder struktur sesuai dengan di atas

## 🔧 Next Steps (Optional)

Jika diperlukan dapat ditambahkan:
- Backend API integration
- Real payment gateway (Stripe, Midtrans, etc)
- Database untuk user & transaction history
- Admin dashboard
- Wishlist/Favorites feature
- Reviews & ratings
- Social login (Google, Facebook)
