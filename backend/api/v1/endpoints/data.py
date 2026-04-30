from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from src.domain.data_service import DataService

router = APIRouter()

class InsightRequest(BaseModel):
    factor_key: str
    view_type: str
    data_summary: dict

@router.get("/environmental")
def get_environmental_data():
    return DataService.get_environmental_data()

@router.get("/timeseries")
def get_timeseries_data():
    return DataService.get_timeseries_data()

@router.post("/sync")
def sync_environmental_data():
    result = DataService.sync_environmental_data()
    if not result.get("success"):
        raise HTTPException(status_code=500, detail=result.get("error", "Sync failed"))
    return result

@router.post("/insight")
def generate_data_insight(request: InsightRequest):
    """Generate an AI-powered or local-fallback insight for the Data Explorer."""
    try:
        from src.domain.data_explorer_insights import generate_data_insight
        from .maps import FACTORS
        
        factor = FACTORS.get(request.factor_key, {"label": "Environmental Data", "unit": "units"})
        insight = generate_data_insight(factor, request.view_type, request.data_summary)
        return {"insight": insight}
    except Exception as e:
        import traceback
        print(traceback.format_exc())
        return {"insight": "**Observation:** Exploring environmental data patterns. Select different metrics or countries to see more detailed analysis."}
