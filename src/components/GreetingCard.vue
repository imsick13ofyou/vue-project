<script setup>
defineProps({
  name: { type: String, required: true },
  age: { type: Number, default: 18 },
  role: { type: String, default: "Студент" },
});
</script>

<template>
  <article class="greeting-card">
    <h3>Привет, {{ name }}!</h3>
    <p>{{ role }} · Возраст: {{ age }}</p>
  </article>
</template>

<style scoped>
.greeting-card {
  padding: 16px;
  border-radius: 12px;
  background: var(--green-light);
}
h3 {
  margin: 0;
  font-size: 1rem;
  overflow-wrap: anywhere;
}
p {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 0.875rem;
}
</style>
