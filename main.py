import requests
import base64
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. ENG BARQAROR MODEL VA YANGI YO'NALTIRUVCHI (ROUTER)
API_URL = "https://router.huggingface.co/hf-inference/models/runwayml/stable-diffusion-v1-5"




class PromptRequest(BaseModel):
    prompt: str

@app.post("/generate")
async def generate(request: PromptRequest):
    headers = {"Authorization": f"Bearer "}
    payload = {
        "inputs": request.prompt,
        "options": {"wait_for_model": True} # Agar model uxlab yotgan bo'lsa, uni uyg'otadi
    }
    
    response = requests.post(API_URL, headers=headers, json=payload)
    
    print(f"Status: {response.status_code}")
    
    if response.status_code == 200:
        image_base64 = base64.b64encode(response.content).decode("utf-8")
        return {
            "status": "success",
            "image_url": f"data:image/png;base64,{image_base64}"
        }
    else:
        # Xatoni terminalda aniq ko'rish uchun
        print(f"Xato: {response.text}")
        return {"status": "error", "message": f"Hugging Face xatosi: {response.status_code}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8888)