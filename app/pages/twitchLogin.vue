<script setup lang="ts">
definePageMeta({
  layout: "login",
});

const userStore = useUserStore();
const route = useRoute();
const { user } = storeToRefs(userStore);
const config = useRuntimeConfig();
let dotdotdot = ref("");

const register = async (code: string) => {
  return await $fetch<RegisterResponse>("/user/register", {
    baseURL: config.public.apiBase,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: { code },
  });
};

watch(
  () => route.query.code,
  async (newCode) => {
    if (!newCode || !import.meta.client) return;
    try {
      const data = await register(newCode as string);

      user.value = {
        id: data.id,
        twitch_id: data.twitch_id,
        name: data.twitch_name,
        display_name: data.name,
        profile_pic: data.profile_pic,
        role: data.role,
      };

      const routeMap = {
        clicker: "/clicker",
      };

      const state = route.query.state ?? "/";
      const nextRoute = routeMap[state as keyof typeof routeMap] ?? "/";

      userStore.setToken(data.access_token);
      navigateTo(nextRoute, { replace: true });
    } catch {
      navigateTo("/", { replace: true });
    }
  },
  { immediate: true },
);

onMounted(() => {
  setInterval(() => {
    if (dotdotdot.value.length < 3) {
      dotdotdot.value = dotdotdot.value + ".";
    } else {
      dotdotdot.value = "";
    }
  }, 1000);
});
</script>

<template>
  <div class="background h-screen w-screen flex items-center justify-center">
    <MySection
      ><p class="text-4xl">Connexion{{ dotdotdot }}</p></MySection
    >
  </div>
</template>
