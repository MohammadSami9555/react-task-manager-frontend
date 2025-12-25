📝 Task Manager – React + REST API

A modern Task Manager web application built using React that performs full CRUD operations by consuming a REST API.
The app allows users to create, view, update, delete, and mark tasks as completed with a clean and responsive UI.


🚀 Live Features

✅ View all tasks (Read)

➕ Add new tasks (Create)

✏️ Edit existing tasks (Update)

❌ Delete tasks (Delete)

☑️ Mark tasks as completed / pending

⚡ Optimistic UI updates

🎨 Modern card-based UI with smooth hover effects

🛠️ Tech Stack

Frontend: React (Vite)

Routing: React Router DOM

Backend: JSON Server (REST API)

Styling: CSS (no external UI libraries)

HTTP: Fetch API


📂 Project Structure

react-task-manager-frontend/
├── src/
│   ├── api/
│   │   └── tasks.js
│   ├── pages/
│   │   ├── TaskList.jsx
│   │   ├── TaskCreate.jsx
│   │   └── TaskDetail.jsx
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── db.json
├── package.json
└── README.md

🔗 API Endpoints Used

| Method | Endpoint     | Description     |
| ------ | ------------ | --------------- |
| GET    | `/tasks`     | Get all tasks   |
| GET    | `/tasks/:id` | Get task by ID  |
| POST   | `/tasks`     | Create new task |
| PATCH  | `/tasks/:id` | Update task     |
| DELETE | `/tasks/:id` | Delete task     |


⚙️ How to Run the Project Locally
1️⃣ Clone the repository
git clone <your-repo-url>
cd react-task-manager-frontend

2️⃣ Install dependencies

npm install

3️⃣ Start the React app

npm run dev

App runs on:

http://localhost:5173


4️⃣ Start JSON Server (Backend)

In a new terminal:

json-server --watch db.json --port 3001

API runs on:

http://localhost:3001/tasks


🧠 Key Concepts Learned

React component-based architecture

React Router for navigation

REST API integration using Fetch

CRUD operations (Create, Read, Update, Delete)

Optimistic UI updates

State management with useState & useEffect

Clean UI/UX design using pure CSS



## 📸 Screenshots

**Task Manager – Task list with completed and delete options**

![Task Manager UI](screenshots/output.png)

