import { useState } from "react";
import API from "../api";

export default function ChatWidget() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = async () => {
    const res = await API.post("/jobs/search", { query: msg });

    setChat([
      ...chat,
      { role: "user", text: msg },
      { role: "bot", text: JSON.stringify(res.data) }
    ]);

    setMsg("");
  };

  return (
    <div className="fixed bottom-5 right-5 glass p-4 w-80">

      <div className="h-40 overflow-y-auto mb-2">
        {chat.map((c, i) => (
          <div key={i} className={c.role === "user" ? "text-right" : ""}>
            {c.text}
          </div>
        ))}
      </div>

      <div className="flex">
        <input
          className="flex-1 bg-transparent outline-none"
          value={msg}
          onChange={e => setMsg(e.target.value)}
        />
        <button onClick={send}>➤</button>
      </div>

    </div>
  );
}