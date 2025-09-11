import axios from 'axios'

export const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010',
    headers: {
        'Content-Type': 'application/json',
    }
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