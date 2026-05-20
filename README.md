# Expense Tracker — MERN Stack

A full-stack web application to track daily income and expenses.

## Tech Stack
- MongoDB Atlas — database
- Express.js — backend API
- React.js — frontend UI
- Node.js — server runtime
- Tailwind CSS — styling

## Features
- Add, edit, and delete transactions
- Income and expense separation
- Live balance, income, and expense totals
- Search transactions by title
- Filter by income or expense
- Form validation on both frontend and backend
- Responsive on mobile and desktop

## How to Run Locally

### Requirements
- Node.js v18 or above
- A MongoDB Atlas account

### Step 1 — Clone the project
git clone https://github.com/YOURUSERNAME/expense-tracker.git
cd expense-tracker

### Step 2 — Set up the backend
cd server
npm install

Create a file called .env inside the server folder:
MONGODB_URI=your_mongodb_atlas_connection_string_here
PORT=5000

npm run dev

### Step 3 — Set up the frontend
Open a new terminal:
cd client
npm install
npm run dev

Open http://localhost:5173 in your browser.

## How AI Was Used
Claude (Anthropic) was used to understand MERN concepts, explain how each part works, and guide the structure. All code was studied and understood before submission.