<script setup lang="ts">
const currentUrl = ref("");
const config = useRuntimeConfig();

onMounted(() => {
  currentUrl.value = window.location.origin;
});

const log = computed(
  () =>
    `https://id.twitch.tv/oauth2/authorize?response_type=code&client_id=sn7j9ppr8vylyasrnoxjdbg7n612ia&redirect_uri=${currentUrl.value}${config.app.baseURL}twitchLogin&scope=user:read:email`,
);

const userStore = useUserStore();
const { user } = storeToRefs(userStore);

const logout = () => {
  userStore.logout();
};
</script>

<template>
  <nav
    class="crash md:h-16 w-full flex flex-col py-4 gap-4 md:py-0 md:gap-0 md:flex-row items-center bg-[#24196F] rounded-3xl md:rounded-full border-4 border-[#FFA521] shadow-lg"
  >
    <ul
      class="list-none m-0 p-0 flex flex-col gap-4 md:flex-row md:gap-0 justify-around items-center text-white w-full"
    >
      <li>
        <a
          class="text-3xl hover:underline hover:underline-offset-8"
          href="#concept"
          >CONCEPT</a
        >
      </li>
      <li>
        <NuxtLink
          class="text-3xl hover:underline hover:underline-offset-8"
          to="cups"
          >TABLEAU DES SCORES</NuxtLink
        >
      </li>
      <li>
        <a class="text-3xl hover:underline hover:underline-offset-8"
          >TOURNOIS</a
        >
      </li>
      <li>
        <button
          type="button"
          class="text-3xl hover:underline hover:underline-offset-8 cursor-pointer"
          popovertarget="edition"
          style="anchor-name: --edition-anchor"
        >
          EDITIONS
        </button>
        <div
          popover
          id="edition"
          class="text-white p-4 rounded shadow-lg bg-black/80 border border-white"
        >
          <ul class="list-none m-0 p-0 flex flex-col gap-4">
            <li>
              <a
                class="text-3xl hover:underline hover:underline-offset-8 cursor-pointer"
                href="https://phinisher.wavesavengers.fr/horror-night/2025/"
              >
                2025
              </a>
            </li>
            <li>
              <a
                class="text-3xl hover:underline hover:underline-offset-8 cursor-pointer"
                href="https://phinisher.wavesavengers.fr/horror-night/2024/"
              >
                2024
              </a>
            </li>
          </ul>
        </div>
      </li>

      <li v-if="user" class="flex-shrink-0 flex items-center">
        <button
          type="button"
          class="cursor-pointer rounded-full focus:outline-none"
          popovertarget="user"
          style="anchor-name: --user-anchor"
        >
          <img
            :src="user.profile_pic"
            :alt="user.name || 'Profil'"
            class="rounded-full h-10 w-10 flex-shrink-0 object-cover"
          />
        </button>
        <MySection popover id="user" class="px-2">
          <button
            type="button"
            class="w-full text-left hover:bg-jet-dark text-white whitespace-nowrap px-4 py-2 cursor-pointer text-2xl"
            @click="logout"
          >
            Se déconnecter
          </button>
        </MySection>
      </li>
      <li v-else>
        <a
          class="text-3xl hover:underline hover:underline-offset-8"
          :href="log"
        >
          Se connecter
        </a>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
#edition:popover-open {
  position-anchor: --edition-anchor;
  position-area: bottom center;
  top: anchor(bottom);
  left: anchor(center);
  margin-top: 0.5rem;
}

#user:popover-open {
  position-anchor: --user-anchor;
  position-area: bottom center;
  top: anchor(bottom);
  right: anchor(right);
  margin-top: 0.5rem;
}
</style>
