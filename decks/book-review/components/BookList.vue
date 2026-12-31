<script setup lang="ts">
import { getGroup } from '../data/books'

/** `group` is "<category>/<group>" from data/books.json. The first book shows right away, the rest on click. */
const props = defineProps<{ group: string }>()
const books = getGroup(props.group)
</script>

<template>
  <div class="book-list" :class="{ 'book-list--dense': books.length > 3 }">
    <template v-for="(book, i) in books" :key="book.title">
      <Book v-if="i === 0" v-bind="book" />
      <Book v-else v-click v-bind="book" />
    </template>
  </div>
</template>

<style scoped>
.book-list {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  column-gap: 40px;
}
.book-list--dense :deep(.book) {
  padding-bottom: 10px;
}
.book-list--dense :deep(.book__thumb) {
  max-width: 100px;
}
.book-list--dense :deep(.book__thumb img) {
  max-height: 100px;
}
</style>
