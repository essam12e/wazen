'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const router = useRouter()

  React.useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem('wazen_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Get stored users
    const storedUsers = localStorage.getItem('wazen_users')
    const users = storedUsers ? JSON.parse(storedUsers) : []
    
    // Find user
    const foundUser = users.find((u: { email: string; password: string }) => 
      u.email === email && u.password === password
    )
    
    if (!foundUser) {
      throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة')
    }

    const userData: User = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email
    }

    setUser(userData)
    localStorage.setItem('wazen_user', JSON.stringify(userData))
    router.push('/dashboard')
  }

  const register = async (name: string, email: string, password: string) => {
    // Get stored users
    const storedUsers = localStorage.getItem('wazen_users')
    const users = storedUsers ? JSON.parse(storedUsers) : []
    
    // Check if user already exists
    const existingUser = users.find((u: { email: string }) => u.email === email)
    if (existingUser) {
      throw new Error('هذا البريد الإلكتروني مسجل بالفعل')
    }

    // Create new user
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password
    }

    users.push(newUser)
    localStorage.setItem('wazen_users', JSON.stringify(users))

    const userData: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    }

    setUser(userData)
    localStorage.setItem('wazen_user', JSON.stringify(userData))
    
    // Initialize empty data for new user
    localStorage.setItem(`wazen_transactions_${newUser.id}`, JSON.stringify([]))
    
    router.push('/dashboard')
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('wazen_user')
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
