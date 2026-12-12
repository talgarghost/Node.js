# Assignment 1: BMI Calculator with Routing in Node.js

**Student Name:** Ваше Имя Фамилия  
**Group:** Ваша Группа

## Objective
The objective of this assignment is to build a simple BMI (Body Mass Index) calculator web service using Node.js and Express with routing (`GET /` and `POST /calculate-bmi`), server-side and client-side validation, and color-coded category results.

---

## Step-by-Step Implementation

### Step 1: Project Initialization & Dependencies
Initialized the Node.js project using `npm init -y` and installed Express (`npm install express`).
![Project Setup](screenshots/setup.png)

### Step 2: Initial Form (`GET /`)
Created the `GET /` route that serves the clean and responsive HTML form for entering weight (kg) and height (m).
![Initial Form](screenshots/form.png)

### Step 3: BMI Calculation & Categories (`POST /calculate-bmi`)
Implemented the `POST /calculate-bmi` endpoint with validation and color-coded outputs for all four BMI categories:

**1. Underweight (BMI < 18.5)**
![Underweight](screenshots/underweight.png)

**2. Normal weight (18.5 <= BMI < 24.9)**
![Normal weight](screenshots/normal.png)

**3. Overweight (25 <= BMI < 29.9)**
![Overweight](screenshots/overweight.png)

**4. Obese (BMI >= 30)**
![Obese](screenshots/obese.png)

---

## Summary
During this assignment, I learned how to set up an Express server, configure middleware (`express.urlencoded`) to parse POST form data via `req.body`, validate user input, and dynamically render styled HTML responses.