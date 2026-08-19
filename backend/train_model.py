import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

# Load dataset
data = pd.read_csv("dataset.csv")

# Input features
X = data[["travel", "electricity", "food", "waste"]]

# Target value
y = data["footprint"]

# Create model
model = LinearRegression()

# Train model
model.fit(X, y)

# Save model
joblib.dump(model, "carbon_model.pkl")

print("Model trained successfully!")