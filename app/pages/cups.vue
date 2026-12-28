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

const cups = [
  {
    name: "Coupe Wumpa",
    tracks: [
      "aba7858b-0228-11f2-8c2b-fa163e164cea",
      "aba94d07-0228-11f2-8c2b-fa163e164cea",
      "abaacd3b-0228-11f2-8c2b-fa163e164cea",
      "abac2bc8-0228-11f2-8c2b-fa163e164cea",
    ],
  },
  {
    name: "Coupe cristal",
    tracks: [
      "abad7b4d-0228-11f2-8c2b-fa163e164cea",
      "abaec8fb-0228-11f2-8c2b-fa163e164cea",
      "abb02c2e-0228-11f2-8c2b-fa163e164cea",
      "abb18ce5-0228-11f2-8c2b-fa163e164cea",
    ],
  },
  {
    name: "Coupe nitro",
    tracks: [
      "2b8a231e-02fe-11f2-8c2b-fa163e164cea",
      "2b8d5bbc-02fe-11f2-8c2b-fa163e164cea",
      "abb2d16d-0228-11f2-8c2b-fa163e164cea",
      "abb43653-0228-11f2-8c2b-fa163e164cea",
    ],
  },
  {
    name: "Coupe crash",
    tracks: [
      "abb5919c-0228-11f2-8c2b-fa163e164cea",
      "abb6e6e4-0228-11f2-8c2b-fa163e164cea",
      "abb840c7-0228-11f2-8c2b-fa163e164cea",
      "abb99346-0228-11f2-8c2b-fa163e164cea",
    ],
  },
  {
    name: "Coupe bonus",
    tracks: [],
  },
];

const currentCup = ref(0);

const tracks = computed(() => cups[currentCup.value]?.tracks || []);

const setCurrentCup = (index: number) => {
  currentCup.value = index;
};
</script>

<template>
  <div class="flex flex-col p-4 mt-6 gap-6 w-full items-center">
    <ul
      class="list-none crash md:h-16 max-w-6xl flex flex-col px-6 md:gap-12 md:py-2 py-4 gap-2 md:flex-row items-center bg-[#24196F] rounded-3xl md:rounded-full border-4 border-[#FFA521] shadow-lg"
    >
      <li v-for="(cup, index) in cups" :key="cup.name">
        <button class="text-3xl" @click="setCurrentCup(index)">
          {{ cup.name }}
        </button>
      </li>
    </ul>

    <div class="flex flex-col gap-4 md:flex-row w-full justify-center">
      <TrackBoard
        v-for="track in tracks"
        :key="track"
        :trackId="track"
        class="flex-1 flex max-w-sm"
      />
    </div>
  </div>
</template>
