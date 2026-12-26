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
  <div class="h-screen w-screen flex flex-col">
    <div class="background"></div>
    <div class="flex flex-col gap-8">
      <NuxtImg src="logo.png" class="h-44 shrink-0 block object-contain" />
      <div class="w-full flex flex-col items-center flex-1 px-4">
        <TheNavbar class="max-w-7xl" />
        <div class="flex flex-col max-w-6xl p-4 mt-6 gap-6">
          <TheConcept id="concept" />
          <TheCTR id="ctr" />
          <TheChamp id="champ" />
          <!-- <TheRediffusions id="rediffs" class="mt-24" /> -->
        </div>
      </div>
    </div>
    <TheFooter class="w-full mt-16" />
  </div>
</template>

<style lang="scss">
@font-face {
  font-family: "Crash";
  src: url("/assets/crash-a-like.ttf") format("truetype");
}

@font-face {
  font-family: "Itim";
  src: url("/assets/Itim-Regular.otf") format("truetype");
}

.background {
  background: url("/assets/background.png") no-repeat center center;
  background-size: cover;
  background-blend-mode: darken;
  background-color: rgba(0, 0, 0, 0.2);
  position: fixed;
  top: 0;
  left: 0;
  width: 100dvw;
  height: 100svh;
  z-index: -1;
  pointer-events: none;
}

html {
  @apply text-white;
  scroll-behavior: smooth;
  overflow-x: hidden;
  font-family: "Itim";
  background: black;
}

.crash {
  font-family: "Crash";
}

.itim {
  font-family: "Itim";
}
</style>
