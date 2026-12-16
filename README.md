# Java React Walking Skeleton

A full-stack walking skeleton demonstrating a React frontend, Spring Boot REST API, and PostgreSQL database running together via Docker Compose.

## Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React 19, TypeScript, Vite, Axios |
| Backend  | Spring Boot 4, Spring Data REST   |
| Database | PostgreSQL 16                     |
| Runtime  | Docker, nginx (frontend serving)  |

## Project Structure

```
java-react-walking-skeleton/
├── docker-compose.yml      # Runs all three services together
├── frontend/               # React + Vite app (served by nginx in Docker)
│   ├── Dockerfile
│   ├── .env.example        # Copy to .env before running locally
│   └── src/
│       ├── App.tsx
│       ├── components/
│       │   ├── ItemList.tsx
│       │   └── ItemForm.tsx
│       └── types/
│           └── Item.ts
└── backend/                # Spring Boot REST API
    ├── Dockerfile
    └── src/main/java/com/example/myservice/
        ├── models/         # Item entity
        ├── repositories/   # Spring Data JPA repository
        ├── controllers/    # ItemController (delete by name)
        └── config/         # Security config
```

## Running with Docker Compose

### Prerequisites

- Docker installed and running

### First-time setup

Copy the frontend environment file:

```bash
cp frontend/.env.example frontend/.env
```

The default `.env` points the frontend at the backend on port 8081, which is correct for Docker:

```
VITE_API_BASE_URL=http://localhost:8081
```

### Start the stack

From the project root:

```bash
docker compose up --build
```

This builds both the frontend and backend images and starts all three services (React app, Spring Boot API, PostgreSQL).

| Service  | URL                        |
|----------|----------------------------|
| React UI | http://localhost:8080      |
| REST API | http://localhost:8081/api  |

### Subsequent starts (no code changes)

```bash
docker compose up
```

### Stop the stack

```bash
docker compose down
```

To also remove the database volume:

```bash
docker compose down -v
```

## API Endpoints

The backend exposes a Spring Data REST API under `/api`. The main resource is `Item`.

| Method | Endpoint                          | Description          |
|--------|-----------------------------------|----------------------|
| GET    | `/api/items`                      | List all items       |
| POST   | `/api/items`                      | Create an item       |
| DELETE | `/api/items/search/deleteByName`  | Delete item by name  |

### Example request

```bash
curl http://localhost:8081/api/items
```

## Running Locally (without Docker)

### Backend

You need a local PostgreSQL instance and the following environment variables set:

```
POSTGRES_USER_LOCAL=<your db user>
POSTGRES_PWD_LOCAL=<your db password>
```

Then from the `backend/` directory:

```bash
./mvnw spring-boot:run
```

The API will start on port `8081`.

### Frontend

From the `frontend/` directory:

```bash
cp .env.example .env
npm install
npm run dev
```

The dev server will start on `http://localhost:5173`.
