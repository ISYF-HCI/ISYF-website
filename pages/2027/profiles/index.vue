<template>
  <div>
    <h1>Profiles</h1>
    <p class="lede">
      Meet the Nobel laureates and eminent scientists at ISYF {{ year }}.
    </p>

    <SpeakerProfiles :groups="speakers" />

    <section class="ruled">
      <p class="more">
        View the
        <a :href="useBase(`${year}/programme`)">ISYF {{ year }} programme</a>
        for session times, or see
        <a :href="useBase('laureates')">all Nobel laureates and eminent scientists who have come to ISYF</a>.
      </p>
    </section>
  </div>
</template>

<style scoped>
h1 {
  margin-top: 1.5rem;
}

.lede {
  margin-bottom: 2.5rem;
}

.more {
  margin: 0;
  --fg: var(--ink-soft);
}
</style>

<script setup>
import { useBase } from "~/composables/useBase";
import SpeakerProfiles from "~/components/speakerProfiles.vue";
import { upcoming } from "~/data/editions";
import { speakers } from "~/data/speakers";

useHead({ title: `Profiles · ISYF ${upcoming.year}` });

const year = upcoming.year;
</script>
