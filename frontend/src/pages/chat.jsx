import { useState } from "react";
import API from "../api";
import Layout from "../components/Layout";

export default function Chat() {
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
    <Layout>
      <div className="flex flex-col h-full">

        <div className="flex-1 space-y-2">
          {chat.map((c, i) => (
            <div key={i} className={c.role === "user" ? "text-right" : ""}>
              <div className="inline-block bg-gray-200 dark:bg-gray-700 p-2 rounded">
                {c.text}
              </div>
            </div>
          ))}
        </div>

        <div className="flex mt-3">
          <input
            className="flex-1 border p-2"
            value={msg}
            onChange={e => setMsg(e.target.value)}
          />
          <button onClick={send} className="bg-blue-500 text-white px-4">
            Send
          </button>
        </div>

      </div>
    </Layout>
  );
}