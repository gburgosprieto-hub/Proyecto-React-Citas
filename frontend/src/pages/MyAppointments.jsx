import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { getCenters } from '../services/centerService.js';

import {
    createAppointment,
    getMyAppointments,
    deleteAppointment
} from '../services/appointmentService.js';

import { formatAppointmentDate } from '../utils/dateUtils.js';
import AppointmentList from '../components/AppointmentList.jsx';

function MyAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [centers, setCenters] = useState([]);

    const { register, handleSubmit, reset } = useForm();

    const token = sessionStorage.getItem('token');

    useEffect(() => {
        async function loadData() {
            try {
                const appointmentsData = await getMyAppointments(token);
                const centersData = await getCenters(token);

                setAppointments(appointmentsData);
                setCenters(centersData);
            } catch {
                toast.error('Error al cargar los datos');
            }
        }

        loadData();
    }, [token]);

    async function refreshAppointments() {
        try {
            const data = await getMyAppointments(token);
            setAppointments(data);
        } catch {
            toast.error('Error al actualizar las citas');
        }
    }

    async function onSubmit(data) {
        const appointment = {
            center: data.center,
            date: formatAppointmentDate(data.date, data.hour)
        };

        try {
            const response = await createAppointment(appointment, token);

            toast.success(response.msg);
            reset();

            await refreshAppointments();
        } catch (error) {
            toast.error(
                error.response?.data?.error || 'Error al crear la cita'
            );
        }
    }

    async function handleCancel(appointment) {
        if (!window.confirm('¿Quieres cancelar esta cita?')) {
            return;
        }

        const data = {
            center: appointment.center,
            date: appointment.date
        };

        try {
            const response = await deleteAppointment(data, token);

            toast.success(response.msg);

            await refreshAppointments();
        } catch (error) {
            toast.error(
                error.response?.data?.error || 'Error al cancelar la cita'
            );
        }
    }

    return (
        <section>
            <h2>Mis citas</h2>

            <AppointmentList
                appointments={appointments}
                onCancel={handleCancel}
            />

            <h2>Reservar una cita</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="center">Centro de salud</label>

                <select
                    id="center"
                    {...register('center', { required: true })}
                >
                    <option value="">Selecciona un centro</option>

                    {centers.map(center => (
                        <option key={center.name} value={center.name}>
                            {center.name}
                        </option>
                    ))}
                </select>

                <label htmlFor="date">Fecha de la cita</label>
                <input
                    id="date"
                    type="date"
                    {...register('date', { required: true })}
                />

                <label htmlFor="hour">Hora de la cita</label>

                <select
                    id="hour"
                    {...register('hour', { required: true })}
                >
                    <option value="">Selecciona una hora</option>

                    {Array.from({ length: 24 }, (_, i) => {
                        const hour = String(i).padStart(2, '0');

                        return (
                            <option key={hour} value={hour}>
                                {hour}:00
                            </option>
                        );
                    })}
                </select>

                <button type="submit">Reservar cita</button>

            </form>
        </section>
    );
}

export default MyAppointments;