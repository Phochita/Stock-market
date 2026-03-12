import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="c:\\Smart-Stock Predictor\\backend\\.env")
import sys
sys.path.append("c:\\Smart-Stock Predictor\\backend")

from database import supabase

print("Testing Supabase connection")
try:
    res = supabase.table("inventory").select("*").limit(1).execute()
    print("inventory limit 1:", res.data)
except Exception as e:
    print("inventory error:", e)

try:
    res = supabase.table("profiles").select("is_pro").limit(1).single().execute()
    print("profiles single limit 1:", res.data if hasattr(res, 'data') else res)
except Exception as e:
    print("profiles single error:", type(e), e)
