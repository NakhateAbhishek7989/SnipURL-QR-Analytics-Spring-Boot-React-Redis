# 🚀 SnipURL – Smart URL Shortener with Analytics

SnipURL is a full-stack URL shortening platform built with **Spring Boot**, **React**, and **Redis**.  
It allows users to generate short URLs, create QR codes, and analyze traffic with detailed insights like device type, port, and click statistics.

This project demonstrates **modern full-stack development**, **caching strategies**, and **analytics tracking**.

---

# ✨ Features

🔗 **URL Shortening**
- Convert long URLs into short, shareable links
- Fast redirection

📊 **Analytics Dashboard**
- Track total clicks
- Device information tracking
- Port tracking
- Detailed statistics per URL
- Graph-based analytics visualization

📱 **QR Code Generator**
- Generate QR codes for each shortened URL
- Quick sharing and mobile access

⚡ **High Performance**
- Redis caching for faster lookups
- Optimized backend with Spring Boot

🖥 **Dashboard Management**
- View all generated URLs
- Access analytics for each URL
- Download QR codes

---

# 🏗 Tech Stack

## Backend
- **Spring Boot**
- **Spring Web**
- **Spring Data**
- **Redis (Caching)**
- **REST API**

## Frontend
- **React**
- **Axios**
- **Chart.js / Recharts**
- **Responsive UI**

## Database & Cache
- **Redis**

---

# 📊 System Architecture

```
User → React Frontend → Spring Boot API → Redis Cache → Database
```

Short URL Flow:

```
User → Short URL → Spring Boot Redirect → Track Click → Store Analytics
```

---

# 📷 Screenshots

## Dashboard
Shows all shortened URLs with analytics.

## Analytics Page
Graph visualization of clicks and device usage.

## QR Code
QR code generated for quick access.

*(Add screenshots here later)*

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/snipurl-url-shortener.git
cd snipurl-url-shortener
```

---

# Backend Setup (Spring Boot)

### Install dependencies and run

```bash
cd backend
mvn spring-boot:run
```

Server will start at:

```
http://localhost:8080
```

---

# Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

App will run at:

```
http://localhost:3000
```

---

# Redis Setup

Make sure Redis is running:

```bash
redis-server
```
# Redis Configuration
spring.data.redis.host=localhost
spring.data.redis.port=6379
spring.data.redis.timeout=60000
```

---

# 📊 Analytics Collected

For every click SnipURL records:

- Total Click Count
- Device Type
- Port Information
- Time of Access
- URL Statistics

---

# 📁 Project Structure

```
snipurl
│
├── backend (Spring Boot)
│   ├── controllers
│   ├── services
│   ├── repositories
│   └── models
│
├── frontend (React)
│   ├── components
│   ├── pages
│   └── charts
│
└── redis-cache
```

---

# 🚀 Future Improvements

- User authentication
- Custom short URLs
- Link expiration
- Geo-location analytics
- Public API access
- Rate limiting

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

# 👨‍💻 Author

**NAKHATE ABHISHEK SHIVAJI**

Full Stack Developer  
Spring Boot | React | Redis

---

# ⭐ Support

If you like this project, please **star the repository** ⭐

It helps others discover the project!