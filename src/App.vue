<script setup>
import HelloVue from "./components/HelloVue.vue";
import BoundedCounter from "./components/BoundedCounter.vue";
import UsernameInput from "./components/UsernameInput.vue";
import ThemeSwitcher from "./components/ThemeSwitcher.vue";
import StudentCard from "./components/StudentCard.vue";
</script>

<template>
  <a class="skip-link" href="#exercises">Перейти к упражнениям</a>
  <main>
    <header class="intro" aria-labelledby="page-title">
      <div class="wrap intro-layout">
        <div>
          <h1 id="page-title">Введение в Vue.js</h1>
        </div>
        <nav class="lesson-nav" aria-label="Содержание занятия">
          <ol>
            <li><a href="#hello-title">Привет, Vue!</a></li>
            <li><a href="#counter-title">Счётчик с границами</a></li>
            <li><a href="#username-title">Знакомство в реальном времени</a></li>
            <li><a href="#theme-title">Переключатель темы</a></li>
          </ol>
          <a class="project-link" href="#student-title">Итоговый проект</a>
        </nav>
      </div>
    </header>

    <div class="wrap exercises" id="exercises" tabindex="-1">
      <section class="exercise" aria-labelledby="hello-title">
        <div class="exercise-intro">
          <h2 id="hello-title" tabindex="-1">Привет, Vue!</h2>

        </div>
        <div class="exercise-demo"><HelloVue /></div>
      </section>

      <section class="exercise" aria-labelledby="counter-title">
        <div class="exercise-intro">
          <h2 id="counter-title" tabindex="-1">Счётчик с границами</h2>
        </div>
        <div class="exercise-demo"><BoundedCounter /></div>
      </section>

      <section class="exercise" aria-labelledby="username-title">
        <div class="exercise-intro">
          <h2 id="username-title" tabindex="-1">
            Знакомство в реальном времени
          </h2>
 
        </div>
        <div class="exercise-demo"><UsernameInput /></div>
      </section>

      <section class="exercise" aria-labelledby="theme-title">
        <div class="exercise-intro">
          <h2 id="theme-title" tabindex="-1">Переключатель темы</h2>
    
        </div>
        <div class="exercise-demo"><ThemeSwitcher /></div>
      </section>

      <section class="exercise final-project" aria-labelledby="student-title">
        <div class="exercise-intro">
          <h2 id="student-title" tabindex="-1">Карточка студента</h2>
        </div>
        <div class="exercise-demo"><StudentCard /></div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.wrap {
  width: min(1120px, calc(100% - 64px));
  margin-inline: auto;
}
.intro {
  background: #e4f2e9;
  border-bottom: 1px solid var(--border);
}
.intro-layout,
.exercise {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
  gap: clamp(32px, 6vw, 88px);
}
.intro-layout {
  padding-block: 48px;
  align-items: start;
}
h1,
h2 {
  margin: 0;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
h1 {
  font-size: 3.5rem;
  line-height: 1.05;
  max-width: 13ch;
}
h2 {
  font-size: 1.75rem;
  line-height: 1.18;
  scroll-margin-top: 24px;
}
.intro p,
.exercise-intro > p:not(.concepts) {
  margin: 14px 0 0;
  line-height: 1.6;
  color: var(--muted);
}
.intro p {
  max-width: 42ch;
}
.lesson-nav ol {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 32px;
  padding-inline-start: 1.4em;
  margin: 0 0 14px;
}
.lesson-nav li {
  padding-inline-start: 5px;
}
.lesson-nav li::marker {
  color: var(--green);
  font-variant-numeric: tabular-nums;
}
.lesson-nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.9375rem;
  line-height: 1.45;
}
.project-link {
  font-weight: 650;
}
.exercises {
  padding-bottom: 32px;
}
.exercise {
  align-items: center;
  padding-block: 36px;
  border-bottom: 1px solid var(--border);
}
.exercise-intro > p:not(.concepts) {
  max-width: 36ch;
}
.exercise-demo {
  min-width: 0;
}
.concepts {
  margin: 18px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.concepts code {
  color: var(--green);
  font-size: 0.8125rem;
  background: var(--green-light);
  border-radius: 4px;
  padding: 3px 7px;
}
.final-project {
  border-bottom: 0;
}
@media (max-width: 760px) {
  .wrap {
    width: min(100% - 40px, 600px);
  }
  .intro-layout,
  .exercise {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .intro-layout,
  .exercise {
    padding-block: 28px;
  }
  h1 {
    font-size: 2.5rem;
  }
  h2 {
    font-size: 1.5rem;
  }
}
@media (max-width: 430px) {
  .lesson-nav ol {
    grid-template-columns: 1fr;
    gap: 0;
    margin-bottom: 4px;
  }
}
</style>
