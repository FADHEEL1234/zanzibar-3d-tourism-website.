# Zanzibar Backend

Django REST API for the Zanzibar tourism website.

## Local development

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_destinations
python manage.py runserver
```

## Deploy on Render

1. Push this backend directory to GitHub or GitLab.
2. In Render, choose **New > Blueprint** and select the repository.
3. Render reads `render.yaml`, creates the PostgreSQL database and web service, runs migrations, and seeds destinations.
4. Replace `https://your-vercel-app.vercel.app` in `render.yaml` with the deployed frontend origin.
5. After deployment, open `https://YOUR-SERVICE.onrender.com/api/v1/health/`.

## Environment variables

- `SECRET_KEY`: Django signing key (required in production)
- `DEBUG`: `False` in production
- `DATABASE_URL`: PostgreSQL connection URL supplied by Render
- `ALLOWED_HOSTS`: comma-separated hosts, for example `your-api.onrender.com`
- `CORS_ALLOWED_ORIGINS`: comma-separated frontend origins

## Frontend configuration

Set this environment variable on Vercel:

```text
VITE_API_URL=https://YOUR-SERVICE.onrender.com/api/v1
```
