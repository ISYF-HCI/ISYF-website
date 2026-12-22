<template>
  <div>
    <h1>FAQ</h1>
    <p>
      We’ve put together answers to frequently asked questions about ISYF
      to help you prepare for the forum.
    </p>

    <main>
      <section
        class="section-wrapper"
        v-for="(section, title, sectionIndex) in questions"
      >
        <h2>{{ title }}</h2>
        <button
          class="expand-all"
          @click="sectionsOpen[sectionIndex] = !sectionsOpen[sectionIndex]"
          :class="{ opened: sectionsOpen[sectionIndex] }"
        >
          Expand all<span class="icon material-icons-outlined"
            >expand_more</span
          >
        </button>

        <div v-for="(answer, question) in section">
          <FAQQuestion :sectionOpen="sectionsOpen[sectionIndex]">
            <template #qn>{{ question }}</template>
            <template #ans>{{ answer }}</template>
          </FAQQuestion>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
:global(.masthead::before) {
  color: var(--bg);
  background-image: url("/images/faqbg.webp");
  filter: brightness(40%);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: 43% 50%;
}

.section-wrapper {
  padding-top: 3rem;
}

h2 {
  font-family: var(--font-display);
  font-size: 32px;
  margin-block: 1rem;
}
.expand-all {
  display: flex;
  align-items: center;
  font-size: 16px;
  opacity: 0.75;
  border-bottom: 1px solid var(--fg);
}
.expand-all .icon {
  color: var(--fg);
  scale: 0.75;
  transition: transform 75ms cubic-bezier(0.77, 0, 0.175, 1);
}
.expand-all.opened .icon {
  transform: rotate(-180deg);
}
</style>

<script setup>
import FAQQuestion from "~/components/faqQuestion.vue";
import { ref } from "vue";

const questions = {
  Programme: {
    "Who are we?":
      "The ISYF Student Organising Committee comprises 42 facilitators from Hwa Chong Institution, including members of the Students’ Science Research Club (SSRC). With support from our teachers, we’re excited to welcome you to the 18th edition of ISYF!",
    "What can I look forward to?":
      "You’ll tackle science challenges and explore the cultures of fellow delegates at the Cultural Exhibition. We hope you’ll leave with new ideas and lasting friendships with students from around the world.",
    "What is a typical day like?":
      "Over the five days of ISYF, you’ll attend lectures and masterclasses, ask scientists about their research and explore research in Singapore. You’ll also have time to get to know other delegates.",
  },
  Accommodation: {
    "Where will I be staying?":
      "All delegates and educators will stay at <a href='http://www.hcibs.edu.sg' target='_blank' rel='noopener'>Hwa Chong Institution Boarding School</a>.",
    "Will I be sharing rooms with other participants?":
      "Yes. You’ll share a room for two or four people, usually with delegates from other schools.",
    "Are laundry facilities available?":
      "Self-service washing machines and dryers are on the ground floor of Halls B, E and G. A wash costs S$2 and a drying cycle costs S$1. Each cycle takes about 30 minutes.",
    "Do I need to bring towels or bed sheets?":
      "The boarding school provides bed sheets at check-in. Please bring your own bath towels and enough toiletries for your stay.",
    "How does the boarding school keep residents safe?":
      "Security staff screen all visitors before entry. Only authorised cardholders can enter the halls of residence.",
    "How much money do I need to bring to the forum?":
      "Meals, programme activities and transport are covered. You may want to bring some spending money for souvenirs or purchases at the boarding school’s convenience store.",
    "Is Wi-Fi available at the boarding school?":
      "Yes, you can use Wi-Fi in the common areas.",
    "What if I have dietary requirements?":
      "We’ve recorded the dietary requirements you emailed us and will do our best to accommodate them. Please contact us if your needs change.",
    "Can I order food for delivery?":
      "For safety reasons, food deliveries are not permitted. Caterers will provide most meals, taking your dietary requirements into account. For other meals, we’ll take you to local eateries.",
  },
};

const sectionsOpen = ref(Array(Object.keys(questions).length).fill(false));
</script>
