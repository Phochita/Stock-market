import os
import json
from dotenv import load_dotenv
load_dotenv(dotenv_path="c:\\Smart-Stock Predictor\\backend\\.env")

import sys
sys.path.append("c:\\Smart-Stock Predictor\\backend")

from forecast import generate_forecast

print("Testing generate_forecast:")
try:
    pred = generate_forecast([{"date": "2023-01-01", "quantity_sold": 10}])
    print("Success:", pred)
except Exception as e:
    print("Error:", e)
