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

if [[ -n "${ADMIN_EMAIL:-}" || -n "${ADMIN_PASSWORD:-}" ]]; then
	if [[ -z "${ADMIN_EMAIL:-}" || -z "${ADMIN_PASSWORD:-}" ]]; then
		echo "Set both ADMIN_EMAIL and ADMIN_PASSWORD to provision the administrator." >&2
		exit 1
	fi
	python manage.py create_admin_user --email "$ADMIN_EMAIL" --noinput
fi
