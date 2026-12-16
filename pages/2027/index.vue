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

        <figure class="cochairs-photo">
          <img
            :src="useBase('images/profiles/organising-team/co-chairpersons-2027.webp')"
            alt="The ISYF 2027 Co-Chairpersons standing back to back at Hwa Chong Institution"
          />
          <figcaption>Hong Debo (left) and Fu Cai Gui (right)</figcaption>
        </figure>

        <p class="sign">Dear Student Delegates and Educators,</p>

        <p>Welcome to the 19th International Science Youth Forum (ISYF) @ Hwa Chong Institution, from 5 to 7 January 2027!</p>

        <p>For three days, ISYF brings together student delegates from across Singapore. Through lectures, masterclasses, hands-on activities, and shared experiences around Singapore, ISYF gives delegates and educators the chance to learn from leading minds, exchange ideas, and build friendships that reach far beyond the forum.</p>

        <p>This year’s theme is “Inspiring Discovery, Connecting Humanity.”</p>

        <p>Discovery begins with inspiration: a lecturer who makes a concept come alive, a speaker whose story stays with you, a peer whose question changes how you see a problem. But discovery does not end with the person who makes it. Every breakthrough rests on the work of those who came before, and it only matters once it is shared, challenged, and built upon by others. In this way, inspiration leads to discovery, discovery connects people, and those connections inspire the next generation of questions.</p>

        <p>Few fields show this as clearly as science, which crosses borders more easily than almost anything else we do. ISYF is the chance to see that up close.</p>

        <p>So come curious, and come ready to connect. Be inspired by the speakers and scientists you meet, but also be the inspiration for someone else, whether through a question you ask, an idea you share, or a conversation over lunch. The most meaningful discoveries of this forum may well be the people you meet along the way.</p>

        <p>We are so glad you are here, and we cannot wait to explore, learn, and discover alongside you.</p>

        <p class="sign">
          With warm regards,<br />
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
  margin: 0.5rem 0 1.5rem;
}

.cochairs-photo img {
  display: block;
  width: 100%;
  border-radius: 2px;
}

.cochairs-photo figcaption {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  text-align: center;
  color: var(--ink-soft);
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
    text: "Small-group sessions with local scientists and masterclasses with Nobel laureates.",
  },
  {
    day: "Day 2",
    title: "STEM Workshop and Learning Journeys",
    text: "Solve a murder mystery with DNA fingerprinting. Go behind the scenes at research facilities around Singapore.",
  },
  {
    day: "Day 3",
    title: "Keynote Lecture and Poster Exhibition",
    text: "Attend the keynote lecture. Present your research to scientists, educators and fellow delegates at the Poster Exhibition. The keynote speaker is to be confirmed.",
  },
];
</script>
