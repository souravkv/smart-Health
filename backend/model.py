import numpy as np
from sklearn.ensemble import RandomForestClassifier

# Simple example dataset — you will replace later with real data
X = [
    [1, 1, 0, 0, 1],  # fever, cough, fatigue, vomiting, diarrhea
    [0, 0, 1, 1, 0],
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0]
]

y = [2, 1, 3, 0]  
# 0 = Low
# 1 = Medium
# 2 = High
# 3 = Critical

model = RandomForestClassifier()
model.fit(X, y)

def predict(symptoms_vector):
    prediction = model.predict([symptoms_vector])[0]
    labels = ["Low", "Medium", "High", "Critical"]
    return labels[prediction]
