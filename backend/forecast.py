import os
import json
from google import genai
from google.genai import types
from models import ForecastResponse
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("Missing GEMINI_API_KEY in environment variables.")

client = genai.Client(api_key=GEMINI_API_KEY)

def generate_forecast(sales_data: list) -> ForecastResponse:
    """
    Calls Gemini API to analyze sales data and predict stockout.
    """
    if not sales_data:
        return ForecastResponse(
            days_until_stockout=0, 
            confidence=0, 
            message="Not enough sales data to forecast."
        )

    prompt = f"""
    You are a Senior Supply Chain Analyst. 
    Analyze this JSON sales raw data: {json.dumps(sales_data)}
    
    Predict the exact number of days until the stock reaches 0. 
    Provide a confidence score percentage (0-100%).
    
    Return ONLY valid JSON with exactly two keys:
    - "days_until_stockout" (float type)
    - "confidence" (float type)
    
    Do not include any other markdown formatting or text.
    """

    try:
        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt,
        )
        text_response = response.text.strip()
        
        # Clean up possible markdown code blocks from the response
        if text_response.startswith('```json'):
            text_response = text_response[7:-3].strip()
        elif text_response.startswith('```'):
            text_response = text_response[3:-3].strip()
            
        result = json.loads(text_response)
        
        return ForecastResponse(
            days_until_stockout=result.get("days_until_stockout", 0.0),
            confidence=result.get("confidence", 0.0)
        )
    except Exception as e:
         return ForecastResponse(
            days_until_stockout=-1, 
            confidence=0, 
            message=f"Error generating forecast: {str(e)}"
        )
