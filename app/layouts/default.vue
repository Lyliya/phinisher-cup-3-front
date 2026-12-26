<template>
  <div class="h-screen w-screen flex flex-col">
    <div class="background"></div>
    <div class="flex flex-col gap-8">
      <NuxtImg src="logo.png" class="h-44 shrink-0 block object-contain" />
      <div class="w-full flex flex-col items-center flex-1 px-4">
        <TheNavbar class="max-w-7xl" />
        <NuxtPage />
      </div>
    </div>
    <TheFooter class="w-full mt-16" />
  </div>
</template>
