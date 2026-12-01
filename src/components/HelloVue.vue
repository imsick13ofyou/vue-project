<script setup>
import { ref } from 'vue'

const studentName = 'Станислав'
const universityName = 'Название университета'
const courseName = 'Название курса'
const heading = ref(studentName)

function changeHeading() {
  heading.value = 'Заголовок изменён'
}
</script>

<template>
  <div class="hello-preview">
    <h3 aria-live="polite">{{ heading }}</h3>
  </div>
  <button type="button" @click="changeHeading">Изменить заголовок</button>
</template>

<style scoped>
.hello-preview { padding: 22px; background: var(--green-light); border: 1px solid #dcebe1; border-radius: 12px; margin-bottom: 20px; }
.preview-label { color: var(--green); font-size: .73rem; }
h3 { font-size: 1.5rem; letter-spacing: -.025em; margin: 10px 0 15px; overflow-wrap: anywhere; }
p { color: var(--muted); font-size: .85rem; margin: 6px 0; }
button { align-self: flex-start; }
</style>
