<script setup lang="ts">
import type { Book } from '../data/books'
import { computed } from 'vue'
import { findBook } from '../data/books'

/** Either look a book up by title with `find`, or pass its fields as props. */
const props = defineProps<Partial<Book> & { find?: string }>()
const book = computed<Partial<Book>>(() => (props.find ? findBook(props.find) : props))
const cover = computed(() => book.value.thumb && `${import.meta.env.BASE_URL}books/${book.value.thumb}`)
</script>

<template>
  <div class="book">
    <div class="book__thumb">
      <img v-if="cover" :src="cover" :alt="book.title">
    </div>
    <div class="book__info">
      <h5>{{ book.title }}</h5>
      <h6 v-if="book.desc">{{ book.desc }}</h6>
      <div class="book__author">
        {{ [book.author, book.publishYear].filter(Boolean).join(' | ') }}
      </div>
      <div class="book__links">
        <a v-if="book.amazon" :href="book.amazon" target="_blank">Book</a>
        <a v-if="book.audible" :href="book.audible" target="_blank">Audio</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.book {
  display: flex;
  width: 500px;
  padding-bottom: 25px;
}
.book__thumb {
  flex: none;
  max-width: 200px;
  margin-right: 1rem;
}
.book__thumb img {
  max-width: 100%;
  max-height: 200px;
}
.book__info {
  flex: 1;
  text-align: left;
}
.book__info h5 {
  margin: 0;
  font-size: 0.5em;
}
.book__info h6 {
  margin: 0;
  font-size: 0.35em;
  text-transform: none;
}
.book__author {
  margin: 1rem 0 20px;
  font-size: 0.35em;
  font-style: italic;
}
.book__links {
  font-size: 0.4em;
  text-align: right;
}
.book__links a {
  margin-left: 10px;
}
</style>
