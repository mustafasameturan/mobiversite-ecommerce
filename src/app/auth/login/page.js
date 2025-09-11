'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { handleLogin } from '@/app/auth/client-actions'
import Button from "@/components/ui/Button"
import Link from "@/components/ui/Link"
import Input from "@/components/ui/Input"

export default function Login() {

    const { isAuthenticated } = useAuth()
    const router = useRouter()
    const searchParams = useSearchParams()

    const [pending, setPending] = useState(false)

    const returnUrl = searchParams.get('returnUrl') || '/'

    useEffect(() => {
        if (isAuthenticated) {
            router.push(returnUrl)
        }
    }, [isAuthenticated, router, returnUrl])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setPending(true)
        
        const formData = new FormData(e.target)
        await handleLogin(formData)
        
        setPending(false)
    }

    return (
        <div className="mx-auto flex min-w-7xl flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Login to your account
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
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
                    <p className="text-gray-600">Don't have an account?
                        <Link href="/auth/register" variant="primary" className="ml-1">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}