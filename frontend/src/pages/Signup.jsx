import { useState } from "react";
import API from "../api";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const signup = async () => {
    try {
      await API.post("/auth/register", { email, password });
      setMsg("Account created! Please login.");
    } catch {
      setMsg("Signup failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">

      <div className="glass w-96 p-8">

        <h2 className="text-3xl font-bold mb-6 text-center text-green-400">
          Sign Up
        </h2>

        <input
          className="w-full p-3 mb-4 bg-transparent border rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 mb-4 bg-transparent border rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {msg && <p className="text-green-400 mb-3">{msg}</p>}

        <button
          onClick={signup}
          className="w-full bg-green-500 p-3 rounded hover:bg-green-600"
        >
          Create Account
        </button>

        <p className="text-sm mt-4 text-center">
          Already have an account?{" "}
          <a href="/" className="text-blue-400">Login</a>
        </p>

      </div>
    </div>
  );
}