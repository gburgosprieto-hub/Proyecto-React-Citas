import api from './api.js';

export async function createAppointment(data, token) {
    const response = await api.post('/date/create', data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function getMyAppointments(token) {
    const response = await api.get('/date/getByUser', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function getAppointments(token) {
    const response = await api.get('/dates', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function getAppointmentsByDay(data, token) {
    const response = await api.post('/date/getByDay', data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function deleteAppointment(data, token) {
    const response = await api.post('/date/delete', data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}