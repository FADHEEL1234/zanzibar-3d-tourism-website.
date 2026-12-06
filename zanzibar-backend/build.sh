#!/usr/bin/env bash
set -o errexit

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

python -m pip install --upgrade pip
python -m pip install -r "$SCRIPT_DIR/requirements.txt"
python -m pip show gunicorn
python manage.py collectstatic --no-input
python manage.py migrate
python manage.py seed_destinations
