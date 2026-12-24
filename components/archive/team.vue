<template>
  <div>
    <h1>The Organising Team</h1>

    <section v-for="comm in data.team" :key="comm.name" class="comm" :class="{ 'has-photo': comm.image }">
      <h2>{{ comm.name }}</h2>
      <img v-if="comm.image" :src="archiveImage(comm.image)" :alt="`The ${comm.name} team`" loading="lazy" />
      <div>
        <p v-for="text in comm.text" :key="text">{{ text }}</p>
        <p v-if="comm.members">
          <template v-for="row in comm.members" :key="row">{{ row }}<br /></template>
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useArchiveData, archiveImage } from "~/composables/useArchiveData";

const { data } = await useArchiveData();
</script>

<style scoped>
.comm {
  margin-block: 3.5rem;
}

.comm h2 {
  margin-block: 0 1rem;
  color: var(--primary);
  font-size: clamp(34px, 6vw, 48px);
  line-height: 1em;
}

.comm img {
  width: 100%;
  border-radius: 4px;
}

.comm p:first-child {
  margin-top: 0;
}

@media screen and (min-width: 900px) {
  .has-photo {
    display: grid;
    grid-template-columns: 6fr 4fr;
    column-gap: 2rem;
  }

  .has-photo h2 {
    grid-column: 1 / -1;
  }
}
</style>
