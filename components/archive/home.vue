<template>
  <div>
    <HeroBanner
      :title="data.title"
      :background="data.hero"
      :details="[
        { icon: 'calendar_month', text: data.dates },
        { icon: 'location_on', text: data.venue },
      ]"
    />

    <section class="letter">
      <img :src="archiveImage(data.chairsPhoto.image)" :alt="data.chairsPhoto.alt" class="chairs-photo" />
      <p class="sign">{{ data.letter.greeting }}</p>
      <p v-for="text in data.letter.text" :key="text">{{ text }}</p>
      <p class="sign">
        <template v-for="line in data.letter.signOff" :key="line">{{ line }}<br /></template>
      </p>
    </section>

    <section>
      <h2>
        Theme
        <PrimaryHighlight>{{ data.theme }}</PrimaryHighlight>
      </h2>
      <p v-for="text in data.themeText" :key="text">{{ text }}</p>
    </section>

    <section v-for="message in data.messages" :key="message.title">
      <h2>{{ message.title }}</h2>
      <div class="message">
        <img :src="archiveImage(message.image)" :alt="message.name" loading="lazy" />
        <div>
          <p v-for="text in message.text" :key="text">{{ text }}</p>
          <p class="sign">{{ message.name }}<br />{{ message.role }}</p>
        </div>
      </div>
    </section>

    <section>
      <h2>About ISYF {{ year }}</h2>
      <p v-for="text in data.activities" :key="text">{{ text }}</p>

      <div class="button-row">
        <a v-for="link in links" :key="link.path" class="btn" :href="useBase(`${year}/${link.path}`)">
          <span class="icon material-icons-outlined">{{ link.icon }}</span>
          {{ link.label }}
          <span class="icon material-icons-outlined">chevron_right</span>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useArchiveData, archiveImage } from "~/composables/useArchiveData";
import { useBase } from "~/composables/useBase";

const { year, data } = await useArchiveData();

const links = [
  { path: "programme", icon: "event_note", label: "See the programme" },
  { path: "profiles/speakers", icon: "person", label: "Meet the speakers" },
  { path: "photos", icon: "photo_library", label: "Browse the photos" },
];
</script>

<style scoped>
.letter {
  margin: 4rem -1rem;
  padding: 1rem 1.5rem 0.125rem;
  border: 1px solid var(--fg);
  border-radius: 8px;
  background-color: #f6eee3;
  font-family: var(--font-display);
  font-weight: 400;
}

.chairs-photo {
  width: 100%;
  margin: 1rem 0;
  border: 1px solid black;
  border-radius: 4px;
}

.sign {
  font-style: italic;
}

.message img {
  width: 12rem;
  border-radius: 8px;
}

@media screen and (min-width: 900px) {
  .letter {
    padding: 1rem 3rem 0.125rem 1.5rem;
  }

  .letter::after {
    content: "";
    display: block;
    clear: both;
  }

  .chairs-photo {
    float: right;
    width: max(20vw, 26rem);
    margin: 1.5rem 0 1rem 1.5rem;
  }

  .message {
    display: grid;
    grid-template-columns: 12rem 1fr;
    gap: 2rem;
    align-items: start;
  }

  .message img {
    margin-top: 1rem;
  }
}

.button-row {
  margin-block: 3.5rem;
  --fg: var(--primary);
}

.button-row .btn {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  margin-block: -1px;
  padding: 0.5rem 0.25rem;
  border-block: 1px solid var(--gray-300);
  font-size: 16px;
  text-decoration: none;
}
</style>
