# 🚀 EduGuard AI – GenAI Powered Student Performance Analyzer

EduGuard AI is a next-generation Generative AI-based system that helps analyze student performance, identify weak subjects, classify risk levels, and generate personalized study plans for better academic outcomes.

---

## 📌 Problem Statement

Students often struggle academically due to:
- Lack of personalized guidance
- Undetected weak subjects
- No actionable insights from traditional systems

Most systems only display marks but fail to provide meaningful improvement strategies.

---

## 💡 Solution

EduGuard AI addresses this gap by:
- Dynamically analyzing student marks
- Identifying weak subjects automatically
- Classifying student risk level
- Generating AI-powered personalized study plans

---

## ✨ Key Features

### 📊 Dynamic Subject Input
- Add multiple subjects dynamically
- Flexible for any course or curriculum

### 🚨 Risk Level Detection
- 🔴 High Risk (avg < 40)
- 🟡 Medium Risk (avg < 70)
- 🟢 Low Risk (avg ≥ 70)

### 🤖 AI-Powered Study Plan
- Uses Google Gemini API
- Generates structured and personalized study plans
- Provides actionable learning strategies

### 📈 Performance Visualization
- Interactive bar chart using Chart.js
- Real-time subject-wise analysis

### 🎨 Modern UI/UX
- Clean and responsive design
- Smooth user experience
- Glassmorphism styling

### 🔒 Reliable System
- Fallback logic if AI fails
- Ensures uninterrupted functionality

---

## 🏗️ System Architecture


User Input (Frontend - HTML/CSS/JS)
↓
Flask Backend (API Processing)
↓
Gemini API (AI Study Plan Generation)
↓
Response Processing
↓
Frontend Display (Graph + Risk + Plan)


---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js

### Backend
- Python (Flask)
- Flask-CORS

### AI Integration
- Google Gemini API (gemini-1.5-flash)

---

## ⚙️ Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/your-username/eduguard-ai.git
cd eduguard-ai
2. Backend Setup
cd backend
pip install -r requirements.txt
3. Add API Key

Open app.py and replace:

genai.configure(api_key="YOUR_API_KEY")
4. Run Backend
python app.py
5. Run Frontend

Open frontend/index.html in browser

📸 Screenshots
<img width="929" height="889" alt="Screenshot 2026-03-29 212606" src="https://github.com/user-attachments/asset
<img width="929" height="523" alt="Screenshot 2026-03-29 212801" src="https://github.com/user-attachments/assets/f4f0d75b-185d-4a97-8f9f-803aad9b4d5f" />
s/3db22083-00e9-4b2f-94df-7c2d66201799" />
<img width="935" height="513" alt="Screenshot 2026-03-29 212812" src="https://github.com/user-attachments/assets/d3d614a7-5572-4ea3-bb55-3e7189c18805" />
<img width="915" height="413" alt="Screenshot 2026-03-29 212841" src="https://github.com/user-attachments/assets/d223ffb9-9d56-4a80-9cd2-2f5540fd5469" />



🎥 Demo Video


🔬 How It Works
User inputs marks for subjects
System calculates average and risk level
Weak subjects are identified
Data is sent to backend
Gemini API generates study plan
Results are displayed with visualization
🚀 Future Scope
Integration with school systems
Performance tracking over time
AI-based doubt solving assistant
Mobile app version
Personalized learning paths using ML
🌍 Real-World Applications
Schools & Colleges
EdTech platforms
Coaching institutes
Online learning systems
🧠 Innovation & Impact

EduGuard AI transforms education by:

Moving from reactive to proactive learning
Providing early intervention strategies
Improving student success rates
👨‍💻 Author

Nitin Kumar

📌 License

This project is for educational and hackathon purposes.
