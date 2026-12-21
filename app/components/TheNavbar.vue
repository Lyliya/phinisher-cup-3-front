<template>
  <div
    class="crash md:h-16 w-screen flex flex-col py-4 gap-4 md:py-0 md:gap-0 md:flex-row items-center bg-[#24196F] rounded-full border border-4 border-[#FFA521] shadow-lg"
  >
    <div
      class="flex flex-col gap-4 md:flex-row md:gap-0 justify-around items-center text-white w-full"
    >
      <a
        class="text-3xl hover:underline hover:underline-offset-8"
        href="#concept"
        >CONCEPT</a
      >
      <a class="text-3xl hover:underline hover:underline-offset-8"
        >TABLEAU DES SCORES</a
      >
      <a class="text-3xl hover:underline hover:underline-offset-8">TOURNOIS</a>
      <button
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
        <div class="flex flex-col gap-4">
          <a
            class="text-3xl hover:underline hover:underline-offset-8 cursor-pointer"
            href="https://phinisher.wavesavengers.fr/horror-night/2025/"
          >
            2025
          </a>
          <a
            class="text-3xl hover:underline hover:underline-offset-8 cursor-pointer"
            href="https://phinisher.wavesavengers.fr/horror-night/2024/"
          >
            2024
          </a>
        </div>
      </div>
      <a class="text-3xl hover:underline hover:underline-offset-8">connexion</a>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#edition:popover-open {
  position-anchor: --edition-anchor;
  position-area: bottom center;
  top: anchor(bottom);
  left: anchor(center);
  margin-top: 0.5rem;
}
</style>
