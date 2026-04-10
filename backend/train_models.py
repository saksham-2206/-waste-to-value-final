import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, mean_absolute_error
import joblib
import os

def main():
    print("Loading dataset...")
    df = pd.read_csv("waste_dataset.csv")

    # --- MODEL 1: KNN for Category Classification ---
    print("Training TF-IDF + KNN Classifier...")
    # Increased max_features and added bigrams to capture more specific context
    vectorizer = TfidfVectorizer(stop_words='english', max_features=3000, ngram_range=(1, 2))
    X_text = vectorizer.fit_transform(df['User_Text'])
    y_cat = df['Category']

    X_train_cat, X_test_cat, y_train_cat, y_test_cat = train_test_split(X_text, y_cat, test_size=0.2, random_state=42)

    # Decreased neighbors to 3 and added inverse distance weighting for tighter matching
    knn = KNeighborsClassifier(n_neighbors=3, weights='distance')
    knn.fit(X_train_cat, y_train_cat)

    cat_preds = knn.predict(X_test_cat)
    print(f"KNN Accuracy: {accuracy_score(y_test_cat, cat_preds) * 100:.2f}%")

    # --- MODEL 2: Random Forest for Price Prediction ---
    print("Training Random Forest Regressor...")
    # Encode categorical features
    le_cat = LabelEncoder()
    df['Category_Encoded'] = le_cat.fit_transform(df['Category'])
    
    le_env = LabelEncoder()
    df['Env_Encoded'] = le_env.fit_transform(df['Environment']) # 'rural' -> 0, 'urban' -> 1

    X_price = df[['Category_Encoded', 'Quantity', 'Env_Encoded']]
    y_price = df['Market_Price_INR']

    X_train_p, X_test_p, y_train_p, y_test_p = train_test_split(X_price, y_price, test_size=0.2, random_state=42)

    rf = RandomForestRegressor(n_estimators=100, random_state=42)
    rf.fit(X_train_p, y_train_p)

    price_preds = rf.predict(X_test_p)
    print(f"Random Forest MAE: ₹{mean_absolute_error(y_test_p, price_preds):.2f}")

    # --- SAVE MODELS ---
    print("Saving models to disk...")
    os.makedirs("models", exist_ok=True)
    joblib.dump(vectorizer, "models/tfidf_vectorizer.pkl")
    joblib.dump(knn, "models/knn_classifier.pkl")
    joblib.dump(rf, "models/rf_regressor.pkl")
    joblib.dump(le_cat, "models/le_category.pkl")
    joblib.dump(le_env, "models/le_environment.pkl")

    print("Success! Models are ready.")

if __name__ == "__main__":
    main()
