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

export async function getProducts(filters = {}) {
    try {
        const queryParams = new URLSearchParams()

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

        const url = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        let products = await api.get(url)

        if (filters.selectedSize) {
            products = products.filter(product =>
                product.sizes && product.sizes.includes(filters.selectedSize)
            )
        }

        if (filters.selectedColor) {
            products = products.filter(product =>
                product.colors && product.colors.includes(filters.selectedColor)
            )
        }

        return {
            success: true,
            products: products || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to fetch products',
            products: []
        }
    }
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

export async function searchProducts(query, filters = {}) {
    try {
        let products = []

        if (query && query.trim()) {
            products = await api.get(`/products/search?q=${encodeURIComponent(query.trim())}`)
        } else {
            const queryParams = new URLSearchParams()

            if (filters.category && filters.category !== 'All Categories') {
                const mappedCategory = categoryMapping[filters.category]
                if (mappedCategory) {
                    queryParams.append('category', mappedCategory)
                }
            }

            if (filters.sort && sortMapping[filters.sort]) {
                const { field, order } = sortMapping[filters.sort]
                queryParams.append('_sort', field)
                queryParams.append('_order', order)
            }

            const url = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
            products = await api.get(url)
        }

        if (filters.selectedSize) {
            products = products.filter(product =>
                product.sizes && product.sizes.includes(filters.selectedSize)
            )
        }

        if (filters.selectedColor) {
            products = products.filter(product =>
                product.colors && product.colors.includes(filters.selectedColor)
            )
        }

        return {
            success: true,
            products: products || []
        }
    } catch (error) {
        return {
            success: false,
            error: error.response?.data?.error || 'Failed to search products',
            products: []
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
