<template>
  <div class="footer-wrapper">
    <div class="footer">
      <section class="stamp">
        <img class="logo" :src="useBase('icon_dark.webp')" alt="ISYF Logo" />

        <div class="credits">
          <span class="copyright">
            © International Science Youth Forum @ Singapore, {{ firstYear }}–{{ latestYear }}. All rights reserved.
          </span>

          <!-- Archived edition sites keep the credits they launched with -->
          <template v-if="archive">
            <p>Made with ♡ by Fu Cai Gui, Tang Xuyuan and Nguyen Thien Minh Tuan</p>
            <p>Updated and maintained by Ernest Chan Ern Yi and Sophie Tung Xuan Ying</p>
          </template>
          <p v-else>Made with ♡ by <a class="credit-link" href="https://fucaigui.com/" target="_blank" rel="noopener">Fu Cai Gui</a></p>
          <p>Special thanks to Studio Ardent for photos & video</p>

          <p v-if="archive" style="font-style: italic">
            Any advice and information found on the pages are solely for the
            event and educational purposes only. Information related to the
            speakers are displayed with their consent.
          </p>
          <p v-else style="font-style: italic">This website is solely for educational purposes.</p>
        </div>
      </section>

      <!-- Main site: role above each logo, logos on equal tiles -->
      <section v-if="!archive" class="organizers roles">
        <div>
          <h2>Organiser</h2>
          <img :src="useBase('images/logos/hc_logo.webp')" alt="Hwa Chong Institution" />
        </div>
        <div>
          <h2>Sponsor</h2>
          <img :src="useBase('images/logos/moe_logo.webp')" alt="Ministry of Education" />
        </div>
      </section>

      <section v-else>
        <h2>ORGANISER AND SPONSOR</h2>
        <div class="organizers">
          <figure>
            <img :src="useBase('images/logos/hc_logo.webp')" alt="Hwa Chong Institution" />
            <figcaption>Organiser</figcaption>
          </figure>
          <figure>
            <img :src="useBase('images/logos/moe_logo.webp')" alt="Ministry of Education" />
            <figcaption>Sponsor</figcaption>
          </figure>
        </div>
      </section>

      <div class="footer-columns">
        <section>
          <h2 class="header">Socials</h2>
          <div class="contact-list">
            <a
              class="item"
              :href="socials.instagram.url"
              target="_blank"
            >
              <InstagramIcon /><span class="full-social">{{ socials.instagram.handle }}</span>
            </a>
            <a
              class="item"
              :href="socials.youtube.url"
              target="_blank"
            >
              <YoutubeIcon /><span class="full-social">{{ socials.youtube.handle }}</span>
            </a>
          </div>
        </section>

        <section>
          <h2 class="header">Contact Us!</h2>
          <div class="contact-list">
            <!-- Main site: ISYF email plus the student organisers' address -->
            <div v-if="!archive" class="contact">
              <span class="material-icons-outlined">mail</span>
              <a :aria-label="`Email ${contact.email}`" :href="`mailto:${contact.email}`" target="_blank"
                ><span class="full-social">{{ contact.email }}</span></a
              >
            </div>
            <div class="contact">
              <span class="material-icons-outlined">mail</span>
              <a :aria-label="`Email ${socials.email}`" :href="`mailto:${socials.email}`" target="_blank"
                ><span class="full-social">{{ socials.email }}<template v-if="!archive"> (student organisers)</template></span></a
              >
            </div>
            <!-- Archived sites keep the phone and fax they launched with -->
            <div v-if="archive" class="contact">
              <span class="material-icons-outlined">call</span>
              <a aria-label="Call +65 6468 3955" href="tel:+6564683955" target="_blank"
                ><span class="full-social">+65 6468 3955</span></a
              >
            </div>
            <div v-if="archive" class="contact">
              <span class="material-icons-outlined">fax</span>
              <a aria-label="Fax +65 6769 5857" href="fax:+6567695857" target="_blank"
                ><span class="full-social">+65 6769 5857</span></a
              >
            </div>
            <div class="contact">
              <span class="material-icons-outlined">location_on</span>
              <span class="full-social"
                >661 Bukit Timah Road, Singapore 269734</span
              >
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ========== WRAPPER ========== */
.footer-wrapper {
  background-color: var(--primary-900);
  margin-bottom: -10vh;
  padding-bottom: 10vh;
  overflow-x: hidden;
}
.footer {
  max-width: var(--outer-width);
  padding: 3rem 2rem 1rem;
  margin: 0 auto -2rem;

  --fg: var(--bg);
  color: var(--fg);
  font-size: calc(var(--fs) - 2px);
}

/* ========== COLUMNS ========== */
.footer-columns {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
  margin-bottom: 3.5rem;
}
.footer-columns section {
  padding: 0;
  margin: 0;
}
@media screen and (min-width: 600px) {
  .footer-columns {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

/* ========== GENERAL STYLING ========== */
a,
h2 {
  color: var(--fg);
  text-decoration: none;
}
a:not(.credit-link):hover {
  text-decoration: underline;
}
.credits .credit-link {
  color: inherit;
  font: inherit;
  text-decoration: none;
}

section {
  margin-block: 1rem;
}

h2,
.copyright {
  display: block;
  font-size: var(--fs);
  font-weight: 600;
  margin-block: 1rem;
}
h2 {
  font-family: var(--font-display);
  line-height: 1em;
}
.header {
  text-transform: uppercase;
}
p {
  margin-block: 0.875rem;
}

/* ========== STAMP ========== */
.stamp {
  display: grid;
  align-self: center;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media screen and (min-width: 600px) {
  .stamp {
    display: flex;
  }
  .logo {
    padding: 1rem;
  }
  .credits {
    grid-column: span 2;
  }
}

.logo {
  height: 7rem;
  width: 7rem;
}

/* ========== ORGANIZERS ========== */
.organizers {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr 1fr;
  place-items: start;
}
@media screen and (min-width: 600px) {
  .organizers {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
.organizers figure {
  margin: 0;
  width: min(calc(100% - 2rem), 11rem);
}
.organizers img {
  display: block;
  width: 100%;
  background-color: white;
  border-radius: 8px;
}
.roles > div {
  width: min(calc(100% - 1rem), 12rem);
}
.roles h2 {
  margin-block: 0 0.75rem;
}
.roles img {
  box-sizing: border-box;
  aspect-ratio: 3 / 2;
  padding: 0.75rem;
  object-fit: contain;
}
.organizers figcaption {
  margin-top: 0.5rem;
  font-size: 14px;
}

/* ========== SOCIALS & CONTACTS ========== */
.item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}
.contact {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.item :deep(svg) {
  fill: var(--fg);
  height: 1em;
  width: 1em;
  padding: 4px;
  transform: translateY(1px);
}
.contact .material-icons-outlined {
  display: block;
  width: 1.25em;
  font-size: 1.25em;
}

@media screen and (max-width: 600px) {
  .full-social {
    display: none;
  }
  .contact-list {
    flex-direction: row;
  }
  .contact {
    gap: 0;
  }
}
</style>

<script setup>
import { useBase } from '~/composables/useBase';
import { firstYear, upcoming } from '~/data/editions';
import { socials, contact } from '~/data/site';
import { useArchive } from '~/composables/useArchive';
import InstagramIcon from "./icons/instagram.vue";
import YoutubeIcon from "./icons/youtube.vue";

const latestYear = upcoming.year;
const archive = useArchive();
</script>
