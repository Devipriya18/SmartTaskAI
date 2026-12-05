
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=api_key) if api_key else None


def analyze_task(user_input):
    if not client:
        return {"error": "Gemini API key not configured"}

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=f"""
            Analyze this task: {user_input}

            Return category, priority and a short task breakdown.
            """
        )

        return {"result": response.text}

    except Exception as error:
        return {"error": str(error)}
