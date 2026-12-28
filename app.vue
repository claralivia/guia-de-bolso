<script setup>
const store = useCourseStore()
useHead({ title: () => store.appName })
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
