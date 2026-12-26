export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return;

  const userStore = useUserStore();
  userStore.initToken()
  const { token, user } = storeToRefs(userStore);

  try {
    if (token.value && !user.value) {
      await updateUserInfo();
    }

    if (to.meta.logged && !token.value) {
      return navigateTo('/');
    }

    if (to.meta.admin && (!user.value || user.value.role !== 'admin')) {
      return navigateTo('/');
    }
  } catch {
    userStore.logout();
    return navigateTo('/');
  }
});