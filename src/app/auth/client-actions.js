'use client'

import toast from 'react-hot-toast'
import { loginAction, registerAction } from './actions'

export async function handleLogin(formData) {
  const loadingToast = toast.loading('Logging in...')
  
  const result = await loginAction(null, formData)
  
  if (result.success) {
    toast.success('Login successful!', { id: loadingToast })
    window.location.href = result.redirect
    return result
  } else {
    toast.error(result.error, { id: loadingToast })
    return result
  }
}

export async function handleRegister(formData) {
  const loadingToast = toast.loading('Creating your account...')
  
  const result = await registerAction(null, formData)
  
  if (result.success) {
    toast.success('Account created successfully!', { id: loadingToast })
    window.location.href = result.redirect
    return result
  } else {
    toast.error(result.error, { id: loadingToast })
    return result
  }
}
