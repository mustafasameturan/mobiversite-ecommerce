'use server'

import { api } from '@/services/api'

export async function getUserAddresses(userId) {
    try {
        const addresses = await api.get(`/addresses/user/${userId}`)

        return {
            success: true,
            addresses: addresses || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch addresses',
            addresses: []
        }
    }
}

export async function createAddress(addressData) {
    try {
        const result = await api.post('/addresses', addressData)

        return {
            success: true,
            address: result.address
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to create address'
        }
    }
}

export async function deleteAddress(addressId) {
    try {
        await api.delete(`/addresses/${addressId}`)

        return {
            success: true
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to delete address'
        }
    }
}

export async function createOrder(orderData) {
    try {
        const result = await api.post('/orders', orderData)

        return {
            success: true,
            order: result.order
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to create order'
        }
    }
}
