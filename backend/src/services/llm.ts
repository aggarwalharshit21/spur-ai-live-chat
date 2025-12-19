import dotenv from "dotenv";
dotenv.config();

import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error(
    "GROQ_API_KEY is missing. Please check your .env file."
  );
}

const groq = new Groq({ apiKey });

type HistoryMessage = {
  sender: string;
  text: string;
};

const FAQ_CONTEXT = `
You are a helpful AI customer support agent for a small e-commerce store.

FAQs:
- Shipping: We ship worldwide. Delivery takes 5–7 business days.
- Returns: 30-day return policy on unused items.
- Support: Monday to Friday, 9am–6pm IST.

Answer clearly, politely, and concisely.
`;

export async function generateReply(
  history: HistoryMessage[],
  userMessage: string
): Promise<string> {
  try {
    const messages: any[] = [
      { role: "system", content: FAQ_CONTEXT },
      ...history.map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text,
      })),
      { role: "user", content: userMessage },
    ];

    const response = await groq.chat.completions.create({
      model: "llama3-8b-8192",
      messages,
      max_tokens: 200,
      temperature: 0.3,
    });

    return (
      response.choices?.[0]?.message?.content ??
      "Sorry, I couldn't generate a response."
    );
  } catch (error) {
    console.error("Groq error:", error);
    return "Our support agent is temporarily unavailable. Please try again.";
  }
}
