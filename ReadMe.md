# Voice Resume AI

A full-stack Voice AI web app — ask questions about a resume using your voice or text.

## Setup

### 1. Clone & install backend
cd backend
npm install

### 2. Add your Anthropic API key
Create a .env file in /backend:
ANTHROPIC_API_KEY=sk-ant-your-key-here

### 3. Edit your resume
Open backend/resume.js and replace the sample data with your real info.

### 4. Run the backend
npm run dev
# Server starts at http://localhost:3001

### 5. Run the frontend
Open frontend/index.html directly in Chrome (double-click it).
Or use Live Server in VS Code.

## Deploy (Free)

### Backend → Railway.app
1. Push /backend to GitHub
2. Go to railway.app → New Project → Deploy from GitHub
3. Add environment variable: ANTHROPIC_API_KEY
4. Railway gives you a public URL like: https://your-app.railway.app

### Frontend → Netlify / GitHub Pages
1. In app.js, change API_BASE to your Railway URL
2. Push /frontend to GitHub
3. Connect to netlify.com → auto-deploys on every push

## Usage
- Click the purple mic button and ask anything
- "What's your experience with React?"
- "Tell me about your internship"
- "What projects have you built?"
- "What are your strongest skills?"