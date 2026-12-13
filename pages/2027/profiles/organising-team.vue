<template>
  <div>
    <h1>The Organising Team</h1>
    <p class="lede">Meet the student facilitators of ISYF {{ upcoming.year }}.</p>

    <section v-for="team in teams" :key="team.id" :aria-labelledby="team.id" class="ruled">
      <h2 :id="team.id">{{ team.name }}</h2>
      <p class="team-description">{{ team.description }}</p>
      <figure class="team-photo">
        <img
          :src="useBase(`images/profiles/organising-team/${upcoming.year}/${team.id}.webp`)"
          :alt="`${team.name} group photo`"
          :width="team.width"
          :height="team.height"
          :loading="team.id === teams[0].id ? 'eager' : 'lazy'"
          decoding="async"
        />
        <figcaption>
          <p class="caption-label">Left to right</p>
          <ol>
            <li v-for="person in team.pictured" :key="person">{{ person }}</li>
          </ol>
          <template v-if="team.notPictured.length">
            <p class="caption-label">Not pictured</p>
            <ul>
              <li v-for="person in team.notPictured" :key="person">{{ person }}</li>
            </ul>
          </template>
        </figcaption>
      </figure>
    </section>
  </div>
</template>

<script setup>
import { useBase } from "~/composables/useBase";
import { upcoming } from "~/data/editions";

useHead({ title: `Organising Team · ISYF ${upcoming.year}` });

const teams = [
  {
    id: "admin-and-operations",
    name: "Admin and Operations",
    description: "The Admin & Operations team are dedicated individuals who work tirelessly to ensure your ISYF experience is smooth and seamless. They orchestrate and tie events together behind the scenes to bring you a truly fulfilling experience!",
    width: 1317,
    height: 1200,
    pictured: [
      "Wong Jia Hao (Wang Jiahao)",
      "Cheong Rei",
      "Gwen Tey Yijuen",
      "See Lin Yi",
      "Cedrick Teo Kai Xiang",
      "Anthea Faith Goh Ler Myn",
    ],
    notPictured: [],
  },
  {
    id: "ceremonies",
    name: "Ceremonies",
    description: "The Ceremonies team brings everyone together for the Opening Ceremony, Keynote Lecture and Q&A, and Closing Ceremony and Dinner. The keynote gives you a chance to hear from a leading scientist and ask questions during a student-moderated Q&A. We’ll close the forum with prize giving and dinner at HortPark.",
    width: 1440,
    height: 1080,
    pictured: [
      "Yang Feier",
      "Fu Cai Gui",
      "Hong Debo",
      "Jayden Toh Jia Rui",
      "Wei Mingyang",
    ],
    notPictured: ["Aw Lexuan", "Sean Siew Ming En (Xiao Ming'en)"],
  },
  {
    id: "dialogues-and-masterclasses",
    name: "Dialogues and Masterclasses",
    description: "The Dialogues & Masterclasses team connects you with scientists, including Nobel laureates, in small-group sessions. You’ll have a chance to ask about their research, hear how they got started and explore new perspectives.",
    width: 900,
    height: 1200,
    pictured: [
      "Li Jin Mo Kana",
      "Pang Yuying",
      "Lee Jiwon",
      "Yu Ziming",
      "Xue Siqi",
      "Khoo Xynn Yuan",
    ],
    notPictured: ["Leung Yu Sum (Liang Yuxin)", "Benjamin Chong Yong Sheng"],
  },
  {
    id: "media-and-publications",
    name: "Media and Publications",
    description: "The Media & Publications team keeps you informed through the ISYF website, Instagram and student handbook. They also design the forum merchandise and capture moments from across the three days.",
    width: 1150,
    height: 1200,
    pictured: [
      "Tristan Leong Onn Kit",
      "Lee Pei En",
      "Chiu Ming Yan",
      "Ang Heng Yi",
      "Ng Wan Chien Renee",
      "Reia Tan Rou Xuan",
      "See Lin Yi",
      "Liu Lele",
      "Yu Yifei",
    ],
    notPictured: ["Xue Kai Qing", "Wang Yihan"],
  },
  {
    id: "recreational-activities",
    name: "Recreational Activities",
    description: "The Recreational Activities team plans the icebreakers and the Amazing Race around Hwa Chong Institution. You’ll solve challenges with your group and get to know students from other schools.",
    width: 1440,
    height: 1080,
    pictured: [
      "Lee Yu Ru",
      "Tan Jia Qing",
      "Wang Si Yue",
      "Ng Tze Thal",
      "Sng Ye Bo",
      "Huang Yihang (Henrik)",
      "Tan Yew Wei",
      "Fiona Scott Harrison",
    ],
    notPictured: [],
  },
  {
    id: "science-activities",
    name: "Science Activities",
    description: "The Science Activities team brings science to life through STEM lectures, hands-on workshops and Learning Journeys. You’ll use forensic science to solve a mystery and see how researchers and engineers work at sites around Singapore.",
    width: 1440,
    height: 1080,
    pictured: [
      "Benjamin Chong Yong Sheng",
      "Lock Ming Yeung, Walter (Lu Mingyang)",
      "Yu Zhuohang",
      "Tan Yun Jing Cynthia",
      "Ng Toh Lok, Peter Paul",
      "Kevin Tan Yongzhi",
      "Ayden Lee",
      "Foo Fang Hao",
    ],
    notPictured: ["Tan Yu Ning", "Lui Yichen"],
  },
];
</script>

<style scoped>
h1 {
  margin-top: 1.5rem;
}

.lede {
  margin-bottom: 2.5rem;
}

.team-description {
  max-width: 72ch;
  margin: 0 0 1.25rem;
}

.team-photo {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  align-items: start;
  gap: 2rem;
  margin: 0;
}

.team-photo img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 2px;
}

.caption-label {
  margin: 0 0 0.5rem;
  font-weight: 600;
}

.team-photo ol,
.team-photo ul {
  margin: 0;
  padding-inline-start: 1.5rem;
}

.team-photo ol + .caption-label {
  margin-top: 1.25rem;
}

@media (max-width: 680px) {
  .team-photo {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
}
</style>
