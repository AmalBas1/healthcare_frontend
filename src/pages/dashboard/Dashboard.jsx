import MainLayout from "../../components/layout/MainLayout";
import { useState, useEffect } from "react";
import axios from "axios";
import { SiD } from "react-icons/si";
import Sidebar from "../../components/layout/Sidebar";
import "./Dashbord.css"
import api from "../../api/axios";

function Dashboard() {
    const [nbrtotal,setnbrtotal]=useState();

    
     
   useEffect(()=>{
            api.get("/patients")
            .then(res=>{
                const data = Array.isArray(res.data) ? res.data : (res.data.content || []);
                        console.log(res.data.content)
                        setnbrtotal(res.data.content.length)
                        
            })
        },[])
  return (
    <div className=".stats-container">
      <div>
    
      </div>
      
        <div className="stats-grid">
        <div className="stat-card">
          <h3>Patients</h3>
          <p>{nbrtotal}</p>
        </div>
        <div className="stat-card">
          <h3>Doctors</h3>
          <p>86</p>
        </div>
        <div className="stat-card">
          <h3>Appointments</h3>
          <p>324</p>
        </div>
      </div>
    </div>
   
   
  )
}

export default Dashboard
