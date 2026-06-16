import { useState } from "react";
import API from "../api";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const login = async ()=>{
    const r = await API.post("/auth/login",{email,password});

    if(r.data.token){
      localStorage.setItem("token",r.data.token);
      localStorage.setItem("role",r.data.role);

      window.location = r.data.role === "admin" ? "/admin" : "/dashboard";
    }else{
      alert(r.data.error);
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <input onChange={e=>setEmail(e.target.value)} />
      <input type="password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}