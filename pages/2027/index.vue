<template>
  <div>
    <Masthead :background="useBase('images/night-clocktower.webp')" :dim="0.55">
      <h1>ISYF {{ upcoming.year }}</h1>
      <p v-if="upcoming.theme" class="masthead-theme">“{{ upcoming.theme }}”</p>
      <p class="masthead-lede">
        The {{ ordinal(upcoming.edition) }} International Science Youth Forum,
        {{ dates }} at Hwa Chong Institution.
      </p>
    </Masthead>

    <div>
      <section class="ruled letter" aria-labelledby="letter-title">
        <h2 id="letter-title">A message from our Co-Chairpersons</h2>

        <img
          class="cochairs-photo"
          :src="useBase('images/profiles/organising-team/co-chairpersons-2027.webp')"
          alt="Hong Debo and Fu Cai Gui"
        />

        <p class="sign">Dear Delegates,</p>

        <p>Greetings from the ISYF 2027 Student Organising Committee! We are Debo and Cai Gui, Co-Chairpersons, and we are delighted to welcome you to the 19th International Science Youth Forum (ISYF) @ Hwa Chong Institution, from 5 to 7 January 2027.</p>

        <p>Over 3 days, you will learn from leading scientists in lectures, Dialogues and Masterclasses, get hands-on in our STEM Workshop and Team Challenge, visit research facilities on Learning Journeys, and share your own work at the Poster Exhibition. Along the way, you will make friends across schools through the Amazing Race, Secret Penpal and more.</p>

        <p>This year's theme is "Inspiring Discovery, Connecting Humanity." Every breakthrough rests on the work of those who came before, and it matters only once others share, challenge and build on it. We hope ISYF 2027 lets you see this up close, and that you leave inspired and ready to inspire others.</p>

        <p>Do keep a lookout for 3 more emails from us</p>
        <ol>
          <li>Amazing Race, Secret Penpal, Poster Exhibition, and your Learning Journey and Dialogues and Masterclasses (DnM) choices</li>
          <li>Packing list and check-in details</li>
          <li>Administrative and Research Sharing reminders</li>
        </ol>

        <p>
          Do follow our Instagram
          <a :href="socials.instagram.url" target="_blank" rel="noopener">{{ socials.instagram.handle }}</a>
          for updates!
        </p>

        <p>We look forward to meeting you soon!</p>

        <p class="sign">
          Warm regards,<br />
          Hong Debo and Fu Cai Gui<br />
          Co-Chairpersons<br />
          ISYF 2027 Student Organising Committee
        </p>
      </section>

      <section class="ruled" aria-labelledby="todo-title">
        <h2 id="todo-title">What will you get to do?</h2>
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
  max-width: 34ch;
  margin: 0 auto;
  font-family: var(--font-serif);
  font-size: clamp(19px, 2vw, 24px);
  line-height: 1.45;
  --fg: var(--plaster);
}

/* ========== CO-CHAIRPERSONS' LETTER ========== */
.letter::after {
  content: "";
  display: block;
  clear: both;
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

.letter ol {
  margin-top: -0.5rem;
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
}

.highlights p {
  font-size: 15px;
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

const dates = "5-7 January 2027";

const highlights = [
  {
    day: "Days 1 and 2",
    title: "Dialogues and Masterclasses",
    text: "Small-group sessions with local scientists, and Masterclasses with Nobel laureates and Turing Award winners.",
  },
  {
    day: "Day 2",
    title: "STEM Workshop and Learning Journeys",
    text: "Solve a murder mystery with DNA fingerprinting, then go behind the scenes at research facilities around Singapore.",
  },
  {
    day: "Day 3",
    title: "Keynote Lecture and Poster Exhibition",
    text: "Hear the Keynote Lecture by Professor Pat Hanrahan, then present your research to scientists, educators and fellow delegates.",
  },
  {
    day: "All 3 days",
    title: "Friends across schools",
    text: "The Amazing Race, Team Challenge, Secret Penpal and a Closing Ceremony and Dinner at HortPark.",
  },
];
</script>
