<template>
  <section v-for="group in groups" :key="group.title" class="ruled" :id="group.id">
    <div class="split-head">
      <h2>{{ group.title }}</h2>
      <span class="meta">{{ group.note }}</span>
    </div>

    <ul class="speakers">
      <li v-for="person in group.people" :key="person.name">
        <img
          v-if="person.image"
          class="portrait"
          :src="useBase(`images/profiles/speakers/${person.image}`)"
          :style="{ objectPosition: person.imagePosition }"
          :alt="person.name"
          loading="lazy"
        />
        <span v-else class="portrait placeholder" aria-hidden="true">{{ person.initials }}</span>
        <div>
          <h3>{{ person.name }}</h3>
          <p v-for="affiliation in person.affiliations" :key="affiliation" class="affiliation">{{ affiliation }}</p>
          <p v-if="person.honour" class="honour">{{ person.honour }}</p>
          <p v-for="para in person.bio" :key="para">{{ para }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* ========== SECTION HEADINGS ========== */
/* The heading sits above the list so the profiles use the full width,
   instead of leaving an empty column on the left */
.split-head {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 1rem;
}

.split-head h2 {
  margin: 0;
}

.split-head .meta {
  white-space: nowrap;
}

/* ========== SPEAKERS ========== */
.speakers {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid var(--ink);
}

.speakers li {
  display: grid;
  grid-template-columns: 12rem minmax(0, 1fr);
  gap: 2rem;
  align-items: start;
  margin: 0;
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--rule);
}

.portrait {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: top;
  border-radius: 2px;
  background-color: var(--plaster-deep);
}

.placeholder {
  display: grid;
  place-items: center;
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 6vw, 4rem);
  color: var(--crimson-deep);
}

.speakers h3 {
  margin: 0;
  font-family: var(--font);
  font-weight: 600;
  font-size: 18px;
  line-height: 1.35;
  letter-spacing: 0;
}

.speakers .affiliation {
  margin: 0.25rem 0 0;
}

.speakers .honour {
  margin: 0.25rem 0 0.75rem;
  font-size: 14px;
  font-weight: 500;
  --fg: var(--crimson-deep);
}

.speakers p {
  max-width: none;
  --fg: var(--ink-soft);
}

@media screen and (max-width: 560px) {
  /* The portrait sits above the text, so the lines stay wide enough to read */
  .speakers li {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }

  .portrait {
    width: 9rem;
  }
}
</style>

<script setup>
import { useBase } from "~/composables/useBase";

defineProps({ groups: { type: Array, required: true } });
</script>
