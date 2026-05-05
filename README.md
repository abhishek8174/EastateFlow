# Modern Real Estate Flask App

A responsive real estate web application built with Flask, Bootstrap 5, JavaScript, and SQLite via SQLAlchemy.

## Features

- Homepage with hero search and featured property cards
- Listings page with filters for city, property type, and price range
- Paginated property grid
- Property detail page with image gallery, amenities, and contact form
- Add Property admin-style form with image upload
- SQLite database with automatic sample data seeding

## Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Run

```bash
python app.py
```

Open the app at:

```text
http://127.0.0.1:5000
```

## Render Deployment

1. Push this project to a GitHub repository.
2. In Render, create a new Web Service and connect the repository.
3. Use these settings:
   - Environment: Python
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
4. Add an environment variable:
   - `SECRET_KEY`: a long random secret value
5. Deploy the service.

The app uses SQLite by default at `realestate.db`. If `DATABASE_URL` is set, the app will use that database URL instead.

## Project Structure

```text
app.py
models.py
requirements.txt
Procfile
runtime.txt
templates/
  base.html
  index.html
  listings.html
  detail.html
  add.html
static/
  css/style.css
  js/main.js
  uploads/
```
