import api from './api.js';

export async function getCenters(token) {
    const response = await api.get('/centers', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function createCenter(data, token) {
    const response = await api.post('/centers', data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}