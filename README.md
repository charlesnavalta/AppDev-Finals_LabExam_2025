# Crafty Corner - E-Commerce Application (Final Case Study)

A full-stack e-commerce web application featuring a Laravel/PHP backend, MySQL database, phpMyAdmin administration interface, and a React frontend.

---

## 🏗️ Project Architecture & Standard Folder Structure

```
AppDev-Finals_LabExam_2025/
├── Final-Case-Study/
│   ├── backend/               # Laravel / PHP 8.3 Apache API & MySQL setup
│   │   ├── src/               # Laravel application source code
│   │   ├── Dockerfile         # PHP 8.3 + Apache container definition
│   │   └── docker-compose.yml # Backend-only compose file
│   └── frontend/              # React 18 frontend application
│       ├── src/               # React components and pages
│       ├── public/            # Public assets
│       ├── Dockerfile         # Production build configuration
│       └── docker-compose.yml # Frontend-only compose file
├── docker-compose.yml         # Unified full-stack Docker Compose file
└── README.md
```

---

## 🚀 Quick Start (Running with Docker)

### 1. Prerequisites
- Docker Desktop installed and running.

### 2. Start Full-Stack (Backend + Frontend + MySQL + phpMyAdmin)
Run from the root repository folder:
```powershell
docker compose up -d --build
```

### 3. Run Initial Laravel Setup & Migrations (First time only)
```powershell
# Install Composer dependencies (if needed)
docker compose exec backend composer install

# Generate application key
docker compose exec backend php artisan key:generate

# Run database migrations and seeders
docker compose exec backend php artisan migrate --seed
```

---

## 🌐 Access Points (Configured to run concurrently with Code Plagiarism project)

| Service | Crafty Corner URL / Port | Plagiarism Project URL / Port | Status |
|---|---|---|---|
| **React Frontend** | [http://localhost:3001](http://localhost:3001) | [http://localhost:3000](http://localhost:3000) | ✅ No Conflict |
| **Laravel API Backend** | [http://localhost:8082](http://localhost:8082) | [http://localhost:5000](http://localhost:5000) | ✅ No Conflict |
| **phpMyAdmin UI** | [http://localhost:8081](http://localhost:8081) | [http://localhost:8080](http://localhost:8080) | ✅ No Conflict |
| **MySQL Database** | `localhost:3307` | `localhost:3306` | ✅ No Conflict |

---

## 🛑 Stopping the Containers

```powershell
docker compose down
```