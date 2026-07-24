import { useNavigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

function Forbidden() {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");

    return (
        <MainLayout>
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h1>403</h1>
            <h2>Accès Interdit</h2>
            <p>Désolé, vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
            <button 
                className="btn-primary" 
                onClick={() => {
                    if(role == "MEDECIN"){
                        navigate("/medecins/profile")
                    }else if (role == "PATIENT"){
                        navigate("/patients/profile")
                    }
                }
            }
                style={{ marginTop: "20px", padding: "10px 20px" }}
            >
                Retour à l'accueil
            </button>
        </div>
        </MainLayout>
    );
}

export default Forbidden;