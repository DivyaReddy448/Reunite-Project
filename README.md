# Reunite – Lost and Found Management System

## Project Overview

Reunite is a full-stack web application designed to help users manage lost and found items. It provides a platform to report lost items, register found items, and submit and manage claims.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- CSS
- Axios
- Vite

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST APIs

**Database**
- MySQL

**Tools**
- Eclipse IDE
- Visual Studio Code
- Postman
- Git and GitHub

## Key Features

- Lost item management.
- Found item management.
- User management.
- Search and category-based filtering.
- Pagination for lost items.
- Claim submission and management.
- Claim approval and deletion.
- REST API integration between frontend and backend.

## Project Structure

```text
Reunite/
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── src/
│   └── pom.xml
│
└── README.md
```

## Backend Configuration

The backend uses MySQL for data storage.

Configure your database connection in `application.properties` and provide the database password through the `DB_PASSWORD` environment variable.

## How to Run the Project

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

Open the backend project in Eclipse and run `FindbackApplication.java` as a Spring Boot application.

The backend runs on port `9995`.

## Future Enhancements

- Improve user experience and interface design.
- Add additional item tracking capabilities.
- Enhance claim management functionality.

## Author

Divya Reddy

B.Tech – Computer Science and Engineering
