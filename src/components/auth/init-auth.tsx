// src/components/auth/init-auth.tsx

"use client"

import { useEffect } from 'react'
import { initializeAuth } from '@/lib/store/auth-store'

export function InitAuth() {
  useEffect(() => {
    initializeAuth()
  }, [])

  return null
}