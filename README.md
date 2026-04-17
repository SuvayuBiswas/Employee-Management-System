# Employee Management System
**Full Stack Capstone Project | React + Spring Boot | FSD Java**

---

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Spring Boot 3.2, Spring Data JPA, Spring Validation |
| Database | H2 (default) / MySQL (optional) |
| Testing | JUnit 5, Mockito |
| Build | Maven |

---

## Features
- Add, Edit, Delete employees
- Form validation (client-side + server-side)
- React Router navigation (List / Add / Edit pages)
- Global exception handling with meaningful error responses
- DTO layer between Controller and Service
- JUnit unit tests for Service layer
- Search/filter employees in real-time

---

## Project Structure
```
ems/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/ems/
│       │   ├── EmployeeManagementApplication.java
│       │   ├── controller/EmployeeController.java
│       │   ├── service/EmployeeService.java
│       │   ├── repository/EmployeeRepository.java
│       │   ├── model/Employee.java
│       │   ├── dto/EmployeeDTO.java
│       │   └── exception/
│       │       ├── ResourceNotFoundException.java
│       │       └── GlobalExceptionHandler.java
│       ├── main/resources/application.properties
│       └── test/java/com/ems/service/
│           └── EmployeeServiceTest.java
│
└── frontend/
    ├── package.json
    └── src/
        ├── App.js
        ├── App.css
        ├── index.js
        ├── components/
        │   ├── Navbar.js
        │   ├── EmployeeForm.js
        │   └── EmployeeTable.js
        ├── pages/
        │   ├── EmployeeListPage.js
        │   ├── AddEmployeePage.js
        │   └── EditEmployeePage.js
        └── services/
            └── employeeService.js
```

---

## How to Run

### Backend
```bash
cd backend
mvn spring-boot:run
```
Runs on **http://localhost:8080**

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on **http://localhost:3000**

---

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get by ID |
| POST | /api/employees | Create employee |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

---

## Running Tests
```bash
cd backend
mvn test
```

---

## Switch to MySQL
1. In `pom.xml`: comment H2 dependency, uncomment mysql-connector-j
2. In `application.properties`: comment H2 block, uncomment MySQL block
3. Update password, then run:
```sql
CREATE DATABASE emsdb;
```

---

## GitHub Setup (first time)
```bash
git init
git add .
git commit -m "Initial commit - Employee Management System"
git remote add origin https://github.com/YOUR_USERNAME/employee-management-system.git
git push -u origin main
```
