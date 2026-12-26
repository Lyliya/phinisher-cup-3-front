export const useUserStore = defineStore('user', () => {
  const isProd = !import.meta.dev;
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);
  
  const isLoggedIn = computed(() => user.value !== null);

  function initToken() {
    const cookie = useCookie<string | null>('access_token', {
      watch: true,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60,
      secure: isProd,
      path: '/',
    });
    token.value = cookie.value ?? null;
    return cookie;
  }

  function setToken(value: string | null) {
    token.value = value;
    const cookie = useCookie<string | null>('access_token', {
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60,
      secure: isProd,
      path: '/',
    });
    cookie.value = value;
  }

  function logout() {
    user.value = null;
    setToken(null);
    navigateTo('/');
  }

  return { user, token, isLoggedIn, logout, initToken, setToken };
});