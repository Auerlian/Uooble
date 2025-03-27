## 🏛️ Society API Documentation

This document describes the endpoints exposed by the **Society** REST API in your JHipster-based Spring Boot application. These routes are available under the base path:

```
/api/societies
```

---

### 🛡️ Authentication

Most endpoints require the user to be authenticated. Admin-level privileges are recommended for create, update, and delete operations.

| Endpoint                     | Access Required    |
| ---------------------------- | ------------------ |
| `GET /api/societies`         | Public / ROLE_USER |
| `GET /api/societies/{id}`    | Public / ROLE_USER |
| `POST /api/societies`        | ROLE_ADMIN         |
| `PUT /api/societies/{id}`    | ROLE_ADMIN         |
| `PATCH /api/societies/{id}`  | ROLE_ADMIN         |
| `DELETE /api/societies/{id}` | ROLE_ADMIN         |

---

## 📘 Endpoints

### 1. `POST /api/societies`

Create a new society.

#### 📥 Request Body

```json
{
  "title": "Robotics Society",
  "tagline": "Innovate and Inspire",
  "description": "We explore robotics and AI.",
  "email": "robotics@university.edu",
  "website": "https://robotics.example.com",
  "active": true,
  "ratingAverage": 0.0,
  "category": "ACADEMIC",
  "keywords": "robotics, AI, automation"
}
```

#### ✅ Response

- `201 Created` – Society created with auto-generated `id`
- `400 Bad Request` – Invalid data or ID already provided

---

### 2. `PUT /api/societies/{id}`

Update an existing society.

#### 📥 Path Parameter

- `id`: Society ID

#### 📥 Request Body

Same as POST above, but must include the `id` field.

#### ✅ Response

- `200 OK` – Society updated successfully
- `400 Bad Request` – Mismatched IDs or invalid data
- `404 Not Found` – No society with the provided ID

---

### 3. `PATCH /api/societies/{id}`

Partially update a society.

#### 📥 Request Body (example)

```json
{
  "tagline": "Updated Tagline",
  "active": false
}
```

#### ✅ Response

- `200 OK` – Partial update successful
- `400 Bad Request` – Invalid ID or request
- `404 Not Found` – Society not found

---

### 4. `GET /api/societies`

Retrieve all societies.

#### 🔁 Response

```json
[
  {
    "id": 1,
    "title": "Chess Club",
    "tagline": "Strategic Thinking",
    "email": "chess@university.edu",
    "active": true,
    "ratingAverage": 4.5,
    "category": "HOBBY"
  }
]
```

---

### 5. `GET /api/societies/{id}`

Retrieve a society by ID.

#### 📥 Path Parameter

- `id`: Society ID

#### 🔁 Response

```json
{
  "id": 1,
  "title": "Chess Club",
  "description": "We meet weekly to play and learn.",
  "email": "chess@university.edu",
  "website": "https://chess.example.com",
  "active": true,
  "ratingAverage": 4.5,
  "category": "HOBBY",
  "keywords": "chess, game, strategy"
}
```

---

### 6. `DELETE /api/societies/{id}`

Delete a society.

#### 📥 Path Parameter

- `id`: Society ID

#### ✅ Response

- `204 No Content` – Society deleted
- `404 Not Found` – No society found

---

## 🧪 Testing Notes

- Use **Postman**, **Swagger UI**, or `curl` to test endpoints.
- `POST`, `PUT`, and `PATCH` require valid JSON payloads.
- `email` must be unique.
- Uploads (e.g. `logo`) must be handled via multipart/form-data.

---

## 📌 Related Entities

- **SocialMediaProfile** – Linked via `@OneToMany`
- **SocietyFeedback** – Stores user feedback and ratings
- **Event** – Represents society-hosted events
- **Page** – Used for navigation/detail pages
- **SocietyMembership** – Manages user-society relationships
- **Tag** – Used for keyword-based search

---

## 🚀 Future Suggestions

- Add search by keyword/category query parameters
- Implement aggregator endpoints (`/details`, `/memberships`, etc.)
- Provide user-specific views of society memberships
- Add role-based moderation support (e.g., society admins)
