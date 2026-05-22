export const useAuth = () => {
  const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 7 }) // 7 hari
  const user = useState('user', () => null)
  const router = useRouter()
  const config = useRuntimeConfig()

  const setAuth = (newToken: string, userData: any) => {
    token.value = newToken
    user.value = userData
  }

  const logout = () => {
    token.value = null
    user.value = null
    router.push('/login')
  }

  const checkAuth = async () => {
    if (!token.value) {
      router.push('/login')
      return false
    }

    try {
      const response = await $fetch(`${config.public.apiBase}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token.value}`
        }
      })
      user.value = (response as any).data
      return true
    } catch (error) {
      logout()
      return false
    }
  }

  return {
    token,
    user,
    setAuth,
    logout,
    checkAuth
  }
}
