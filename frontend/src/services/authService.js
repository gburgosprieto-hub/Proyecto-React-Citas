import api from './api.js';

export async function register(data) {
    const response = await api.post('/register', data);
    return response.data;
}

export async function login(data) {
    const response = await api.post('/login', data);
    return response.data;
}

export async function getProfile(token) {
    const response = await api.get('/profile', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}