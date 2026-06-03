from flask import Flask, request, jsonify
from flask_cors import CORS
import model

app = Flask(__name__)

CORS(
    app,
    resources={r"/*": {"origins": "http://localhost:3000"}},
    supports_credentials=True,
)


# Example classes (update as per your model)
classes = ["airplane", "automobile", "bird", "cat", "deer", "dog", "frog", "horse", "ship", "truck"]


@app.route("/image-classification/predict", methods=["POST"])
def image_classification_predict():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]

        prediction = model.predict(file)
        print("prediction", prediction)
        return jsonify(
            {
                "class_id": prediction,
                "label": (
                    classes[prediction] if prediction < len(classes) else "unknown"
                ),
            }
        )

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
