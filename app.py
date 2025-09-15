import pickle
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model
with open("career_model.pkl", "rb") as f:
    model = pickle.load(f)

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()
    answers = data.get("answers", [])

    # Count answer types (R, I, A, S, E, C)
    types = ["Realistic", "Investigative", "Artistic", "Social", "Enterprising", "Conventional"]
    scores = [answers.count(t) for t in types]

    # Predict career using AI model
    prediction = model.predict([scores])[0]

    return jsonify({"recommended_career": prediction})

if __name__ == "__main__":
    app.run(debug=True)
