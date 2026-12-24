<template>
  <div>
    <h1>Photos</h1>

    <div class="days" role="group" aria-label="Choose a day">
      <button
        v-for="(day, i) in data.photos"
        :key="day.label"
        type="button"
        :aria-pressed="i === dayIndex"
        @click="dayIndex = i"
      >
        {{ day.label }}
      </button>
    </div>

    <ul class="grid">
      <li v-for="(photo, i) in photos" :key="photo.file">
        <button type="button" @click="open(i)">
          <img :src="archiveImage(`${photo.file}-s.webp`)" :alt="photo.alt" loading="lazy" />
        </button>
      </li>
    </ul>

    <dialog
      ref="viewer"
      aria-label="Photo viewer"
      @click.self="viewer.close()"
      @close="photoIndex = null"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
    >
      <figure v-if="photoIndex !== null">
        <img :key="photos[photoIndex].file" :src="archiveImage(`${photos[photoIndex].file}.webp`)" :alt="photos[photoIndex].alt" />
        <figcaption>{{ photos[photoIndex].alt }}</figcaption>
      </figure>
      <div class="controls">
        <button type="button" aria-label="Previous photo" @click="step(-1)">
          <span class="material-icons-outlined" aria-hidden="true">chevron_left</span>
        </button>
        <button type="button" aria-label="Close" @click="viewer.close()">
          <span class="material-icons-outlined" aria-hidden="true">close</span>
        </button>
        <button type="button" aria-label="Next photo" @click="step(1)">
          <span class="material-icons-outlined" aria-hidden="true">chevron_right</span>
        </button>
      </div>
    </dialog>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useArchiveData, archiveImage } from "~/composables/useArchiveData";

const { data } = await useArchiveData();

const dayIndex = ref(0);
const photoIndex = ref(null);
const viewer = ref(null);
const photos = computed(() => data.photos[dayIndex.value].items);

function open(i) {
  photoIndex.value = i;
  viewer.value.showModal();
}

function step(offset) {
  const count = photos.value.length;
  photoIndex.value = (photoIndex.value + offset + count) % count;
}
</script>

<style scoped>
.days {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block: 1.5rem;
}

.days button {
  padding: 0.5rem 1rem;
  border: 1px solid var(--primary);
  border-radius: 8px;
  color: var(--primary);
  font-weight: 600;
  cursor: pointer;
}

.days button[aria-pressed="true"] {
  background-color: var(--primary);
  color: white;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(45%, 15rem), 1fr));
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.grid button {
  display: block;
  width: 100%;
  padding: 0;
  cursor: zoom-in;
}

.grid img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 8px;
  object-fit: cover;
  transition: filter 200ms;
}

.grid button:hover img {
  filter: brightness(0.85);
}

dialog {
  --fg: white;
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  padding: 1rem;
  border: none;
  background: none;
  color: white;
}

dialog[open] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

dialog::backdrop {
  background-color: #000000e6;
}

figure {
  margin: 0;
  text-align: center;
}

figure img {
  max-width: 100%;
  max-height: calc(100dvh - 10rem);
  border-radius: 8px;
}

figcaption {
  color: white;
  margin-top: 0.5rem;
}

.controls {
  display: flex;
  gap: 1rem;
}

.controls span {
  color: white;
}

.controls button {
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border-radius: 50%;
  background-color: var(--primary);
  color: white;
  cursor: pointer;
}
</style>
