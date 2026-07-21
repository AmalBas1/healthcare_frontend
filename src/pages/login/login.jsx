import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault(); 

        api.post('/auth/login', { username, password })
            .then((res) => {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data));

                navigate('/dashboard');
            })
            .catch((err) => {
                alert("Erreur: Email ou mot de passe غلط!");
            });
    };

    return (
        <div style={{ padding: '50px' }}>
            <h2>Connexion HealthCare+</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Nom d'utilisateur: </label>
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                    />
                </div>
                <br />
                <div>
                    <label>Mot de passe: </label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                </div>
                <br />
                <button type="submit">Se connecter</button>
            </form>
        </div>
    );
}

export default Login;