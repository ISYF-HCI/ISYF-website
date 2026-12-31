<template>
  <div>
    <h1>Programme</h1>
    <p class="lede">
      Here’s what ISYF {{ year }} has in store, from 5 to 7 January
      {{ year }} at Hwa Chong Institution.
    </p>

    <section class="glance" aria-labelledby="glance-title">
      <h2 id="glance-title" class="visually-hidden">The programme at a glance</h2>
      <ul class="legend" aria-hidden="true">
        <li v-for="(label, type) in kinds" :key="type"><span class="swatch" :class="type"></span>{{ label }}</li>
      </ul>
      <div class="glance-days">
        <div v-for="day in days" :key="day.title" class="glance-day">
          <h3>{{ day.title }}<span>{{ day.date.split(", ")[1].replace(" 2027", "") }}</span></h3>
          <ol>
            <li
              v-for="item in day.items"
              :key="item.time + item.name"
              class="block"
              :class="item.type"
            >
              <span class="block-time">{{ item.time }}</span>
              <span class="block-name">{{ item.name }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section v-for="day in days" :key="day.title" class="ruled split">
      <div class="split-head">
        <h2>{{ day.title }}</h2>
        <span class="meta">{{ day.date }}</span>
      </div>

      <ol class="schedule">
        <li v-for="item in day.items" :key="item.time + item.name">
          <span class="time">{{ item.time }}</span>
          <div>
            <h3>{{ item.name }}</h3>
            <p v-if="item.desc">{{ item.desc }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="ruled">
      <p class="more">
        Who is speaking?
        <a :href="useBase(`${year}/profiles`)">Meet the scientists on the Profiles page</a>.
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

/* ========== AT A GLANCE ========== */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.glance {
  padding-bottom: 3rem;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  list-style: none;
  padding: 0;
  margin: 0 0 1.25rem;
  font-size: 14px;
  --fg: var(--ink-soft);
}

.legend li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
}

.swatch {
  width: 14px;
  height: 14px;
  border-radius: 2px;
}

.glance-days {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.glance-day h3 {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 0 0 0.75rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 26px;
  letter-spacing: 0;
}

.glance-day h3 span {
  font-family: var(--font);
  font-size: 14px;
  --fg: var(--ink-mute);
}

/* One light row per session: its time beside its name */
.glance-day ol {
  display: grid;
  gap: 4px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.block {
  display: grid;
  grid-template-columns: 6.75rem minmax(0, 1fr);
  gap: 0.75rem;
  align-items: center;
  min-height: 3.75rem;
  box-sizing: border-box;
  margin: 0;
  padding: 0.5rem 0.875rem;
  border-radius: 2px;
  font-size: 15px;
  line-height: 1.35;
}

.block-time {
  font-size: 14px;
  white-space: nowrap;
  --fg: var(--ink-soft);
}

.block-name {
  font-weight: 700;
}

/* Quiet tints by kind of session, all with dark text */
.ceremony { background-color: #f8dcdc; }
.learn { background-color: #dde7ee; }
.fun { background-color: #f6e8c4; }
.rest { background-color: #ebe8e1; }

@media screen and (max-width: 900px) {
  .glance-days {
    grid-template-columns: 1fr;
  }
}

.more {
  margin: 0;
  --fg: var(--ink-soft);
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

/* ========== SCHEDULE (ledger rows) ========== */
.schedule {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid var(--ink);
}

.schedule li {
  display: grid;
  grid-template-columns: 8.5rem minmax(0, 1fr);
  gap: 0.25rem 1.5rem;
  margin: 0;
  padding-block: 1rem;
  border-bottom: 1px solid var(--rule);
}

.time {
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  --fg: var(--crimson-deep);
}

.schedule h3 {
  margin: 0;
  font-family: var(--font);
  font-weight: 600;
  font-size: 17px;
  line-height: 1.4;
  letter-spacing: 0;
}

.schedule p {
  margin: 0.25rem 0 0;
  --fg: var(--ink-soft);
}

@media screen and (max-width: 560px) {
  .schedule li {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup>
import { useBase } from "~/composables/useBase";
import { upcoming } from "~/data/editions";

useHead({ title: `Programme · ISYF ${upcoming.year}` });

const year = upcoming.year;

const kinds = {
  ceremony: "Ceremonies and keynote",
  learn: "Learning with scientists",
  fun: "Team activities",
  rest: "Meals and breaks",
};


const days = [
  {
    title: "Day 1",
    date: "Tuesday, 5 January 2027",
    items: [
      { time: "0800 – 0815", name: "Registration and poster collection", type: "rest", desc: "Please arrive by 0800." },
      { time: "0815 – 0900", name: "Opening Ceremony", type: "ceremony", desc: "Opening address by the Co-Chairpersons, followed by a briefing on the schedule and safety. Mass photo from 0845 to 0900." },
      { time: "0900 – 1000", name: "Icebreakers", type: "fun", desc: "Get to know your group by playing Spice Potato, 50/50 and What’s in the Box." },
      { time: "1000 – 1030", name: "Preparation for Dialogues and Masterclasses", type: "rest" },
      { time: "1030 – 1200", name: "Dialogues and Masterclasses", type: "learn", desc: "Small-group sessions with Chen Xiaodong, Liu Bin, Wee Hwee Lin, Li Jingmei and Jason Png." },
      { time: "1200 – 1300", name: "Lunch", type: "rest" },
      { time: "1300 – 1500", name: "STEM Lecture (Physical Science)", type: "learn", desc: "A demonstration lecture on nanoparticles by Prof Sow Chorng Haur, with a Kahoot quiz." },
      { time: "1500 – 1530", name: "Learning Journey briefing", type: "learn", desc: "Prepare for Day 2 with a briefing, readings and guiding questions." },
      { time: "1530 – 1800", name: "Amazing Race in HCI", type: "fun", desc: "A team race around the school, with a challenge at each station." },
    ],
  },
  {
    title: "Day 2",
    date: "Wednesday, 6 January 2027",
    items: [
      { time: "0800 – 1000", name: "STEM Workshops", type: "learn", desc: "A murder mystery workshop in the school laboratories, using DNA fingerprinting and forensic analysis." },
      { time: "1000 – 1030", name: "Preparation for Dialogues and Masterclasses", type: "rest" },
      { time: "1030 – 1200", name: "Dialogues and Masterclasses", type: "learn", desc: "Masterclasses with Tim Hunt and Avi Wigderson." },
      { time: "1200 – 1300", name: "Lunch", type: "rest" },
      { time: "1300 – 1645", name: "STEM in Action: Learning Journeys", type: "learn", desc: "Learning Journeys include workshops at NUS, behind-the-scenes tours of Singapore Zoo and Bird Paradise, and visits to the Hyundai Motor Group Innovation Center Singapore and the Model Factory at SIMTech." },
      { time: "1700 – 1800", name: "Reflection", type: "learn", desc: "Groups reflect on their Learning Journey and prepare a short presentation." },
    ],
  },
  {
    title: "Day 3",
    date: "Thursday, 7 January 2027",
    items: [
      { time: "0800 – 0930", name: "Sharing on Learning Journeys", type: "learn", desc: "Each group shares what it learnt on its Learning Journey." },
      { time: "0930 – 1100", name: "Team Challenge", type: "fun", desc: "Teams compete in egg-drop and bridge-building challenges." },
      { time: "1100 – 1200", name: "Lunch", type: "rest", desc: "Delegates meet their pen pals over lunch." },
      { time: "1200 – 1245", name: "Change into formal clothes", type: "rest", desc: "White shirt with blazer or school uniform." },
      { time: "1300 – 1500", name: "Keynote Lecture and Q&A", type: "ceremony", desc: "Keynote lecture by Professor Thomas Robert Cech, followed by a Q&A with student moderators." },
      { time: "1500 – 1545", name: "Poster Exhibition", type: "learn", desc: "Delegates present their posters outside the College Auditorium." },
      { time: "1545 – 1730", name: "Travel to HortPark", type: "rest", desc: "Delegates travel to HortPark by bus and take group photos there." },
      { time: "1730 – 1930", name: "Closing Ceremony and Dinner", type: "ceremony", desc: "Closing speeches, reflections from each group, prize-giving and a buffet dinner at HortPark." },
    ],
  },
];
</script>
