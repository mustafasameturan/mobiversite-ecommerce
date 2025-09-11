'use client'

import { getFeaturedProducts, getProductById, getProducts, searchProducts } from './actions'

export async function handleGetProducts(filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 2000))

    const result = await getProducts(filters)

    if (result.success) {
        return result
    } else {
        return result
    }
}

export async function handleGetProductById(id) {
    await new Promise(resolve => setTimeout(resolve, 2000))

    const result = await getProductById(id)

    if (result.success) {
        return result
    } else {
        return result
    }
}

export async function handleSearchProducts(query, filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 2000))

    const result = await searchProducts(query, filters)

    if (result.success) {
        return result
    } else {
        return result
    }
}

export async function handleGetFeaturedProducts() {
    await new Promise(resolve => setTimeout(resolve, 2000))

    const result = await getFeaturedProducts()

    if (result.success) {
        return result
    } else {
        return result
    }
}
