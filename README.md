# Finance Data Processing and Access Control Backend

A robust, role-based backend system for managing financial records, user roles, and dashboard analytics. Built with Node.js, Express, and MongoDB.

## 🚀 Features

-   **User & Role Management**: Create/Manage users with specific roles (`Viewer`, `Analyst`, `Admin`).
-   **Authentication**: Secure authentication using **JWT** (JSON Web Tokens).
-   **RBAC (Role Based Access Control)**: Restrict actions (CRUD, View) based on user roles.
-   **Financial Records**: Full CRUD for transactions (Income/Expense).
-   **Dashboard Summary**: Aggregated data for analytics including Net Balance, Category-wise totals, and Monthly trends.
-   **Validation & Error Handling**: Comprehensive validation for inputs and consistent error responses.
-   **Soft Delete**: Support for soft deleting records to protect data integrity.

---

## 🛠️ Architecture & Tech Stack

-   **Core**: Node.js & Express.js
-   **Database**: MongoDB with Mongoose ODM
-   **Security**: bcryptjs for password hashing, JWT for session management
-   **Logging**: Morgan for development logging
-   **Folder Structure**: Controller-Service-Route pattern for clean separation of concerns.

---

## 🔑 Roles & Permissions

| Role | Permissions |
| :--- | :--- |
| **Viewer** | Can view Dashboard Summary and Transaction history. Read-only. |
| **Analyst** | Can view Dashboard, Transaction history, and **Add new records**. |
| **Admin** | Full access. Can manage users, edit/delete any records, and view all data. |

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/v1/auth`)
- `POST /register`: Register a new user (default role: Viewer)
- `POST /login`: Login and receive a JWT token
- `GET /me`: Get current user profile (Requires Auth)

### 📊 Transactions (`/api/v1/transactions`)
- `GET /`: Get all transactions (Support filters: `type`, `category`, `startDate`, `endDate`)
- `GET /summary`: Get dashboard stats (Total Income, Expense, Net, Category-wise, Monthly Trends)
- `POST /`: Create a new transaction (Role: Analyst, Admin)
- `PUT /:id`: Update transaction (Role: Admin)
- `DELETE /:id`: Soft delete transaction (Role: Admin)

### 🛡️ Admin Management (`/api/v1/admin`)
- `GET /users`: List all users
- `GET /users/:id`: Get user details
- `PUT /users/:id`: Update user (Update role or status)
- `DELETE /users/:id`: Delete user

---

## ⚙️ Setup & Installation

1.  **Clone the project**
2.  **Install dependencies**:
    ```bash
    cd backend
    npm install
    ```
3.  **Setup Environment Variables**:
    Create a `.env` file in the `backend` directory (Already created for you) with:
    - `MONGO_URI`: Your MongoDB Connection String
    - `JWT_SECRET`: Secret key for JWT
    - `PORT`: Port number (default 5000)

4.  **Seed Dummy Data** (Highly recommended for testing):
    ```bash
    npm run seed:import
    ```

5.  **Run the Server**:
    ```bash
    npm run start
    ```

---

## 🧪 Testing with Postman/cURL

1.  **Register** a user or use the seeded `Admin User` (`admin@zorvyn.com` / `password123`).
2.  **Login** to get the Token.
3.  Include the token in the `Authorization` header as `Bearer <YOUR_TOKEN>`.
4.  Access protected routes like `/summary`.

---

## 📝 Assumptions & Logic

-   **Net Balance**: Calculated as `Total Income - Total Expense`.
-   **Soft Delete**: Instead of permanent deletion, records are marked `isDeleted: true` to prevent accidental data loss. Default queries filter out deleted items.
-   **Analyst Permissions**: Analysts are trusted to add data but cannot modify past records (only Admins can).
-   **Trends**: Monthly trends currently summarize data from the last 6 months using MongoDB aggregation pipelines.
