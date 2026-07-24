import { useState, useEffect } from "react";
import api from "../../api/axios";
import "../patientProfile/PatientProfile.css";

function PatientProfile() {
    const [medecin, setMedecin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get("/medecins/me")
            .then((res) => {
                setMedecin(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erreur:", err);
                setError("Nous n'avons pas pu récupérer les informations du médecin !");
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="loading-state">Chargement</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="patient-profile-page">
          

            <div className="profile-card">
                <h2>Informations Personnelles</h2>
                
                {medecin && (
                    <div className="profile-info">
                        <div className="info-item">
                            <span className="info-label">Nom:</span>
                            <span className="info-value">{medecin.nom} </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Email:</span>
                            <span className="info-value">{medecin.email}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Téléphone:</span>
                            <span className="info-value">{medecin.telephone}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Adresse:</span>
                            <span className="info-value">{medecin.specialite}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PatientProfile;