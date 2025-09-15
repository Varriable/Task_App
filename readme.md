# Task Manager App 📝

A **simple task management app** built to learn the fundamentals of **React**, **Django REST Framework**, and **JWT authentication**. This project focuses on hands-on learning, providing a solid foundation for full-stack development with modern technologies.

---

## Features ✅

- **User Authentication** with JWT (access & refresh tokens)
- **CRUD operations** for tasks:
  - Create a new task
  - View all tasks
  - Edit tasks
  - Delete tasks
- **React front-end** with state management and routing
- **Django REST Framework backend** handling APIs

---

## Tech Stack 🛠

- **Frontend:** React, React Router, Bootstrap
- **Backend:** Django, Django REST Framework, SimpleJWT
- **Authentication:** JWT (access + refresh tokens)
- **Tools:** Postman (API testing), Fetch API

---

## Setup Instructions ⚡

1. **Clone the repository**



2. **Backend setup (Django)**

```bash
pipenv install
pipenv shell
python manage.py migrate
python manage.py runserver
```

3. **Frontend setup (React)**

```bash
npm install
npm run dev
```

4. **Access the app**

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000`

---

## Future Improvements 🚀

1. **Task status updates** – add the ability to mark tasks as complete/incomplete
2. **Fetch wrapper** – centralize API requests to automatically handle JWT token refresh
3. **Proper refresh token handling** – secure, automatic token refresh without intervals

---

## Learning Outcomes 🎯

By building this project, you’ll understand:

- Full-stack integration of **React and Django**
- **JWT authentication workflow** (access and refresh tokens)
- CRUD operations and state management in React
- Structuring a project with **frontend-backend separation**

---

## Contributing 🤝

This is a personal learning project, but feel free to:

- Suggest improvements
- Share feedback on code structure
- Implement features from the "Future Improvements" list

---

## License 📄

This project is for learning purposes and free to use.

---
