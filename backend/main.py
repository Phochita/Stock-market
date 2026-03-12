from typing import Optional, Any, List
from fastapi import FastAPI, Depends, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from database import supabase
from auth import get_current_user
from models import ForecastRequest, ForecastResponse
from forecast import generate_forecast

app = FastAPI(title="Smart Stock Predictor API")

# Setup CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    """Welcome message for the API."""
    return {
        "message": "Welcome to the Smart Stock Predictor API",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
def health_check():
    """Simple health check endpoint."""
    return {"status": "ok", "version": "1.0.0"}

@app.get("/api/inventory")
def get_inventory(current_user: dict = Depends(get_current_user)):
    """Returns the user's inventory items."""
    user_id = current_user.id
    
    response = supabase.table("inventory").select("*").eq("user_id", user_id).execute()
    return {"data": response.data}


@app.post("/api/forecast", response_model=ForecastResponse)
def run_forecast(request: ForecastRequest, current_user: Any = Depends(get_current_user)):
    """
    Runs an AI forecast for a specific inventory item.
    Requires the user to have 'is_pro' = true in their profile.
    """
    user_id = current_user.id
    
    # 1. Check if user is Pro
    try:
        profile_res = supabase.table("profiles").select("is_pro").eq("id", user_id).execute()
        
        if not profile_res.data:
            # If no profile exists, create one (fallback for trigger delay)
            supabase.table("profiles").insert({"id": user_id, "email": getattr(current_user, 'email', None)}).execute()
            raise HTTPException(status_code=403, detail="New Profile Created. Upgrade to Pro required for AI features.")
        
        if not profile_res.data[0].get("is_pro"):
             raise HTTPException(status_code=403, detail="Upgrade Required: AI Forecasting is a Pro feature.")
    except Exception as e:
        if isinstance(e, HTTPException): raise e
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

    # 2. Verify the item belongs to the user
    try:
        item_res = supabase.table("inventory").select("*").eq("id", request.item_id).eq("user_id", user_id).execute()
        if not item_res.data:
             raise HTTPException(status_code=404, detail="Item not found or access denied.")
    except Exception as e:
        if isinstance(e, HTTPException): raise e
        raise HTTPException(status_code=500, detail=f"Inventory error: {str(e)}")
         
    # 3. Fetch the last 30 sales history records
    try:
        sales_res = supabase.table("sales_history")\
            .select("quantity_sold, date")\
            .eq("item_id", request.item_id)\
            .order("date", desc=True)\
            .limit(30)\
            .execute()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Sales history error: {str(e)}")
        
    # 4. Generate prediction
    prediction = generate_forecast(sales_res.data)
    
    if prediction.days_until_stockout == -1:
        raise HTTPException(status_code=500, detail=prediction.message)
        
    return prediction
