<template>
  <Masthead>
    <h1>About ISYF 2026</h1>
    <h3>
      Our theme and goals
    </h3>
  </Masthead>

  <main>
    <section>
      <h2>
        This year’s theme
        <PrimaryHighlight>
          Curiosity Unlocked: How Questions Drive Discovery in the Age of AI
        </PrimaryHighlight>
      </h2>

      <p>
        Many scientific advances begin with a question. What makes objects
        fall to the ground? What does the structure of DNA tell us about how
        it works? From Newton’s work on gravity to Rosalind Franklin’s research
        in molecular biology, curiosity has shaped how we understand nature.
      </p>
      <p>
        Artificial intelligence gives us new ways to analyse data and generate
        ideas. We still need to decide which questions to ask, challenge our
        assumptions and imagine other explanations.
      </p>
    </section>

    <Goals />
  </main>
</template>

<style>
.masthead::before {
  color: var(--bg);
  background-image: url("/images/aboutbg2.webp");
  filter: brightness(40%);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: 43% 50%;
}
</style>

<style scoped>
.collapsible {
  background-color: #eee;
  color: #444;
  cursor: pointer;
  padding: 18px;
  width: 100%;
  border: none;
  text-align: left;
  outline: none;
  font-size: 15px;
}

.active,
.collapsible:hover {
  background-color: #ccc;
}

.content {
  padding: 0 18px;
  display: none;
  overflow: hidden;
  background-color: #f1f1f1;
}
</style>

<script setup>
import PrimaryHighlight from "~/components/primaryHighlight.vue";
import Goals from "~/components/goals.vue";
import { ref, watch, onMounted, onUnmounted } from "vue";
definePageMeta({
  layout: "masthead",
});

onMounted(() => {
  var coll = document.getElementsByClassName("collapsible");
  var i;
  for (i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
      this.classList.toggle("active");
      var content = this.nextElementSibling;
      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
        content.style.display = "block";
      }
    });
  }
});
</script>
