# Quiz API (Simple External API)

## Overview

This is a simple external API built using Node.js and Express. It serves quiz questions from a JSON file instead of a database.

The API provides three main functionalities:

1. Get all questions
2. Get filtered questions (by category)
3. Get a random question
4. Add a new question

---

## Base URL

```
http://localhost:9493
```

---

## 1. Get All Questions

### Endpoint

```
GET /api/questions
```

### What it does

* Returns all questions stored in `questions.json`

### Example Request

```
http://localhost:9493/api/questions
```

### Example Response

```json
[
  {
    "id": 1,
    "question": "What is JavaScript?",
    "options": ["Language", "Library", "Framework"],
    "answer": "Language",
    "category": "frontend"
  }
]
```

---

## 2. Get Questions by Category (Filter)

### Endpoint

```
GET /api/questions?category=frontend
```

### What it does

* Filters questions based on category
* Only returns questions that match the given category

### How it works (internally)

* Reads category from URL using `req.query.category`
* Filters data using `.filter()`

### Example Request

```
http://localhost:9493/api/questions?category=frontend
```

### Example Response

```json
[
  {
    "id": 1,
    "question": "What is React?",
    "options": ["Library", "Language", "Database"],
    "answer": "Library",
    "category": "frontend"
  }
]
```

---

## 3. Get Random Question

### Endpoint

```
GET /api/random
```

### What it does

* Returns one random question from the JSON file

### How it works

* Generates random index using:

  ```js
  Math.floor(Math.random() * questions.length)
  ```
* Returns that question

### Example Request

```
http://localhost:9493/api/random
https://quiz-external-api.onrender.com/api/random 
```

### Example Response

```json
{
  "id": 2,
  "question": "What is Node.js?",
  "options": ["Runtime", "Framework", "Language"],
  "answer": "Runtime",
  "category": "backend"
}
```

---

## 4. Add New Question

### Endpoint

```
POST /api/questions
```

### What it does

* Adds a new question to `questions.json`
* Saves data permanently using file system

### Example Request Body

```json
{
  "question": "What is Express?",
  "options": ["Framework", "Library"],
  "answer": "Framework",
  "category": "backend"
}
```

### Example Response

```json
{
  "message": "Question added",
  "data": {
    "id": 4,
    "question": "What is Express?",
    "options": ["Framework", "Library"],
    "answer": "Framework",
    "category": "backend"
  }
}
```

---

## Data Source

All data is stored in:

```
questions.json
```

The API reads and writes data using Node.js `fs` module.

---

## Key Concepts Learned

* What is an API
* Routing using Express
* Query parameters (`req.query`)
* File handling using `fs`
* JSON as a data source
* Random data generation

---

## Limitations

* Not suitable for production
* No authentication
* No validation
* File-based storage (not scalable)

---

## Next Improvements

* Add MongoDB
* Add validation (Joi)
* Add authentication (JWT)
* Add pagination

---

## Conclusion

This project is a beginner-friendly example of how to build and use an external API. It demonstrates how frontend applications can fetch and use data from a backend service.
