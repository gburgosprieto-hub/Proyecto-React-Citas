import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getProfile } from '../services/authService.js';

function Profile() {
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState(false);
    const token = sessionStorage.getItem('token');

    useEffect(() => {
        async function loadProfile() {
            try {
                const data = await getProfile(token);
                setProfile(data);
            } catch (error) {
                setError(true);
                toast.error(error.response?.data?.msg || 'Error al cargar el perfil');
            }
        }

        if (token) {
            loadProfile();
        }
    }, [token]);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (error) {
        return <p>No se ha podido cargar el perfil.</p>;
    }

    if (!profile) {
        return <p>Cargando perfil...</p>;
    }

    return (
        <section>
            <h2>Mi perfil</h2>

            <div className="profile-card">
                <p><strong>Nombre:</strong> {profile.name}</p>
                <p><strong>Apellidos:</strong> {profile.lastname}</p>
                <p><strong>Usuario:</strong> {profile.username}</p>
                <p><strong>Correo electronico:</strong> {profile.email}</p>
                <p><strong>Telefono:</strong> {profile.phone}</p>
                <p><strong>Fecha de nacimiento:</strong> {profile.date}</p>
            </div>
        </section>
    );
}

export default Profile;