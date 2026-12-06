# Abhishek Portfolio — Python / Flask

A separate Flask version of the portfolio. It does not change the original GitHub Pages portfolio.

## Run locally (Windows)
1. Open this folder in VS Code.
2. Run `python -m venv .venv`
3. Activate: `.venv\\Scripts\\activate`
4. Install: `pip install -r requirements.txt`
5. Run: `python app.py`
6. Open `http://127.0.0.1:5000`.

## Files
- `portfolio_data.py`: profile, projects, links and photography data (including embedded images).
- `app.py`: Flask backend.
- `templates/index.html`: page structure.
- `static/css/style.css` and `static/js/app.js`: frontend styling and interactions.
- `render.yaml`: Render deployment configuration.

## Deploy
In Render, choose **New + → Blueprint**, connect this repository, and let Render read `render.yaml`. The start command is `gunicorn app:app`.

The original `abhishek-portfolio` repository is separate and remains unchanged.
