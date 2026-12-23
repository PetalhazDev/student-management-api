# Student Management System API

A RESTful API built with Node.js, Express.js, MongoDB and Mongoose for managing student records. This project demonstrates backend development concepts, including CRUD operations, data validation, search, filtering, sorting, pagination and error handling.

## Features

- Create new student records.
- Retrieve all students.
- Retrieve a student by ID.
- Update student information.
- Delete student records.
- Search students by name, email or registration number.
- Filter students by class, gender and course.
- Sort student records.
- Paginate API results.
- Validate incoming student data.
- Handle duplicate records and invalid requests.
- Store student information in MongoDB.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman
- Git and GitHub

## Project Structure

```text
student-management-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── studentController.js
│
├── middleware/
│   ├── asyncHandler.js
│   ├── errorHandler.js
│   └── validateStudent.js
│
├── models/
│   └── Student.js
│
├── routes/
│   └── studentRoutes.js
│

├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/student-management-api.git
```

### 2. Enter the project directory

```bash
cd student-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your own MongoDB Atlas connection string. Never upload your actual `.env` file to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The API should run at:

```text
http://localhost:5000
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api/students
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all students |
| POST | `/` | Create a student |
| GET | `/:id` | Retrieve one student |
| PUT | `/:id` | Update a student |
| DELETE | `/:id` | Delete a student |

## Student Data Example

```json
{
  "name": "John Peter",
  "email": "john@example.com",
  "age": 15,
  "gender": "Male",
  "studentClass": "SS2",
  "registrationNumber": "STU2026001",
  "course": "Science"
}
```

## Search, Filtering and Pagination

Examples:

```text
/api/students?search=John
/api/students?studentClass=SS2
/api/students?gender=Male
/api/students?course=Science
/api/students?sort=name
/api/students?page=1&limit=10
/api/students?search=John&studentClass=SS2&page=1&limit=5
```

## Error Handling

The API handles common errors, including:

- Missing or invalid student data.
- Duplicate email addresses.
- Duplicate registration numbers.
- Invalid student IDs.
- Student records that do not exist.
- Server errors.

## Testing

API endpoints can be tested using Postman.

## Future Improvements

- User authentication and authorization.
- Role-based access control.
- Student attendance management.
- Student result management.
- API deployment and cloud hosting.

## Author

**Babatunde Peter**

Backend Development Learner

## License

This project is available for educational and learning purposes.
