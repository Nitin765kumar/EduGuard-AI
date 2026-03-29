from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai

app = Flask(__name__)
CORS(app)

# 🔑 Gemini API Key
genai.configure(api_key="AIzaSyDriudpXWfldvKxqOcxwSN_XX8pb974QhM")

# 🤖 Recommended Model (fast + stable)
model = genai.GenerativeModel("gemini-1.5-flash")


# 🏠 Home Route
@app.route('/')
def home():
    return "✅ EduGuard AI Backend Running 🚀"


# 🧠 AI Study Plan Generator
def generate_study_plan(weak_subjects):
    try:
        prompt = f"""
A student scored low in: {', '.join(weak_subjects)}.

Generate a study plan:
1. Each point on new line
2. Use numbering (1,2,3)
3. Keep short
4. Add motivation line
"""

        response = model.generate_content(prompt)

        print("Gemini Full Response:", response)

        # 🔥 SAFE extraction (IMPORTANT FIX)
        if response and response.candidates:
            text = response.candidates[0].content.parts[0].text
            return text.strip()

        return fallback_plan(weak_subjects)

    except Exception as e:
        print("❌ Gemini Error:", e)
        return fallback_plan(weak_subjects)


# 🔥 Fallback (Always works)
def fallback_plan(weak_subjects):
    return f"""
1. Focus daily on {', '.join(weak_subjects)}
2. Break topics into small parts
3. Practice questions regularly
4. Revise weekly
5. Take mock tests

✨ Stay consistent and improve daily!
"""


# 📊 Analyze Route
@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        data = request.json
        print("Incoming:", data)

        weak_subjects = []

        for subject, marks in data.items():
            try:
                if int(marks) < 50:
                    weak_subjects.append(subject)
            except:
                continue

        if not weak_subjects:
            return jsonify({
                "weak_subjects": [],
                "study_plan": "🎉 Great performance! Keep it up!"
            })

        study_plan = generate_study_plan(weak_subjects)

        return jsonify({
            "weak_subjects": weak_subjects,
            "study_plan": study_plan
        })

    except Exception as e:
        print("❌ SERVER ERROR:", e)
        return jsonify({
            "weak_subjects": [],
            "study_plan": "Server error, try again"
        })


# ▶️ Run Server
if __name__ == '__main__':
    app.run(debug=True)