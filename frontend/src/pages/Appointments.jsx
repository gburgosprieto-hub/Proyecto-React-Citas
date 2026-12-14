import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import {
    getAppointments,
    getAppointmentsByDay
} from '../services/appointmentService.js';

import { formatDate } from '../utils/dateUtils.js';
import AppointmentList from '../components/AppointmentList.jsx';

function Appointments() {
    const [appointments, setAppointments] = useState([]);

    const { register, handleSubmit, reset } = useForm();

    const token = sessionStorage.getItem('token');

    useEffect(() => {
        async function loadAppointments() {
            try {
                const data = await getAppointments(token);
                setAppointments(data);
            } catch {
                toast.error('Error al cargar las citas');
            }
        }

        loadAppointments();
    }, [token]);

    async function onSubmit(data) {
        try {
            const response = await getAppointmentsByDay({
                day: formatDate(data.day)
            }, token);

            setAppointments(response);
        } catch (error) {
            toast.error(
                error.response?.data?.error || 'Error al consultar las citas'
            );
        }
    }

    async function showAllAppointments() {
        try {
            const data = await getAppointments(token);

            setAppointments(data);
            reset();
        } catch {
            toast.error('Error al cargar las citas');
        }
    }

    return (
        <section>
            <h2>Todas las citas</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="day">Consultar citas por fecha</label>

                <input
                    id="day"
                    type="date"
                    {...register('day', { required: true })}
                />

                <button type="submit">Buscar citas</button>

                <button
                    type="button"
                    onClick={showAllAppointments}
                >
                    Mostrar todas las citas
                </button>

            </form>

            <AppointmentList appointments={appointments} />

        </section>
    );
}

export default Appointments;