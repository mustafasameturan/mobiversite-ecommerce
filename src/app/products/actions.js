'use server'

import { api } from '@/services/api'

const categoryMapping = {
    'All Categories': null,
    'Men\'s Clothing': 'men\'s clothing',
    'Women\'s Clothing': 'women\'s clothing',
    'Electronics': 'electronics',
    'Jewelery': 'jewelery'
}

const sortMapping = {
    'Most Popular': { field: 'rating.count', order: 'desc' },
    'Newest': { field: 'id', order: 'desc' },
    'Price: Low to High': { field: 'price', order: 'asc' },
    'Price: High to Low': { field: 'price', order: 'desc' }
}

export async function getProductById(id) {
    try {
        const product = await api.get(`/products/${id}`)

        return {
            success: true,
            product
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Product not found',
            product: null
        }
    }
}


export async function getFeaturedProducts() {
    try {
        const products = await api.get('/products?featured=true')

        return {
            success: true,
            products: products || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch featured products',
            products: []
        }
    }
}

export async function getProductsPaginated(page = 1, limit = 9, filters = {}) {
    try {
        const queryParams = new URLSearchParams()
        queryParams.append('page', page)
        queryParams.append('limit', limit)

        if (filters.category && filters.category !== 'All Categories') {
            const mappedCategory = categoryMapping[filters.category]
            if (mappedCategory) {
                queryParams.append('category', mappedCategory)
            }
        }

        if (filters.priceRange && filters.priceRange > 0) {
            queryParams.append('price_lte', filters.priceRange)
        }

        if (filters.sort && sortMapping[filters.sort]) {
            const { field, order } = sortMapping[filters.sort]
            queryParams.append('_sort', field)
            queryParams.append('_order', order)
        }

        if (filters.selectedSize) {
            queryParams.append('size', filters.selectedSize)
        }

        if (filters.selectedColor) {
            queryParams.append('color', filters.selectedColor)
        }

        const url = `/products/paginated?${queryParams.toString()}`
        const response = await api.get(url)

        const products = response.products || []

        return {
            success: true,
            products,
            pagination: response.pagination
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch products',
            products: [],
            pagination: null
        }
    }
}

export async function searchProductsPaginated(query, page = 1, limit = 10, filters = {}) {
    try {
        const queryParams = new URLSearchParams()
        queryParams.append('page', page)
        queryParams.append('limit', limit)
        
        if (query && query.trim()) {
            queryParams.append('q', query.trim())
        }

        if (filters.category && filters.category !== 'All Categories') {
            const mappedCategory = categoryMapping[filters.category]
            if (mappedCategory) {
                queryParams.append('category', mappedCategory)
            }
        }

        if (filters.priceRange && filters.priceRange > 0) {
            queryParams.append('price_lte', filters.priceRange)
        }

        if (filters.sort && sortMapping[filters.sort]) {
            const { field, order } = sortMapping[filters.sort]
            queryParams.append('_sort', field)
            queryParams.append('_order', order)
        }

        if (filters.selectedSize) {
            queryParams.append('size', filters.selectedSize)
        }

        if (filters.selectedColor) {
            queryParams.append('color', filters.selectedColor)
        }

        const url = `/products/paginated?${queryParams.toString()}`
        const response = await api.get(url)

        const products = response.products || []

        return {
            success: true,
            products,
            pagination: response.pagination
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to search products',
            products: [],
            pagination: null
        }
    }
}

export async function getSizes() {
    try {
        const response = await api.get('/products/sizes')
        
        return {
            success: true,
            sizes: response.sizes || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch sizes',
            sizes: []
        }
    }
}
