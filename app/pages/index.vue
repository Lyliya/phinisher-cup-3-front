<script lang="ts" setup>
useSeoMeta({
  title: "Phinisher Horror Night",
  description:
    "La Phinisher Horror Night est un marathon de speedrun de divertissement qui a pour objectif de fêter la nuit d'Halloween. Organisé et présenté par Cladall sur sa chaîne Twitch.",
  ogTitle: "Phinisher Horror Night",
  ogDescription:
    "La Phinisher Horror Night est un marathon de speedrun de divertissement qui a pour objectif de fêter la nuit d'Halloween. Organisé et présenté par Cladall sur sa chaîne Twitch.",
  ogImage: "https://phinisher.wavesavengers.fr/horror-night/2026/logo.png",
  ogUrl: "https://phinisher.wavesavengers.fr/horror-night/2026",
  twitterTitle: "Phinisher Horror Night",
  twitterDescription:
    "La Phinisher Horror Night est un marathon de speedrun de divertissement qui a pour objectif de fêter la nuit d'Halloween. Organisé et présenté par Cladall sur sa chaîne Twitch.",
  twitterImage: "https://phinisher.wavesavengers.fr/horror-night/2026/logo.png",
  twitterCard: "summary",
});

useHead({
  htmlAttrs: {
    lang: "fr",
  },
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: "logo.png",
    },
  ],
});
</script>

<template>
  <div class="flex flex-col max-w-6xl p-4 mt-6 gap-6">
    <TheConcept id="concept" />
    <TheCTR id="ctr" />
    <TheChamp id="champ" />
  </div>
</template>
