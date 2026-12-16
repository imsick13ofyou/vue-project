<template>
  <article class="info-box">
    <h3><slot name="header">Информация</slot></h3>
    <div><slot /></div>
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </article>
</template>

<style scoped>
.info-box {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
h3 {
  margin: 0 0 6px;
  font-size: 1rem;
}
footer {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.875rem;
}
</style>
