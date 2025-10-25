🧲 Magnet Brains – Strip Checkout System

A mini e-commerce demo project built using React, Node.js, MongoDB, and Stripe.
This project demonstrates a simple checkout flow with secure payments via Stripe.

🚀 Tech Stack

Frontend: React
Backend: Node.js (Express)
Database: MongoDB
Payment Gateway: Stripe

🧰 Prerequisites

Before you begin, make sure you have:

Node.js ≥ 20

npm or yarn

MongoDB (local or Atlas connection)

Stripe account

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone <repository_url>
cd <project_folder>

2️⃣ Install Dependencies

In both the frontend and backend folders:

cd backend
npm install

cd ../frontend
npm install

🔑 Environment Variables

Create a .env file in each folder with the following:

Backend (.env)
SECRET_KEY=sk_test_******
MONGO_URI=mongodb+srv://example
FRONTEND_URL=http://localhost:5173

Frontend (.env)
VITE_PUBLISHABLE_KEY=pk_test_******
VITE_BACKEND_URL=http://localhost:5000

▶️ Run the Application
Start Frontend
cd frontend
npm run dev

Start Backend
cd backend
node index.js


The app should now be running with:

Frontend: http://localhost:5173

Backend: http://localhost:5000

💳 Stripe Test Cards

You can use Stripe’s test cards
 for demo payments.

🧩 Features

Simple product listing

Secure checkout with Stripe

Order confirmation flow