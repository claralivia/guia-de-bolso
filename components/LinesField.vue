<script setup>
// Lista editada como texto: um item por linha.
defineProps({ label: { type: String, required: true } })
const model = defineModel({ type: Array, default: () => [] })
const text = ref(model.value.join('\n'))
watch(text, (value) => { model.value = value.split('\n').map((line) => line.trim()).filter(Boolean) })
</script>

<template>
  <UFormField :label="label" hint="um por linha">
    <UTextarea v-model="text" :rows="3" autoresize size="xl" class="w-full" />
  </UFormField>
</template>
