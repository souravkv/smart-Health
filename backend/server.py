from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from model import predict

app = FastAPI()

# Allow React to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Symptoms(BaseModel):
    symptoms: list

@app.post("/predict")
def get_prediction(data: Symptoms):
    # Convert symptoms list into numeric vector
    # For now: 1 = selected, 0 = not selected
    vector = [1 if s in data.symptoms else 0 for s in 
              ["fever", "cough", "fatigue", "vomiting", "diarrhea"]]

    risk = predict(vector)

    return {"risk": risk}
