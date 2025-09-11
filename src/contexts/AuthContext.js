'use client'

import { logoutAction } from '@/app/auth/actions'
import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [token, setToken] = useState(null)

    const getUserFromCookie = () => {
        if (typeof window === 'undefined') return null
        
        const cookies = document.cookie.split(';')
        const userCookie = cookies.find(cookie => 
            cookie.trim().startsWith('user-info=')
        )
        
        if (userCookie) {
            try {
                const userInfo = userCookie.split('=')[1]
                return JSON.parse(decodeURIComponent(userInfo))
            } catch (error) {
                console.error('Error parsing user cookie:', error)
                return null
            }
        }
        return null
    }

    const getTokenFromCookie = () => {
        if (typeof window === 'undefined') return null
        
        const cookies = document.cookie.split(';')
        const tokenCookie = cookies.find(cookie => 
            cookie.trim().startsWith('auth-token=')
        )

        return tokenCookie ? tokenCookie.split('=')[1] : null
    }

    const logout = async () => {
        setUser(null)
        await logoutAction();
    }

    useEffect(() => {
        const userInfo = getUserFromCookie()
        setUser(userInfo)
        const token = getTokenFromCookie()
        setToken(token)
        setLoading(false)

        const checkUserStatus = () => {
            const currentUser = getUserFromCookie()
            setUser(currentUser)
        }

        window.addEventListener('focus', checkUserStatus)
        
        return () => {
            window.removeEventListener('focus', checkUserStatus)
        }
    }, [])

    const refreshUser = () => {
        const userInfo = getUserFromCookie()
        setUser(userInfo)
    }

    const value = {
        user,
        loading,
        token,
        logout,
        refreshUser,
        isAuthenticated: !!user
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}