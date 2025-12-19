# Spur – AI Live Chat Support Agent

This project is a mini AI-powered live chat support system built as part of the **Spur – Founding Full-Stack Engineer Take-Home Assignment**.

It simulates a real customer support chat where users can ask questions and receive AI-generated responses based on predefined business knowledge (FAQs), closely reflecting Spur’s core product use cases.

---

## 🚀 Features

- AI-powered customer support chat
- Persistent conversations using a SQL database
- Session-based chat history
- Real LLM integration (Groq – LLaMA 3)
- Clean separation of backend and frontend
- Simple, intuitive chat UI
- Graceful error handling and fallback responses

---

## 🧱 Tech Stack

### Backend
- Node.js
- TypeScript
- Express.js
- SQLite (for persistence)
- Groq LLM API (LLaMA 3)
- dotenv (environment variables)

### Frontend
- React (Vite)
- JavaScript
- Fetch API for backend communication

---

## 📂 Project Structure

spur-ai-chat/
├── backend/
│ ├── src/
│ │ ├── index.ts
│ │ ├── routes/
│ │ │ └── chat.ts
│ │ ├── services/
│ │ │ └── llm.ts
│ │ ├── db/
│ │ │ └── database.ts
│ │ └── utils/
│ │ └── validate.ts
│ ├── .env
│ ├── package.json
│ └── tsconfig.json
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── index.html
│ └── package.json
│
└── README.md

yaml
Copy code

---

## ⚙️ Prerequisites

- Node.js (v18+ recommended)
- npm
- Groq API key (free tier)

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder:

```env
GROQ_API_KEY=your_groq_api_key_here
⚠️ Do not commit .env to version control.

▶️ How to Run the Project Locally
1️⃣ Clone the Repository
bash
Copy code
git clone <your-github-repo-url>
cd spur-ai-chat
2️⃣ Run Backend
bash
Copy code
cd backend
npm install
npm run dev
Backend will run at:
👉 http://localhost:3001

Health check:

nginx
Copy code
GET http://localhost:3001
Response:

arduino
Copy code
Backend is running
3️⃣ Run Frontend
Open a new terminal:

bash
Copy code
cd frontend
npm install
npm run dev
Frontend will run at:
👉 http://localhost:5173

💬 How the Chat Works
User opens the frontend chat UI.

User sends a message (e.g., “What is your return policy?”).

Frontend sends the message to the backend API.

Backend:

Stores the message in SQLite

Fetches recent conversation history

Calls the Groq LLM with system context + history

AI response is returned and displayed in the chat UI.

📘 Domain Knowledge (FAQ Context)
The AI agent is seeded with the following fictional store information:

Shipping: Worldwide shipping, 5–7 business days

Returns: 30-day return policy on unused items

Support Hours: Monday–Friday, 9am–6pm IST

This information is injected via the system prompt to ensure consistent and reliable answers.

🧠 LLM Details
Provider: Groq

Model: llama3-8b-8192

Prompting Strategy:

System prompt defines agent behavior

FAQ context included

Last 10 messages included for conversational continuity

Error Handling:

API errors are caught and logged

User sees a friendly fallback message if LLM fails

🗄️ Data Model
conversations
Field	Type
id	string
createdAt	timestamp

messages
Field	Type
id	number
conversationId	string
sender	"user" | "ai"
text	string
timestamp	timestamp

🧩 Architecture Overview
Routes Layer: Handles HTTP requests (/chat/message)

Service Layer: Encapsulates LLM logic

DB Layer: SQLite for persistence

Frontend: Stateless UI consuming backend APIs

Extensibility: Easy to plug in new channels (WhatsApp, IG, etc.)

🛡️ Robustness & Validation
Empty messages rejected

Message length capped

API and DB errors handled gracefully

No hard-coded secrets

Backend never crashes on bad input

🔮 If I Had More Time
Add Redis for caching recent conversations

Streaming responses (typing effect)

Message history reload on refresh

Better UI styling / componentization

Multi-channel abstraction (WhatsApp, Instagram, etc.)

Dockerized setup

📎 Links
Frontend: http://localhost:5173

Backend: http://localhost:3001

✅ Conclusion
This project represents a realistic slice of Spur’s product:

Clean architecture

Practical LLM integration

Real persistence

Production-minded error handling

It is designed to be simple, extensible, and close to what a founding engineer would ship early in a product’s lifecycle.

yaml
Copy code

---

### ✅ Next steps (optional)
If you want, I can:
- Review this README like a Spur interviewer  
- Help you add **submission notes**
- Suggest **small polish improvements** for extra points

Just tell me.