# 🔥 Panduan Lengkap Setup Firestore Database

## Daftar Isi
1. [Setup Awal Firebase](#setup-awal-firebase)
2. [Membuat Collections](#membuat-collections)
3. [Dump Data Lengkap](#dump-data-lengkap)
4. [Membuat Akun Admin](#membuat-akun-admin)
5. [Security Rules](#security-rules)

---

## Setup Awal Firebase

### 1. Buat Project Firebase
1. Buka [Firebase Console](https://console.firebase.google.com/)
2. Klik "Add Project"
3. Nama project: `pizzart-1`
4. Ikuti wizard setup hingga selesai

### 2. Enable Authentication
1. Di Firebase Console → **Authentication**
2. Klik "Get Started"
3. Pilih tab "Sign-in method"
4. Enable **Email/Password**
5. Klik "Save"

### 3. Buat Firestore Database
1. Di Firebase Console → **Firestore Database**
2. Klik "Create Database"
3. Pilih **Start in Test Mode** (untuk development)
4. Pilih region terdekat (asia-southeast1 untuk Indonesia)
5. Klik "Enable"

---

## Membuat Collections

Anda perlu membuat 6 collections utama:
1. `users` - Data pengguna (otomatis terisi saat registrasi)
2. `ingredients` - Bahan-bahan pizza
3. `pizzas` - Pizza yang dibuat user
4. `orders` - Pesanan
5. `community` - Post komunitas
6. `contests` - Kontes pizza
7. `contestEntries` - Entri kontes

---

## Dump Data Lengkap

### Collection: `ingredients`

Klik "Start Collection" → Masukkan nama: `ingredients`

#### DOUGH (Adonan) - 6 items

**Document ID: (Auto-generate)**
```json
{
  "name": "Thin Crust",
  "type": "dough",
  "price": 15000,
  "image": "🥖",
  "available": true,
  "stock": 50
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Thick Crust",
  "type": "dough",
  "price": 18000,
  "image": "🍞",
  "available": true,
  "stock": 45
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Stuffed Crust",
  "type": "dough",
  "price": 22000,
  "image": "🥯",
  "available": true,
  "stock": 30
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Gluten-Free",
  "type": "dough",
  "price": 25000,
  "image": "🌾",
  "available": true,
  "stock": 20
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Whole Wheat",
  "type": "dough",
  "price": 20000,
  "image": "🌰",
  "available": true,
  "stock": 35
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Cauliflower Crust",
  "type": "dough",
  "price": 28000,
  "image": "🥦",
  "available": true,
  "stock": 15
}
```

#### SAUCE (Saus) - 6 items

**Document ID: (Auto-generate)**
```json
{
  "name": "Tomato Sauce",
  "type": "sauce",
  "price": 5000,
  "image": "🍅",
  "available": true,
  "stock": 100
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "BBQ Sauce",
  "type": "sauce",
  "price": 7000,
  "image": "🥫",
  "available": true,
  "stock": 80
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "White Sauce",
  "type": "sauce",
  "price": 8000,
  "image": "🥛",
  "available": true,
  "stock": 70
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Pesto Sauce",
  "type": "sauce",
  "price": 10000,
  "image": "🌿",
  "available": true,
  "stock": 50
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Spicy Marinara",
  "type": "sauce",
  "price": 8000,
  "image": "🌶️",
  "available": true,
  "stock": 65
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Alfredo Sauce",
  "type": "sauce",
  "price": 12000,
  "image": "🧈",
  "available": true,
  "stock": 45
}
```

#### CHEESE (Keju) - 6 items

**Document ID: (Auto-generate)**
```json
{
  "name": "Mozzarella",
  "type": "cheese",
  "price": 8000,
  "image": "🧀",
  "available": true,
  "stock": 100
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Cheddar",
  "type": "cheese",
  "price": 9000,
  "image": "🟡",
  "available": true,
  "stock": 80
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Parmesan",
  "type": "cheese",
  "price": 12000,
  "image": "🫕",
  "available": true,
  "stock": 60
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Vegan Cheese",
  "type": "cheese",
  "price": 15000,
  "image": "🥥",
  "available": true,
  "stock": 40
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Feta Cheese",
  "type": "cheese",
  "price": 13000,
  "image": "🤍",
  "available": true,
  "stock": 50
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Gorgonzola",
  "type": "cheese",
  "price": 16000,
  "image": "🔵",
  "available": true,
  "stock": 30
}
```

#### TOPPING (Topping) - 20 items

**Document ID: (Auto-generate)**
```json
{
  "name": "Pepperoni",
  "type": "topping",
  "price": 8000,
  "image": "🥓",
  "available": true,
  "stock": 90
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Mushrooms",
  "type": "topping",
  "price": 5000,
  "image": "🍄",
  "available": true,
  "stock": 100
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Bell Peppers",
  "type": "topping",
  "price": 4000,
  "image": "🫑",
  "available": true,
  "stock": 85
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Olives",
  "type": "topping",
  "price": 6000,
  "image": "🫒",
  "available": true,
  "stock": 70
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Onions",
  "type": "topping",
  "price": 3000,
  "image": "🧅",
  "available": true,
  "stock": 95
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Tomatoes",
  "type": "topping",
  "price": 4000,
  "image": "🍅",
  "available": true,
  "stock": 80
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Chicken",
  "type": "topping",
  "price": 10000,
  "image": "🍗",
  "available": true,
  "stock": 60
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Ham",
  "type": "topping",
  "price": 9000,
  "image": "🍖",
  "available": true,
  "stock": 55
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Bacon",
  "type": "topping",
  "price": 10000,
  "image": "🥓",
  "available": true,
  "stock": 50
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Sausage",
  "type": "topping",
  "price": 9000,
  "image": "🌭",
  "available": true,
  "stock": 65
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Ground Beef",
  "type": "topping",
  "price": 11000,
  "image": "🥩",
  "available": true,
  "stock": 45
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Pineapple",
  "type": "topping",
  "price": 5000,
  "image": "🍍",
  "available": true,
  "stock": 75
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Spinach",
  "type": "topping",
  "price": 4000,
  "image": "🥬",
  "available": true,
  "stock": 70
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Jalapeños",
  "type": "topping",
  "price": 5000,
  "image": "🌶️",
  "available": true,
  "stock": 60
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Corn",
  "type": "topping",
  "price": 4000,
  "image": "🌽",
  "available": true,
  "stock": 80
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Anchovies",
  "type": "topping",
  "price": 8000,
  "image": "🐟",
  "available": true,
  "stock": 40
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Shrimp",
  "type": "topping",
  "price": 12000,
  "image": "🦐",
  "available": true,
  "stock": 35
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Arugula",
  "type": "topping",
  "price": 5000,
  "image": "🥗",
  "available": true,
  "stock": 55
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Basil",
  "type": "topping",
  "price": 3000,
  "image": "🌿",
  "available": true,
  "stock": 90
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Sun-Dried Tomatoes",
  "type": "topping",
  "price": 7000,
  "image": "🍅",
  "available": true,
  "stock": 45
}
```

#### EXTRA (Tambahan) - 8 items

**Document ID: (Auto-generate)**
```json
{
  "name": "Extra Cheese",
  "type": "extra",
  "price": 5000,
  "image": "🧀",
  "available": true,
  "stock": 100
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Chili Flakes",
  "type": "extra",
  "price": 2000,
  "image": "🌶️",
  "available": true,
  "stock": 150
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Garlic Sauce",
  "type": "extra",
  "price": 3000,
  "image": "🧄",
  "available": true,
  "stock": 120
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Ranch Dip",
  "type": "extra",
  "price": 4000,
  "image": "🥣",
  "available": true,
  "stock": 90
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Honey Drizzle",
  "type": "extra",
  "price": 3000,
  "image": "🍯",
  "available": true,
  "stock": 80
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Truffle Oil",
  "type": "extra",
  "price": 10000,
  "image": "🫒",
  "available": true,
  "stock": 25
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Balsamic Glaze",
  "type": "extra",
  "price": 5000,
  "image": "🍷",
  "available": true,
  "stock": 60
}
```

**Document ID: (Auto-generate)**
```json
{
  "name": "Hot Sauce",
  "type": "extra",
  "price": 2000,
  "image": "🔥",
  "available": true,
  "stock": 100
}
```

### Collection: `contests`

**Document ID: (Auto-generate)**
```json
{
  "title": "Best Veggie Pizza Contest",
  "description": "Buat pizza vegetarian terbaik dan menangkan hadiah menarik! Pizza harus mengandung minimal 5 topping sayuran.",
  "startDate": (Timestamp - pilih tanggal hari ini),
  "endDate": (Timestamp - pilih tanggal 30 hari dari sekarang),
  "status": "active"
}
```

**Document ID: (Auto-generate)**
```json
{
  "title": "Spicy Pizza Challenge",
  "description": "Ciptakan pizza pedas terlezat dengan kombinasi topping dan saus pilihan Anda!",
  "startDate": (Timestamp - pilih tanggal hari ini),
  "endDate": (Timestamp - pilih tanggal 45 hari dari sekarang),
  "status": "active"
}
```

### Collection: `community`

**Document ID: (Auto-generate)**
```json
{
  "userId": "demo_user_1",
  "userName": "Pizza Lover",
  "pizza": {
    "name": "Margherita Supreme",
    "dough": { "name": "Thin Crust", "price": 15000, "image": "🥖", "type": "dough" },
    "sauce": { "name": "Tomato Sauce", "price": 5000, "image": "🍅", "type": "sauce" },
    "cheese": { "name": "Mozzarella", "price": 8000, "image": "🧀", "type": "cheese" },
    "toppings": [
      { "name": "Basil", "price": 3000, "image": "🌿", "type": "topping" },
      { "name": "Tomatoes", "price": 4000, "image": "🍅", "type": "topping" }
    ],
    "extras": [],
    "totalPrice": 35000
  },
  "caption": "Classic Italian pizza dengan sentuhan modern! 🇮🇹",
  "likes": 24,
  "comments": [
    {
      "userId": "user_2",
      "userName": "Foodie",
      "text": "Looks amazing! 😍",
      "createdAt": (Timestamp - pilih tanggal kemarin)
    }
  ],
  "createdAt": (Timestamp - pilih tanggal 2 hari yang lalu)
}
```

**Document ID: (Auto-generate)**
```json
{
  "userId": "demo_user_2",
  "userName": "Chef Mario",
  "pizza": {
    "name": "Meat Feast",
    "dough": { "name": "Thick Crust", "price": 18000, "image": "🍞", "type": "dough" },
    "sauce": { "name": "BBQ Sauce", "price": 7000, "image": "🥫", "type": "sauce" },
    "cheese": { "name": "Cheddar", "price": 9000, "image": "🟡", "type": "cheese" },
    "toppings": [
      { "name": "Pepperoni", "price": 8000, "image": "🥓", "type": "topping" },
      { "name": "Bacon", "price": 10000, "image": "🥓", "type": "topping" },
      { "name": "Sausage", "price": 9000, "image": "🌭", "type": "topping" },
      { "name": "Ground Beef", "price": 11000, "image": "🥩", "type": "topping" }
    ],
    "extras": [{ "name": "Extra Cheese", "price": 5000, "image": "🧀", "type": "extra" }],
    "totalPrice": 77000
  },
  "caption": "Pizza untuk pecinta daging! Protein booster 💪🍖",
  "likes": 42,
  "comments": [
    {
      "userId": "user_3",
      "userName": "Pizza Fan",
      "text": "OMG this is perfect!",
      "createdAt": (Timestamp - pilih tanggal kemarin)
    },
    {
      "userId": "user_4",
      "userName": "Hungry Always",
      "text": "Butuh ini sekarang! 🤤",
      "createdAt": (Timestamp - pilih tanggal kemarin)
    }
  ],
  "createdAt": (Timestamp - pilih tanggal 3 hari yang lalu)
}
```

---

## Membuat Akun Admin

### Langkah 1: Register Akun
1. Jalankan aplikasi (`npm run dev`)
2. Buka halaman Register
3. Buat akun dengan:
   - Name: `Admin Pizzart`
   - Email: `admin@pizzart.com`
   - Password: `admin123`

### Langkah 2: Update Role ke Admin
1. Buka Firebase Console → Firestore Database
2. Klik collection `users`
3. Cari document dengan email `admin@pizzart.com`
4. Klik document tersebut
5. Edit field `role`:
   - Ubah dari `user` menjadi `admin`
6. Klik "Update"

### Langkah 3: Login sebagai Admin
1. Logout dari aplikasi
2. Login kembali dengan:
   - Email: `admin@pizzart.com`
   - Password: `admin123`
3. Anda akan otomatis diarahkan ke Admin Dashboard

---

## Security Rules (Production)

Untuk production, update Firestore Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;
    }

    function isAdmin() {
      return isAuthenticated() &&
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isOwner(userId) || isAdmin();
      allow delete: if isAdmin();
    }

    match /ingredients/{ingredientId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /orders/{orderId} {
      allow read: if isAuthenticated() &&
                     (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if isAuthenticated();
      allow update: if isAdmin();
      allow delete: if isAdmin();
    }

    match /pizzas/{pizzaId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    match /community/{postId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isAuthenticated();
      allow delete: if isAdmin() ||
                      (isAuthenticated() && resource.data.userId == request.auth.uid);
    }

    match /contests/{contestId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin();
    }

    match /contestEntries/{entryId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isAuthenticated();
      allow delete: if isAdmin();
    }
  }
}
```

---

## Troubleshooting

### Tidak bisa login?
- Pastikan Email/Password authentication sudah enabled
- Check console browser untuk error message

### Data tidak muncul?
- Pastikan semua collections sudah dibuat
- Pastikan field names persis sama dengan panduan
- Check Firestore rules (gunakan Test Mode untuk development)

### Tidak bisa akses halaman admin?
- Pastikan role sudah diubah ke `admin` di Firestore
- Logout dan login kembali
- Clear browser cache

---

## Tips

1. **Copy-paste** data JSON di atas saat membuat document baru
2. Untuk field **Timestamp**, klik icon calendar di Firestore UI
3. **Auto-generate** Document ID untuk semua documents
4. Setelah selesai, coba logout dan login kembali
5. Test semua fitur user dan admin

---

Selamat! Database Firestore Anda sudah siap digunakan! 🎉
