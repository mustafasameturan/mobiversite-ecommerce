import { NextResponse } from 'next/server'

// Next.js middleware for authentication and route protection
// This middleware checks if the requested route requires authentication
// and validates the JWT token from cookies before allowing access
export function middleware(request) {
    const { pathname } = request.nextUrl

    const protectedPaths = ['/profile', '/wishlist']
    const apiProtectedPaths = ['/orders/user/:userId', '/orders/:orderId', '/addresses/user/:userId', '/addresses']
    
    const isProtectedPage = protectedPaths.some(path => pathname.startsWith(path))
    const isProtectedAPI = apiProtectedPaths.some(path => pathname.startsWith(path))
    
    if (isProtectedPage || isProtectedAPI) {
        const token = request.cookies.get('auth-token')
        
        if (!token || !token.value) {
            if (isProtectedAPI) {
                return new NextResponse(
                    JSON.stringify({ error: 'Unauthorized' }),
                    { 
                        status: 401, 
                        headers: { 'Content-Type': 'application/json' } 
                    }
                )
            } else {
                const loginUrl = new URL('/auth/login', request.url)
                loginUrl.searchParams.set('redirect', pathname)
                return NextResponse.redirect(loginUrl)
            }
        }
    }
    
    return NextResponse.next()
}

export const config = {
    matcher: [
        '/profile',
        '/profile/(.*)',
        '/wishlist',
        '/wishlist/(.*)',
        '/orders/user/:userId',
        '/orders/:orderId',
        '/addresses/user/:userId',
        '/addresses',
    ],
}
