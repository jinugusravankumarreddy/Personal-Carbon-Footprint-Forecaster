from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
import joblib
import pandas as pd

# ---------------- APP ----------------
app = Flask(__name__)
CORS(app)

# ---------------- DATABASE ----------------
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///users.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)

# ---------------- LOAD ML MODEL ----------------
model = joblib.load("carbon_model.pkl")


# ---------------- USER MODEL ----------------
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)


# ---------------- HOME ----------------
@app.route("/")
def home():
    return jsonify({
        "message": "Carbon Footprint ML Backend Running!"
    })


# ---------------- PREDICT API ----------------
@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    travel = data["travel"]
    electricity = data["electricity"]
    waste = data["waste"]
    food = data["food"]

    # Convert food into numeric value
    if food == "Vegetarian":
        food = 0
    elif food == "Mixed":
        food = 1
    else:
        food = 2

    df = pd.DataFrame([{
        "travel": travel,
        "electricity": electricity,
        "food": food,
        "waste": waste
    }])

    prediction = model.predict(df)[0]

    return jsonify({
        "prediction": round(float(prediction), 2)
    })


# ---------------- REGISTER API ----------------
@app.route("/register", methods=["POST"])
def register():

    data = request.json

    name = data["name"]
    email = data["email"]
    password = data["password"]

    # Check if user already exists
    user = User.query.filter_by(email=email).first()

    if user:
        return jsonify({
            "message": "Email already exists"
        }), 400

    # Encrypt password
    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

    # Save user
    new_user = User(
        name=name,
        email=email,
        password=hashed_password
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        "message": "Registration Successful"
    })


# ---------------- LOGIN API ----------------
@app.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data["email"]
    password = data["password"]

    user = User.query.filter_by(email=email).first()

    if user and bcrypt.check_password_hash(user.password, password):
        return jsonify({
            "message": "Login Successful",
            "name": user.name
        })

    return jsonify({
        "message": "Invalid Email or Password"
    }), 401


# ---------------- MAIN ----------------
if __name__ == "__main__":

    with app.app_context():
        db.create_all()

    app.run(debug=True)