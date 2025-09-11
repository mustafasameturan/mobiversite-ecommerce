'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { handleRegister } from '@/app/auth/client-actions'
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Link from "@/components/ui/Link"

export default function Register() {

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
        await handleRegister(formData)
        
        setPending(false)
    }

    return (
        <div className="mx-auto flex min-w-7xl flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <h1 className="text-center text-3xl font-bold tracking-tight text-gray-900">Create your account</h1>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Join Mobiversite and start your modern e-commerce journey
                    </p>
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
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            variant="form"
                            width="full"
                            required
                            label="Name"
                            rounding="top"
                            className="sr-only-label"
                        />
                        <Input
                            type="email"
                            id="email-address"
                            name="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            variant="form"
                            width="full"
                            required
                            label="Email address"
                            rounding="none"
                            className="sr-only-label"
                        />
                        <Input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            autoComplete="new-password"
                            variant="form"
                            width="full"
                            required
                            label="Password"
                            rounding="none"
                            className="sr-only-label"
                        />
                        <Input
                            type="password"
                            id="confirm-password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                            variant="form"
                            width="full"
                            required
                            label="Confirm Password"
                            rounding="bottom"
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
                            {pending ? 'Creating account...' : 'Register'}
                        </Button>
                    </div>
                </form>
                <p className="text-center text-sm text-gray-600">
                    Already have an account?
                    <Link href="/auth/login" variant="primary" className="ml-1">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}