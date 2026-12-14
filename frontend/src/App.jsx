import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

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
    return (
        <BrowserRouter>
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Navigate to="/login" />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/centers" element={<Centers />} />
                    <Route path="/appointments" element={<Appointments />} />
                    <Route path="/my-appointments" element={<MyAppointments />} />
                </Routes>
            </main>

            <Footer />
        </BrowserRouter>
    );
}

export default App;