<script setup>
import { computed, ref } from "vue";

const categories = ["Программирование", "Дизайн", "Данные"];
const courses = [
  { id: 1, title: "Основы JavaScript", category: "Программирование" },
  { id: 2, title: "Интерфейсы на Vue.js", category: "Программирование" },
  { id: 3, title: "Основы типографики", category: "Дизайн" },
  { id: 4, title: "Дизайн интерфейсов", category: "Дизайн" },
  { id: 5, title: "Основы SQL", category: "Данные" },
  { id: 6, title: "Визуализация данных", category: "Данные" },
];
const search = ref("");
const category = ref("");
const filteredCourses = computed(() => {
  const query = search.value.toLowerCase();
  return courses.filter(
    (course) =>
      course.title.toLowerCase().includes(query) &&
      (!category.value || course.category === category.value),
  );
});
</script>

<template>
  <div class="catalog-filters">
    <div>
      <label for="course-search">Название курса</label>
      <input id="course-search" v-model.trim="search" type="text" />
    </div>
    <div>
      <label for="course-category">Категория</label>
      <select id="course-category" v-model="category">
        <option value="">Все</option>
        <option v-for="option in categories" :key="option">{{ option }}</option>
      </select>
    </div>
  </div>
  <p class="help-text" role="status">
    <span v-if="filteredCourses.length"
      >Найдено курсов: {{ filteredCourses.length }}</span
    >
    <span v-else>Курсы не найдены. Измените запрос или категорию.</span>
  </p>
  <ul
    v-if="filteredCourses.length"
    class="exercise-list"
    role="list"
    aria-label="Найденные курсы"
  >
    <li v-for="course in filteredCourses" :key="course.id">
      <span>{{ course.title }}</span>
      <span class="course-category">{{ course.category }}</span>
    </li>
  </ul>
</template>

<style scoped>
.catalog-filters {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.course-category {
  color: var(--muted);
  font-size: 0.875rem;
}
@media (max-width: 540px) {
  .catalog-filters {
    grid-template-columns: 1fr;
  }
}
</style>
