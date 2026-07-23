import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Patients.css";
import api from "../../api/axios";

function Patients() {
    const [patients, setPatients] = useState([]);
    const [newPatient, setNewPatient] = useState({ nom: "", prenom: "", email: "", dateNaissance: "" });
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = () => {
        api.get("/patients").then(res => {
            const data = Array.isArray(res.data) ? res.data : (res.data.content || []);
            setPatients(data);
        });
    };

    const addPatient = (e) => {
        e.preventDefault();
        
        if (newPatient.id) {
            axios.put(`http://localhost:8080/api/patients/${newPatient.id}`, newPatient)
                .then((res) => {
                    setPatients(patients.map(p => p.id === newPatient.id ? res.data : p));
                    setShowModal(false);
                    setNewPatient({ nom: "", prenom: "", email: "", dateNaissance: "" });
                })
                .catch(err => {
                    console.error("Erreur modification:", err);
                    alert("Erreur lors de la modification. Vérifiez les champs.");
                });
        } else {
            axios.post("http://localhost:8080/api/patients", newPatient)
                .then((res) => {
                    setPatients([...patients, res.data]);
                    setShowModal(false);
                    setNewPatient({ nom: "", prenom: "", email: "", dateNaissance: "" });
                })
                .catch(err => {
                    console.error("Erreur ajout:", err);
                    if (err.response && err.response.status === 400) {
                        alert("Erreur : Cet email existe déjà ou les informations sont invalides !");
                    } else {
                        alert("Erreur lors de l'enregistrement du patient.");
                    }
                });
        }
    };

    const deletePatient = (id) => {
        if(window.confirm("Voulez-vous vraiment supprimer ce patient ?")) {
            axios.delete(`http://localhost:8080/api/patients/${id}`)
                .then(() => {
                    setPatients(patients.filter(p => p.id !== id));
                })
                .catch(err => {
                    console.error("Erreur suppression:", err);
                });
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
                        <input placeholder="Nom" value={newPatient.nom} onChange={e => setNewPatient({...newPatient, nom: e.target.value})} required />
                        <input placeholder="Prénom" value={newPatient.prenom} onChange={e => setNewPatient({...newPatient, prenom: e.target.value})} required />
                        <input type="email" placeholder="Email" value={newPatient.email} onChange={e => setNewPatient({...newPatient, email: e.target.value})} required />
                        <input type="date" value={newPatient.dateNaissance} onChange={e => setNewPatient({...newPatient, dateNaissance: e.target.value})} required />
                        <button type="submit" className="btn-primary">Enregistrer</button>
                    </form>
                )}

                <table className="patients-table">
                    <thead>
                        <tr>
                            <th>NOM</th>
                            <th>EMAIL</th>
                            <th>DATE NAISSANCE</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map(p => (
                            <tr key={p.id}>
                                <td>{p.nom} {p.prenom}</td>
                                <td>{p.email}</td>
                                <td>{p.dateNaissance}</td>
                                <td>
                                    <button className="btn-link" onClick={() => { setNewPatient(p); setShowModal(true); }}>Modifier</button>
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