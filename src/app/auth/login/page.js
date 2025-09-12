'use client'

import { handleLogin } from '@/app/auth/client-actions'
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Link from "@/components/ui/Link"
import { useAuth } from '@/contexts/AuthContext'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Login() {

    const { isAuthenticated } = useAuth()
    const router = useRouter()
    const searchParams = useSearchParams()

    const [pending, setPending] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const [savedEmail, setSavedEmail] = useState('')

    const returnUrl = searchParams.get('returnUrl') || '/'

    useEffect(() => {
        if (isAuthenticated) {
            router.push(returnUrl)
        }
    }, [isAuthenticated, router, returnUrl])

    useEffect(() => {
        const savedEmailFromStorage = localStorage.getItem('rememberedEmail')
        if (savedEmailFromStorage) {
            setSavedEmail(savedEmailFromStorage)
            setRememberMe(true)
        }
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setPending(true)

        const formData = new FormData(e.target)
        const email = formData.get('email')

        try {
            const result = await handleLogin(formData)

            if (result.success) {
                if (rememberMe) {
                    localStorage.setItem('rememberedEmail', email)
                } else {
                    localStorage.removeItem('rememberedEmail')
                }
            }

        } catch (error) {}

        setPending(false)
    }

    return (
        <div className="flex flex-col items-center px-4 py-4 sm:py-8 sm:px-6 lg:px-8">
            <div className="w-full max-w-xs sm:max-w-md space-y-6 sm:space-y-8">
                <div>
                    <h2 className="mt-2 sm:mt-6 text-center text-xl sm:text-3xl font-extrabold text-gray-900">
                        Login to your account
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="mt-4 sm:mt-8 space-y-3 sm:space-y-6">
                    {/* Hidden redirect field */}
                    <input
                        type="hidden"
                        name="redirect"
                        value={returnUrl}
                    />

                    <div className="rounded-md shadow-sm -space-y-px">
                        <Input
                            type="email"
                            id="email-address"
                            name="email"
                            placeholder="Email address"
                            autoComplete="email"
                            variant="form"
                            width="full"
                            required
                            rounding="top"
                            label="Email address"
                            className="sr-only-label"
                            value={savedEmail}
                            onChange={(e) => setSavedEmail(e.target.value)}
                        />
                        <Input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Password"
                            autoComplete="current-password"
                            variant="form"
                            width="full"
                            required
                            rounding="bottom"
                            label="Password"
                            className="sr-only-label"
                        />
                    </div>

                    {/* Remember Me Checkbox */}
                    <div className="flex items-center justify-end">
                        <label htmlFor="remember-me" className="mr-2 block text-sm text-gray-700 cursor-pointer">
                            Remember me
                        </label>
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                        />
                    </div>

                    <div>
                        <Button
                            type="submit"
                            variant="primary"
                            size="full"
                            disabled={pending}
                        >
                            {pending ? 'Logging in...' : 'Login'}
                        </Button>
                    </div>
                </form>
                <div className="text-sm text-center">
                    <p className="text-gray-600">
                        <span className="block sm:inline">Don't have an account?</span>
                        <Link href="/auth/register" variant="primary" className="ml-1">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}