# Zanzibar Backend

Django REST API for the Zanzibar tourism website.

## Local development

```bash
python3 -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_destinations
python manage.py runserver
```

To provision an administrator locally, run `python manage.py create_admin_user --email admin@gmail.com` after migrations and enter a password at the hidden prompts.

For Render Free services, which do not provide Shell access, temporarily add `ADMIN_EMAIL` and `ADMIN_PASSWORD` as service environment variables and deploy. The build provisions the matching staff account without printing the password. Remove both variables after the deploy completes; an existing account's password is not reset by later builds.

## Deploy on Render

1. Push the repository to GitHub.
2. In Render, choose **New > Blueprint** and select the repository.
3. Add a Neon PostgreSQL connection URL manually in the Render web-service environment variables:
   - `DATABASE_URL=<your Neon PostgreSQL connection URL>`
4. Set these environment variables:
   - `SECRET_KEY=<generated secure Django secret>`
   - `DEBUG=False`
   - `ALLOWED_HOSTS=<your-service>.onrender.com`
   - `CORS_ALLOWED_ORIGINS=https://<your-vercel-app>.vercel.app,http://localhost:5173`
5. The Render start command is `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT`.
6. The build command is `./build.sh`.
7. Open `https://<your-service>.onrender.com/api/v1/health/` and verify it returns JSON.

Do not commit Neon credentials or put them in `render.yaml`.

## Frontend configuration

Set this environment variable on Vercel:

```text
VITE_API_URL=https://<your-service>.onrender.com/api/v1
```
