<template>
  <h1>The Organising Team</h1>

  <div class="comm" v-for="comm in profiles">
    <div class="comm-title">{{ comm.name }}</div>
    <div class="comm-showcase">
        <img
        class="comm-img"
        :src="useBase('images/profiles/organising-team/' + comm.image + '.webp')"
      />
      <div class="comm-description">
        <p v-html="comm.description" class="commDescription"></p>
        <p v-html="comm.imgCaption"></p>
      </div>
    </div>
  </div>
</template>

<style scoped>

.commDescription {
  margin-top: 0rem;
}
.comm {
  margin-block: 3rem 3.5rem;
}

.comm-title {
  font-size: 56px;
  font-weight: bold;
  margin-block: 0 -0.25rem;
  margin-left: 0.5rem;
  line-height: 0.9em;
  margin-bottom: 1rem;

  color: var(--primary);
}

.comm-showcase {
  display: grid;
  grid-template-columns: 6fr 4fr;
  gap: 2rem;
}

.comm-img {
  width: 100%;
  border-radius: 4px;
}

@media screen and (max-width: 900px) {
  .comm-title {
    font-size: 48px;
  }

  .comm-showcase {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .comm-description {
    margin-top: 0;
  }

  .comm-showcase p {
    margin-block: 0.75rem;
  }
}
@media screen and (max-width: 600px) {
  .comm-title {
    font-size: 38px;
    margin-left: 0;
    /* margin-bottom: -0.075em; */
  }
}
</style>

<script setup>
import { useBase } from '~/composables/useBase';
const profiles = [
  {
    name: 'Admin & Operations',
    image: 'AnO',
    description:
      'The Admin & Operations team coordinates events behind the scenes so that each day of ISYF runs smoothly.',
    imgCaption:
      '<b>LEFT TO RIGHT: </b>Liu Dong Yue, Kim Eng Kian, Cao Zihan, Chan Jin Tian Donovan, Jeremiah Ho Leung Enn, Wong Yu Feng',
  },
  {
    name: 'Ceremonies',
    image: 'Ceremonies',
    description:
      'The Ceremonies team has planned two major events for ISYF, the Keynote Lecture and the Closing Lunch.<br/><br/>At the lecture, Nobel laureates and leading scientists will discuss the theme of the forum. You’ll have a chance to ask your own questions during the Q&A.<br/><br/>Bring your camera to the Closing Lunch for a few final photos with your new friends!',
    imgCaption:
      '<b>LEFT TO RIGHT: </b>Kenneth Kuah Seng Ray, Kwek Yee Shong, Jolin Lim En Qi, Kan Wei Sen, Ang En Ci, Nguyen Do Khanh Phuong (not in photo)',
  },
  {
    name: 'Dialogues & Masterclasses',
    image: 'DnM',
    description:
      'The Dialogues & Masterclasses team gives you the opportunity to meet Nobel laureates and other leading scientists. Ask them about their latest research and find out how they approach questions in their fields.',
    imgCaption:
      '<b>1ST ROW: </b>Sun Zizhuo, Leong Wei Chan, Alexis Lee Simin<br><b>2ND ROW: </b>Cao Xizhen, Alex Liu Su, Zhou Ruihan<br><b>3RD ROW: </b>Zhang Qinqi, Vu Minh Tran',
  },
  {
    name: 'Media & Publications',
    image: 'MnP',
    description:
      'The Media & Publications team keeps you up to date through the ISYF website, Instagram and the student handbook. The team also designs the forum merchandise.',
    imgCaption:
      '<b>1ST ROW: </b>Tay Hao Chen, Zhao Jianzhi, Chua Wenzheng Frederic, Jiang Yixiang<br><b>2ND ROW: </b>Ernest Chan Ern Yi, Amy Ong Jin Lu (Wang Jingru), Cheah Sheng Xin<br><b>3RD ROW: </b>Sophie Tung Xuan Ying, Wee Xi Ya Venecia, Wang Shihan, Liu Jia Yue (not in photo)',
  },
  {
    name: 'Recreational Activities',
    image: 'ReActs',
    description:
      'The Recreational Activities team organises the Singapore Discovery Trail, Cultural Hour and exhibitions. These activities give you time to explore Singapore and make friends who share your passion for science.',
    imgCaption:
      '<b>1ST ROW: </b>Liang Zhongchen, Xie Sihao, Dai Jiacheng<br><b>2ND ROW: </b>Su Ruo En, Tan Eu Chern, Koo Xin Xuan (Gu Xinxuan), Gao Yuxin<br><b>3RD ROW: </b>Wang Shao Kai',
  },
  {
    name: 'Science Activities',
    image: 'SciActs',
    description:
      'The Science Activities team plans excursions and challenges that let you explore science beyond the classroom. You’ll try out new ideas and solve problems together.',
    imgCaption:
      '<b>1ST ROW: </b>Zhu Yijun, Yao Zilu Isaiah<br><b>2ND ROW: </b>Sim Shuan Luck, Boyce Ang Kok Hong (Hong Guo Feng), Kong Jia Le Dylan<br><b>3RD ROW: </b>Caelen Chang Kai Mun, Jethro Chai Tsin Kai',
  },
];
</script>
