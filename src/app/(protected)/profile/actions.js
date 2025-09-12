'use server'

import { api } from '@/services/api'

export async function getUserOrders(userId) {
    try {
        const orders = await api.get(`/orders/user/${userId}`)

        return {
            success: true,
            orders: orders || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch orders',
            orders: []
        }
    }
}

export async function getOrderById(orderId) {
    try {
        const order = await api.get(`/orders/${orderId}`)

        return {
            success: true,
            order
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Order not found',
            order: null
        }
    }
}

export async function getCurrentUser() {
    try {
        const result = await api.get('/auth/me')

        return {
            success: true,
            user: result.user
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to get user data'
        }
    }
}

export async function updateUserProfile(profileData) {
    try {
        const result = await api.put('/auth/profile', profileData)

        return {
            success: true,
            user: result.user,
            message: result.message
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to update profile'
        }
    }
}
