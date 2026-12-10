# Student Management System

A full-stack Student Management System built using **Python, FastAPI, SQLAlchemy, MySQL, HTML, CSS, JavaScript, and Bootstrap 5**.

The application allows users to manage student and course records through a web-based dashboard connected to a REST API.

## Technologies Used

### Backend
- Python 3.13
- FastAPI
- SQLAlchemy
- MySQL 8.0
- PyMySQL
- Pydantic
- Uvicorn

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

### Tools
- Visual Studio Code
- MySQL Workbench
- Git and GitHub
- Swagger UI

## Features

### Dashboard
- Display total number of students
- Display total number of courses
- Show recently added students

### Student Management
- Add new student records
- View all students
- Retrieve a student by ID
- Update student information
- Delete student records
- Search students by name
- Filter students by course
- Pagination and sorting support in the backend

### Course Management
- Add new courses
- View all courses
- Retrieve a course by ID
- Update course information
- Delete courses
- View students enrolled in a particular course
- Display course details with associated students

### Database Features
- MySQL database integration
- SQLAlchemy ORM
- Foreign key relationships between students and courses
- Data validation using Pydantic
- Prevention of deleting courses that have enrolled students

## Project Structure

```text
student_management_system/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── course_schemas.py
│   │
│   └── routers/
│       ├── __init__.py
│       ├── students.py
│       └── courses.py
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── create_tables.py
├── test_connection.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sahiljais07/student-management-system.git
```

### 2. Navigate to the Project Folder

```bash
cd student-management-system
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate the Virtual Environment

For Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure the MySQL Database

Create a database named:

```sql
CREATE DATABASE student_management_db;
```

Create a `.env` file in the project root directory and configure your database credentials:

```env
DB_HOST=localhost
DB_PORT=3307
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=student_management_db
```

Replace the values with your own MySQL configuration. If your MySQL server uses a different port, update `DB_PORT` accordingly.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 7. Create Database Tables

Run:

```bash
python create_tables.py
```

### 8. Start the FastAPI Backend

Run:

```bash
python -m uvicorn app.main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

### 9. Launch the Frontend

Open the project in Visual Studio Code.

Open `frontend/index.html` using the **Live Server** extension.

The frontend will open in your browser, usually at:

```text
http://127.0.0.1:5500/frontend/
```

Make sure the FastAPI backend is running while using the frontend.

## API Documentation

After starting the backend, access the interactive API documentation:

**Swagger UI**

```text
http://127.0.0.1:8000/docs
```

**ReDoc**

```text
http://127.0.0.1:8000/redoc
```

## API Endpoints

### Student Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/` | Retrieve all students |
| GET | `/students/{student_id}` | Retrieve student by ID |
| POST | `/students/` | Create a student |
| PUT | `/students/{student_id}` | Update a student |
| DELETE | `/students/{student_id}` | Delete a student |
| GET | `/students/search` | Search students |

### Course Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/courses/` | Retrieve all courses |
| GET | `/courses/{course_id}` | Retrieve course by ID |
| POST | `/courses/` | Create a course |
| PUT | `/courses/{course_id}` | Update a course |
| DELETE | `/courses/{course_id}` | Delete a course |
| GET | `/courses/{course_id}/students` | Retrieve students by course |

## Learning Outcomes

Through this project, I gained practical experience in:

- Building REST APIs using FastAPI
- Connecting Python applications to MySQL
- Working with SQLAlchemy ORM
- Implementing CRUD operations
- Managing database relationships using foreign keys
- Validating API request data using Pydantic
- Connecting a frontend to a backend API
- Using JavaScript to interact with REST APIs
- Testing APIs using Swagger UI
- Using Git and GitHub for version control

## Author

**Sahil Jaiswal**

GitHub: [Sahiljais07](https://github.com/Sahiljais07)

---

*This project was developed as a practical full-stack application to strengthen my Python backend development, API development, frontend integration, and database management skills.*