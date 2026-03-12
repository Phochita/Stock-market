import os
from dotenv import load_dotenv

load_dotenv(dotenv_path="c:\\Smart-Stock Predictor\\backend\\.env")
import sys
sys.path.append("c:\\Smart-Stock Predictor\\backend")

from database import supabase

print("Testing maybe_single")
try:
    res = supabase.table("profiles").select("is_pro").limit(1).maybe_single().execute()
    print("maybe_single:", res.data)
except Exception as e:
    print("maybe_single error:", type(e), e)
