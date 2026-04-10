from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import re

app = Flask(__name__)
# Allow requests from the React frontend port
CORS(app, resources={r"/*": {"origins": "*"}})

# Load models safely
def load_models():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    model_dir = os.path.join(base_dir, "models")
    return {
        "vectorizer": joblib.load(os.path.join(model_dir, "tfidf_vectorizer.pkl")),
        "knn": joblib.load(os.path.join(model_dir, "knn_classifier.pkl")),
        "rf": joblib.load(os.path.join(model_dir, "rf_regressor.pkl")),
        "le_cat": joblib.load(os.path.join(model_dir, "le_category.pkl")),
        "le_env": joblib.load(os.path.join(model_dir, "le_environment.pkl"))
    }

try:
    models = load_models()
    print("Models loaded successfully.")
except Exception as e:
    print("Warning: Models not found. Run dataset_generator.py and train_models.py first.")
    models = None

@app.route('/', methods=['GET'])
def home():
    return """
    <h1>Waste-To-Value AI Backend is running!</h1>
    <p>Please use the React frontend at <a href="http://localhost:5173">http://localhost:5173</a> to interact with the application.</p>
    <p>Backend Status: <b>Healthy</b></p>
    """

@app.route('/predict', methods=['POST'])
def predict():
    if not models:
        return jsonify({"error": "Models are not initialized"}), 500

    data = request.json
    user_text = data.get('text', '')
    environment = data.get('environment', 'urban')

    # Try to extract quantity from text if not explicitly provided
    quantity = data.get('quantity', 1)
    if quantity == 1:
        qty_match = re.search(r'\d+', user_text)
        if qty_match:
            quantity = int(qty_match.group(0))

    try:
        # 1. Classify Category using TF-IDF + KNN
        X_vec = models["vectorizer"].transform([user_text])
        predicted_category = models["knn"].predict(X_vec)[0]

        # 2. Predict Price using Random Forest
        # Encode inputs
        try:
            cat_encoded = models["le_cat"].transform([predicted_category])[0]
        except ValueError:
             cat_encoded = 0 # fallback
        
        try:
            env_encoded = models["le_env"].transform([environment])[0]
        except ValueError:
            env_encoded = 1 # 'urban' fallback
        
        # RF expects: Category_Encoded, Quantity, Env_Encoded
        X_rf = [[cat_encoded, quantity, env_encoded]]
        predicted_price = models["rf"].predict(X_rf)[0]

        return jsonify({
            "type": "success",
            "predicted_category": predicted_category,
            "predicted_base_price": round(predicted_price),
            "quantity_detected": quantity,
            "environment": environment
        })

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "models_loaded": models is not None})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
