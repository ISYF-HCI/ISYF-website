<template>
  <div>
    <h1>Invited Speakers</h1>
    <p>Click on a speaker's name to jump to their profile, or scroll down to read them all.</p>

    <div class="collage">
      <section v-for="event in data.speakers" :key="event.event" class="event">
        <h3 class="event-title">{{ event.event }}</h3>
        <a v-for="profile in event.profiles" :key="profile.name" class="profile" :href="`#${anchor(profile)}`">
          <img class="profile-img" :src="archiveImage(profile.image)" alt="" />
          <div class="name">{{ profile.name }}</div>
        </a>
      </section>
    </div>

    <div v-for="event in data.speakers" :key="event.event" class="group">
      <h2>{{ event.event }}</h2>
      <section v-for="profile in event.profiles" :key="profile.name" class="intro">
        <div :id="anchor(profile)" class="scroll-anchor"></div>
        <img :src="archiveImage(profile.image)" :alt="profile.name" loading="lazy" />
        <div>
          <h3>{{ profile.name }}</h3>
          <p v-if="profile.title" class="title">{{ profile.title }}</p>
          <p v-for="text in profile.text" :key="text">{{ text }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useArchiveData, archiveImage } from "~/composables/useArchiveData";

const { data } = await useArchiveData();

const anchor = (profile) => profile.name.replace(/[^A-Za-z]/g, "");
</script>

<style scoped>
@import url("~/assets/css/profiles.css");

.collage .profile {
  overflow: hidden;
}

.collage .profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

.collage .name {
  inset: auto 0 0;
  padding: 0.375rem 0.5rem;
  background-color: #ffffffe6;
  filter: none;
  font-size: 13px;
  line-height: 1.25em;
}

.group h2 {
  margin-top: 4rem;
  color: var(--primary);
}

.intro {
  margin-block: 2.5rem;
}

.intro img {
  width: min(100%, 18rem);
  border-radius: 8px;
}

.intro h3 {
  margin-block: 0.75rem 0;
  font-size: 32px;
  line-height: 1.1em;
}

.title {
  margin-block: 0.5rem;
  color: var(--primary);
  font-weight: 600;
}

@media screen and (min-width: 800px) {
  .intro {
    display: grid;
    grid-template-columns: 16rem 1fr;
    gap: 2rem;
    align-items: start;
  }

  .intro .scroll-anchor {
    position: absolute;
  }

  .intro h3 {
    margin-top: 0;
  }
}
</style>
