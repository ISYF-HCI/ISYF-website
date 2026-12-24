<template>
  <div>
    <h1>Participating Schools</h1>

    <section v-for="group in data.schools" :key="group.country">
      <h2>{{ group.country }}</h2>
      <ul>
        <li v-for="school in group.schools" :key="school.name">
          <span v-if="school.image" class="logo">
            <img :src="archiveImage(school.image)" alt="" loading="lazy" />
          </span>
          <span class="name">{{ school.name }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { useArchiveData, archiveImage } from "~/composables/useArchiveData";

const { data } = await useArchiveData();
</script>

<style scoped>
section {
  margin-block: 2.5rem;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  border: 1px solid var(--fg);
  border-radius: 8px;
  background-color: white;
}

.logo {
  display: grid;
  flex: 0 0 6.5rem;
  height: 6.5rem;
  place-items: center;
}

.logo img {
  max-width: 5rem;
  max-height: 5rem;
}

.name {
  padding: 0.75rem;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.3em;
}
</style>
