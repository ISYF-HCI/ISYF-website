<template>
  <div>
    <h1>Programme</h1>
    <p>{{ data.title }}, {{ data.dates }}.</p>

    <section v-for="day in data.days" :key="day.title" class="day">
      <h2>{{ day.title }}</h2>
      <ul>
        <li v-for="(event, i) in day.events" :key="i" :class="{ highlight: event.highlight }">
          <span v-if="event.time" class="time">{{ event.time }}</span>
          <h3>{{ event.name }}</h3>
          <p v-if="event.text">{{ event.text }}</p>
        </li>
      </ul>
    </section>

    <template v-if="data.details">
      <h2 class="details-title">About the activities</h2>
      <section v-for="detail in data.details" :key="detail.title">
        <h3>{{ detail.title }}</h3>
        <p v-for="text in detail.text" :key="text">{{ text }}</p>
      </section>
    </template>

    <template v-if="data.posters">
      <h2 class="details-title">Top three research posters</h2>
      <section v-for="poster in data.posters" :key="poster.title">
        <h3>{{ poster.title }}</h3>
        <p>{{ poster.by }}, {{ poster.school }}</p>
      </section>
    </template>
  </div>
</template>

<script setup>
import { useArchiveData } from "~/composables/useArchiveData";

const { data } = await useArchiveData();
</script>

<style scoped>
.day {
  margin-block: 2.5rem;
}

.day h2 {
  margin-block: 0 1rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background-color: var(--primary);
  color: white;
  font-size: 24px;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  padding: 0.75rem 1rem;
  border-radius: 8px;
}

li + li {
  margin-top: 0.25rem;
}

li.highlight {
  background-color: var(--bg-2);
}

li h3 {
  margin: 0;
  line-height: 1.35em;
}

li p {
  margin-block: 0.375rem 0;
  color: var(--fg-2);
  font-size: 15px;
  line-height: 1.45em;
}

.time {
  color: var(--fg-2);
  font-size: 15px;
}

.details-title {
  margin-top: 4rem;
}

@media screen and (min-width: 700px) {
  li {
    display: grid;
    grid-template-columns: 11rem 1fr;
    column-gap: 1rem;
    align-items: baseline;
  }

  li > h3,
  li > p {
    grid-column: 2;
  }
}
</style>
