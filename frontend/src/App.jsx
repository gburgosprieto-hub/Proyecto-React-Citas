import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from './layout/MainHeader.jsx';
import Footer from './layout/MainFooter.jsx';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Centers from './pages/Centers.jsx';
import Appointments from './pages/Appointments.jsx';
import MyAppointments from './pages/MyAppointments.jsx';

import './App.css';

function App() {
    const [token, setToken] = useState(sessionStorage.getItem('token'));

    function handleLogin(newToken) {
        sessionStorage.setItem('token', newToken);
        setToken(newToken);
    }

    function handleLogout() {
        sessionStorage.removeItem('token');
        setToken(null);
    }

    return (
        <BrowserRouter>
            <Header token={token} onLogout={handleLogout} />

            <main>
                <Routes>
                    <Route path="/" element={<Navigate to={token ? '/profile' : '/login'} replace />} />

                    <Route path="/login" element={token ? <Navigate to="/profile" replace /> : <Login onLogin={handleLogin} />} />

                    <Route path="/register" element={token ? <Navigate to="/profile" replace /> : <Register />} />

                    <Route path="/profile" element={token ? <Profile /> : <Navigate to="/login" replace />} />

                    <Route path="/centers" element={token ? <Centers /> : <Navigate to="/login" replace />} />

                    <Route path="/appointments" element={token ? <Appointments /> : <Navigate to="/login" replace />} />

                    <Route path="/my-appointments" element={token ? <MyAppointments /> : <Navigate to="/login" replace />} />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>

            <Footer />
            <ToastContainer position="top-right" autoClose={3000} />
        </BrowserRouter>
    );
}

export default App;