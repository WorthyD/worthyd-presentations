<script setup lang="ts">
import { facts } from './about-me-facts'
import family from '../assets/family.png'
</script>

<template>
  <div class="about-me">
    <img :src="family" alt="Daniel Worthy and family">
    <div>
      <h2>Daniel Worthy</h2>
      <h3>Software Engineer on Match</h3>
      <ul>
        <li v-click>Been with JBH since Fall 2023</li>
        <li v-click>Been building web apps 'professionally' since 2007</li>
        <li v-click>I like to build stuff -&gt; Wood, 3D printing, LEGO</li>
        <li v-for="fact in facts" :key="fact" v-click>{{ fact }}</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.about-me {
  display: flex;
}
.about-me img {
  max-width: 261px;
  max-height: 239px;
}
</style>
