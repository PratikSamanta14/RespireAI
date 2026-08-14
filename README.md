# RespireAI

RespireAI is a respiratory audio/classification web app with a Python backend (FastAPI) and a TypeScript/React frontend (Vite + React). The repository contains pretrained models under `backend/model` and example endpoints for running predictions.

## Contents

- `backend/` - FastAPI backend, model files, and Python requirements.
- `frontend/` - Vite + React frontend application.

## Quickstart

Prerequisites:

- Python 3.9+ and a virtual environment (recommended)
- Node.js 18+ and Bun or npm/yarn
- Optional: `gh` (GitHub CLI) if you want to create the GitHub repo from the CLI

Backend (development):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app:app --reload --host 0.0.0.0 --port 8001
```

Frontend (development):

```bash
cd frontend
npm install
npm run dev
```

Build production frontend:

```bash
cd frontend
npm run build
```

Notes about model files

- Large model binaries are present in `backend/model/`. These can exceed GitHub's file size limit — consider using Git LFS or storing large model artifacts in external storage and adding them to `.gitignore`.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Open a PR.

## License

Specify a license here (e.g., MIT) if you want to make the project open source.
