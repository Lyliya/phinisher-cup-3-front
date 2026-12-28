<script setup lang="ts">
const props = defineProps<{
  trackId: string;
}>();

const config = useRuntimeConfig();

const { status, data } = await useFetch<LeaboardDetailResponse>(
  `/leaderboards/${props.trackId}`,
  {
    baseURL: config.public.apiBase,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  },
);

const isSuccess = computed(() => status.value === "success");
</script>

<template>
  <MySection>
    <template v-if="isSuccess && data">
      <p class="text-3xl w-full text-center">{{ data.name }}</p>
      <!-- <code>
        <pre>{{ data }}</pre>
      </code> -->
    </template>
  </MySection>
</template>
