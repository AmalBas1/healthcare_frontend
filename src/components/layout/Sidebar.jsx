import { Link } from "react-router-dom";
import React from "react";
import "./Sidebar.css";
import { MdDashboard, MdPeople, MdPerson, MdEvent, MdInfo } from "react-icons/md";

function Sidebar() {
    return (
        <nav className="sidebar">
            <h3 className="sidebar-title">HealthCare+</h3>
            <ul className="sidebar-nav">
                <li><Link className="sidebar-link" to="/"><MdDashboard />  Dashbord</Link></li>
                <li><Link className="sidebar-link" to="/patients/"><MdPeople />  Patients</Link></li>
                <li><Link className="sidebar-link" to="/doctors"><MdPerson />  Medecins</Link></li>
                <li><Link className="sidebar-link" to="/appointments"><MdEvent />  Rendez-vous</Link></li>
                <li><Link className="sidebar-link" to="/about"><MdInfo />  A propos</Link></li>
            </ul>
        </nav>
    );
}

export default Sidebar;