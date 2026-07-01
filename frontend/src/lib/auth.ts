const TOKEN_KEY = 'finance_project_access_token'
const TOKEN_EXPIRY_KEY = 'finance_project_token_expiry'
const AUTH_STORAGE_EVENT = 'finance-project-auth-changed'

function notifyAuthChange() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(AUTH_STORAGE_EVENT))
}

export const authStorage = {
  setToken: (token: string, expiresIn: number = 3600) => {
    if (typeof window === 'undefined') return

    localStorage.setItem(TOKEN_KEY, token)
    const expiryTime = Date.now() + expiresIn * 1000
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString())
    notifyAuthChange()
  },

  getToken: (): string | null => {
    if (typeof window === 'undefined') return null

    const token = localStorage.getItem(TOKEN_KEY)
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY)

    if (!token || !expiry) return null

    if (Date.now() > Number.parseInt(expiry, 10)) {
      authStorage.clearToken()
      return null
    }

    return token
  },

  clearToken: () => {
    if (typeof window === 'undefined') return

    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_EXPIRY_KEY)
    notifyAuthChange()
  },

  isAuthenticated: (): boolean => {
    return authStorage.getToken() !== null
  },

  subscribe: (listener: () => void) => {
    if (typeof window === 'undefined') {
      return () => undefined
    }

    const handleChange = () => listener()
    window.addEventListener(AUTH_STORAGE_EVENT, handleChange)
    window.addEventListener('storage', handleChange)

    return () => {
      window.removeEventListener(AUTH_STORAGE_EVENT, handleChange)
      window.removeEventListener('storage', handleChange)
    }
  },
}
