from fastapi import APIRouter, HTTPException
from fastapi.responses import HTMLResponse

router = APIRouter()

FACTORS = {
    "co2_per_capita": {"label": "CO₂ Emissions", "unit": "t CO₂/capita"},
    "renewable_percentage": {"label": "Renewable Energy", "unit": "% of total"},
    "forest_area_percentage": {"label": "Forest Coverage", "unit": "% of land"},
    "pm25": {"label": "Air Pollution", "unit": "µg/m³ PM2.5"},
}

@router.get("/choropleth/{factor_key}", response_class=HTMLResponse)
def get_choropleth_map(factor_key: str):
    if factor_key not in FACTORS:
        raise HTTPException(status_code=400, detail="Invalid factor key")
    
    # Try to find the pre-generated map in the frontend's public directory
    # Path: web/frontend/public/maps/map_{factor_key}.html
    try:
        import os
        # Calculate path: endpoints -> v1 -> api -> backend -> web
        web_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))
        map_path = os.path.join(web_dir, "frontend", "public", "maps", f"map_{factor_key}.html")
        
        if os.path.exists(map_path):
            with open(map_path, "r", encoding="utf-8") as f:
                content = f.read()
                # Replace local asset links with CDN links
                content = content.replace('href="leaflet.css"', 'href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"')
                content = content.replace('src="leaflet.js"', 'src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"')
                return content
    except Exception as e:
        print(f"Error reading map file: {e}")

    # Fallback for dev/missing files
    return f"<html><body style='background:#0C1324;color:#4BE277;font-family:monospace;display:flex;alignItems:center;justifyContent:center;height:100vh;'>[ MAP_BUFFER_PLACEHOLDER: {factor_key.upper()} ]</body></html>"
