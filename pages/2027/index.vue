<template>
  <div>
    <Masthead :background="useBase('images/night-clocktower.webp')" :dim="0.55">
      <h1>ISYF {{ upcoming.year }}</h1>
      <p class="masthead-theme">
        <template v-for="(line, i) in themeLines" :key="line"><br v-if="i" />{{ line + " " }}</template>
      </p>
      <p class="masthead-lede">
        {{ ordinal(upcoming.edition) }} International Science Youth Forum<br />
        {{ dates }}<br />
        Hwa Chong Institution
      </p>
    </Masthead>

    <div>
      <section class="ruled letter" aria-labelledby="letter-title">
        <h2 id="letter-title">A Message from Our Co-Chairpersons</h2>

        <img
          class="cochairs-photo"
          :src="useBase('images/profiles/organising-team/co-chairpersons-2027.webp')"
          alt="Hong Debo and Fu Cai Gui"
        />

        <p class="sign">Dear Student Delegates,</p>

        <p>A very warm welcome to the 19th International Science Youth Forum (ISYF) @ Hwa Chong Institution, taking place from 5 to 7 January 2027!</p>

        <p>Over three days, young budding scientists from across Singapore will have the opportunity to engage with eminent scientists from Singapore and around the world. Through lectures, masterclasses, hands-on activities and learning journeys, we hope you will exchange ideas, broaden your perspectives and forge meaningful friendships with fellow delegates.</p>

        <p>This year’s theme is <strong>“Inspiring Discovery, Connecting Humanity”.</strong></p>

        <p>Discovery can begin with a lecturer who brings a concept to life, a scientist whose story stays with you, or a fellow delegate whose question changes the way you see a problem. Every scientific breakthrough builds upon the work of others. When we share ideas, challenge assumptions and build upon existing discoveries, we pave the way for new questions and possibilities.</p>

        <p>We encourage you to approach this forum with curiosity, an open mind and a willingness to connect. A question you ask during a masterclass or an idea you share over lunch might spark inspiration in someone else. Beyond scientific discoveries, the most meaningful experiences of this forum may well come from the connections you make along the way.</p>

        <p>We are delighted to have you with us and look forward to exploring, learning and discovering alongside you.</p>

        <p class="sign">
          With warm regards,<br />
          Hong Debo and Fu Cai Gui<br />
          Co-Chairpersons<br />
          ISYF 2027 Student Organising Committee
        </p>
      </section>

      <section class="ruled" aria-labelledby="todo-title">
        <h2 id="todo-title">What Awaits You at ISYF {{ upcoming.year }}?</h2>
        <ul class="highlights">
          <li v-for="item in highlights" :key="item.title">
            <span class="meta">{{ item.day }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </li>
        </ul>

        <ul class="next">
          <li>
            <a :href="useBase(`${upcoming.year}/programme`)">
              What's the rest of the programme? <ArrowIcon />
            </a>
          </li>
          <li>
            <a :href="useBase(`${upcoming.year}/profiles`)">
              Who will be speaking at ISYF? <ArrowIcon />
            </a>
          </li>
          <li>
            <a :href="useBase(`${upcoming.year}/faq`)">
              I have a question! <ArrowIcon />
            </a>
          </li>
        </ul>
      </section>

      <section class="ruled">
        <h2>Stay updated</h2>
        <p>
          Announcements will be shared here and on our socials. For enquiries,
          write to us at <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>,
          or reach the student organisers at
          <a :href="`mailto:${socials.email}`">{{ socials.email }}</a>.
        </p>
        <ul class="link-row socials">
          <li>
            <a :href="socials.instagram.url" target="_blank" rel="noopener">
              <InstagramIcon /> {{ socials.instagram.handle }}
            </a>
          </li>
          <li>
            <a :href="socials.youtube.url" target="_blank" rel="noopener">
              <YoutubeIcon /> {{ socials.youtube.handle }}
            </a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.masthead-theme {
  max-width: 28ch;
  margin: 0 auto 1rem;
  font-family: var(--font-serif);
  font-size: clamp(22px, 2.6vw, 32px);
  line-height: 1.3;
  --fg: var(--plaster);
}

.masthead-lede {
  margin: 0 auto;
  font-family: var(--font-serif);
  font-size: clamp(17px, 2vw, 24px);
  line-height: 1.45;
  --fg: var(--plaster);
}

/* ========== CO-CHAIRPERSONS' LETTER ========== */
.letter::after {
  content: "";
  display: block;
  clear: both;
}

/* The letter runs the full width beside and below the photo */
.letter p {
  max-width: none;
}

.cochairs-photo {
  display: block;
  width: 100%;
  margin: 0.5rem 0 1.5rem;
  border-radius: 2px;
}

@media screen and (min-width: 900px) {
  .cochairs-photo {
    float: right;
    width: min(45%, 28rem);
    margin: 0.5rem 0 1.5rem 2.5rem;
  }
}

.sign {
  font-style: italic;
}

/* ========== HIGHLIGHTS ========== */
.highlights {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 0 2.5rem;
}

.highlights li {
  margin: 0;
  padding-top: 0.75rem;
  border-top: 1px solid var(--ink);
}

.highlights h3 {
  margin: 0.25rem 0 0.5rem;
  font-family: var(--font);
  font-weight: 700;
  font-size: 18px;
  line-height: 1.35;
  letter-spacing: 0;
}

.highlights p {
  font-size: 16px;
  line-height: 1.55;
  --fg: var(--ink-soft);
}

/* ========== NEXT LINKS ========== */
.next {
  list-style: none;
  padding: 0;
  margin: 2rem 0 0;
  border-top: 1px solid var(--ink);
}

.next li {
  margin: 0;
  border-bottom: 1px solid var(--rule);
}

.next a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 0.25rem;
  font-weight: 500;
  text-decoration: none;
}

.next a:hover {
  --fg: var(--crimson-deep);
}

.next .arrow {
  transition: transform 250ms cubic-bezier(0.16, 1, 0.3, 1);
}

.next a:hover .arrow {
  transform: translateX(4px);
}

/* ========== SOCIALS ========== */
.socials a {
  gap: 0.625rem;
}

.socials :deep(svg) {
  height: 18px;
  width: 18px;
  fill: var(--fg);
}
</style>

<script setup>
import { useBase } from "~/composables/useBase";
import { upcoming, ordinal } from "~/data/editions";
import { socials, contact } from "~/data/site";
import InstagramIcon from "~/components/icons/instagram.vue";
import YoutubeIcon from "~/components/icons/youtube.vue";
import ArrowIcon from "~/components/icons/arrow.vue";

definePageMeta({
  layout: "masthead",
});

useHead({ title: `ISYF ${upcoming.year}` });

const dates = "5 to 7 January 2027";
// "Inspiring Discovery," / "Connecting Humanity"
const themeLines = upcoming.theme.split(/(?<=,) /);

const highlights = [
  {
    day: "Days 1 and 2",
    title: "Dialogues and Masterclasses",
    text: "Engage in thought-provoking dialogues with local scientists and gain fresh perspectives through exclusive masterclasses with Nobel laureates and eminent scientists.",
  },
  {
    day: "Day 2",
    title: "STEM Workshop and Learning Journeys",
    text: "Put your scientific skills to the test by solving a murder mystery through DNA fingerprinting, and explore cutting-edge research at leading research facilities at various institutions.",
  },
  {
    day: "Day 3",
    title: "Keynote Lecture and Poster Exhibition",
    text: "Be inspired by our distinguished keynote speaker. Showcase your research, exchange scientific ideas and engage in meaningful discussions with scientists, educators and fellow delegates during poster exhibition.",
  },
];
</script>
