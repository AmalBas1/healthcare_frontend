import React, {useState,useEffect} from 'react';
import axios from 'axios';
import "../patient/Patients.css"

function Doctors() {

  const [doctors, setDoctors] = useState([]);
  const [newDoctor, setNewDoctor] = useState({nom: "", specialite:"", email:""});
  const [showModal, setShowModal]= useState(false);

  useEffect(()=>{
    fetchDoctors();
  },[])

  const fetchDoctors=() => {
    axios.get("http://localhost:8080/api/medecins").then(res=>{
      const data = Array.isArray(res.data) ? res.data : (res.data.content || [])
      setDoctors(data);
    })
  }


  const addDoctor = (e) => {
    e.preventDefault();


    if(newDoctor.id){
      axios.put(`http://localhost:8080/api/medecins/${newDoctor.id}`, newDoctor)
      .then((res) =>{setDoctors(doctors.map(d=>d.id === newDoctor.id ? res.data : d));
        setShowModal(false);
        setNewDoctor({nom: "", specialite:"", email:""})

      })

      .catch(err => {
        console.log("Erreur de modification", err)
        alert("Erreur lors de la modification. Vérifiez les champs.")
      });
    }else{
      axios.post("http://localhost:8080/api/medecins", newDoctor)
      .then((res)=> {
        setDoctors([...doctors, res.data])
        setShowModal(false)
        setNewDoctor({nom: "", specialité:"", email:""})
      })
      .catch(err=>{
        console.error("Erreur d'ajout", err);
        if(err.response && err.response.status === 400){
          alert("Erreur : Cet email existe déjà ou les informations sont invalides !")
        }else{
          alert("Erreur lors de l'enregistrement du médecin.");

        }
      });
    }
  }



  const deleteDoctor = (id) =>{
    if(window.confirm("Voulez-vous vraiment supprimer ce médecin ?")){
      axios.delete(`http://localhost:8080/api/medecins/${id}`)
      .then (() =>{
        setDoctors(doctors.filter(d => d.id !== id));
      })
      .catch(err => {
        console.error("Erreur suppression", err)
      })

    }
  }

  const uniqueSpecialties = [...new Set(doctors.map(d => d.specialite))].length;
  return (
     <div className="patients-page">
            <div className="table-card">
                <div className="table-card-header">
                    <h3>Annuaire des Médecins</h3>
                    <button 
                        className="btn-primary" 
                        onClick={() => { setNewDoctor({ nom: "", specialite: "", email: "" }); setShowModal(true); }}
                    >
                        Ajouter
                    </button>
                </div>

                {showModal && (
                    <form onSubmit={addDoctor}>
                        <input 
                            placeholder="Nom" 
                            value={newDoctor.nom} 
                            onChange={e => setNewDoctor({ ...newDoctor, nom: e.target.value })} 
                            required 
                        />
                        <input 
                            placeholder="Spécialité" 
                            value={newDoctor.specialite} 
                            onChange={e => setNewDoctor({ ...newDoctor, specialite: e.target.value })} 
                            required 
                        />
                        <input 
                            type="email" 
                            placeholder="Email" 
                            value={newDoctor.email} 
                            onChange={e => setNewDoctor({ ...newDoctor, email: e.target.value })} 
                            required 
                        />
                        <button type="submit" className="btn-primary">Enregistrer</button>
                    </form>
                )}

                <table className="patients-table">
                    <thead>
                        <tr>
                            <th>NOM</th>
                            <th>SPÉCIALITÉ</th>
                            <th>EMAIL</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {doctors.map(d => (
                            <tr key={d.id}>
                                <td>{d.nom}</td>
                                <td>{d.specialite}</td>
                                <td>{d.email}</td>
                                <td>
                                    <button className="btn-link" onClick={() => { setNewDoctor(d); setShowModal(true); }}>Modifier</button>
                                    <button className="btn-link danger" onClick={() => deleteDoctorsFallback(d.id)}>Supprimer</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="patients-stats">
                <div className="stat-card">
                    <div className="stat-label">TOTAL PRATICIENS</div>
                    <div className="stat-value">{doctors.length}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">CONSULTATIONS / JOUR</div>
                    <div className="stat-value">148</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">SPÉCIALITÉS</div>
                    <div className="stat-value">{uniqueSpecialties}</div>
                </div>
            </div>
        </div>
    );
    
    function deleteDoctorsFallback(id) {
        deleteDoctor(id);
    }
}

export default Doctors;
