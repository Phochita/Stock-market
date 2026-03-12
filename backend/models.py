from typing import Optional, Any
from pydantic import BaseModel

class ForecastRequest(BaseModel):
    item_id: int

class ForecastResponse(BaseModel):
    days_until_stockout: float
    confidence: float
    message: Optional[str] = None
