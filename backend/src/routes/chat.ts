import express from "express";
import { v4 as uuidv4 } from "uuid";
import { db } from "../db/database";
import { generateReply } from "../services/llm";
import { isValidMessage } from "../utils/validate";

const router = express.Router();

type ChatRow = {
  sender: string;
  text: string;
};

router.post("/message", (req, res) => {
  const { message, sessionId } = req.body;

  if (!isValidMessage(message)) {
    return res.status(400).json({ error: "Invalid message" });
  }

  const conversationId = sessionId || uuidv4();
  const timestamp = new Date().toISOString();

  // Create conversation if it doesn't exist
  db.run(
    `INSERT OR IGNORE INTO conversations (id, createdAt)
     VALUES (?, ?)`,
    [conversationId, timestamp]
  );

  // Save user message
  db.run(
    `INSERT INTO messages (conversationId, sender, text, timestamp)
     VALUES (?, 'user', ?, ?)`,
    [conversationId, message, timestamp]
  );

  // Fetch last messages as history
  db.all(
    `SELECT sender, text FROM messages
     WHERE conversationId = ?
     ORDER BY timestamp ASC
     LIMIT 10`,
    [conversationId],
    async (err, rows: ChatRow[]) => {
      if (err) {
        console.error("DB error:", err);
        return res
          .status(500)
          .json({ reply: "Sorry, something went wrong." });
      }

      const reply = await generateReply(rows, message);

      // Save AI reply
      db.run(
        `INSERT INTO messages (conversationId, sender, text, timestamp)
         VALUES (?, 'ai', ?, ?)`,
        [conversationId, reply, new Date().toISOString()]
      );

      res.json({ reply, sessionId: conversationId });
    }
  );
});

export default router;
