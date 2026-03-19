# 🚀 Hackathon Starter Kit
**Flask + MySQL + Session Auth**

Clone this. Fill in your `.env`. Run it. Start building your actual idea.

---

## What's Included

| Layer | Tech |
|-------|------|
| Frontend | HTML / CSS / Vanilla JS |
| Backend | Python + Flask |
| Database | MySQL |
| Auth | Flask sessions (hashed passwords) |

---

## Setup (Do This Once Per Hackathon)

### 1. Clone or unzip the project

```bash
cd hackathon-starter/backend
```

### 2. Create a virtual environment

```bash
python -m venv venv
source venv/bin/activate        # Mac/Linux
venv\Scripts\activate           # Windows
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Set up your database

Open MySQL and run:

```bash
mysql -u root -p < schema.sql
```

Or paste the contents of `schema.sql` directly into MySQL Workbench.

### 5. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your MySQL credentials:

```
SECRET_KEY=any-random-string-you-make-up
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password_here
MYSQL_DB=hackathon_db
```

### 6. Run the app

```bash
python app.py
```

Visit → http://localhost:5000

---

## Project Structure

```
backend/
├── app.py               # All routes live here
├── schema.sql           # Your database tables
├── requirements.txt     # Python dependencies
├── .env.example         # Copy this to .env
├── templates/
│   ├── base.html        # Shared layout (navbar, etc.)
│   ├── login.html
│   ├── register.html
│   └── dashboard.html   # Protected page (requires login)
└── static/
    ├── css/style.css    # All styles
    └── js/main.js       # Frontend JS helpers
```

---

## How to Build Your Feature On Top of This

### Add a new page

1. Create `templates/mypage.html`, extend `base.html`
2. Add a route in `app.py`:

```python
@app.route("/mypage")
@login_required
def mypage():
    return render_template("mypage.html")
```

### Add a new database table

Add it to `schema.sql` and re-run it, or run directly in MySQL:

```sql
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Add a new API endpoint

```python
@app.route("/api/items", methods=["GET"])
@login_required
def get_items():
    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM items WHERE user_id = %s", (session["user_id"],))
    items = cur.fetchall()
    cur.close()
    return jsonify(items)
```

---

## Tips for Hackathons

- **Don't over-engineer.** This skeleton exists so you don't have to.
- **Build the feature first.** Polish the UI at the end.
- **One `.env` per machine.** Never commit it to GitHub (it's in `.gitignore`).
- **Use `@login_required`** on any route that needs a logged-in user.
- **Keep all your DB logic in `app.py`** until it gets too big, then split it out.

---

## .gitignore

Make sure your repo has this — never commit secrets:

```
venv/
.env
__pycache__/
*.pyc
```
