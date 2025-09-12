'use server'

import { api } from '@/services/api'

export async function getUserWishlists(userId) {
    try {
        const wishlists = await api.get(`/wishlists/user/${userId}`)

        return {
            success: true,
            wishlists: wishlists || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch wishlists',
            wishlists: []
        }
    }
}

export async function addToWishlist(productId) {
    try {
        const result = await api.post('/wishlists', { productId })

        return {
            success: true,
            wishlist: result.wishlist,
            message: result.message
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to add to wishlist'
        }
    }
}

export async function removeFromWishlist(userId, productId) {
    try {
        const result = await api.delete(`/wishlists/${userId}/${productId}`)

        return {
            success: true,
            message: result.message
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to remove from wishlist'
        }
    }
}
