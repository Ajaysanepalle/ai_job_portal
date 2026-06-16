import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Upload from "./pages/Upload";
import Chat from "./pages/Chat";
import ChatWidget from "./components/ChatWidget"; // ✅ ADD THIS
import Signup from "./pages/Signup";
export default function App(){
  return (
    <BrowserRouter>

      {/* ✅ Floating AI Chat (visible everywhere except login if you want) */}
      <ChatWidget />

      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/search" element={<Search/>}/>
        <Route path="/upload" element={<Upload/>}/>
        <Route path="/chat" element={<Chat/>}/>
        <Route path="/signup" element={<Signup />} />
      </Routes>

    </BrowserRouter>
  );
}