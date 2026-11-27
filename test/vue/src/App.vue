<template>
    <div>{{ title }} {{ mode }}</div>
</template>

<script setup lang="ts">
const props = defineProps<{ title: string }>()
const mode: string = import.meta.env.MODE

console.log(props.title)
</script>
