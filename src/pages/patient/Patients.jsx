import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Patients.css";

function Patients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://localhost:8080/api/patients")
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : (res.data.content || []);
                setPatients(data);
            })
            .catch(err => console.error("Erreur de récupération:", err))
            .finally(() => setLoading(false));
    }, []);


    const deletePatient = (id) => {
    if (window.confirm("Vous voulez vraiment suuprimer ce patient ?")) {
        axios.delete(`http://localhost:8080/api/patients/${id}`)
            .then(() => {
                setPatients(patients.filter(p => p.id !== id));
            })
            .catch(err => console.error("erreur", err));
    }
};
    return (
        <div className="patients-page">
            <div className="table-card">
                <div className="table-card-header">
                    <div>
                        <h3 className="table-card-title">Annuaire des Patients</h3>
                        <p className="table-card-sub">Visualisation et gestion de la base de données patients.</p>
                    </div>
                    <div className="table-card-actions">
                        <button className="btn-primary">Ajouter un patient</button>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-spinner">Chargement...</div>
                ) : (
                    <table className="patients-table">
                        <thead>
                            <tr>
                                <th>NOM</th>
                                <th>EMAIL</th>
                                <th>DATE DE NAISSANCE</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map(p => (
                                <tr key={p.id} className="patients-row">
                                    <td>{p.name}</td>
                                    <td>{p.email}</td>
                                    <td>{p.dob}</td>
                                    <td className="actions">
                                        <a href="#" className="link-action">Modifier</a>
                                        <a href="#" className="link-action danger"
                                        onClick={(e) => {  e.preventDefault(); deletePatient(p.id);}}>Supprimer</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className="patients-stats">
                <div className="stat-card">
                    <div className="stat-label">TOTAL PATIENTS</div>
                    <div className="stat-value">{patients.length}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">NOUVEAUX (CE MOIS)</div>
                    <div className="stat-value">+42</div>
                </div>
                <div className="stat-card small">
                    <div className="stat-label">Dernière synchronisation</div>
                    <div className="stat-note">Aujourd'hui, 09:45</div>
                </div>
            </div>
        </div>
    );
}

export default Patients;