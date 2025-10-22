# 🍕 Pizzart - Interactive Pizza Builder

Pizzart is a modern, interactive pizza ordering platform where users can create custom pizzas, share their creations with the community, participate in contests, and track their orders in real-time. The platform includes both user and admin interfaces for a complete pizza ordering experience.

## ✨ Features

### User Features
- **Create Custom Pizzas**: Interactive pizza builder with drag-and-drop functionality
- **Community**: Share pizza creations, like and comment on others' pizzas
- **Contests**: Participate in weekly/monthly pizza contests and vote for favorites
- **Order Tracking**: Real-time order status tracking from preparation to delivery
- **User Profile**: Manage personal information and view order history

### Admin Features
- **Dashboard**: Overview of sales, orders, and analytics
- **Order Management**: Process orders and update delivery status
- **Inventory Management**: Control ingredient availability and stock levels
- **Real-time Notifications**: Instant alerts for new orders

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Backend**: Firebase (Authentication + Firestore Database)
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account

## 🚀 Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/pizzart.git
cd pizzart
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase** (See Firebase Setup section below)

4. **Run the development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `pizzart-1`
4. Follow the setup wizard

### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable **Email/Password** authentication
4. Click "Save"

### Step 3: Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create Database"
3. Select **Start in Test Mode** (we'll add security rules later)
4. Choose your region
5. Click "Enable"

### Step 4: Create Firestore Collections

You need to create the following collections with sample data:

#### Collection: `users`
This collection is automatically populated when users register. No manual setup needed.

#### Collection: `ingredients`
Create ingredients with the following structure. Here are the required documents:

**Dough Options:**
```json
{
  "name": "Thin Crust",
  "type": "dough",
  "price": 15000,
  "image": "🥖",
  "available": true,
  "stock": 50
}

{
  "name": "Thick Crust",
  "type": "dough",
  "price": 18000,
  "image": "🍞",
  "available": true,
  "stock": 45
}

{
  "name": "Stuffed Crust",
  "type": "dough",
  "price": 22000,
  "image": "🥯",
  "available": true,
  "stock": 30
}

{
  "name": "Gluten-Free",
  "type": "dough",
  "price": 25000,
  "image": "🌾",
  "available": true,
  "stock": 20
}
```

**Sauce Options:**
```json
{
  "name": "Tomato Sauce",
  "type": "sauce",
  "price": 5000,
  "image": "🍅",
  "available": true,
  "stock": 100
}

{
  "name": "BBQ Sauce",
  "type": "sauce",
  "price": 7000,
  "image": "🥫",
  "available": true,
  "stock": 80
}

{
  "name": "White Sauce",
  "type": "sauce",
  "price": 8000,
  "image": "🥛",
  "available": true,
  "stock": 70
}

{
  "name": "Pesto Sauce",
  "type": "sauce",
  "price": 10000,
  "image": "🌿",
  "available": true,
  "stock": 50
}
```

**Cheese Options:**
```json
{
  "name": "Mozzarella",
  "type": "cheese",
  "price": 8000,
  "image": "🧀",
  "available": true,
  "stock": 100
}

{
  "name": "Cheddar",
  "type": "cheese",
  "price": 9000,
  "image": "🧈",
  "available": true,
  "stock": 80
}

{
  "name": "Parmesan",
  "type": "cheese",
  "price": 12000,
  "image": "🫕",
  "available": true,
  "stock": 60
}

{
  "name": "Vegan Cheese",
  "type": "cheese",
  "price": 15000,
  "image": "🥥",
  "available": true,
  "stock": 40
}
```

**Topping Options:**
```json
{
  "name": "Pepperoni",
  "type": "topping",
  "price": 8000,
  "image": "🥓",
  "available": true,
  "stock": 90
}

{
  "name": "Mushrooms",
  "type": "topping",
  "price": 5000,
  "image": "🍄",
  "available": true,
  "stock": 100
}

{
  "name": "Bell Peppers",
  "type": "topping",
  "price": 4000,
  "image": "🫑",
  "available": true,
  "stock": 85
}

{
  "name": "Olives",
  "type": "topping",
  "price": 6000,
  "image": "🫒",
  "available": true,
  "stock": 70
}

{
  "name": "Onions",
  "type": "topping",
  "price": 3000,
  "image": "🧅",
  "available": true,
  "stock": 95
}

{
  "name": "Tomatoes",
  "type": "topping",
  "price": 4000,
  "image": "🍅",
  "available": true,
  "stock": 80
}

{
  "name": "Chicken",
  "type": "topping",
  "price": 10000,
  "image": "🍗",
  "available": true,
  "stock": 60
}

{
  "name": "Ham",
  "type": "topping",
  "price": 9000,
  "image": "🍖",
  "available": true,
  "stock": 55
}
```

**Extra Options:**
```json
{
  "name": "Extra Cheese",
  "type": "extra",
  "price": 5000,
  "image": "🧀",
  "available": true,
  "stock": 100
}

{
  "name": "Chili Flakes",
  "type": "extra",
  "price": 2000,
  "image": "🌶️",
  "available": true,
  "stock": 150
}

{
  "name": "Garlic Sauce",
  "type": "extra",
  "price": 3000,
  "image": "🧄",
  "available": true,
  "stock": 120
}

{
  "name": "Ranch Dip",
  "type": "extra",
  "price": 4000,
  "image": "🥣",
  "available": true,
  "stock": 90
}
```

#### Collection: `contests`
```json
{
  "title": "Best Veggie Pizza Contest",
  "description": "Create the most delicious vegetarian pizza and win amazing prizes!",
  "startDate": Timestamp (set to current date),
  "endDate": Timestamp (set to 30 days from now),
  "status": "active"
}
```

### Step 5: Create Demo Accounts

To create demo accounts, you need to register through the app first, then manually update the role in Firestore:

1. **Register Admin Account:**
   - Email: `admin@pizzart.com`
   - Password: `admin123`
   - Name: `Admin User`

2. **Update admin role in Firestore:**
   - Go to Firestore Database
   - Open `users` collection
   - Find the admin user document
   - Edit the `role` field to `admin`

3. **Register Regular User:**
   - Email: `user@pizzart.com`
   - Password: `password123`
   - Name: `Test User`

### Step 6: Firestore Security Rules (Optional - for production)

Replace the default rules with these secure rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    match /ingredients/{ingredientId} {
      allow read: if true;
      allow write: if request.auth != null &&
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /orders/{orderId} {
      allow read: if request.auth != null &&
                     (resource.data.userId == request.auth.uid ||
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null;
      allow update: if request.auth != null &&
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /pizzas/{pizzaId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.userId;
      allow delete: if request.auth.uid == resource.data.userId;
    }

    match /community/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }

    match /contests/{contestId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null &&
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /contestEntries/{entryId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
  }
}
```

## 📱 Application Structure

```
src/
├── config/
│   └── firebase.ts           # Firebase configuration
├── services/
│   ├── authService.ts        # Authentication services
│   └── firestoreService.ts   # Firestore database services
├── contexts/
│   └── AuthContext.tsx       # Authentication context provider
├── components/
│   ├── Navbar.tsx            # Navigation bar
│   ├── Footer.tsx            # Footer component
│   └── PizzaCanvas.tsx       # Pizza visualization component
├── pages/
│   ├── Login.tsx             # Login page
│   ├── Register.tsx          # Registration page
│   ├── Home.tsx              # Home/landing page
│   ├── CreatePizza.tsx       # Pizza builder page
│   ├── Community.tsx         # Community feed
│   ├── Contest.tsx           # Contest page
│   ├── Profile.tsx           # User profile
│   ├── Checkout.tsx          # Checkout page
│   ├── Tracking.tsx          # Order tracking
│   └── admin/
│       ├── AdminDashboard.tsx    # Admin dashboard
│       ├── AdminOrders.tsx       # Order management
│       ├── AdminLogistics.tsx    # Inventory management
│       └── AdminProfile.tsx      # Admin profile
├── App.tsx                   # Main app component with routing
└── main.tsx                  # Application entry point
```

## 🎨 Design Features

- **Modern UI**: Clean, professional design with smooth animations
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Color Scheme**: Warm Italian-inspired colors (reds, ambers, creams)
- **Sticky Components**: Pizza preview stays visible while scrolling
- **Real-time Updates**: Live order status tracking
- **Gamification**: Contest system with voting and leaderboards

## 🔐 User Roles

### Regular Users
- Create and customize pizzas
- Place orders and track deliveries
- Share pizzas in the community
- Participate in contests
- View order history

### Admin Users
- View dashboard with analytics
- Manage all orders
- Update order status
- Control ingredient availability
- Manage inventory stock levels

## 📝 Environment Variables

The Firebase configuration is already set in `src/config/firebase.ts`. No additional environment variables are needed.

## 🚀 Deployment

### Deploy to Vercel
```bash
npm run build
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Icons by Lucide React
- Design inspiration from modern food delivery apps
- Firebase for backend infrastructure

## 📞 Support

For support, email hello@pizzart.com or open an issue in the GitHub repository.

---

Made with ❤️ and 🍕 by the Pizzart Team
