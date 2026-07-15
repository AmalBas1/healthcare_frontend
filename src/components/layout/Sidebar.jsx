import { Link } from "react-router-dom";
import React from "react";


function Sidebar(){
    return(
        <nav className="sidebar">
            <h3>HealthCare+</h3>
            <ul>
                <li><Link to="/">Dashbord</Link></li>
                <li><Link to="/patients/">Patients</Link></li>
                <li><Link to="/doctors">Medecins</Link></li>
                <li><Link to="/appointments">Rendez-vous</Link></li>
                <li><Link to="/about">A propos</Link></li>
            </ul>
        </nav>
    )
}

export default Sidebar;