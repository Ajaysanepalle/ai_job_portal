import { Link } from "react-router-dom";

export default function Sidebar(){
  return (
    <div style={{width:"200px",background:"#111",color:"white",height:"100vh",padding:"20px"}}>
      <h3>Portal</h3>
      <Link to="/dashboard">Dashboard</Link><br/>
      <Link to="/search">Jobs</Link><br/>
      <Link to="/upload">Resume</Link><br/>
      <Link to="/admin">Admin</Link>
    </div>
  );
}