<template>
  <div>
    <Masthead :background="useBase('images/aboutbg2.webp')" :dim="0.55">
      <h1>About ISYF {{ upcoming.year }}</h1>
      <p class="masthead-lede">Our theme and goals</p>
    </Masthead>

    <div>
      <section class="board split">
        <div class="split-head">
          <h2>This year’s theme</h2>
          <span class="meta">{{ ordinal(upcoming.edition) }} edition · {{ upcoming.year }}</span>
        </div>
        <div>
          <p class="theme">“{{ upcoming.theme }}”</p>
          <p>
            Scientific discovery thrives when people share ideas and challenge
            assumptions across disciplines, cultures and generations.
            “{{ upcoming.theme }}” celebrates how science brings people together
            to question established ideas and tackle new problems.
          </p>
          <p>
            Students will discuss research with leading scientists and peers
            from local schools. They’ll practise thinking critically, adapting
            to new evidence and finding inventive ways to test their ideas.
          </p>
          <p>
            We hope students will see how science can bring people from
            different communities together to solve problems that cross borders.
          </p>
        </div>
      </section>

      <section class="ruled split">
        <div class="split-head">
          <h2>Our goals</h2>
        </div>
        <ol class="goals">
          <li v-for="goal in goals" :key="goal.title">
            <h3>{{ goal.title }}</h3>
            <p>{{ goal.text }}</p>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<style scoped>
.masthead-lede {
  max-width: 34ch;
  margin: 0 auto;
  font-family: var(--font-serif);
  font-size: clamp(19px, 2vw, 24px);
  line-height: 1.45;
  --fg: var(--plaster);
}

/* ========== SPLIT SECTIONS ========== */
.split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 1rem 3rem;
}

.split-head .meta {
  margin-top: 0.25rem;
}

@media screen and (max-width: 760px) {
  .split {
    grid-template-columns: 1fr;
  }
}

/* The theme, set in the serif that holds the record */
.theme {
  text-align: left;
  font-family: var(--font-serif);
  font-size: clamp(22px, 2.4vw, 28px);
  line-height: 1.3;
  margin-bottom: 1.5rem;
}

/* ========== GOALS ========== */
.goals {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid var(--ink);
}

.goals li {
  margin: 0;
  padding-block: 1.25rem 0.25rem;
  border-bottom: 1px solid var(--rule);
}

.goals h3 {
  /* Small headings sit in the body face, bold, so they don't clash with
     the Lexend text beneath them */
  font-family: var(--font);
  font-weight: 600;
  font-size: 18px;
  line-height: 1.35;
  letter-spacing: 0;
}

.goals p {
  --fg: var(--ink-soft);
}
</style>

<script setup>
import { useBase } from "~/composables/useBase";
import { upcoming, ordinal } from "~/data/editions";
import { goals } from "~/data/site";

definePageMeta({
  layout: "masthead",
});

useHead({ title: `About · ISYF ${upcoming.year}` });
</script>
