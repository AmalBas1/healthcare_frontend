import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Patients.css";

function Patients() {
    const [patients, setPatients] = useState([]);
    const [newPatient, setNewPatient] = useState({ nom: "", prenom: "", email: "", dateNaissance: "" });
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        axios.get("http://localhost:8080/api/patients").then(res => {
            const data = Array.isArray(res.data) ? res.data : (res.data.content || []);
            setPatients(data);
        });
    }, []);

    const addPatient = (e) => {
        e.preventDefault();
        if (newPatient.id) {
            axios.put(`http://localhost:8080/api/patients/${newPatient.id}`, newPatient).then(() => window.location.reload());
        } else {
            axios.post("http://localhost:8080/api/patients", newPatient).then(() => window.location.reload());
        }
    };

    const deletePatient = (id) => {
        if(window.confirm("Supprimer ?")) {
            axios.delete(`http://localhost:8080/api/patients/${id}`).then(() => setPatients(patients.filter(p => p.id !== id)));
        }
    };

    return (
        <div className="patients-page">
            <div className="table-card">
                <div className="table-card-header">
                    <h3>Annuaire des Patients</h3>
                    <button className="btn-primary" onClick={() => { setNewPatient({nom:"", prenom:"", email:"", dateNaissance:""}); setShowModal(true); }}>Ajouter</button>
                </div>

                {showModal && (
                    <form onSubmit={addPatient}>
                        <input placeholder="Nom" value={newPatient.nom} onChange={e => setNewPatient({...newPatient, nom: e.target.value})} />
                        <input placeholder="Prénom" value={newPatient.prenom} onChange={e => setNewPatient({...newPatient, prenom: e.target.value})} />
                        <input placeholder="Email" value={newPatient.email} onChange={e => setNewPatient({...newPatient, email: e.target.value})} />
                        <input type="date" value={newPatient.dateNaissance} onChange={e => setNewPatient({...newPatient, dateNaissance: e.target.value})} />
                        <button type="submit" className="btn-primary">Enregistrer</button>
                    </form>
                )}

                <table className="patients-table">
                    <thead><tr><th>NOM</th><th>EMAIL</th><th>DATE NAISSANCE</th><th>ACTIONS</th></tr></thead>
                    <tbody>
                        {patients.map(p => (
                            <tr key={p.id}>
                                <td>{p.nom} {p.prenom}</td>
                                <td>{p.email}</td>
                                <td>{p.dateNaissance}</td>
                                <td>
                                    <button  className="btn-link" onClick={() => { setNewPatient(p); setShowModal(true); }}>Modifier</button>
                                    <button className="btn-link danger" onClick={() => deletePatient(p.id)}>Supprimer</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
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
                <div className="stat-card">
                    <div className="stat-label">DERNIÈRE SYNCHRONISATION</div>
                    <div className="stat-value" style={{fontSize: '14px'}}>Aujourd'hui, 09:45</div>
                </div>
            </div>
        </div>
    );
}

export default Patients;