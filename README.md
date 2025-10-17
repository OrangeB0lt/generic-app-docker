# 🧱 FastAPI + React + Postgres Starter Stack

A minimal, production-ready template for full-stack web apps built with:

- **FastAPI** backend (Python 3.12, Uvicorn)
- **React (Vite)** frontend (Node 20)
- **PostgreSQL 16** database
- **Docker Compose** for local orchestration

Clean separation, zero bloat, and portable to any environment.

---

## 🗂 Project Structure

```
.
├─ docker-compose.yml          # defines db, backend, frontend services
├─ .env                        # main environment configuration
├─ .env.example
│
├─ backend/
│  ├─ Dockerfile
│  ├─ requirements.txt
│  └─ app/
│     ├─ main.py               # FastAPI entrypoint
│     └─ db.py                 # SQLAlchemy engine + DB ping
│
└─ frontend/
   ├─ Dockerfile
   ├─ package.json
   ├─ index.html
   └─ src/
      ├─ main.jsx
      └─ App.jsx
```

---

## ⚙️ Configuration

Copy the example environment file and edit values as needed:

```bash
cp .env.example .env
```

Key settings:

| Variable | Purpose |
|-----------|----------|
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_PORT` | PostgreSQL credentials |
| `DATABASE_URL` | Optional explicit SQLAlchemy URL |
| `BACKEND_PORT`, `FRONTEND_PORT` | Exposed ports |
| `VITE_API_URL` | Base API URL for frontend requests |
| `CORS_ORIGINS` | Allowed origins for the FastAPI backend |

---

## 🚀 Getting Started

### 1. Build and launch all services

```bash
docker compose up -d --build
```

This will:
- Pull the **PostgreSQL 16** image
- Build the **FastAPI** backend container
- Build the **React/Vite** frontend container
- Network them together internally

> Default ports:
> - API → [http://localhost:8000](http://localhost:8000)
> - Frontend → [http://localhost:3000](http://localhost:3000)

---

### 2. Check health endpoints

Once the stack is up:

- Backend health → `http://localhost:8000/health`
- Database health → `http://localhost:8000/db/health`

You’ll get JSON responses like:
```json
{ "status": "ok" }
{ "db": "ok" }
```

---

### 3. Open the frontend

Visit [http://localhost:3000](http://localhost:3000)  
The React app provides buttons that ping both backend endpoints.

---

## 🧩 Developing Your App

### Backend
- Add new routes in `backend/app/main.py`
- Add models and CRUD logic in new modules under `backend/app/`
- Use the existing SQLAlchemy engine in `db.py`
- For hot reload in development, add `--reload` to the `CMD` in `Dockerfile`

Example new route:
```python
@app.get("/hello")
def hello():
    return {"message": "Hello, world!"}
```

### Frontend
- Create new pages or components in `frontend/src/`
- Access your API via:
  ```js
  const res = await fetch(`${import.meta.env.VITE_API_URL}/hello`);
  ```
- Vite automatically injects env variables prefixed with `VITE_`

---

## 🧰 Common Commands

| Action | Command |
|--------|----------|
| Start all services | `docker compose up -d` |
| Stop everything | `docker compose down` |
| View logs | `docker compose logs -f` |
| Rebuild without cache | `docker compose build --no-cache` |
| Open Postgres shell | `docker exec -it <db-container> psql -U appuser appdb` |

---

## 🏗 Building for Production

For local dev, this setup runs both servers live.  
To prepare for production:

1. Build frontend to static files (`npm run build`) and serve it from the backend or a CDN.  
2. Add a reverse proxy (e.g. **Traefik** or **NGINX**) to handle HTTPS.  
3. Swap `DATABASE_URL` to an external managed Postgres (RDS, Azure PG, etc.).  
4. Create an override file like `docker-compose.prod.yml` with separate build targets.

---

## 🧾 License

MIT — free to use, fork, and modify.

---

**TL;DR:**  
`docker compose up -d` → code in `backend/app` & `frontend/src` → build something awesome.
