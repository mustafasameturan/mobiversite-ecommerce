/**
 * API Service Module
 * 
 * This module is used to manage API requests throughout the application.
 * Creates an Axios-based HTTP client and provides JWT token-based authentication.
 * 
 * Features:
 * - Server-side and client-side cookie reading support
 * - Automatic JWT token addition (Authorization header)
 * - RESTful API methods (GET, POST, PUT, PATCH, DELETE)
 * - Error handling and response transformation
 * - Environment-based base URL configuration
 */
import axios from 'axios';
import { headers } from 'next/headers';

const getTokenFromCookie = async () => {
    if (typeof window === 'undefined') {
        try {
            const headersList = await headers();
            const cookie = headersList.get('cookie') || '';
            const tokenCookie = cookie.split(';').find(c => 
                c.trim().startsWith('auth-token=')
            );
            
            if (tokenCookie) {
                const token = tokenCookie.split('=')[1];
                return decodeURIComponent(token);
            }
        } catch (error) {
            return null;
        }
        return null;
    }
     
    const cookies = document.cookie.split(';')
    const tokenCookie = cookies.find(cookie => 
        cookie.trim().startsWith('auth-token=')
    )

    if (tokenCookie) {
        const token = tokenCookie.split('=')[1]
        return decodeURIComponent(token)
    }
    
    return null
}

export const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010',
    headers: {
        'Content-Type': 'application/json',
    }
});

apiClient.interceptors.request.use(async (config) => {
    const token = await getTokenFromCookie()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const api = {
    get: async (url, config = {}) => {
        try {
            const response = await apiClient.get(url, config)
            return response.data
        } catch (error) {
            throw error
        }
    },

    post: async (url, data = {}, config = {}) => {
        try {
            const response = await apiClient.post(url, data, config)
            return response.data
        } catch (error) {
            throw error
        }
    },

    put: async (url, data = {}, config = {}) => {
        try {
            const response = await apiClient.put(url, data, config)
            return response.data
        } catch (error) {
            throw error
        }
    },

    patch: async (url, data = {}, config = {}) => {
        try {
            const response = await apiClient.patch(url, data, config)
            return response.data
        } catch (error) {
            throw error
        }
    },

    delete: async (url, config = {}) => {
        try {
            const response = await apiClient.delete(url, config)
            return response.data
        } catch (error) {
            throw error
        }
    }
}