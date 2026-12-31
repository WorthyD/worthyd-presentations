<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'
import revunitLogo from './assets/revunit-logo-white.png'
import MatchLogo from './components/MatchLogo.vue'
import SkillUpLogo from './components/SkillUpLogo.vue'
import { variant } from './setup/variant'

const { currentSlideNo, total } = useNav()
const progress = computed(() => `${((currentSlideNo.value - 1) / Math.max(total.value - 1, 1)) * 100}%`)
</script>

<template>
  <template v-if="variant === 'skillup'">
    <div class="deck-footer">J. B. Hunt Business</div>
    <SkillUpLogo class="deck-logo" :width="112" />
  </template>
  <MatchLogo v-else-if="variant === 'jbh'" class="deck-logo" />
  <img v-else-if="variant === 'revunit'" :src="revunitLogo" class="deck-logo deck-logo--top" width="75" alt="RevUnit">
  <div class="deck-progress">
    <div :style="{ width: progress }" />
  </div>
</template>
