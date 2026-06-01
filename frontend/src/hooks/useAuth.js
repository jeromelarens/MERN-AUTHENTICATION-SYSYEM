import { useEffect, useState } from 'react'
import { getToken } from '../features/auth/authUtils'

export default function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  useEffect(() => { setIsAuthenticated(Boolean(getToken())) }, [])
  return { isAuthenticated }
}
