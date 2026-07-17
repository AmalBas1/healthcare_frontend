import MainLayout from "../../components/layout/MainLayout";
import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
    const [nbrtotal,setnbrtotal]=useState();

   useEffect(()=>{
            axios.get("http://localhost:8080/api/patients")
            .then(res=>{
                const data = Array.isArray(res.data) ? res.data : (res.data.content || []);
                        setnbrtotal(res.data.numberOfElements);
            })
        },[])
  return (
    <MainLayout title="Dashboard">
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
    </MainLayout>
  )
}

export default Dashboard
