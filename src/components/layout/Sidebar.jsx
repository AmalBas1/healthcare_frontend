import { Link } from "react-router-dom";
import React from "react";
import "./Sidebar.css";

function Sidebar() {
    return (
        <nav className="sidebar">
            <h3 className="sidebar-title">HealthCare+</h3>
            <ul className="sidebar-nav">
                <li><Link className="sidebar-link" to="/">Dashbord</Link></li>
                <li><Link className="sidebar-link" to="/patients/">Patients</Link></li>
                <li><Link className="sidebar-link" to="/doctors">Medecins</Link></li>
                <li><Link className="sidebar-link" to="/appointments">Rendez-vous</Link></li>
                <li><Link className="sidebar-link" to="/about">A propos</Link></li>
            </ul>
        </nav>
    );
}

export default Sidebar;