# FoodShare AI

This working copy is based on [food-redistribution-ai by rounak-98](https://github.com/rounak-98/food-redistribution-ai) at commit `1bfe91c`. This deployment snapshot omits upstream history and historical credentials. See [MAINTAINER.md](MAINTAINER.md) for local maintenance details.

## Web deployment

Use the root Dockerfile and set a unique random SECRET_KEY in the host environment. The root Render blueprint generates this automatically. The container serves the React site and FastAPI on one port. Check /health after deployment.

The Render blueprint sets PUBLIC_DEMO=1. Open /login to explore the five roles without passwords. Each browser receives an isolated temporary SQLite copy. Use fictional information only. Sessions can reset after two hours of inactivity, on capacity eviction or when the process restarts. This mode ignores DATABASE_URL and uses a single server process. For a non-demo setup, unset PUBLIC_DEMO, configure DATABASE_URL and leave demo passwords blank. Keep .env files private.

## Development

Install backend/requirements.txt in a Python 3.12 virtual environment. Copy backend/.env.example to backend/.env and set SECRET_KEY. From backend run `python -m uvicorn app.main:app`. From frontend run `npm ci` and `npm run dev -- --host 127.0.0.1` with Node 24.
