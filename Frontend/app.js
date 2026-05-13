const API_BASE = "http://localhost:3001"; // Change to your deployed backend URL for production

let conversationHistory = [];
let isRecording = false;
let recognition = null;

// ---- DOM refs ----
const chatMessages = document.getElementById("chatMessages");
const micBtn = document.getElementById("micBtn");
const micHint = document.getElementById("micHint");
const textInput = document.getElementById("textInput");
const sendBtn = document.getElementById("sendBtn");
const statusText = document.getElementById("statusText");

// ---- Load resume into sidebar ----
async function loadResume() {
  try {
    const res = await fetch(`${API_BASE}/api/resume`);
    const r = await res.json();

    document.getElementById("resumeName").textContent = r.name;
    document.getElementById("resumeTitle").textContent = r.title;
    document.getElementById("avatarInitials").textContent = r.name
      .split(" ")
      .map((w) => w[0])
      .join("");

    // Skills tags — show all languages + top frameworks
    const allSkills = [...r.skills.languages, ...r.skills.frameworks.slice(0, 4)];
    const tagsEl = document.getElementById("skillTags");
    allSkills.forEach((s) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = s;
      tagsEl.appendChild(tag);
    });

    // Projects
    const projEl = document.getElementById("projectList");
    r.projects.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = p.name;
      projEl.appendChild(li);
    });

    // Achievements
    const achEl = document.getElementById("achievementList");
    r.achievements.forEach((a) => {
      const li = document.createElement("li");
      li.textContent = a;
      achEl.appendChild(li);
    });
  } catch (err) {
    console.error("Could not load resume:", err);
  }
}

// ---- Chat logic ----
function appendMessage(role, text) {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return wrapper;
}

function showTyping() {
  const wrapper = document.createElement("div");
  wrapper.className = "message ai typing";
  wrapper.id = "typingIndicator";
  wrapper.innerHTML = `<div class="bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

async function sendMessage(userText) {
  if (!userText.trim()) return;

  appendMessage("user", userText);
  conversationHistory.push({ role: "user", content: userText });
  textInput.value = "";
  statusText.textContent = "Thinking...";
  showTyping();

  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversationHistory }),
    });

    const data = await res.json();
    removeTyping();

    if (data.reply) {
      appendMessage("ai", data.reply);
      conversationHistory.push({ role: "assistant", content: data.reply });
      statusText.textContent = "Ready to talk";
      speak(data.reply);
    } else {
      appendMessage("ai", "Sorry, I couldn't get a response. Please try again.");
      statusText.textContent = "Error — try again";
    }
  } catch (err) {
    removeTyping();
    appendMessage("ai", "Network error. Make sure the backend server is running.");
    statusText.textContent = "Connection error";
    console.error(err);
  }
}

// ---- Text-to-Speech ----
function speak(text) {

    if (!window.speechSynthesis) return;
  
    speechSynthesis.cancel();
  
    const utterance =
      new SpeechSynthesisUtterance(text);
  
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
  
    function setVoiceAndSpeak() {
  
      const voices =
        speechSynthesis.getVoices();
  
      const preferred =
        voices.find(v =>
          v.name.includes("Google")
        ) ||
  
        voices.find(v =>
          v.lang === "en-US"
        ) ||
  
        voices[0];
  
      if (preferred) {
        utterance.voice = preferred;
      }
  
      speechSynthesis.speak(utterance);
    }
  
    if (
      speechSynthesis.getVoices().length === 0
    ) {
  
      speechSynthesis.onvoiceschanged =
        setVoiceAndSpeak;
  
    } else {
  
      setVoiceAndSpeak();
    }
  }

// ---- Speech-to-Text (Web Speech API) ----
let finalTranscript = "";

function setupSpeechRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) return;

  recognition = new SpeechRecognition();

  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

  recognition.onstart = () => {
    console.log("STT started");
    isRecording = true;
    micBtn.classList.add("recording");
    micHint.textContent = "Listening...";
    
  };

  let silenceTimer;

recognition.onresult = (event) => {
  let interim = "";
  let final = "";

  for (let i = event.resultIndex; i < event.results.length; i++) {
    const transcript = event.results[i][0].transcript;

    if (event.results[i].isFinal) {
      final += transcript;
    } else {
      interim += transcript;
    }
  }

  finalTranscript = (finalTranscript + final).trim();
  textInput.value = finalTranscript + " " + interim;

  // reset silence timer
  clearTimeout(silenceTimer);

  silenceTimer = setTimeout(() => {
    recognition.stop();
  }, 1200);
};

    recognition.onend = () => {
    stopRecording();
  
    if (finalTranscript.trim()) {
      sendMessage(finalTranscript.trim());
      finalTranscript = "";
    }
  };

  recognition.onerror = (e) => {
    console.error("STT error:", e.error);
    stopRecording();
  };
}

function stopRecording() {
  isRecording = false;
  micBtn.classList.remove("recording");
  micHint.textContent = "Click to speak";
  statusText.textContent = "Ready to talk";
}

micBtn.addEventListener("click", () => {
    if (!recognition) {
      console.error("SpeechRecognition not supported or not initialized");
      return;
    }
  
    if (!isRecording) {
      finalTranscript = "";
      recognition.start();
    } else {
      recognition.stop();
    }
  });

// ---- Text input events ----
sendBtn.addEventListener("click", () => sendMessage(textInput.value));
textInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage(textInput.value);
});

// ---- Init ----
loadResume();
window.addEventListener("DOMContentLoaded", () => {
    loadResume();
    setupSpeechRecognition();
  })