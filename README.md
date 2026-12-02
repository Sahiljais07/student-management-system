# Student Management System

A REST API-based Student Management System built using **Python, FastAPI, SQLAlchemy, and MySQL**.

This project provides APIs to manage student and course records, including creating, retrieving, updating, deleting, searching, and filtering student information.

## Technologies Used

- Python 3.13
- FastAPI
- SQLAlchemy
- MySQL 8.0
- PyMySQL
- Pydantic
- Uvicorn

## Features

### Student Management
- Create new student records
- Retrieve all students
- Retrieve a student by ID
- Update student information
- Delete student records
- Search students by name and course
- Pagination and sorting

### Course Management
- Create new courses
- Retrieve all courses
- Retrieve a course by ID
- Update course information
- Delete courses
- Retrieve students enrolled in a particular course
- Display course details with associated students

### Database Features
- MySQL database integration
- SQLAlchemy ORM
- Foreign key relationship between students and courses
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

### 6. Configure MySQL Database

Create a MySQL database named:

```sql
CREATE DATABASE student_management_db;
```

Create a `.env` file in the project root directory and configure your database credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=student_management_db
```

Replace the values with your own MySQL configuration.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 7. Create Database Tables

Run:

```bash
python create_tables.py
```

### 8. Start the FastAPI Server

```bash
python -m uvicorn app.main:app --reload
```

## API Documentation

After starting the server, open:

**Swagger UI:**

http://127.0.0.1:8000/docs

**ReDoc:**

http://127.0.0.1:8000/redoc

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
- Testing APIs using Swagger UI
- Using Git and GitHub for version control

## Author

**Sahil Jaiswal**

GitHub: [Sahiljais07](https://github.com/Sahiljais07)

---

*This project was developed as a practical backend development project to strengthen my Python, API development, and database management skills.*