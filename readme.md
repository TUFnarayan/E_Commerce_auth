# 🛒 E-Commerce Application

This is a full-stack E-Commerce web application built using React (Vite) for the frontend and ASP.NET Core Web API for the backend.

The project is divided into two main parts:

1.EcommerceAPI → Backend (ASP.NET Core)

2.frontendEcommerce → Frontend (React + Vite)

# ⚙️ Workflow Overview
1. Backend (API Layer)

The backend is developed using ASP.NET Core Web API.
It handles all business logic, database operations, and exposes RESTful endpoints for the frontend.

* Key Components:

1. **Controllers** – Define API routes and handle HTTP requests (Products, Cart, Orders, **Auth**)
2. **Models** – Represent data entities (Product, Cart, Order, **User**)
3. **Data** – Includes database context and configuration
4. **Migrations** – Manage Entity Framework Core migrations
5. **DTOs** – Used for structured data transfer between layers
6. **Authentication** – JWT-based auth with BCrypt password hashing

*** Run the Backend
cd EcommerceAPI
dotnet run


The API will start (by default on port 5000 or 7067, depending on configuration).

Frontend (Client Layer)

The frontend is built using React + Vite.

It communicates with the backend API to:

1. View products
2. Manage cart
3. Place orders
4. **User registration and login**
5. **Access protected routes (checkout, orders)**

The frontend uses modern React features such as hooks, context (AuthContext, CartContext), and component-based architecture for scalability and maintainability.

******Run the Frontend
cd frontendEcommerce
npm install
npm run dev


The development server will start (usually on http://localhost:5173
).

# 🔗 Communication Between Frontend & Backend

| Action | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| Fetch Products | GET | `/api/products` | Returns a list of all products |
| Add Order | POST | `/api/orders` | Creates a new order |
| Add to Cart | POST | `/api/cart/add` | Adds item to the cart |
| Fetch Cart | GET | `/api/cart` | Returns items in user's cart |
| **User Registration** | POST | `/api/auth/register` | Register a new user account |
| **User Login** | POST | `/api/auth/login` | Authenticate user and return JWT token |
| **Get Current User** | GET | `/api/auth/me` | Fetch authenticated user details (requires JWT) |

✅ Make sure both frontend and backend servers are running simultaneously on their respective ports.

## 🔐 Authentication Flow

This application implements **JWT (JSON Web Token)** authentication:

1. **Registration**: Users sign up with email and password. Passwords are securely hashed using BCrypt.
2. **Login**: Users authenticate with credentials and receive a JWT token.
3. **Authorization**: Protected routes (checkout, orders) require a valid JWT token in the Authorization header.
4. **Token Storage**: Tokens are stored in localStorage and automatically attached to API requests.
5. **Protected Pages**: `/checkout` and `/orders` routes are protected and redirect to login if unauthenticated.

# 🧩 Environment Setup

## Prerequisites

- **Node.js** → For frontend
- **.NET SDK** → For backend
- **SQL Server** → For database
- **Visual Studio Code or Visual Studio** → For development

## Database Setup

1. Create a new SQL Server database (e.g., `newDB`)
2. Update the connection string in `ECommerceAPI/appsettings.json`:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost;Database=newDB;Trusted_Connection=True;TrustServerCertificate=True;"
   }
   ```
3. Run migrations:
   ```bash
   cd ECommerceAPI
   dotnet ef database update
   ```

## Security Configuration

⚠️ **Important**: Change the JWT secret key in `appsettings.json` before deploying to production:
```json
"Jwt": {
  "Issuer": "ECommerceAPI",
  "Audience": "ECommerceClient",
  "Key": "your-super-secure-secret-key-here",
  "ExpiresMinutes": 60
}
```

# 🚀 Future Improvements

- ~~Add authentication and authorization (JWT)~~ ✅ **Implemented**
- Integrate payment gateway
- Build an admin panel for product & order management
- Enhance UI with animations and better responsiveness
- Implement per-user cart (currently shared cart)
- Add password reset functionality
- Implement refresh tokens for better security
- Add email verification on signup
