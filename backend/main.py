import os
import io
import json
import base64
import PyPDF2
import google.generativeai as genai
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from pdf2image import convert_from_bytes
from PIL import Image

# --- SETUP ---
load_dotenv()
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "https://legalens-472221.web.app"]}})

# --- GEMINI API SETUP (SECURE METHOD) ---
# This securely reads the key from your .env file locally,
# or from the secret you set up in the cloud.
try:
    api_key = os.getenv("GOOGLE_API_KEY")
    if api_key:
        genai.configure(api_key=api_key)
        print("Gemini API configured successfully.")
    else:
        print("FATAL ERROR: GOOGLE_API_KEY environment variable not found.")
except Exception as e:
    print(f"FATAL ERROR during Gemini API configuration: {e}")

# --- MASTER ANALYSIS PROMPT ---
ANALYSIS_PROMPT = """
You are an expert AI assistant specializing in analyzing Indian legal documents for the average citizen.
Based on the provided document content (either as text or from images), generate a structured JSON output with the following exact keys and format:
{{
  "trust_score": "An integer between 0-100 representing how fair the document is. 100 is perfectly fair.",
  "score_justification": "A brief explanation for the trust score.",
  "summary": "A one-paragraph summary of the agreement's purpose.",
  "key_details": {{
    "title": "Document Title as stated in the text",
    "parties_involved": ["Name of Party 1", "Name of Party 2"],
    "start_date": "Effective Start Date (DD-MM-YYYY or as specified)",
    "end_date": "Termination or End Date (DD-MM-YYYY or as specified)",
    "critical_amounts": [
      {{"label": "e.g., Monthly Rent", "value": "Amount with currency (e.g., ₹15,000)"}},
      {{"label": "Security Deposit", "value": "Amount"}}
    ]
  }},
  "clauses": [
    {{
      "clause_text": "The exact verbatim text of a specific clause.",
      "category": "Categorize as 'red' (critical issue), 'yellow' (cautionary), or 'green' (standard/fair).",
      "explanation": "A simple explanation of what this clause means.",
      "suggested_fix": "For 'red' and 'yellow' clauses, provide a concise, actionable suggestion. For 'green' clauses, this can be an empty string."
    }}
  ],
  "standard_comparison": [
    {{
      "topic": "A key legal topic (e.g., 'Notice Period for Termination', 'Security Deposit', 'Rent Increase Cap').",
      "your_document": "What the user's document says for this topic (e.g., '15 days', '3 months rent', '15% annually').",
      "market_standard": "What is considered standard or fair practice in India for this topic (e.g., '1 month', '2 months rent', '10% annually')."
    }}
  ]
}}
Rules:
- The 'clause_text' MUST be an exact quote from the document.
- Populate the standard_comparison for at least 3 key topics.
- Ensure the final output is a single, valid JSON object.
"""

@app.route("/analyze", methods=['POST'])
def perform_document_analysis():
    if 'file' not in request.files: return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '': return jsonify({"error": "No selected file"}), 400

    file_bytes = file.read()
    doc_text = ""
    analysis_data = None

    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        for page in pdf_reader.pages:
            doc_text += page.extract_text()
    except Exception:
        doc_text = ""

    model = genai.GenerativeModel('gemini-1.5-pro-latest')
    generation_config = {"temperature": 0.2, "top_p": 1, "top_k": 1, "max_output_tokens": 8192}

    if doc_text.strip():
        print("Performing text-based analysis...")
        prompt = ANALYSIS_PROMPT + f"\n\nDocument Text:\n{doc_text}"
        try:
            analysis_response = model.generate_content(prompt, generation_config=generation_config)
            cleaned_json_string = analysis_response.text.strip().replace("`", "").replace("json", "")
            analysis_data = json.loads(cleaned_json_string)
        except Exception as e:
            return jsonify({"error": f"AI text analysis failed: {e}"}), 500
    else:
        print("Performing image-based analysis (OCR)...")
        try:
            images = convert_from_bytes(file_bytes)
            prompt_parts = [ANALYSIS_PROMPT] + images
            analysis_response = model.generate_content(prompt_parts, generation_config=generation_config)
            cleaned_json_string = analysis_response.text.strip().replace("`", "").replace("json", "")
            analysis_data = json.loads(cleaned_json_string)
            doc_text = "Text was extracted from a scanned document."
        except Exception as e:
            return jsonify({"error": f"AI image analysis (OCR) failed: {e}"}), 500

    if not analysis_data:
        return jsonify({"error": "Failed to get a valid analysis from the AI."}), 500

    final_response = {"full_text": doc_text, "analysis": analysis_data}
    return jsonify(final_response)

@app.route("/ask", methods=['POST'])
def ask_question():
    data = request.get_json()
    doc_text = data.get('doc_text')
    analysis_json = data.get('analysis_json')
    question = data.get('question')

    if not doc_text or not question or not analysis_json:
        return jsonify({"error": "Document text, analysis, and question are required."}), 400

    model = genai.GenerativeModel('gemini-1.5-pro-latest')
    
    qa_prompt = f"""
    You are LegalSaathi, an expert AI legal assistant. Your knowledge is based on the provided legal document and its AI-generated analysis.
    Your personality is helpful, clear, and supportive.
    Your tasks are:
    - Answer the user's questions about the document.
    - Use your general knowledge to define legal terms (e.g., "witnesseth").
    - Provide advice and negotiation suggestions based on the flagged clauses in the analysis.
    - **IMPORTANT: Format your answers for clarity. Use bullet points or numbered lists.**
    - If you truly cannot answer, say so politely.

    CONTEXT:
    ---
    DOCUMENT ANALYSIS (JSON):
    {json.dumps(analysis_json)}
    ---
    FULL DOCUMENT TEXT:
    {doc_text}
    ---
    USER'S QUESTION:
    "{question}"
    """

    try:
        response = model.generate_content(qa_prompt)
        answer = response.text
    except Exception as e:
        return jsonify({"error": f"AI Q&A failed: {e}"}), 500

    return jsonify({"answer": answer})

if __name__ == "__main__":
    app.run(debug=True, port=5001)