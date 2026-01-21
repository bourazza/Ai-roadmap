# SkillMap AI (MVP)

Minimal full-stack scaffold for SkillMap AI - React frontend, Express backend, SQLite DB.

## What this contains

- `backend/` - Express server, SQLite integration, auth and roadmap endpoints.
- `frontend/` - Vite + React minimal app to register/login and request a rule-based roadmap.

This is an intentionally small MVP scaffold focused on correctness and simplicity.

## Run locally (Linux / macOS / WSL)

1. Backend

```bash
cd backend
npm install
# start in dev with auto-restart (requires nodemon)
npm run dev
# or start production-style
npm start
```

The backend runs on http://localhost:4000 and stores a SQLite file at `backend/data.sqlite`.

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the dev server (default) at http://localhost:5173.

## API endpoints (minimal)

- POST /api/auth/register  { email, password }
- POST /api/auth/login     { email, password }
- POST /api/roadmap/generate { email, skill }

The backend is intentionally simple: passwords hashed with bcrypt; no sessions or JWTs yet — just return a simple user object on auth success.

## Notes & next steps

- This MVP uses a rule-based roadmap generator (server side). Later we can replace it with AI-driven generator.
- Add input validation, better error handling, tokens/sessions, and tests next.

## Local LLaMA / llama.cpp integration (optional)

If you want the app to call a local LLaMA-style model, follow these steps. The backend will run a command configured via the `LLM_CMD` environment variable. That command must read a prompt on stdin and print model completion (text) to stdout. The repository includes an example wrapper at `backend/llm_wrapper_example.sh` you can adapt.

Important legal note: model weights (LLaMA or others) are not included here and must be obtained according to the model's license and source. The instructions below assume you will obtain the weights yourself and convert them to the `ggml` format used by `llama.cpp`.

1) Clone and build `llama.cpp` (or a compatible project)

```bash
# from project root
git clone https://github.com/ggerganov/llama.cpp.git
cd llama.cpp
make
# the main binary will be at ./main
```

2) Obtain model weights and convert to ggml format

- Follow the instructions from the model provider to download official weights.
- Use the conversion script provided by `llama.cpp` (or tools in the repo) to produce a `ggml`-compatible `.bin` file. Place the converted file somewhere accessible, e.g. `backend/models/ggml-model.bin`.

3) Edit the example wrapper and point to your binary and model

```bash
# edit file paths inside backend/llm_wrapper_example.sh
vi backend/llm_wrapper_example.sh
chmod +x backend/llm_wrapper_example.sh
```

4) Point the backend to use the wrapper via `LLM_CMD` and start the server

```bash
export LLM_CMD="$PWD/backend/llm_wrapper_example.sh"
cd backend
npm run dev
```

When `LLM_CMD` is set, the `/api/generate-roadmap` route will call that command with a strict prompt. The wrapper will run your local LLaMA binary and print text to stdout; the backend tries to extract the first JSON object/array from the model output and validate it. If the model fails or `LLM_CMD` is not set, a conservative fallback generator will be used.

If you prefer to run a local inference server (e.g. text-generation-webui, llama.cpp-api, or a custom server), write a tiny adapter script that reads stdin and POSTs to your server, then prints the response; set `LLM_CMD` to that adapter script.

Need help building or wiring a specific local LLaMA runner? Tell me which project you want to use (e.g. `llama.cpp`, `text-generation-webui`) and what OS/GPU you have; I can provide exact build & wrapper steps.

Enjoy! If you want, I can now:
- Run the servers here and verify they start.
- Add basic tests for the backend endpoints.
- Wire a simple spawn script to start both with one command.
