<template>
  <div
    class="crash w-screen flex flex-col py-4 gap-4 md:gap-0 md:flex-row justify-between items-center px-4 text-xl bg-black/50"
  >
    <div class="flex flex-col text-white">
      <a class="hover:underline hover:underline-offset-8" href="#concept">
        CONCEPT
      </a>
      <a class="hover:underline hover:underline-offset-8">
        TABLEAU DES SCORES
      </a>
      <a class="hover:underline hover:underline-offset-8"> TOURNOIS </a>
    </div>
    <p class="text-center">
      CONCEPT PAR CLADALL. DIRECTION ARTISTIQUE PAR MEL_KAIROS. DÉVELOPPÉ PAR
      LYLIYA.
      <br />
      ©2026 CLADALL
    </p>
    <div class="flex gap-4 text-black items-center">
      <a
        v-for="social in socials"
        :key="social.img"
        :href="social.link"
        target="_blank"
      >
        <NuxtImg
          sizes="28px"
          :src="social.img"
          :alt="social.alt"
          class="h-7 w-7"
        />
      </a>
    </div>
  </div>
</template>
