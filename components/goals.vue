<template>
  <section class="colored goals">
    <h2>{{ title }}</h2>

    <div class="goal blue">
      <div>
        <h3>Inspire Passion for Science Among Youth</h3>
        <p>
          Students share their interests in science, technology and research.
          Nobel laureates and other scientists tell the stories behind their
          discoveries, giving students a glimpse of how curiosity and
          persistence shape a career in science.
        </p>
      </div>
    </div>

    <div class="goal purple">
      <div>
        <h3>
          Build Friendships Through Science
        </h3>
        <p>
          Working in groups with peers from different countries, students
          learn about one another’s cultures and build friendships through
          a shared interest in science.
        </p>
      </div>
    </div>

    <div class="goal gold">
      <div>
        <h3>Support Science Educators</h3>
        <p>
          Teachers share classroom experiences and discuss new ways to
          teach science as their students’ needs change.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
section.goals {
  border: 1px solid black;
  border-radius: 16px;
  padding: 0;
  overflow: hidden;
  margin-inline: -0.75rem;
}
.goals > * {
  padding-inline: 1rem;
}
.goals > * + * {
  border-top: 1px solid black;
}
.goals h2 {
  margin: 0;
  padding-block: 0.5rem;
}
.goal {
  display: grid;
  grid-template-columns: 1rem 1fr;
  padding-left: 0;
}
.goal::before {
  content: "";
  display: inline-block;
  background-color: purple;
  border-right: 1px solid var(--fg);
}
.goal > * {
  padding-left: 1rem;
}

.blue::before {
  background-color: hsla(var(--blue-hsla), 0.6);
}
.gold::before {
  background-color: var(--gold);
}
.purple::before {
  background-color: var(--purple);
}
</style>

<script setup>
defineProps({
  title: { type: String, default: "Our Goals" },
});
</script>
