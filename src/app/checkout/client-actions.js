'use client'

import toast from 'react-hot-toast'
import { getUserAddresses, createAddress, deleteAddress, createOrder } from './actions'

export async function handleGetUserAddresses(userId) {
    const result = await getUserAddresses(userId)
    
    if (!result.success) {
        toast.error(result.error)
    }
    
    return result
}

export async function handleCreateAddress(addressData) {
    const loadingToast = toast.loading('Adding address...')
    
    const result = await createAddress(addressData)
    
    if (result.success) {
        toast.success('Address added successfully', { id: loadingToast })
    } else {
        toast.error(result.error, { id: loadingToast })
    }
    
    return result
}

export async function handleDeleteAddress(addressId) {
    const loadingToast = toast.loading('Deleting address...')
    
    const result = await deleteAddress(addressId)
    
    if (result.success) {
        toast.success('Address deleted successfully', { id: loadingToast })
    } else {
        toast.error(result.error, { id: loadingToast })
    }
    
    return result
}

export async function handleCreateOrder(orderData) {
    const result = await createOrder(orderData)
    
    if (!result.success) {
        toast.error(result.error)
    }
    
    return result
}