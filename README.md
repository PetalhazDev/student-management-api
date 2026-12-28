
# Student Management System API

A RESTful Student Management API built with **Node.js, Express.js, MongoDB and Mongoose**. This application provides endpoints for managing student records, including creating, retrieving, updating, deleting, searching, filtering, sorting and paginating student data.

The project demonstrates practical backend development skills, REST API design, database integration, input validation, error handling and cloud deployment.

## Live Deployment

**Base URL:**

https://student-management-api-yzqd.onrender.com/api/students

**API Homepage:**

https://student-management-api-yzqd.onrender.com

## Features

- Create new student records.
- Retrieve all student records.
- Retrieve individual student records by ID.
- Update existing student information.
- Delete student records.
- Search students by name, email or registration number.
- Filter students by class, gender and course.
- Sort student records.
- Paginate API results.
- Validate incoming student data.
- Handle duplicate email addresses and registration numbers.
- Handle invalid requests and server errors.
- Store student information in MongoDB Atlas.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman
- Git and GitHub
- Render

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

Replace `YOUR-USERNAME` with your actual GitHub username.

### 2. Navigate into the project directory

```bash
cd student-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

Add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The application should run locally at:

```text
http://localhost:5000
```

## API Documentation

### Base URL

**Local:**

```text
http://localhost:5000/api/students
```

**Production:**

```text
https://student-management-api-yzqd.onrender.com/api/students
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all students |
| POST | `/` | Create a new student |
| GET | `/:id` | Retrieve a student by ID |
| PUT | `/:id` | Update student information |
| DELETE | `/:id` | Delete a student |

### Student Data Example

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

### Search, Filtering, Sorting and Pagination

The API supports query parameters for retrieving specific student records.

**Search by name, email or registration number:**

```text
/api/students?search=John
```

**Filter by class:**

```text
/api/students?studentClass=SS2
```

**Filter by gender:**

```text
/api/students?gender=Male
```

**Filter by course:**

```text
/api/students?course=Science
```

**Sort student records:**

```text
/api/students?sort=name
```

**Paginate results:**

```text
/api/students?page=1&limit=10
```

**Combine multiple query parameters:**

```text
/api/students?search=John&studentClass=SS2&page=1&limit=5
```

## Error Handling and Validation

The API handles common errors, including:

- Missing or invalid student data.
- Duplicate email addresses.
- Duplicate registration numbers.
- Invalid student IDs.
- Student records that do not exist.
- Server errors.

## Testing

The API was tested using **Postman**.

The following operations were tested:

- POST – Create student records.
- GET – Retrieve all student records.
- GET – Retrieve individual student records.
- PUT – Update student records.
- DELETE – Delete student records.

The deployed API was also tested using the live Render URL.

## Deployment

The application is deployed using **Render**, with MongoDB Atlas providing cloud database storage.

**Live API:**

https://student-management-api-yzqd.onrender.com

## Future Improvements

- User authentication and authorization.
- Role-based access control.
- Student attendance management.
- Student result management.
- Automated API testing.
- Integration with a React frontend dashboard.

## Author

**Babatunde Peter**

Backend Developer | Frontend Web Developer | Science Educator

## License

This project is available for educational and learning purposes.
