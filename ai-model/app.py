from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

# ✅ Load your trained model
model = joblib.load("model.pkl")

# ✅ Encoding mappings (VERY IMPORTANT)
time_map = {
    "morning": 0,
    "afternoon": 1,
    "evening": 2,
    "night": 3
}

website_map = {
    "study": 0,
    "social": 1,
    "youtube": 2,
    "gaming": 3
}

@app.route("/")
def home():
    return "Backend is running ✅"

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        print("Incoming data:", data)

        # ✅ Convert inputs
        focus = float(data["focus_minutes"])
        distractions = float(data["distractions"])
        time = time_map.get(data["time"].lower(), 0)
        website = website_map.get(data["website"].lower(), 0)

        features = [[focus, distractions, time, website]]

        prediction = model.predict(features)

        if prediction[0] == 1:
            result = "High Distraction Risk ⚠️"
            recommendation = "Take a short break and refocus"
        else:
            result = "Low Distraction Risk 🔥"
            recommendation = "Great job! Keep going"

        return jsonify({
            "prediction": result,
            "recommendation": recommendation
        })

    except Exception as e:
        print("Error:", str(e))
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    app.run(debug=True)