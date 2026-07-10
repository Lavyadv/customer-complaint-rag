import os
import json
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def classify(query, docs):

    prompt = f"""
You are an AI customer complaint classifier.

Customer Complaint:
{query}

Retrieved Complaints:
{docs.to_string(index=False)}

Return ONLY valid JSON.

Do not include markdown.
Do not include explanation.

Return exactly:

{{
  "category": "",
  "subcategory": "",
  "priority": "",
  "reason": "",
  "suggested_response": "",
  "confidence": ""
}}
"""

    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = text.replace("```json", "").replace("```", "").strip()

    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return {
            "category": "Unknown",
            "subcategory": "Unknown",
            "priority": "Unknown",
            "reason": text,
            "suggested_response": "",
            "confidence": "0%"
        }