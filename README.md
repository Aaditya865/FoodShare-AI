# FoodShare AI

[**Open the live website**](https://foodshare-ai-tsjr.onrender.com/) · [Try all five roles](https://foodshare-ai-tsjr.onrender.com/login) · [Explore the API](https://foodshare-ai-tsjr.onrender.com/docs)

FoodShare AI helps businesses and households share surplus food with nearby NGOs. Donors post what they have and when it can be collected. An NGO reserves the food, a volunteer handles the trip, and both handovers are recorded in the app.

[![FoodShare AI homepage with a crate of fresh food and links to join the network](snapshots/foodshare-ai.png)](https://foodshare-ai-tsjr.onrender.com/)

## Try a donation from start to finish

Open the [demo login](https://foodshare-ai-tsjr.onrender.com/login) and choose **Open** beside a role. No password is required. Use the same browser when switching roles so you can follow the same donation across dashboards.

1. **Business** — Open the inventory, check the surplus forecast and post a donation with a pickup window.
2. **NGO** — Find the offer under Available Donations and accept it.
3. **Volunteer** — Accept the delivery request and enter the pickup and delivery codes at each handover.
4. **NGO** — Mark the donation complete and check the history.

The **Individual** dashboard lets households offer food, find nearby NGOs and track contributions. The **Admin** dashboard shows users, donations and delivery assignments in the demo workspace.

> **Use fictional details only.** Each browser gets a separate temporary database. A session can reset after two hours of inactivity, when capacity is reached or when the service restarts. The free Render instance may take a minute to wake up.

## Features

- Manage inventory with barcode lookup, expiry alerts and donation history.
- Estimate surplus for the next seven days and review spoilage risk by food category, time remaining, temperature and packaging.
- Rank nearby NGO matches, coordinate volunteer pickups and track delivery status.
- Review impact summaries, volunteer rewards and downloadable certificates.
- Use the responsive web app with English, Hindi, Kannada and Tamil language options.

## How it works

| Component | Implementation |
| --- | --- |
| [Frontend](frontend/src) | React, Vite, Tailwind CSS, React Router, Leaflet and charts |
| [API](backend/app/api) | FastAPI, SQLAlchemy, JWT authentication and bcrypt |
| [Prediction code](backend/app/ml/surplus_predictor.py) | Python, scikit-learn, NumPy, pandas and joblib |
| [Hosting](render.yaml) | A [Docker image](Dockerfile) serves the React build and API on one port |

The repository includes two trained random forests. The [surplus regressor](backend/app/ml/surplus_model.joblib) estimates quantities in kilograms. The [risk classifier](backend/app/ml/risk_model.joblib) estimates low, medium or high spoilage risk. The included training routine uses synthetic data. Treat predictions as demonstration estimates. They cannot determine whether food is safe to eat.

## Run locally

Install Python 3.12 and Node.js 24. The commands below use PowerShell.

~~~powershell
git clone https://github.com/Aaditya865/FoodShare-AI.git
cd FoodShare-AI
cd backend
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
~~~

Create a private `backend/.env` using [the example](backend/.env.example). Generate a random signing key and save it as `SECRET_KEY`. Keep the file out of Git.

~~~powershell
.\venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(48))"
.\venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
~~~

In a second terminal, start from the repository root.

~~~powershell
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
~~~

Open [the frontend](http://127.0.0.1:5173/) and [the API documentation](http://127.0.0.1:8000/docs). The default local setup uses SQLite. Register an account or set all five `DEMO_*_PASSWORD` values before starting the backend to seed local test accounts.

## Deploy a shareable demo

Use the root `render.yaml` blueprint on Render. It generates a signing key and enables `PUBLIC_DEMO=1`. This mode uses one server process, ignores `DATABASE_URL` and gives each browser an isolated workspace. Check [service health](https://foodshare-ai-tsjr.onrender.com/health) after deployment.

For a persistent installation, disable public demo mode, leave demo passwords unset and configure `DATABASE_URL`. Review access controls and data handling before collecting real information.

## Maintainer

**Aditya Pawar** · [GitHub](https://github.com/Aaditya865) · [LinkedIn](https://www.linkedin.com/in/adityapawar8605/) · [Contact and credits](MAINTAINER.md)
