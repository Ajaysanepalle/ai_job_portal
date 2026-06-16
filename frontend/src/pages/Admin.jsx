import { useEffect, useState } from "react";
import API from "../api";

export default function Admin(){
  const [jobs,setJobs]=useState([]);

  const load = async ()=>{
    const r = await API.get("/jobs/");
    setJobs(r.data);
  }

  useEffect(()=>{ load(); },[]);

  const add = async ()=>{
    await API.post("/jobs/",{
      title:"Python Dev",
      description:"FastAPI Python",
      skills:"Python"
    });
    load();
  }

  const del = async (id)=>{
    await API.delete(`/jobs/${id}`);
    load();
  }

  return (
    <div>
      <h1>Admin</h1>
      <button onClick={add}>Add Job</button>

      {jobs.map(j=>(
        <div key={j.id}>
          {j.title}
          <button onClick={()=>del(j.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}