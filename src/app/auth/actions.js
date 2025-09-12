'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { api } from '@/services/api'

export async function loginAction(prevState, formData) {
    const email = formData.get('email')
    const password = formData.get('password')
    const redirectUrl = formData.get('redirect') || '/'
    
    if (!email || !password) {
        return { 
            success: false, 
            error: 'Email and password are required' 
        }
    }

    try {
        const data = await api.post('/auth/login', { email, password })
        
        if (data.token && data.user) {
            const cookieStore = await cookies()
            cookieStore.set('auth-token', data.token, {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            })

            cookieStore.set('user-info', JSON.stringify({
                id: data.user.id,
                name: data.user.name,
                email: data.user.email
            }), {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            })

            return { success: true, user: data.user, redirect: redirectUrl }
        }

        return { 
            success: false, 
            error: 'Invalid response from server' 
        }
    } catch (error) {
        return { 
            success: false, 
            error: error.response?.data?.error || 'Network error. Please try again.' 
        }
    }
}

export async function registerAction(prevState, formData) {
    const name = formData.get('name')
    const email = formData.get('email')
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')
    const redirectUrl = formData.get('redirect') || '/'
    
    if (!name || !email || !password || !confirmPassword) {
        return { 
            success: false, 
            error: 'All fields are required' 
        }
    }

    if (password !== confirmPassword) {
        return { 
            success: false, 
            error: 'Passwords do not match' 
        }
    }

    if (password.length < 6) {
        return { 
            success: false, 
            error: 'Password must be at least 6 characters' 
        }
    }

    try {
        const data = await api.post('/auth/register', { name, email, password })
        
        if (data.token && data.user) {
            const cookieStore = await cookies()
            cookieStore.set('auth-token', data.token, {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            })

            cookieStore.set('user-info', JSON.stringify({
                id: data.user.id,
                name: data.user.name,
                email: data.user.email
            }), {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            })

            return { success: true, user: data.user, redirect: redirectUrl }
        }

        return { 
            success: false, 
            error: 'Invalid response from server' 
        }
    } catch (error) {
        return { 
            success: false, 
            error: error.response?.data?.error || 'Network error. Please try again.' 
        }
    }
}

export async function logoutAction() {
    const cookieStore = await cookies()
    
    cookieStore.delete('auth-token')
    cookieStore.delete('user-info')
    
    redirect('/auth/login')
}
