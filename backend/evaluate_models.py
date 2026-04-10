import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix, roc_auc_score
import joblib

def main():
    print("Loading test data and models...")
    df = pd.read_csv("waste_dataset.csv")
    vectorizer = joblib.load("models/tfidf_vectorizer.pkl")
    knn = joblib.load("models/knn_classifier.pkl")
    
    # We split identically to the train script to evaluate on the test slice
    X_text = vectorizer.transform(df['User_Text'])
    y_cat = df['Category']
    
    _, X_test, _, y_test = train_test_split(X_text, y_cat, test_size=0.2, random_state=42)
    
    # Predictions
    print("\n--- MODEL EVALUATION ---")
    y_pred = knn.predict(X_test)
    
    # Get probability predictions for ROC AUC
    y_pred_proba = knn.predict_proba(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    print(f"\nOverall Accuracy: {acc * 100:.2f}%")
    
    print("\nDetailed Classification Report (Precision, Recall, F1-Score):")
    report = classification_report(y_test, y_pred)
    print(report)
    
    try:
        # Compute ROC AUC score (macro-averaged over all classes)
        roc_auc = roc_auc_score(y_test, y_pred_proba, multi_class="ovr", average="macro")
        print(f"\nROC AUC Score (Macro-Average): {roc_auc:.4f}")
    except Exception as e:
        print(f"ROC calculation error: {e}")

if __name__ == "__main__":
    main()
