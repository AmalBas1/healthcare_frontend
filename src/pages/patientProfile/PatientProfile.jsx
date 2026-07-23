import { useState, useEffect } from "react";
import api from "../../api/axios";
import "./PatientProfile.css";

function PatientProfile() {
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get("/patients/me")
            .then((res) => {
                setPatient(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erreur:", err);
                setError("Nous n'avons pas pu récupérer les informations du patient !");
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="loading-state">Chargement</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="patient-profile-page">
          

            <div className="profile-card">
                <h2>Informations Personnelles</h2>
                
                {patient && (
                    <div className="profile-info">
                        <div className="info-item">
                            <span className="info-label">Nom & Prénom:</span>
                            <span className="info-value">{patient.nom} {patient.prenom}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Email:</span>
                            <span className="info-value">{patient.email}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Téléphone:</span>
                            <span className="info-value">{patient.telephone}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Adresse:</span>
                            <span className="info-value">{patient.adresse}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Date de Naissance:</span>
                            <span className="info-value">{patient.dateNaissance}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PatientProfile;