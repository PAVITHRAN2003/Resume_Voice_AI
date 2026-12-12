# Resume Voice AI

Resume Voice AI is a web app that lets recruiters ask interview questions by voice or text and get instant AI answers based on your resume data.

## Application Preview

Place your screenshot file in the project root (same folder as this ReadMe file) with this exact name:

- application.png

Then the image will show below:

![Application Screenshot](application.png)

## Setup

1. Install backend packages.

   cd Backend
   npm install

2. Add your API key in Backend/.env.

   GROQ_API_KEY=your_groq_api_key_here
   PORT=3001

3. Start backend.

   cd Backend
   npm run dev

4. Open frontend.

   Open Frontend/index.html directly in your browser.

## Notes

- Backend runs on http://localhost:3001
- If chat fails, recheck GROQ_API_KEY in Backend/.env