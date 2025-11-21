import api from './api';

export const authService = {
    async register(userData) {
        try {
            const response = await api.post('/register', userData);

            if (response.data.success) {
                localStorage.setItem('gameTracker-token', response.data.token);
                return response.data;
            } else {
                throw new Error(response.data.message);
            }
        } catch (error) {
            throw error.response?.data?.message || error.message || 'Error en el registro';
        }
    },

    async login(credentials) {
        try {
            const response = await api.post('/auth/login', credentials);

            if (response.data.success) {
                localStorage.setItem('gameTracker-token', response.data.token);
                return response.data;
            } else {
                throw new Error(response.data.message);
            }
        } catch (error) {
            throw error.response?.data?.message || error.message || 'Error en el inicio de sesión';
        }
    },

    logout() {
        localStorage.removeItem('gameTracker-token');
        window.location.href = '/';
    },

    getCurrentUser() {
        const token = localStorage.getItem('gameTracker-token');
        if (!token) return null;

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload;
        } catch (error) {
            return null;
        }
    },

    async getProfile() {
        try {
            const response = await api.get('/auth/me');
            return response.data;
        } catch (error) {
            this.logout();
            throw error;
        }
    }
};