# Student Management API

A RESTful API built with Express.js for managing student records. Supports full CRUD operations (Create, Read, Update, Delete) for student data management.

## Features

- ✅ **Create Students** - Add new student records
- ✅ **Read Students** - Retrieve all students or search by ID
- ✅ **Update Students** - Modify existing student information
- ✅ **Delete Students** - Remove student records
- ✅ **Filter by Department** - Query students by department
- ✅ **Error Handling** - Comprehensive error responses
- ✅ **Data Validation** - Input validation for all endpoints
- ✅ **CORS Enabled** - Cross-origin requests support

## Project Structure

```
student-api/
├── server.js                    # Main entry point
├── package.json                 # Dependencies
├── models/
│   └── studentsData.js         # Data storage and access layer
├── controllers/
│   └── studentController.js    # Business logic
├── routes/
│   └── studentRoutes.js        # Route definitions
├── middleware/
│   └── errorHandler.js         # Error handling middleware
└── README.md                    # Documentation
```

## Installation & Setup

### 1. Install Dependencies

```bash
cd student-api
npm install
```

### 2. Start the Server

```bash
npm start
# or for development with auto-reload
npm run dev
```

The server will start on `http://localhost:3001`

## API Endpoints

### 1. Get All Students
- **Method:** `GET`
- **URL:** `/api/students`
- **Description:** Retrieve all student records
- **Response:**
```json
{
  "success": true,
  "message": "Students retrieved successfully",
  "data": [...],
  "count": 3
}
```

### 2. Get Student by ID
- **Method:** `GET`
- **URL:** `/api/students/:id`
- **Description:** Retrieve a specific student by ID
- **Example:** `/api/students/1`
- **Response:**
```json
{
  "success": true,
  "message": "Student retrieved successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "enrollmentNumber": "EN001",
    "department": "Computer Science",
    "semester": 4
  }
}
```

### 3. Get Students by Department
- **Method:** `GET`
- **URL:** `/api/students/by-department?department=<name>`
- **Description:** Filter students by department
- **Example:** `/api/students/by-department?department=Computer%20Science`
- **Response:**
```json
{
  "success": true,
  "message": "Students in Computer Science retrieved successfully",
  "data": [...],
  "count": 2
}
```

### 4. Add New Student (CREATE)
- **Method:** `POST`
- **URL:** `/api/students`
- **Description:** Add a new student record
- **Request Body:**
```json
{
  "name": "Sarah Williams",
  "email": "sarah@example.com",
  "enrollmentNumber": "EN004",
  "department": "Data Science",
  "semester": 1
}
```
- **Response:** (Status: 201)
```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "id": 4,
    "name": "Sarah Williams",
    "email": "sarah@example.com",
    "enrollmentNumber": "EN004",
    "department": "Data Science",
    "semester": 1
  }
}
```

### 5. Update Student (UPDATE)
- **Method:** `PUT`
- **URL:** `/api/students/:id`
- **Description:** Update an existing student's information
- **Example:** `/api/students/1`
- **Request Body:** (All fields optional)
```json
{
  "name": "John Smith",
  "semester": 5
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 1,
    "name": "John Smith",
    "email": "john@example.com",
    "enrollmentNumber": "EN001",
    "department": "Computer Science",
    "semester": 5
  }
}
```

### 6. Delete Student (DELETE)
- **Method:** `DELETE`
- **URL:** `/api/students/:id`
- **Description:** Remove a student record
- **Example:** `/api/students/1`
- **Response:**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    ...
  }
}
```

## Student Data Structure

Each student record contains:
- `id` (number) - Unique identifier (auto-generated)
- `name` (string) - Student's full name
- `email` (string) - Student's email address
- `enrollmentNumber` (string) - Unique enrollment number
- `department` (string) - Department/Major
- `semester` (number) - Current semester

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields are required: name, email, enrollmentNumber, department, semester"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Student not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error retrieving student",
  "error": "error details"
}
```

## Testing with Postman

1. Import the provided `postman-collection.json` file into Postman
2. Update the base URL if running on a different port
3. Test each endpoint with sample data

## Sample Test Cases

### Create a Student
```
POST http://localhost:3001/api/students
{
  "name": "Emma Brown",
  "email": "emma@example.com",
  "enrollmentNumber": "EN005",
  "department": "Business Analytics",
  "semester": 2
}
```

### Update a Student
```
PUT http://localhost:3001/api/students/2
{
  "semester": 4
}
```

### Delete a Student
```
DELETE http://localhost:3001/api/students/3
```

## Technical Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **body-parser** - Middleware for parsing request bodies
- **CORS** - Cross-Origin Resource Sharing

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Authentication & Authorization (JWT)
- [ ] Advanced filtering and pagination
- [ ] Student profile pictures
- [ ] Grades and performance tracking
- [ ] Email notifications
- [ ] API rate limiting
- [ ] Comprehensive logging
- [ ] Unit & Integration tests

## License

ISC

## Author

Your Team Name

---

**Happy Coding!** 🚀
