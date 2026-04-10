
import csv
import random

categories = [
    {"category": "Plastic", "keywords": ["plastic", "bottle", "pet", "container", "bags", "polythene", "plastic wrappers", "film", "tupperware", "milk jug", "shampoo bottle", "pvc", "plastic wrapper"]},
    {"category": "Wood", "keywords": ["wood", "pallet", "timber", "crate", "shipping board", "plank", "furniture", "cricket bat", "bat", "table", "chair", "door", "plywood", "mdf", "desk", "log"]},
    {"category": "Textiles", "keywords": ["jeans", "denim", "pants", "cloth", "textile", "shirt", "fabric", "old clothes", "t-shirt", "towel", "rag", "cotton", "polyester", "dress", "socks"]},
    {"category": "Paper", "keywords": ["cardboard", "paper", "box", "newspaper", "packaging", "carton", "magazines", "book", "flyer", "envelope", "notebook", "receipt", "junk mail"]},
    {"category": "Metal", "keywords": ["aluminum", "tin", "can", "soda can", "metal scraps", "iron", "copper", "brass", "foil", "metal", "beer can", "tray", "sheet"]},
    {"category": "Rubber", "keywords": ["rubber", "tire", "wheel", "tube", "band", "shoe sole", "eraser", "mat"]},
    {"category": "Glass", "keywords": ["glass", "mirror", "bottle", "wine bottle", "jar", "window", "pyrex", "glassware"]},
    {"category": "E-Waste", "keywords": ["phone", "laptop", "computer", "circuit", "chip", "motherboard", "electronics", "e-waste", "wire", "cable", "battery", "mouse", "keyboard", "screen", "monitor", "charger", "appliance", "television", "tv", "earphones", "headphones"]},
    {"category": "Organic", "keywords": ["peel", "compost", "organic", "food", "vegetable scraps", "fruit peels", "scrap", "vegetable", "fruit", "leaf", "plant", "waste", "garbage"]}
]

environments = ["urban", "rural"]
phrases = [
    "I have {qty} {kw}",
    "How to upcycle {qty} {kw} in my city?",
    "Where to sell {kw}?",
    "Got some old {kw} lying around",
    "Found {qty} {kw} in the trash",
    "Looking for a business idea using {kw}",
    "{qty} discarded {kw} available",
    "Can someone buy my {kw}?",
    "{kw}"
]

def generate_base_value(category):
    values = {
        "Plastic": (15, 45),
        "Wood": (50, 150),
        "Textiles": (20, 80),
        "Paper": (10, 25),
        "Metal": (80, 160),
        "Rubber": (30, 90),
        "Glass": (5, 20),
        "E-Waste": (200, 800),
        "Organic": (2, 10)
    }
    low, high = values[category]
    return random.randint(low, high)

def main():
    print("Generating waste_dataset.csv...")
    with open("waste_dataset.csv", "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        # Features for KNN: User_Text
        # Features for Random Forest: Quantity, Is_Urban, Category_Encoded -> Target: Price
        writer.writerow(["User_Text", "Category", "Quantity", "Environment", "Market_Price_INR"])
        
        for _ in range(15000):
            cat_obj = random.choice(categories)
            category = cat_obj["category"]
            kw = random.choice(cat_obj["keywords"])
            qty = random.randint(1, 100)
            env = random.choice(environments)
            
            text = random.choice(phrases).format(qty=qty, kw=kw)
            
            # Add some noise to text
            if random.random() < 0.2:
                text += " plz help"
            
            # Predict Price logic (Ground truth for training)
            base = generate_base_value(category) * qty
            if env == "urban":
                base = int(base * 1.25)
            else:
                base = int(base * 0.85)
                
            # Add some variance (+- 10%)
            variance = random.uniform(0.9, 1.1)
            target_price = int(base * variance)
            
            writer.writerow([text, category, qty, env, target_price])

if __name__ == "__main__":
    main()
