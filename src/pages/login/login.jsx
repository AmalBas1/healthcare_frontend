import React, { useState } from 'react';
import api from '../../api/axios'; 
import { useNavigate } from 'react-router-dom';
import './login.css'

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault(); 

        api.post('/auth/login', { username, password }) 
            .then((res) => {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem("role", res.data.role);
                localStorage.setItem("username", res.data.username);
               
               const role = res.data.role;
            if (role === "PATIENT") {
                navigate("/patients/profile");
            } else if( role === "MEDECIN"){
                navigate("/medecins/profile");
            }
            else{ 
                 navigate('/');
            }

               
            })
            .catch((err) => {
                console.error("Erreur de connexion:", err);
                alert("Erreur: username ou mot de passe incorrect!");
            });
    };

    return (
       <div className="login-container">
            <div className="login-box">
                <h2 className="login-title">HealthCare+ Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="login-group">
                        <label>Nom d'utilisateur</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="login-group">
                        <label>Mot de passe</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required
                        />
                    </div>
                    <button type="submit" className="login-btn">Se connecter</button>
                </form>
            </div>
        </div>
    );
}

export default Login;