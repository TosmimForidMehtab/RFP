# AI RFP Management System

A full-stack application for managing Request for Proposals (RFPs) with AI-powered features, built using the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Tech Stack

### Frontend
- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Routing:** [React Router DOM 7](https://reactrouter.com/)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Date Handling:** [date-fns](https://date-fns.org/)

### Backend
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express](https://expressjs.com/)
- **Database:** [MongoDB](https://www.mongodb.com/) (via Mongoose)
- **Queue & Background Jobs:** [BullMQ](https://bullmq.io/) (backed by Redis)
- **AI Integration:** [Google Gemini AI](https://ai.google.dev/)
- **Email Service:** Nodemailer

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally or a cloud instance)
- [Redis](https://redis.io/) (required for background jobs/queues)

## 🛠️ Setup & Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd <cloned-directory>
    ```

2.  **Install Dependencies**
    
    You can use the provided helper script (Linux/Mac/WSL):
    ```bash
    ./install.sh
    ```
    
    Or install manually:
    ```bash
    # Install Backend Dependencies
    cd backend
    npm install

    # Install Frontend Dependencies
    cd ../frontend
    npm install
    ```

3.  **Environment Configuration**

    **Backend:**
    Create a `.env` file in the `backend` directory based on `.env.example`:
    ```bash
    cp backend/.env.example backend/.env
    ```
    Update the following variables in `backend/.env`:
    - `PORT`: API port (default: 5000)
    - `MONGO_URI`: Your MongoDB connection string
    - `GEMINI_API_KEY`: Google Gemini API Key for AI features
    - `REDIS_URL`: Redis connection URL
    - `SMTP_*`: Email configuration details

    **Frontend:**
    Create a `.env` file in the `frontend` directory based on `.env.example`:
    ```bash
    cp frontend/.env.example frontend/.env
    ```
    Update `VITE_API_URL` to point to your backend (e.g., `http://localhost:5000`).

## 🏃‍♂️ Running the Application

### Option 1: Using the Run Script (Recommended)
This script starts the Backend API, Backend Worker, and Frontend concurrently.
```bash
./run.sh
```

### Option 2: Manual Start
You will need to run these commands in separate terminal windows/tabs.

**1. Start Backend API**
```bash
cd backend
npm run dev
```

**2. Start Backend Worker**
```bash
cd backend
npm run worker
```

**3. Start Frontend**
```bash
cd frontend
npm run dev
```

## 📂 Project Structure

- `backend/`: Node.js/Express API and Worker
- `frontend/`: React/Vite Frontend Application
- `install.sh`: Helper script to install dependencies
- `run.sh`: Helper script to run the full stack
