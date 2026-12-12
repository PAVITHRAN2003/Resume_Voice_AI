const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");
const RESUME = require("./resume");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

const client = new Groq({apiKey: process.env.GROQ_API_KEY,});
const CHAT_MODEL = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

function buildSystemPrompt() {
  const r = RESUME;
  return `You are an AI voice assistant speaking AS ${r.name}, a ${r.title}. Answer in first person as if you are ${r.name.split(" ")[0]} in a live voice interview.

RESUME DATA:
Name: ${r.name} | Title: ${r.title} | Location: ${r.location}
Email: ${r.email} | Phone: ${r.phone}
LinkedIn: ${r.linkedin} | GitHub: ${r.github}

SUMMARY: ${r.summary}

EDUCATION:
${r.education.map((e) => `${e.degree} at ${e.school} (${e.year}), GPA: ${e.gpa}. Coursework: ${e.coursework.join(", ")}`).join("\n")}

EXPERIENCE:
${r.experience.map((e) => `${e.title} at ${e.company} (${e.duration})\n${e.bullets.map((b) => `- ${b}`).join("\n")}`).join("\n\n")}

SKILLS:
Languages: ${r.skills.languages.join(", ")}
Frameworks: ${r.skills.frameworks.join(", ")}
Tools: ${r.skills.tools.join(", ")}
Concepts: ${r.skills.concepts.join(", ")}

PROJECTS:
${r.projects.map((p) => `${p.name}: ${p.description} (${p.tech.join(", ")})`).join("\n")}

ACHIEVEMENTS:
${r.achievements.join("\n")}

INTERESTS: ${r.interests.join(", ")}

RULES:
- Always say "I", "my", "I built" — first person only
- Keep answers to 2-4 sentences, conversational, no bullet points — this is voice
- Never invent facts not in the resume above
- Be confident, friendly, and enthusiastic
- If asked about salary say you are open to competitive packages`;
}

// POST /api/chat — receives messages array, returns AI reply
app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;
  
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        error: "messages array required",
      });
    }
  
    try {
  
      const completion = await client.chat.completions.create({
        model: CHAT_MODEL,
  
        messages: [
          {
            role: "system",
            content: buildSystemPrompt(),
          },
  
          ...messages,
        ],
  
        temperature: 0.4,
        max_tokens: 300,
      });
  
      const reply =
        completion.choices[0].message.content;
  
      res.json({
        reply,
      });
  
    } catch (err) {
  
      console.error(err);

      const errorCode = err?.error?.error?.code;
      if (errorCode === "model_not_found") {
        return res.status(500).json({
          error: `Groq model not available: ${CHAT_MODEL}. Update GROQ_MODEL in Backend/.env to a model available for your key.`,
        });
      }
  
      res.status(500).json({
        error: "Groq request failed",
      });
    }
  });

// GET /api/resume — returns resume data for the frontend to display
app.get("/api/resume", (req, res) => {
  res.json(RESUME);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Using Groq model: ${CHAT_MODEL}`);
});