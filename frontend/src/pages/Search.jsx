import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import API from "../api";

export default function Search(){
  const [jobs,setJobs]=useState([]);

  useEffect(()=>{
    load();
  },[]);

  const load = async ()=>{
    const r = await API.get("/jobs/");
    setJobs(r.data);
  }

  return (
    <Layout>
      <h2>All Jobs</h2>

      {jobs.map(j=>(
        <div key={j.id} style={{background:"#fff",padding:"10px",margin:"10px"}}>
          <h3>{j.title}</h3>
          <p>{j.description}</p>
        </div>
      ))}
    </Layout>
  );
}