from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from pathlib import Path
from datetime import datetime
import json
import re
import os
app = Flask(__name__)
CORS(app)

# Project folder (backend se ek folder upar)
ROOT = Path(__file__).resolve().parent.parent

# Vercel par sirf /tmp mein likha ja sakta hai
if os.environ.get("VERCEL"):
    CONTACT_FILE = Path("/tmp/contacts.json")
else:
    CONTACT_FILE = ROOT / "contacts.json"

ALLOWED_EXT = {".html", ".css", ".js", ".png", ".jpg", ".jpeg", ".svg", ".ico", ".webp"}


def load_contacts():
    if CONTACT_FILE.exists():
        try:
            with open(CONTACT_FILE, "r", encoding="utf-8") as file:
                data = json.load(file)
                if isinstance(data, list):
                    return data
        except (json.JSONDecodeError, OSError):
            pass
    return []


def save_contacts(contacts):
    with open(CONTACT_FILE, "w", encoding="utf-8") as file:
        json.dump(contacts, file, indent=4, ensure_ascii=False)


# HOME PAGE
@app.route("/")
def home():
    return send_from_directory(ROOT, "index.html")


# API STATUS
@app.route("/api/status")
def status():
    return jsonify({
        "message": "Python backend is working!",
        "project": "CyberShield",
        "status": "Online"
    })


# CONTACT FORM
@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    subject = str(data.get("subject", "")).strip()
    message = str(data.get("message", "")).strip()

    if not name or not email or not subject or not message:
        return jsonify({"success": False, "message": "Please fill all fields."}), 400

    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return jsonify({"success": False, "message": "Please enter a valid email."}), 400

    contacts = load_contacts()
    contacts.append({
        "name": name,
        "email": email,
        "subject": subject,
        "message": message,
        "date": datetime.now().isoformat()
    })

    try:
        save_contacts(contacts)
    except OSError:
        return jsonify({"success": False, "message": "Could not save message."}), 500

    return jsonify({"success": True, "message": "Message sent successfully!"})


# BAQI PAGES AUR FILES (about.html, style.css, script.js waghera)
@app.route("/<path:filename>")
def static_files(filename):
    if Path(filename).suffix.lower() not in ALLOWED_EXT:
        return "Not Found", 404
    return send_from_directory(ROOT, filename)


if __name__ == "__main__":
    app.run(debug=True)