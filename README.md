# AI Smart Home Control Simulator

A scaffolded MERN + Agent AI + DevOps project to simulate home automation. Includes:
- Backend (Express, Socket.IO, Mongoose)
- Frontend (React Vite skeleton)
- Agent worker (BullMQ + Redis) with a mock LLM adapter
- Docker + docker-compose (MongoDB + Redis)
- GitHub Actions CI example

## Quick run (Docker)
1. Copy `.env.example` to `.env` and edit if needed.
2. `docker-compose up --build`
3. Backend: http://localhost:4000
4. Frontend (Vite dev server stub): http://localhost:5173

## Notes
This scaffold is ready for you to extend: replace the mock LLM with Hugging Face or OpenAI keys in `.env`.
