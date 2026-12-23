<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { SubjectMeta } from '@/types/models'
import { SUBJECTS, liveCourses } from '@/engine/catalog'
import { t, ui } from '@/engine/i18n'
import AppVersion from '@/components/ui/AppVersion.vue'
import ContactSheet from '@/components/ui/ContactSheet.vue'
import InstallBar from '@/components/ui/InstallBar.vue'
import PromoVideo from '@/components/ui/PromoVideo.vue'
import RubyText from '@/components/ui/RubyText.vue'
import SubjectArt from '@/components/ui/SubjectArt.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import { REPO_URL, SISTER_SITES } from '@/engine/sites'
import { useShareStore } from '@/stores/share'

const router = useRouter()
const courses = liveCourses()
const subjects = SUBJECTS.map((sub) => {
  const books = courses.filter((c) => c.subject.id === sub.id)
  // 年级按目录顺序，从实际开课年级取范围（英语从三年级起）。
  const grades = books.map(({ grade }) => grade.id.slice(1))
  const range = grades.length ? { first: grades[0]!, last: grades[grades.length - 1]! } : null
  return { sub, books, range }
})
const contactOpen = ref(false)
const shareStore = useShareStore()
// 活动乐园入口卡上的三张封面（P4）：直接写编号，不为它把整张活动表带进首屏
const PARK_COVERS = ['m065', 'm091', 'c063'].map((id) => `${import.meta.env.BASE_URL}play/covers/${id}.webp`)
const promo = ref<InstanceType<typeof PromoVideo>>()

function tapSubject(sub: SubjectMeta): void {
  if (sub.status === 'live') router.push(`/s/${sub.id}`)
}
</script>

<template>
  <div class="picker page-width">
    <InstallBar />
    <section class="hero" :aria-label="ui('battle.title')">
      <h2 class="invite">{{ ui('home.invite') }}</h2>
      <p class="hero-line">
        <RubyText :text="{ k: 'battle.hero' }" /><RubyText :text="{ k: 'battle.heroWin' }" />
      </p>
      <button class="demo" type="button" @click="promo?.showDemo()">
        <UiIcon name="play" />{{ ui('home.demo') }}
      </button>
    </section>

    <section aria-labelledby="pick-heading">
      <div class="section-heading">
        <h2 id="pick-heading" class="picker-title">
          <svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true" fill="#ffbf37" stroke="#593d2c" stroke-width="2.2" stroke-linejoin="round">
            <path d="M4 32l3-10L25 4q2-2 4 0l4 4q2 2 0 4L15 30Z" />
            <path d="m22 7 3-3q2-2 4 0l4 4q2 2 0 4l-3 3Z" fill="#ff7862" />
            <path d="m4 32 3-10 8 8Z" fill="#fff8da" />
            <path d="m4 32 1-4 3 3Zm15-22 8 8M11 26l12-12" />
          </svg>
          {{ ui('chooser.pickSubject') }}
        </h2>
        <span class="edition"><UiIcon name="book" />{{ ui('home.edition') }}</span>
      </div>
      <div class="grid">
        <button
          v-for="{ sub, range } in subjects"
          :key="sub.id"
          class="card"
          :class="[sub.theme, sub.status]"
          :data-subject="sub.theme"
          :disabled="sub.status === 'soon'"
          @click="tapSubject(sub)"
        >
          <SubjectArt class="card-icon" :subject="sub.theme" />
          <span class="card-info">
            <span class="card-title">{{ t(sub.title) }}</span>
            <span v-if="sub.status === 'soon'" class="range">{{ ui('chooser.soon') }}</span>
            <span v-else-if="range" class="range">{{ ui('home.grades', range) }}</span>
          </span>
          <span class="go"><UiIcon name="arrow" /></span>
        </button>
      </div>
      <RouterLink class="park-link" to="/play">
        <span class="park-covers" aria-hidden="true">
          <span v-for="src in PARK_COVERS" :key="src"><img :src="src" width="256" height="256" alt="" loading="lazy" draggable="false" /></span>
        </span>
        <span class="card-info">
          <span class="card-title">{{ ui('play.park') }}</span>
          <span class="range">{{ ui('play.parkTeaser') }}</span>
        </span>
        <span class="go"><UiIcon name="arrow" /></span>
      </RouterLink>
    </section>

    <section class="about">
      <div class="guide">
        <PromoVideo ref="promo" />
        <div>
          <h2 class="picker-title">{{ ui('home.guide') }}</h2>
          <p class="intro">{{ ui('home.about') }}</p>
          <p class="about-help">
            <RouterLink to="/help"><UiIcon name="help" />{{ ui('help.title') }}<UiIcon name="next" /></RouterLink>
            <!-- 活动总页是静态页（P11），普通链接、不走路由；不写有几个，免得把活动表带进首屏 -->
            <a class="all-play" href="./activities/"><UiIcon name="game" />{{ ui('play.everything') }}<UiIcon name="next" /></a>
          </p>
        </div>
      </div>
      <details class="catalog">
        <summary>{{ ui('home.catalog') }}<UiIcon name="next" /></summary>
        <div v-for="{ sub, books } in subjects" :key="sub.id" class="about-links" :data-subject="sub.theme">
          <strong>{{ t(sub.title) }}</strong>
          <a v-for="c in books" :key="c.course.id" :href="`./${c.course.subjectId}/${c.course.gradeId}/`">
            {{ ui('home.topics', { name: ui('course.name', { grade: c.grade.title, subject: c.subject.title }) }) }}
          </a>
        </div>
      </details>
    </section>
    <footer class="foot">
      <AppVersion />
      <p class="foot-open">{{ ui('open.claim') }}</p>
      <p class="foot-actions">
        <a :href="REPO_URL" target="_blank" rel="noopener">{{ ui('open.repo') }} ↗</a>
        <button type="button" class="share-btn" @click="shareStore.share()">{{ ui('share.link') }}</button>
        <button type="button" class="contact-btn" @click="contactOpen = true">{{ ui('contact.link') }}</button>
      </p>
      <nav class="foot-sites" :aria-label="ui('sites.more')">
        <span class="foot-sites-title">{{ ui('sites.more') }}</span>
        <a v-for="s in SISTER_SITES" :key="s.id" :href="s.url" target="_blank" rel="noopener">
          {{ ui(`sites.${s.id}`) }}<small>{{ ui(`sites.${s.id}.desc`) }}</small>
        </a>
      </nav>
    </footer>
    <ContactSheet v-if="contactOpen" @close="contactOpen = false" />
  </div>
</template>

<style scoped>
.picker {
  padding-block: clamp(14px, 2.1vw, 28px) 36px;
}
.hero {
  border-radius: clamp(18px, 2.4vw, 28px);
  background: #bce6fc url('@/assets/school/meadow.webp') center 52% / cover no-repeat;
  aspect-ratio: 3.5;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: clamp(10px, 1.25vw, 18px);
  padding: 0 0 1.5% 5.4%;
}
.invite, .picker-title, .card-title {
  font-family: var(--font-display);
}
.invite {
  position: relative;
  color: #19395e;
  font-size: clamp(38px, 5.15vw, 66px);
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: .02em;
  -webkit-text-stroke: .022em;
  filter: drop-shadow(0 3px 0 #4982a237);
}
.invite::before {
  content: '';
  position: absolute;
  width: .11em;
  height: .34em;
  background: #ff9b16;
  border-radius: 60%;
  top: -.06em;
  left: -.26em;
  transform: rotate(-40deg);
  box-shadow: -.2em .08em #ff9b16, .2em .08em #ff9b16;
}
.hero-line {
  color: #224265;
  font-size: clamp(14px, 1.72vw, 21px);
  line-height: 1.5;
  max-width: 50%;
  text-wrap: balance;
  font-weight: 700;
}
.hero-line :deep(rt) {
  opacity: .85;
}
.demo {
  min-height: 44px;
  padding: 0 19px 0 14px;
  display: flex;
  align-items: center;
  gap: 9px;
  border-radius: 24px;
  background: white;
  font-size: 16px;
  font-weight: 800;
  box-shadow: 0 3px 0 #33526e26;
}
.demo svg {
  width: 24px;
  height: 24px;
  background: #f66923;
  color: white;
  fill: white;
  border-radius: 50%;
}
.section-heading, .edition, .picker-title {
  display: flex;
  align-items: center;
}
.section-heading {
  justify-content: space-between;
  margin: clamp(24px, 3vw, 36px) 2px 17px;
}
.edition {
  color: var(--c-text-light);
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
}
.edition svg {
  width: 19px;
}
.picker-title {
  font-size: clamp(22px, 2.4vw, 28px);
  font-weight: 900;
  letter-spacing: .02em;
  line-height: 1.4;
  gap: 10px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(12px, 1.7vw, 22px);
}
.card {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto 1fr;
  align-items: center;
  gap: 12px 2px;
  padding: clamp(16px, 1.8vw, 22px);
  border-radius: 24px;
  background: var(--c-paper);
  border: 2px solid var(--c-edge);
  box-shadow: 0 4px 0 var(--c-edge);
  text-align: left;
  transition: transform .18s ease, box-shadow .18s ease;
}
.card-icon {
  width: 82%;
  max-width: 178px;
  grid-column: 1 / -1;
  justify-self: center;
  transition: transform .2s;
}
.card-info {
  display: grid;
  align-self: start;
  gap: 4px;
}
.card-title {
  font-size: clamp(21px, 2.35vw, 28px);
  font-weight: 900;
  line-height: 1.25;
}
.range {
  font-weight: 600;
  font-size: 16px;
  color: var(--c-primary-dark);
}
.go {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--c-accent);
  color: #fff;
}
.go svg {
  stroke-width: 2.7;
}
.card.soon {
  opacity: .65;
  cursor: not-allowed;
}
/* 活动乐园（P4）：横着一条，和四张学科卡同一套描边和底边 */
.park-link {
  display: flex;
  align-items: center;
  gap: clamp(12px, 2vw, 24px);
  margin-top: clamp(14px, 1.9vw, 24px);
  padding: 12px clamp(14px, 1.8vw, 22px);
  border: 2px solid var(--c-edge);
  border-radius: 24px;
  background: var(--c-paper);
  box-shadow: 0 4px 0 var(--c-edge);
}
.park-link .card-info {
  flex: 1;
  align-self: center;
  min-width: 0;
}
.park-covers {
  flex: none;
  display: flex;
}
/* 封面上方印着名字，只露出下面的插画 */
.park-covers span {
  position: relative;
  width: clamp(56px, 8.4vw, 92px);
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: 3px solid #fff;
  border-radius: 16px;
}
.park-covers img {
  position: absolute;
  top: -41%;
  left: -6%;
  width: 112%;
  height: auto;
}
.park-covers span + span {
  margin-left: -14px;
}
.park-covers span:nth-child(1) { transform: rotate(-5deg); }
.park-covers span:nth-child(3) { transform: rotate(5deg); }
.park-link:active {
  transform: translateY(3px);
  box-shadow: var(--shadow-press);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .card.live:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 0 var(--c-edge), 0 12px 18px #2337500b;
  }
  .card.live:hover .card-icon { transform: rotate(-4deg) scale(1.06); }
  .demo:hover { transform: translateY(-2px); }
}
.card.live:active, .demo:active {
  transform: translateY(3px);
  box-shadow: var(--shadow-press);
}
.about {
  margin-top: clamp(34px, 4vw, 52px);
}
.guide {
  display: grid;
  grid-template-columns: 37% 1fr;
  align-items: center;
  gap: clamp(24px, 3.8vw, 50px);
  padding: clamp(22px, 2.6vw, 34px);
  border: 1px solid var(--c-line);
  border-radius: 24px;
  background: white;
}
.intro {
  font-size: 16px;
  color: var(--c-text-light);
  line-height: 1.85;
  margin: 10px 0;
}
.about-help {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 26px;
}
.about-help a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 42px;
  color: var(--c-primary-dark);
  font-size: 16px;
  font-weight: 700;
}
.about-help svg { width: 19px; }
.catalog { margin-top: 24px; }
.catalog summary {
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  font-size: 20px;
  font-weight: 800;
}
.catalog summary::-webkit-details-marker { display: none; }
.catalog summary svg { transform: rotate(90deg); }
.catalog[open] summary svg { transform: rotate(-90deg); }
.about-links {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 14px 0;
  border-top: 1px dashed var(--c-line);
  font-size: 15px;
  gap: 4px 12px;
}
.about-links strong {
  grid-column: 1 / -1;
  color: var(--c-primary-dark);
  font-size: 17px;
}
.about-links a {
  padding: 7px 0;
  line-height: 1.45;
}
.about a:hover, .foot a:hover, .foot button:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.card-title:lang(en) { font-size: clamp(16px, 1.81vw, 23px); }
@media (max-width: 950px) {
  .go { width: 30px; height: 30px; }
  .go svg { width: 20px; }
  .card { padding: 14px; border-radius: 18px; }
  .hero { aspect-ratio: 3.15; }
  .range { font-size: 14px; }
  .hero-line { max-width: 48%; }
}
@media (max-width: 760px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 14px; }
  .hero { aspect-ratio: 2.42; background-position: 64% center; }
  .hero-line { max-width: 45%; }
  .hero-line:lang(zh) .ruby-text { display: block; }
  .guide { grid-template-columns: 1fr; gap: 18px; padding: 16px; }
  .about-links { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .card-icon { width: 75%; }
  .card-title:lang(en) { font-size: clamp(16px, 4.1vw, 23px); }
  .card { gap: 7px 0; }
  .invite { font-size: 5.4vw; }
  .card-info { gap: 3px; }
  .demo { font-size: 14px; padding: 0 14px 0 9px; min-height: 38px; }
  .demo svg { width: 20px; height: 20px; }
}
@media (max-width: 560px) {
  .hero {
    aspect-ratio: 1.95;
    background-position: 68% center;
    padding: 0 0 1% 4.5%;
    gap: 6px;
  }
  .invite { font-size: 5.7vw; }
  .invite::before { left: -.18em; }
  .hero-line { font-size: clamp(12px, 3.3vw, 15px); max-width: 47%; }
  .hero-line :deep(rt) { font-size: .61em; padding-inline: .11em; }
  .demo { font-size: 13px; }
  .section-heading { margin: 22px 0 12px; }
  .picker-title { gap: 6px; }
  .picker-title svg { width: 26px; }
  .edition { font-size: 14px; }
  .card-title { font-size: clamp(17px, 5.2vw, 23px); }
  .card { padding: 12px; }
  .card-icon { width: 85%; }
  .intro { font-size: 15px; }
  .about-links { font-size: 14px; }
}
@media (max-width: 384px) {
  .card { padding: 10px; }
  .hero-line :deep(rt) { font-size: .57em; }
  .demo:lang(en) { font-size: 12px; gap: 4px; padding-inline: 7px; }
  .go:lang(en) { width: 22px; height: 22px; }
  .go { width: 25px; height: 25px; }
  .go svg { width: 16px; }
}
.foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--c-line);
  text-align: center;
  font-size: var(--fs-sm);
  color: var(--c-text-light);
}
.foot-open {
  max-width: 560px;
  line-height: 1.6;
}
.foot-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 20px;
  /* 和上面那句开源说明是一组，靠近一点 */
  margin-top: -8px;
}
/* 三个动作长得一样：GitHub 是链接，分享 / 联系站长是按钮（点了弹面板而不是跳走） */
.foot-actions a,
.foot-actions button {
  padding: 8px 4px;
  background: none;
  color: var(--c-text);
  font-size: inherit;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}
/* 更多应用：标题单独一行，站点宽屏排一行、手机上一个站一行（不再出现「标题 + 第一个站」挤一行、后两个各占一行） */
.foot-sites {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 0 20px;
}
.foot-sites-title {
  flex-basis: 100%;
  font-size: 13px;
}
.foot-sites a {
  padding: 8px 2px;
  color: var(--c-text);
  font-weight: 700;
  text-decoration: none;
}
.foot-sites small {
  margin-left: 6px;
  font-size: 13px;
  font-weight: 400;
  color: var(--c-text-light);
}
@media (max-width: 600px) {
  .foot-sites a {
    flex-basis: 100%;
    padding: 6px 2px;
  }
}
</style>
