'use client'

import { getFeaturedProducts, getProductById, getProductsPaginated, searchProductsPaginated, getSizes } from './actions'

export async function handleGetProductById(id) {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const result = await getProductById(id)

    if (result.success) {
        return result
    } else {
        return result
    }
}


export async function handleGetFeaturedProducts() {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const result = await getFeaturedProducts()

    if (result.success) {
        return result
    } else {
        return result
    }
}

export async function handleGetProductsPaginated(page = 1, limit = 9, filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const result = await getProductsPaginated(page, limit, filters)

    return result
}

export async function handleSearchProductsPaginated(query, page = 1, limit = 10, filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const result = await searchProductsPaginated(query, page, limit, filters)

    return result
}

export async function handleGetSizes() {
    await new Promise(resolve => setTimeout(resolve, 500))

    const result = await getSizes()

    return result
}
