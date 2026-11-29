# Run AI MON locally

This guide takes a new contributor from a fresh clone to a working local frontend and backend.

## What runs locally

- Frontend: React + Vite at `http://localhost:3000`
- Backend: FastAPI at `http://localhost:8000`
- API documentation: `http://localhost:8000/docs`
- Database: a local SQLite file; PostgreSQL is not required
- AI insights: optional; the application uses mock responses when no OpenAI API key is configured

Keep two terminal windows open while developing: one for the backend and one for the frontend.

## 1. Install the prerequisites

Install these tools before cloning the repository:

- [Git](https://git-scm.com/downloads)
- [Python](https://www.python.org/downloads/) 3.10 or 3.11 (3.11 recommended)
- [Node.js](https://nodejs.org/) 18 or newer (an LTS release is recommended)
- npm, which is included with Node.js

Confirm that they are available:

```bash
git --version
python --version
node --version
npm --version
```

On Windows, `py --version` can be used if the `python` command is unavailable.

## 2. Clone the repository

```bash
git clone https://github.com/theadiisingh/ai-mon.git
cd ai-mon
```

## 3. Set up the backend

### Windows PowerShell

From the repository root:

```powershell
cd backend
py -3.11 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

If Python 3.11 is installed but the `py` launcher is unavailable, create the environment with `python -m venv .venv` instead.

### macOS or Linux

From the repository root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
cp .env.example .env
```

### Configure the backend

Open `backend/.env` and set these local-development values. Replace the existing `ENVIRONMENT` and `DEBUG` values instead of adding duplicates.

```dotenv
SECRET_KEY=local-development-secret-key-change-before-production
ENVIRONMENT=development
DEBUG=true
DATABASE_URL=sqlite+aiosqlite:///./aimon-local.db
```

The local key above is only for development. Never reuse it in a deployed environment. `backend/.env` is ignored by Git.

Optional integrations can also be added to this file:

```dotenv
# OPENAI_API_KEY=sk-your-key
# SMTP_USER=your-email@example.com
# SMTP_PASSWORD=your-app-password
```

OpenAI and SMTP credentials are not required to run or test the core application.

### Start the backend

With the virtual environment active and the terminal still inside `backend`:

```bash
python -m uvicorn app.main:app --reload --env-file .env
```

Wait for Uvicorn to report that it is running at `http://127.0.0.1:8000`.

Verify the backend in a browser:

- Health check: `http://localhost:8000/health`
- Interactive API documentation: `http://localhost:8000/docs`

The health response should report `"status": "healthy"`.

> Use `--env-file .env` exactly as shown. The backend settings do not load the file automatically without this Uvicorn option.

## 4. Set up and start the frontend

Open a second terminal. From the repository root, run:

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000` in a browser.

No frontend `.env` file is needed for normal local development. Vite proxies `/api` and `/health` requests to the backend at `http://localhost:8000`.

## 5. Test the application

1. Open `http://localhost:3000/register`.
2. Create a user with a password of at least eight characters.
3. Sign in and open the dashboard.
4. Select **Add endpoint**.
5. Add a public URL you are authorized to monitor, such as `https://httpbin.org/status/200`.
6. Confirm that the endpoint appears on the dashboard and receives health-check data.
7. Open its details page to inspect uptime, response time, and monitoring logs.

The external endpoint must be reachable from your computer. The first monitoring result may take a few seconds to appear.

## 6. Run the project checks

### Backend tests

In a terminal with the backend virtual environment active:

```bash
cd backend
python -m pytest
```

### Frontend production build

In another terminal:

```bash
cd frontend
npm run build
```

## 7. Stop the application

Press `Ctrl+C` in both terminals. When finished with backend development, deactivate the Python environment:

```bash
deactivate
```

## Troubleshooting

### PowerShell blocks virtual-environment activation

Run this once in the current PowerShell window, then activate the environment again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

This changes the policy only for that terminal session.

### `python` or `py` is not recognized

Reinstall Python and enable **Add Python to PATH** in the installer. On macOS/Linux, use `python3` when creating the environment.

### Port 8000 is already in use

Stop the process already using port 8000. The current frontend proxy expects the backend on port 8000, so changing only the Uvicorn port will break local API requests.

### Port 3000 is already in use

Stop the process using port 3000 before running `npm run dev`. Using the expected port also ensures the backend CORS configuration matches the frontend origin.

### The frontend loads but API requests fail

Check that:

- the backend terminal is still running;
- `http://localhost:8000/health` reports healthy;
- the backend was launched from the `backend` directory;
- the backend command includes `--env-file .env`; and
- the frontend is running at `http://localhost:3000`.

### Dependency installation fails

Confirm that the Python virtual environment is active before installing backend packages. For frontend issues, remove only the local `frontend/node_modules` directory and rerun `npm ci`.

### Start with an empty local database

Stop the backend and delete `backend/aimon-local.db`, then start the backend again. This permanently removes only your local development users, endpoints, and monitoring history; the database schema is recreated automatically.

