<template>
  <div>
    <h1>Frequently Asked Questions</h1>
    <p>These answers were written for ISYF {{ year }} delegates and may be out of date.</p>

    <section v-for="group in data.faq" :key="group.title">
      <h2>{{ group.title }}</h2>
      <FaqQuestion v-for="item in group.items" :key="item.q">
        <template #qn>{{ item.q }}</template>
        <template #ans>{{ item.a }}</template>
      </FaqQuestion>
    </section>
  </div>
</template>

<script setup>
import { useArchiveData } from "~/composables/useArchiveData";

const { year, data } = await useArchiveData();
</script>
