# 🏋️ Workout Buddy

Workout Buddy is a **full-stack MERN application** that helps users track their workouts securely.  
It features **JWT-based authentication**, protected API routes, and a clean React UI using the Context API.

---

## 🚀 Features

- 🔐 User Authentication (Signup & Login)
- 🪪 JWT-based Authorization
- 🏋️ Create, Read & Delete Workouts
- 🔒 Protected Routes (Backend + Frontend)
- ⚛️ React Context API for Global State
- 🌐 RESTful API using Express & Node.js
- 🗄️ MongoDB for Data Persistence

---

## 🛠️ Tech Stack

**Frontend**
- React
- Context API
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

## 📁 Project Structure

workout-buddy/
│
├── backend/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── context/
│ │ ├── hooks/
│ │ └── pages/
│ └── package.json
│
└── .gitignore


---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
SECRET=your_jwt_secret


⚠️ Never push .env files to GitHub.

▶️ Run Locally
1️⃣ Clone the repository
git clone https://github.com/ajay10110/workout-buddy.git
cd workout-buddy

2️⃣ Start Backend
cd backend
npm install
npm run dev

3️⃣ Start Frontend
cd frontend
npm install
npm start

🧠 Learning Outcomes

Implemented JWT authentication & authorization

Built protected routes using middleware

Managed global state using React Context API

Structured a scalable MERN application

Practiced Git & GitHub best practices

👤 Author

Ajay Matasugur
B.Tech Civil Engineering, IIT Bhubaneswar
Aspiring Full-Stack Developer 🚀

⭐ If you like this project, consider giving it a star!