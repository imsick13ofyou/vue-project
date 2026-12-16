<script setup>
import { ref } from "vue";

const studentName = "Станислав";
const universityName = "Название университета";
const courseName = "Название курса";
const heading = ref(studentName);

function changeHeading() {
  heading.value = "Заголовок изменён";
}
</script>

<template>
  <div class="hello-preview">
    <h3 aria-live="polite">{{ heading }}</h3>
 
  </div>
  <button type="button" @click="changeHeading">Изменить заголовок</button>
</template>

<style scoped>
.hello-preview {
  padding: 20px;
  background: var(--green-light);
  border-radius: 12px;
  margin-bottom: 16px;
}
h3 {
  font-size: 1.375rem;
  letter-spacing: -0.025em;
  margin: 0 0 14px;
  overflow-wrap: anywhere;
}
dl {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  margin: 0;
}
dt {
  color: var(--muted);
  font-size: 0.875rem;
}
dd {
  margin: 2px 0 0;
  overflow-wrap: anywhere;
}
</style>
