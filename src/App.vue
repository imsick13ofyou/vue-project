<script setup>
import HelloVue from './components/HelloVue.vue'
import BoundedCounter from './components/BoundedCounter.vue'
import UsernameInput from './components/UsernameInput.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'
import StudentCard from './components/StudentCard.vue'
</script>

<template>
  <a class="skip-link" href="#exercises">Перейти к упражнениям</a>
  <div class="page-shell">
    <header class="page-header">
      <a class="brand" href="#top" aria-label="Vue: начало страницы">
        <span class="brand-mark" aria-hidden="true">V</span>
        <span>Практикум <strong>Vue.js</strong></span>
      </a>
      <span class="lesson-label">Основы · Занятие 01</span>
    </header>
    <main id="top">
      <section class="intro" aria-labelledby="page-title">
        <p class="eyebrow">От первого клика к реактивному интерфейсу</p>
        <h1 id="page-title">Занятие 1. Введение в Vue.js</h1>
        <p class="intro-description">Меняйте данные и сразу наблюдайте результат. Четыре упражнения помогут освоить реактивность, события и привязки, а итоговый проект объединит всё на практике.</p>
        <div class="lesson-meta" aria-label="Содержание занятия">
          <span>4 упражнения</span><span>1 итоговый проект</span><span>Vue 3 · Composition API</span>
        </div>
      </section>
      <div id="exercises" class="exercises-grid">
        <section class="exercise-card" aria-labelledby="hello-title">
          <header class="card-header">
            <span class="exercise-number" aria-hidden="true">01</span>
            <div><p class="eyebrow">Упражнение 1</p><h2 id="hello-title">Привет, Vue!</h2></div>
          </header>
          <p class="card-description">Выведите данные на страницу и измените их одним кликом.</p>
          <HelloVue />
          <p class="concepts"><code>ref()</code><code v-pre>{{ }}</code><code>@click</code></p>
        </section>
        <section class="exercise-card" aria-labelledby="counter-title">
          <header class="card-header">
            <span class="exercise-number" aria-hidden="true">02</span>
            <div><p class="eyebrow">Упражнение 2</p><h2 id="counter-title">Счётчик с границами</h2></div>
          </header>
          <p class="card-description">Выберите шаг. Счётчик всегда останется в диапазоне от 0 до 20.</p>
          <BoundedCounter />
          <p class="concepts"><code>v-model.number</code><code>:disabled</code><code>@click</code></p>
        </section>
        <section class="exercise-card" aria-labelledby="username-title">
          <header class="card-header">
            <span class="exercise-number" aria-hidden="true">03</span>
            <div><p class="eyebrow">Упражнение 3</p><h2 id="username-title">Знакомство в реальном времени</h2></div>
          </header>
          <p class="card-description">Введите имя и посмотрите, как форма реагирует на каждый символ.</p>
          <UsernameInput />
          <p class="concepts"><code>v-model</code><code>:class</code><code>:disabled</code></p>
        </section>
        <section class="exercise-card" aria-labelledby="theme-title">
          <header class="card-header">
            <span class="exercise-number" aria-hidden="true">04</span>
            <div><p class="eyebrow">Упражнение 4</p><h2 id="theme-title">Переключатель темы</h2></div>
          </header>
          <p class="card-description">Измените оформление блока с помощью одного логического значения.</p>
          <ThemeSwitcher />
          <p class="concepts"><code>ref()</code><code>:class</code><code>@click</code></p>
        </section>
      </div>
      <section class="exercise-card final-project" aria-labelledby="student-title">
        <header class="card-header">
          <span class="exercise-number final-number" aria-hidden="true">★</span>
          <div><p class="eyebrow">Итоговый проект</p><h2 id="student-title">Карточка студента</h2></div>
          <span class="project-badge">Всё вместе</span>
        </header>
        <p class="card-description">Имя, баллы и настройки — соберите свой первый интерактивный интерфейс.</p>
        <StudentCard />
        <p class="concepts"><code>v-model.trim</code><code>:href</code><code>:class</code><code>@click</code></p>
      </section>
    </main>
    <footer class="page-footer"><span>Учимся через практику</span><span>Занятие 01 / Vue.js</span></footer>
  </div>
</template>

<style scoped>
.page-shell { width: min(1120px, calc(100% - 48px)); margin-inline: auto; }
.page-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 28px; border-bottom: 1px solid var(--border); }
.brand { display: flex; align-items: center; gap: 11px; color: var(--text); text-decoration: none; font-size: .95rem; }
.brand-mark { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--green); color: white; font-weight: 800; }
.lesson-label { font-size: .8rem; color: var(--muted); }
.intro { padding: 58px 0 40px; max-width: 800px; }
h1 { margin: 12px 0 18px; max-width: 720px; font-size: clamp(2rem, 4.5vw, 3.2rem); letter-spacing: -.045em; line-height: 1.12; }
.intro-description { max-width: 690px; color: var(--muted); font-size: 1.03rem; line-height: 1.75; }
.lesson-meta { display: flex; flex-wrap: wrap; gap: 10px 24px; margin-top: 24px; color: var(--muted); font-size: .8rem; }
.lesson-meta span::before { content: ''; display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: var(--green); vertical-align: middle; margin-right: 8px; }
.exercises-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; scroll-margin-top: 20px; }
.exercise-card { min-width: 0; display: flex; flex-direction: column; padding: 28px; border: 1px solid var(--border); border-radius: 18px; background: var(--surface); }
.card-header { display: flex; align-items: center; gap: 14px; }
.exercise-number { flex: 0 0 40px; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 11px; background: var(--green-light); color: var(--green); font-size: .87rem; font-weight: 750; }
h2 { font-size: 1.12rem; margin: 4px 0 0; line-height: 1.35; letter-spacing: -.02em; }
.card-header .eyebrow { font-size: .64rem; }
.card-description { color: var(--muted); font-size: .88rem; line-height: 1.65; margin: 20px 0 24px; }
.concepts { margin: auto 0 0; padding-top: 25px; display: flex; flex-wrap: wrap; gap: 7px; }
.concepts code { color: var(--muted); font-size: .7rem; background: var(--background); border-radius: 5px; padding: 4px 7px; }
.final-project { margin-top: 24px; border-top: 3px solid var(--green); }
.final-number { background: var(--green); color: white; }
.project-badge { margin-left: auto; padding: 5px 10px; background: var(--green-light); color: var(--green); border-radius: 100px; font-size: .72rem; white-space: nowrap; }
.page-footer { display: flex; justify-content: space-between; gap: 16px; margin: 32px 0; font-size: .75rem; color: var(--muted); }
@media (max-width: 760px) {
  .page-shell { width: min(100% - 32px, 600px); }
  .exercises-grid { grid-template-columns: 1fr; gap: 16px; }
  .intro { padding: 38px 0 30px; }
  .exercise-card { padding: 22px; }
  .final-project { margin-top: 16px; }
  .lesson-label { font-size: .7rem; }
  .project-badge { display: none; }
}
@media (max-width: 380px) { .page-shell { width: calc(100% - 24px); } .exercise-card { padding: 18px; } .lesson-label { max-width: 90px; text-align: right; } }
</style>
