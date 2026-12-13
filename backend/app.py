
import os

import numpy as np
from PIL import Image
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model

# --------------------------------------------------
# 1. Initialize Flask
# --------------------------------------------------

app = Flask(__name__)
CORS(app)

# --------------------------------------------------
# 2. Load the trained CNN model
# --------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "best_model.keras")

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(
        f"Model file not found: {MODEL_PATH}"
    )

model = load_model(MODEL_PATH)

print("Model loaded successfully!")
print("Model input shape:", model.input_shape)
print("Model output shape:", model.output_shape)

# IMPORTANT: This order must match the labels
# used when training your model.
class_names = [
    "MildDemented",
    "ModerateDemented",
    "NonDemented",
    "VeryMildDemented"
]

# --------------------------------------------------
# 3. Home route
# --------------------------------------------------

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "NeuroVision backend is running"
    })

# --------------------------------------------------
# 4. MRI prediction route
# --------------------------------------------------

@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Check whether an image was uploaded
        if "file" not in request.files:
            return jsonify({
                "error": "No MRI image uploaded"
            }), 400

        file = request.files["file"]

        if file.filename == "":
            return jsonify({
                "error": "No file selected"
            }), 400

        # Read and preprocess the uploaded image
        image = Image.open(file.stream).convert("RGB")
        image = image.resize((150, 150))

        # Match the normalization used during training
        image_array = np.asarray(
            image, dtype=np.float32
        ) / 255.0

        image_array = np.expand_dims(
            image_array, axis=0
        )

        # --------------------------------------------------
        # 5. Get raw model predictions
        # --------------------------------------------------

        predictions = model.predict(
            image_array, verbose=0
        )[0]

        predicted_index = int(np.argmax(predictions))
        predicted_class = class_names[predicted_index]
        confidence = float(predictions[predicted_index]) * 100

        # --------------------------------------------------
        # 6. Debug output in the backend terminal
        # --------------------------------------------------

        print("\n" + "=" * 40)
        print("NEUROVISION PREDICTION DEBUG")
        print("Uploaded file:", file.filename)
        print("Input shape:", image_array.shape)
        print("Input minimum:", float(image_array.min()))
        print("Input maximum:", float(image_array.max()))
        print("\nRaw model probabilities:")

        for name, probability in zip(
            class_names, predictions
        ):
            print(f"{name}: {float(probability) * 100:.2f}%")

        print("\nPredicted index:", predicted_index)
        print("Predicted class:", predicted_class)
        print(f"Confidence: {confidence:.2f}%")
        print("=" * 40 + "\n")

        # --------------------------------------------------
        # 7. Return result to the React frontend
        # --------------------------------------------------

        return jsonify({
            "predicted_class": predicted_class,
            "confidence": round(confidence, 2),
            "probabilities": {
                name: round(float(probability) * 100, 2)
                for name, probability in zip(
                    class_names, predictions
                )
            }
        })

    except Exception as e:
        print("Prediction error:", repr(e))

        return jsonify({
            "error": "Could not process the MRI image"
        }), 500

# --------------------------------------------------
# 8. Start the server
# --------------------------------------------------

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
