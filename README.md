# Listify

Listify is a full-stack listing application built with Laravel, React, Inertia.js, TypeScript, Tailwind CSS, PostgreSQL, and Docker.

## Tech Stack

- Laravel 13 / PHP 8.3
- React 19 / TypeScript
- Inertia.js
- Tailwind CSS
- PostgreSQL
- Docker / Docker Compose
- Vite

## Requirements

- Git
- Docker Desktop

PHP, Composer, Node.js, npm, and PostgreSQL do not need to be installed locally.

## Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
cd listify

Create the environment file:

cp .env.example .env

Start the application with Docker:

docker compose up --build

Run the database migrations for local:

docker compose exec app php artisan migrate

Run the database migrations for production(deploy):
php artisan migrate --force

to have fake data for just to see 

docker compose exec app php artisan db:seed
Create the storage link for uploaded images:

docker compose exec app php artisan storage:link

The application is now available at:

http://localhost:10000

Optional: Sample Data

To create sample users and products:

docker compose exec app php artisan db:seed

Stopping the Application
docker compose down

Project Structure
app/                Laravel application
database/           Migrations, factories and seeders
resources/js/       React frontend
resources/css/      Tailwind CSS
routes/             Application routes
public/             Public assets
Dockerfile          Application Docker image
compose.yaml        Docker services
Environment

The .env file is not committed to the repository.

For Docker, the database configuration should use:

DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=listify_db
DB_USERNAME=listify
DB_PASSWORD=listify_password

See .env.example for the required environment configuration.
