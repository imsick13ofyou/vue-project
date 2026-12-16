<script setup>
import GradeLabel from "./components/GradeLabel.vue";
import ShoppingList from "./components/ShoppingList.vue";
import CourseCatalog from "./components/CourseCatalog.vue";
import GradeStatistics from "./components/GradeStatistics.vue";
</script>

<template>
  <a class="skip-link" href="#exercises">Перейти к упражнениям</a>
  <main>
    <header class="intro" aria-labelledby="page-title">
      <div class="wrap intro-layout">
        <div>
          <h1 id="page-title">Занятие 2 по Vue.js</h1>

        </div>
        <nav class="lesson-nav" aria-label="Содержание занятия">
          <ol>
            <li><a href="#grade-title">Оценка словами</a></li>
            <li><a href="#shopping-title">Список покупок</a></li>
            <li><a href="#catalog-title">Каталог курсов</a></li>
            <li><a href="#statistics-title">Статистика оценок</a></li>
          </ol>
        </nav>
      </div>
    </header>

    <div id="exercises" class="wrap exercises" tabindex="-1">
      <section class="exercise" aria-labelledby="grade-title">
        <h2 id="grade-title" tabindex="-1">Оценка словами</h2>
        <div class="exercise-demo"><GradeLabel /></div>
      </section>
      <section class="exercise" aria-labelledby="shopping-title">
        <h2 id="shopping-title" tabindex="-1">Список покупок</h2>
        <div class="exercise-demo"><ShoppingList /></div>
      </section>
      <section class="exercise" aria-labelledby="catalog-title">
        <h2 id="catalog-title" tabindex="-1">Каталог курсов</h2>
        <div class="exercise-demo"><CourseCatalog /></div>
      </section>
      <section class="exercise" aria-labelledby="statistics-title">
        <h2 id="statistics-title" tabindex="-1">Статистика оценок</h2>
        <div class="exercise-demo"><GradeStatistics /></div>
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
  max-width: 16ch;
}
h2 {
  font-size: 1.75rem;
  line-height: 1.18;
  scroll-margin-top: 24px;
}
.intro p {
  max-width: 42ch;
  margin: 14px 0 0;
  color: var(--muted);
  line-height: 1.6;
}
.lesson-nav ol {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 32px;
  padding-inline-start: 1.4em;
  margin: 0;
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
.exercises {
  padding-bottom: 32px;
}
.exercise {
  align-items: center;
  padding-block: 36px;
  border-bottom: 1px solid var(--border);
}
.exercise-demo {
  min-width: 0;
}
.exercise:last-child {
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
  }
}
</style>
