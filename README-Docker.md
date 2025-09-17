# Docker Setup for Article App

This application has been containerized using Docker with the following structure:

## Services

- **Frontend**: React + Vite + TypeScript (Port 3000)
- **Backend**: Laravel API (Port 8000)
- **Database**: MySQL 8.0 (Port 3306)

## Quick Start

1. **Build and start all services:**
   ```bash
   docker-compose up --build
   ```

2. **Run in background:**
   ```bash
   docker-compose up -d --build
   ```

3. **Stop all services:**
   ```bash
   docker-compose down
   ```

## Environment Setup

### Backend Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
APP_NAME="Article App"
APP_ENV=production
APP_KEY=base64:your-app-key-here
APP_DEBUG=false
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=article_app
DB_USERNAME=article_user
DB_PASSWORD=article_password

CACHE_DRIVER=file
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,127.0.0.1,127.0.0.1:3000,::1
```

### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory with:

```env
VITE_API_URL=http://localhost:8000
```

## Database Setup

After starting the containers, run the following commands to set up the database:

```bash
# Enter the backend container
docker-compose exec backend bash

# Run migrations
php artisan migrate

# Seed the database (optional)
php artisan db:seed
```

## Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Database**: localhost:3306

## Development Commands

### View logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs frontend
docker-compose logs backend
docker-compose logs mysql
```

### Execute commands in containers
```bash
# Backend container
docker-compose exec backend php artisan migrate
docker-compose exec backend php artisan tinker

# Frontend container
docker-compose exec frontend npm install
```

### Rebuild specific service
```bash
docker-compose up --build frontend
docker-compose up --build backend
```

## File Structure

```
ARTICLE APP/
├── docker-compose.yml          # Main orchestration file
├── frontend/
│   ├── Dockerfile             # Frontend container config
│   ├── nginx.conf             # Nginx configuration
│   └── .dockerignore          # Files to ignore in build
├── backend/
│   ├── Dockerfile             # Backend container config
│   └── .dockerignore          # Files to ignore in build
└── README-Docker.md           # This file
```

## Troubleshooting

### Common Issues

1. **Port conflicts**: Make sure ports 3000, 8000, and 3306 are not in use
2. **Permission issues**: On Linux/Mac, you might need to fix file permissions:
   ```bash
   sudo chown -R $USER:$USER .
   ```
3. **Database connection**: Ensure MySQL container is running before starting the backend
4. **Build failures**: Try cleaning Docker cache:
   ```bash
   docker system prune -a
   docker-compose build --no-cache
   ```

### Reset Everything
```bash
# Stop and remove all containers, networks, and volumes
docker-compose down -v

# Remove all images
docker rmi $(docker images -q)

# Start fresh
docker-compose up --build
```
