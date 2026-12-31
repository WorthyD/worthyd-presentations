<script setup lang="ts">
import logo from '../assets/skillup-logo.png'

defineProps<{ width?: number }>()
</script>

<template>
  <img :src="logo" :width="width ?? 300" alt="Skill-Up!">
</template>
