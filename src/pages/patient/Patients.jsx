import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Patients.css";

function Patients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newPatient, setNewPatient] = useState({ nom: "",prenom: "", email: "", dateNaissance: "" });
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        axios.get("http://localhost:8080/api/patients")
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : (res.data.content || []);
                setPatients(data);
                console.log(res.data)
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


    const addPatient = (e) => {
    e.preventDefault();

    if (newPatient.id) {
        axios.put(`http://localhost:8080/api/patients/${newPatient.id}`, newPatient)
            .then(res => {
                setPatients(patients.map(p => p.id === newPatient.id ? res.data : p));
                closeModal(); 
            });
    } else {
        axios.post("http://localhost:8080/api/patients", newPatient)
            .then(res => {
                setPatients([...patients, res.data]);
                closeModal();
            });
    }
};

    
    const closeModal = () => {
    setNewPatient({ nom: "", prenom: "", email: "", dateNaissance: "" });
    setShowModal(false);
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
                        <button className="btn-primary" onClick={() => { setNewPatient({ nom: "", prenom: "", email: "", dateNaissance: "", id: null });setShowModal(true); }}>Ajouter un patient</button>
                    </div>
                    {showModal && (
                        <div className="modal-overlay">
                            <div className="modal-content">
                                <h3>Nouveau Patient</h3>
                                <form onSubmit={(e) => { addPatient(e); setShowModal(false); }}>
                                    <input type="text" placeholder="Nom" value={newPatient.nom} onChange={e => setNewPatient({...newPatient, nom: e.target.value})} required />
                                    <input type="text" placeholder="Prénom" value={newPatient.prenom} onChange={e => setNewPatient({...newPatient, prenom: e.target.value})} required />
                                    <input type="email" placeholder="Email" value={newPatient.email} onChange={e => setNewPatient({...newPatient, email: e.target.value})} required />
                                    <input type="date" value={newPatient.dateNaissance} onChange={e => setNewPatient({...newPatient, dateNaissance: e.target.value})} required />
                                    <div className="modal-actions">
                                        <button type="button" onClick={() => setShowModal(false)}>Annuler</button>
                                        <button type="submit" className="btn-primary">Enregistrer</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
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
                                    <td>{p.nom}</td>
                                    <td>{p.email}</td>
                                    <td>{p.dateNaissance}</td>
                                    <td className="actions">
                                        <a href="#" className="link-action" onClick={(e) => { e.preventDefault(); setNewPatient(p); setShowModal(true);}}>Modifier</a>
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