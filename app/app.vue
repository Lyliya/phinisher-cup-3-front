<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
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
