# AI-Enabled-Quiz-System

A full-stack backend-focused application designed to generate, manage, and evaluate quizzes dynamically. The system integrates AI-powered question generation using Llama 3 (via Groq API) and implements secure, scalable backend architecture using Spring Boot.

---

## ✨ Key Features

*  **AI-Based Quiz Generation**
  Dynamically generates multiple-choice questions based on selected subjects using Llama 3.

*  **Secure Authentication & Authorization**
  JWT-based authentication with role-based access control (Admin/User).

* 📊 **Performance Tracking Dashboard**
  Users can view quiz history, scores, and performance metrics.

* ⚡ **Optimized Backend Performance**
  Designed with efficient database interaction and scalable architecture.

* 🧩 **Modular Microservice-Inspired Design**
  Clean separation of concerns with RESTful APIs and service-layer architecture.

---

## 🛠️ Tech Stack

### 🔹 Backend

* Java 21
* Spring Boot 3.x
* Spring Data JPA
* Spring Security (JWT-based authentication)

### 🔹 Frontend

* HTML5
* CSS3
* Vanilla JavaScript

### 🔹 Database

* MySQL

### 🔹 AI Integration

* Groq API (Llama-3.3-70b-versatile)

---

## 🧱 System Architecture

* REST-based client-server architecture
* Secure authentication using JWT tokens
* Layered backend structure:

  * Controller Layer
  * Service Layer
  * Repository Layer
* External API integration for AI-based question generation

---

## 🔗 API Highlights

| Endpoint         | Description                    |
| ---------------- | ------------------------------ |
| `/auth/register` | Register new user              |
| `/auth/login`    | Authenticate user & return JWT |
| `/quiz/generate` | Generate quiz using AI         |
| `/quiz/submit`   | Submit quiz & calculate score  |
| `/user/history`  | Fetch user quiz history        |

---

## ⚙️ How to Run Locally

```bash
# Clone the repository
git clone https://github.com/your-username/AI-Enabled-Quiz-System.git

# Navigate to project
cd AI-Enabled-Quiz-System

# Configure MySQL database in application.properties

# Run the application
mvn spring-boot:run
```

---

## 🔐 Environment Configuration

Update the following in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_db
spring.datasource.username=your_username
spring.datasource.password=your_password

jwt.secret=your_secret_key
```

---

## 🚧 Current Status

* ✅ Core backend features implemented
* ✅ Authentication & quiz flow working
* 🚀 Deployment in progress

---

## 📌 Roadmap (Upcoming Improvements)

* [ ] Deploy full-stack application (Render + Netlify)
* [ ] Integrate Redis caching for performance optimization
* [ ] Dockerize the application
* [ ] Improve frontend UI/UX
* [ ] Add analytics dashboard for advanced insights
* [ ] Implement rate limiting & API security enhancements

---

## 🧠 Key Learnings

* Designing secure REST APIs using Spring Security & JWT
* Integrating external AI APIs into backend systems
* Structuring scalable backend applications using layered architecture
* Optimizing performance through efficient database usage

---

## 🔗 Live Demo

🚀 Coming Soon (Deployment in progress)

---

## 👨‍💻 Author

**Gaurav Joshi**
Backend Developer | Java & Spring Boot Enthusiast

* GitHub: https://github.com/joshi1Gaurav
* LinkedIn: (Add your profile link)

---

## ⭐ Final Note

This project reflects my focus on building scalable, secure, and performance-oriented backend systems while integrating modern AI capabilities into real-world applications.
